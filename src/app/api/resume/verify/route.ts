import { NextResponse } from "next/server";
import { logSecurityEvent, sanitizeErrorForLog } from "@/lib/server/logger";
import {
  buildRateLimitHeaders,
  checkRateLimit,
  extractMinimizedClientIdentifierFromHeaders,
} from "@/lib/server/rate-limit";
import {
  getResumeWorkflowMode,
  handleProviderDeliveryEvent,
  verifyResumeRequest,
} from "@/lib/server/resume-requests";
import {
  buildSecureApiHeaders,
  hasJsonContentType,
  verifySameOriginRequest,
} from "@/lib/server/security-headers";
import { verifyProviderWebhookSignature } from "@/lib/server/verification";
import {
  MAX_RESUME_REQUEST_BYTES,
  validateProviderWebhookPayload,
} from "@/lib/validation";
import type { ResumeVerifyApiResponse } from "@/types/resume-request";

export async function POST(request: Request): Promise<NextResponse> {
  const clientIdentifier = extractMinimizedClientIdentifierFromHeaders(
    request.headers,
  );
  const deliveryMode = getResumeWorkflowMode();

  try {
    const webhookSignature = request.headers.get(
      "x-provider-webhook-signature",
    );
    const isWebhookRequest = webhookSignature !== null;

    if (!isWebhookRequest) {
      const originCheck = verifySameOriginRequest(request);
      if (!originCheck.allowed) {
        logSecurityEvent({
          level: "warn",
          event: "cross_origin_blocked",
          route: "/api/resume/verify",
          clientIdMinimized: clientIdentifier,
          message: "Rejected cross-origin request to /api/resume/verify.",
          metadata: { reason: originCheck.reason ?? "ORIGIN_REJECTED" },
        });
        return NextResponse.json<ResumeVerifyApiResponse>(
          {
            ok: false,
            code: "FORBIDDEN_ORIGIN",
            message: "Cross-origin requests are not permitted.",
            slaWindowHours: 24,
            deliveryMode,
          },
          {
            status: 403,
            headers: buildSecureApiHeaders(),
          },
        );
      }
    }

    if (!hasJsonContentType(request)) {
      logSecurityEvent({
        level: "info",
        event: "unsupported_media_type",
        route: "/api/resume/verify",
        clientIdMinimized: clientIdentifier,
        message: "Rejected non-JSON Content-Type on /api/resume/verify.",
      });
      return NextResponse.json<ResumeVerifyApiResponse>(
        {
          ok: false,
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: "Content-Type must be application/json.",
          slaWindowHours: 24,
          deliveryMode,
        },
        {
          status: 415,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    let rawText = "";
    try {
      rawText = await request.text();
    } catch {
      return NextResponse.json<ResumeVerifyApiResponse>(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Unable to read request body.",
          slaWindowHours: 24,
          deliveryMode,
        },
        {
          status: 400,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    const rawBodyByteLength = Buffer.byteLength(rawText, "utf8");
    if (rawBodyByteLength > MAX_RESUME_REQUEST_BYTES) {
      return NextResponse.json<ResumeVerifyApiResponse>(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Request payload exceeds maximum allowed size.",
          slaWindowHours: 24,
          deliveryMode,
        },
        {
          status: 413,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    // Signed provider delivery-event webhook callback path
    if (isWebhookRequest) {
      const webhookRate = checkRateLimit(
        "resume_webhook_client",
        clientIdentifier,
      );
      if (!webhookRate.allowed) {
        logSecurityEvent({
          level: "warn",
          event: "rate_limit_exceeded",
          route: "/api/resume/verify",
          clientIdMinimized: clientIdentifier,
          message: "Rate limit exceeded on provider webhook callback endpoint.",
          metadata: {
            scope: "resume_webhook_client",
            retryAfterSeconds: webhookRate.retryAfterSeconds,
          },
        });
        return NextResponse.json(
          {
            ok: false,
            code: "RATE_LIMITED",
            message: "Too many webhook requests.",
          },
          {
            status: 429,
            headers: buildSecureApiHeaders(buildRateLimitHeaders(webhookRate)),
          },
        );
      }

      const signatureValid = verifyProviderWebhookSignature(
        rawText,
        webhookSignature,
      );
      if (!signatureValid) {
        logSecurityEvent({
          level: "warn",
          event: "webhook_signature_invalid",
          route: "/api/resume/verify",
          clientIdMinimized: clientIdentifier,
          message: "Rejected provider webhook due to invalid HMAC signature.",
        });
        return NextResponse.json(
          {
            ok: false,
            code: "INVALID_WEBHOOK_SIGNATURE",
            message: "Webhook signature verification failed.",
          },
          {
            status: 401,
            headers: buildSecureApiHeaders(),
          },
        );
      }

      let rawWebhookJson: unknown;
      try {
        rawWebhookJson = JSON.parse(rawText);
      } catch {
        return NextResponse.json(
          {
            ok: false,
            code: "MALFORMED_WEBHOOK_PAYLOAD",
            message: "Malformed provider webhook JSON.",
          },
          {
            status: 400,
            headers: buildSecureApiHeaders(),
          },
        );
      }

      const validatedWebhook = validateProviderWebhookPayload(rawWebhookJson);
      if (!validatedWebhook.valid || !validatedWebhook.payload) {
        logSecurityEvent({
          level: "info",
          event: "schema_validation_failed",
          route: "/api/resume/verify",
          clientIdMinimized: clientIdentifier,
          message: "Rejected provider webhook failing schema validation.",
          metadata: {
            errorReason:
              validatedWebhook.errorReason ?? "INVALID_WEBHOOK_SCHEMA",
          },
        });
        return NextResponse.json(
          {
            ok: false,
            code: "MALFORMED_WEBHOOK_PAYLOAD",
            message: "Webhook payload failed schema validation.",
          },
          {
            status: 400,
            headers: buildSecureApiHeaders(),
          },
        );
      }

      const eventResult = await handleProviderDeliveryEvent(
        validatedWebhook.payload,
      );
      return NextResponse.json(
        {
          ok: eventResult.handled,
          requestId: eventResult.requestId,
          status: eventResult.status,
        },
        {
          status: eventResult.handled ? 200 : 404,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    let parsedPayload: unknown;
    try {
      parsedPayload = JSON.parse(rawText);
    } catch {
      return NextResponse.json<ResumeVerifyApiResponse>(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Malformed JSON request payload.",
          slaWindowHours: 24,
          deliveryMode,
        },
        {
          status: 400,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    const result = await verifyResumeRequest({
      rawPayload: parsedPayload,
      rawBodyByteLength,
      clientIdentifier,
    });

    const extraHeaders: Record<string, string> = {};
    if (result.body.retryAfterSeconds) {
      extraHeaders["Retry-After"] = String(result.body.retryAfterSeconds);
    }

    return NextResponse.json<ResumeVerifyApiResponse>(result.body, {
      status: result.status,
      headers: buildSecureApiHeaders(extraHeaders),
    });
  } catch (error) {
    const safeErr = sanitizeErrorForLog(error);
    logSecurityEvent({
      level: "error",
      event: "unhandled_api_exception",
      route: "/api/resume/verify",
      clientIdMinimized: clientIdentifier,
      message: "Unhandled exception caught by /api/resume/verify boundary.",
      metadata: safeErr,
    });

    return NextResponse.json<ResumeVerifyApiResponse>(
      {
        ok: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected server error occurred. Please try again later.",
        slaWindowHours: 24,
        deliveryMode,
      },
      {
        status: 500,
        headers: buildSecureApiHeaders(),
      },
    );
  }
}
