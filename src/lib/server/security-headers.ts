import { siteConfig } from "../../data/site-config";
import { assertServerOnlyRuntime } from "./runtime-guard";

assertServerOnlyRuntime("security-headers");

export interface CspBuildOptions {
  nonce: string;
  isDev?: boolean;
  extraScriptOrigins?: string[];
  extraConnectOrigins?: string[];
  extraStyleOrigins?: string[];
  extraImgOrigins?: string[];
  extraFontOrigins?: string[];
  extraFrameOrigins?: string[];
}

const STRICT_ORIGIN_PATTERN = /^https:\/\/[a-z0-9.-]+(?::\d{1,5})?$/i;

/**
 * Validates third-party CSP origins strictly (Portfolio v4 Section 8.2).
 * Rejects wildcard `*`, bare scheme sources (`https:`, `http:`), paths, or malformed origins.
 */
export function sanitizeCspOrigins(origins?: string[]): string[] {
  if (!origins || origins.length === 0) {
    return [];
  }

  const validated: string[] = [];
  for (const raw of origins) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (
      trimmed.includes("*") ||
      trimmed === "https:" ||
      trimmed === "http:" ||
      !STRICT_ORIGIN_PATTERN.test(trimmed)
    ) {
      throw new Error(
        `Invalid or overly broad CSP origin "${trimmed}". Only exact https:// origins without wildcards are permitted.`,
      );
    }
    if (!validated.includes(trimmed)) {
      validated.push(trimmed);
    }
  }
  return validated;
}

/**
 * Generates a fresh, unpredictable cryptographic nonce per HTTP request.
 * Compatible with Next.js 16 Proxy (`crypto.getRandomValues` / `crypto.randomUUID`).
 */
export function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export function isCspReportOnlyEnabled(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return env.CSP_REPORT_ONLY?.trim().toLowerCase() === "true";
}

export function getCspHeaderName(
  env: NodeJS.ProcessEnv = process.env,
): "Content-Security-Policy" | "Content-Security-Policy-Report-Only" {
  return isCspReportOnlyEnabled(env)
    ? "Content-Security-Policy-Report-Only"
    : "Content-Security-Policy";
}

/**
 * Builds a Next.js 16 App Router compatible nonce-based Content Security Policy.
 * - Never emits bare `script-src 'self'` (which breaks Next.js inline hydration payloads).
 * - Excludes `'unsafe-eval'` in production (`isDev === false`).
 * - Applies `'nonce-${nonce}'` and `'strict-dynamic'` to `script-src`.
 */
export function buildContentSecurityPolicy(options: CspBuildOptions): string {
  const { nonce, isDev = process.env.NODE_ENV === "development" } = options;
  const cleanNonce = nonce.trim();

  if (!cleanNonce || !/^[A-Za-z0-9+/_-]+={0,2}$/.test(cleanNonce)) {
    throw new Error("CSP nonce must be a non-empty base64/base64url token.");
  }

  const scriptOrigins = sanitizeCspOrigins(options.extraScriptOrigins);
  const connectOrigins = sanitizeCspOrigins(options.extraConnectOrigins);
  const styleOrigins = sanitizeCspOrigins(options.extraStyleOrigins);
  const imgOrigins = sanitizeCspOrigins(options.extraImgOrigins);
  const fontOrigins = sanitizeCspOrigins(options.extraFontOrigins);
  const frameOrigins = sanitizeCspOrigins(options.extraFrameOrigins);

  const scriptParts = [
    "'self'",
    `'nonce-${cleanNonce}'`,
    "'strict-dynamic'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...scriptOrigins,
  ];

  const styleParts = [
    "'self'",
    isDev ? "'unsafe-inline'" : `'nonce-${cleanNonce}'`,
    ...styleOrigins,
  ];

  const imgParts = ["'self'", "data:", "blob:", ...imgOrigins];
  const fontParts = ["'self'", ...fontOrigins];
  const connectParts = ["'self'", ...connectOrigins];
  const frameParts = frameOrigins.length > 0 ? frameOrigins : ["'none'"];

  const directives = [
    "default-src 'self'",
    `script-src ${scriptParts.join(" ")}`,
    `style-src ${styleParts.join(" ")}`,
    `img-src ${imgParts.join(" ")}`,
    `font-src ${fontParts.join(" ")}`,
    `connect-src ${connectParts.join(" ")}`,
    ...(frameOrigins.length > 0 ? [`frame-src ${frameParts.join(" ")}`] : []),
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(!isDev ? ["upgrade-insecure-requests"] : []),
  ];

  return directives.join("; ");
}

/**
 * Standard response security headers (Portfolio v4 Section 8.2).
 * Note: HSTS intentionally uses `max-age=31536000` without `includeSubDomains` or `preload`
 * until the domain owner confirms HTTPS readiness across all subdomains.
 */
export const COMMON_SECURITY_HEADERS: ReadonlyArray<{
  key: string;
  value: string;
}> = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

export const API_SECURITY_HEADERS: ReadonlyArray<{
  key: string;
  value: string;
}> = [
  ...COMMON_SECURITY_HEADERS,
  { key: "Cache-Control", value: "no-store, max-age=0" },
  {
    key: "Content-Security-Policy",
    value: "default-src 'none'; frame-ancestors 'none'",
  },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
];

export function buildSecureApiHeaders(
  extraHeaders?: Record<string, string>,
): Record<string, string> {
  const merged: Record<string, string> = {};
  for (const header of API_SECURITY_HEADERS) {
    merged[header.key] = header.value;
  }
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      merged[key] = value;
    }
  }
  return merged;
}

export function hasJsonContentType(request: Request): boolean {
  const contentType = request.headers.get("content-type");
  if (!contentType) return false;
  return contentType.trim().toLowerCase().startsWith("application/json");
}

export interface OriginCheckResult {
  allowed: boolean;
  reason?:
    "CROSS_SITE_FETCH_METADATA" | "INVALID_ORIGIN_HEADER" | "ORIGIN_MISMATCH";
}

/**
 * Verifies Fetch Metadata (`Sec-Fetch-Site`) and `Origin` headers on state-changing
 * browser API requests to prevent cross-site request abuse.
 */
export function verifySameOriginRequest(request: Request): OriginCheckResult {
  const secFetchSite = request.headers
    .get("sec-fetch-site")
    ?.trim()
    .toLowerCase();
  if (secFetchSite && secFetchSite === "cross-site") {
    return {
      allowed: false,
      reason: "CROSS_SITE_FETCH_METADATA",
    };
  }

  const originHeader = request.headers.get("origin")?.trim();
  if (!originHeader) {
    // Non-browser clients or same-origin GETs may omit Origin; Sec-Fetch-Site + JSON Content-Type guard browser POSTs.
    return { allowed: true };
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return {
      allowed: false,
      reason: "INVALID_ORIGIN_HEADER",
    };
  }

  const allowedOrigins = new Set<string>();
  try {
    allowedOrigins.add(new URL(request.url).origin);
  } catch {
    // Ignore malformed request URL fallback
  }

  try {
    allowedOrigins.add(new URL(siteConfig.siteUrl).origin);
  } catch {
    // Ignore malformed siteUrl fallback
  }

  const hostHeader =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();
  if (hostHeader) {
    allowedOrigins.add(`https://${hostHeader}`);
    allowedOrigins.add(`http://${hostHeader}`);
  }

  if (!allowedOrigins.has(parsedOrigin.origin)) {
    return {
      allowed: false,
      reason: "ORIGIN_MISMATCH",
    };
  }

  return { allowed: true };
}
