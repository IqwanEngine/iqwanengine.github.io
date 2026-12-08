import { NextResponse } from "next/server";
import { logSecurityEvent, sanitizeErrorForLog } from "@/lib/server/logger";
import { extractMinimizedClientIdentifierFromHeaders } from "@/lib/server/rate-limit";
import {
  getResumeWorkflowMode,
  submitResumeRequest,
} from "@/lib/server/resume-requests";
import {
  buildSecureApiHeaders,
  hasJsonContentType,
  verifySameOriginRequest,
} from "@/lib/server/security-headers";
import { MAX_RESUME_REQUEST_BYTES } from "@/lib/validation";
import type { ResumeRequestApiResponse } from "@/types/resume-request";

export async function POST(
  request: Request,
): Promise<NextResponse<ResumeRequestApiResponse>> {
  const clientIdentifier = extractMinimizedClientIdentifierFromHeaders(
    request.headers,
  );
  const deliveryMode = getResumeWorkflowMode();

  try {
    const originCheck = verifySameOriginRequest(request);
    if (!originCheck.allowed) {
      logSecurityEvent({
        level: "warn",
        event: "cross_origin_blocked",
        route: "/api/resume/request",
        clientIdMinimized: clientIdentifier,
        message: "Rejected cross-origin request to /api/resume/request.",
        metadata: { reason: originCheck.reason ?? "ORIGIN_REJECTED" },
      });
      return NextResponse.json(
        {
          ok: false,
          code: "FORBIDDEN_ORIGIN",
          message: "Cross-origin requests are not permitted.",
          deliveryMode,
          slaWindowHours: 24,
        },
        {
          status: 403,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    if (!hasJsonContentType(request)) {
      logSecurityEvent({
        level: "info",
        event: "unsupported_media_type",
        route: "/api/resume/request",
        clientIdMinimized: clientIdentifier,
        message: "Rejected non-JSON Content-Type on /api/resume/request.",
      });
      return NextResponse.json(
        {
          ok: false,
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: "Content-Type must be application/json.",
          deliveryMode,
          slaWindowHours: 24,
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
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Unable to read request body.",
          deliveryMode,
          slaWindowHours: 24,
        },
        {
          status: 400,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    const rawBodyByteLength = Buffer.byteLength(rawText, "utf8");
    if (rawBodyByteLength > MAX_RESUME_REQUEST_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Request payload exceeds maximum allowed size.",
          deliveryMode,
          slaWindowHours: 24,
        },
        {
          status: 413,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    let parsedPayload: unknown;
    try {
      parsedPayload = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Malformed JSON request payload.",
          deliveryMode,
          slaWindowHours: 24,
        },
        {
          status: 400,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    const result = await submitResumeRequest({
      rawPayload: parsedPayload,
      rawBodyByteLength,
      clientIdentifier,
    });

    const extraHeaders: Record<string, string> = {};
    if (result.body.retryAfterSeconds) {
      extraHeaders["Retry-After"] = String(result.body.retryAfterSeconds);
    }

    return NextResponse.json(result.body, {
      status: result.status,
      headers: buildSecureApiHeaders(extraHeaders),
    });
  } catch (error) {
    const safeErr = sanitizeErrorForLog(error);
    logSecurityEvent({
      level: "error",
      event: "unhandled_api_exception",
      route: "/api/resume/request",
      clientIdMinimized: clientIdentifier,
      message: "Unhandled exception caught by /api/resume/request boundary.",
      metadata: safeErr,
    });

    return NextResponse.json(
      {
        ok: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected server error occurred. Please try again later.",
        deliveryMode,
        slaWindowHours: 24,
      },
      {
        status: 500,
        headers: buildSecureApiHeaders(),
      },
    );
  }
}
