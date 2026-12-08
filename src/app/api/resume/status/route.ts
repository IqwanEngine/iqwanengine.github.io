import { NextResponse } from "next/server";
import { logSecurityEvent, sanitizeErrorForLog } from "@/lib/server/logger";
import { extractMinimizedClientIdentifierFromHeaders } from "@/lib/server/rate-limit";
import {
  getResumeRequestPublicStatus,
  getResumeWorkflowMode,
} from "@/lib/server/resume-requests";
import {
  buildSecureApiHeaders,
  verifySameOriginRequest,
} from "@/lib/server/security-headers";
import type { ResumeStatusApiResponse } from "@/types/resume-request";

export async function GET(
  request: Request,
): Promise<NextResponse<ResumeStatusApiResponse>> {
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
        route: "/api/resume/status",
        clientIdMinimized: clientIdentifier,
        message: "Rejected cross-origin request to /api/resume/status.",
        metadata: { reason: originCheck.reason ?? "ORIGIN_REJECTED" },
      });
      return NextResponse.json(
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

    if (request.url.length > 1024) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Request URI exceeds maximum length.",
          slaWindowHours: 24,
          deliveryMode,
        },
        {
          status: 400,
          headers: buildSecureApiHeaders(),
        },
      );
    }

    const url = new URL(request.url);
    const requestId = url.searchParams.get("requestId") || "";
    const statusToken =
      request.headers.get("x-resume-status-token") ||
      url.searchParams.get("token") ||
      "";
    const localeParam = url.searchParams.get("locale");
    const locale = localeParam === "ms" ? "ms" : "en";

    const result = getResumeRequestPublicStatus({
      requestId,
      statusToken,
      locale,
      clientIdentifier,
    });

    return NextResponse.json(result.body, {
      status: result.status,
      headers: buildSecureApiHeaders(),
    });
  } catch (error) {
    const safeErr = sanitizeErrorForLog(error);
    logSecurityEvent({
      level: "error",
      event: "unhandled_api_exception",
      route: "/api/resume/status",
      clientIdMinimized: clientIdentifier,
      message: "Unhandled exception caught by /api/resume/status boundary.",
      metadata: safeErr,
    });

    return NextResponse.json(
      {
        ok: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected server error occurred.",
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
