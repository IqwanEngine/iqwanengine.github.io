import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import { POST as postResumeRequestRoute } from "@/app/api/resume/request/route";
import { GET as getResumeStatusRoute } from "@/app/api/resume/status/route";
import { POST as postResumeVerifyRoute } from "@/app/api/resume/verify/route";
import { getSecurityPostureContent } from "@/data/security-posture";
import {
  MAX_COOKIE_LIFETIME_SECONDS,
  buildSecureCookieOptions,
  serializeSecureCookie,
} from "@/lib/server/cookies";
import {
  DEFAULT_DELIVERED_RETENTION_DAYS,
  DEFAULT_EXPIRED_RETENTION_DAYS,
} from "@/lib/server/data-retention";
import {
  getMockDispatchedEmails,
  resetMockEmailProvider,
  setTransactionalEmailAdapter,
} from "@/lib/server/email-provider";
import {
  getCapturedSecurityLogs,
  logSecurityEvent,
  resetSecurityLogs,
} from "@/lib/server/logger";
import {
  MAX_RATE_LIMIT_BUCKETS,
  checkRateLimit,
  getRateLimitBucketCountForTest,
  resetRateLimitStore,
} from "@/lib/server/rate-limit";
import {
  enforceResumeDataRetention,
  getProductionSetupGaps,
  getResumeOutboxRecordsForInspection,
  getResumeRequestRecordForInspection,
  resetResumeRequestStore,
  submitResumeRequest,
  verifyResumeRequest,
} from "@/lib/server/resume-requests";
import { resetResumeStorageAdapter } from "@/lib/server/resume-storage";
import { assertServerOnlyRuntime } from "@/lib/server/runtime-guard";
import {
  SUPABASE_RLS_REQUIREMENTS_SQL,
  auditEnvironmentSecurity,
} from "@/lib/server/secrets";
import {
  buildContentSecurityPolicy,
  generateCspNonce,
  sanitizeCspOrigins,
} from "@/lib/server/security-headers";
import {
  setTurnstileVerifierForTest,
  verifyProviderWebhookSignature,
} from "@/lib/server/verification";
import {
  validateProviderWebhookPayload,
  validateResumeRequestInput,
  validateVerifyRequestInput,
} from "@/lib/validation";
import { config as proxyConfig, proxy } from "@/proxy";

function collectFilesRecursively(
  dirPath: string,
  extensions: string[],
): string[] {
  if (!existsSync(dirPath)) return [];
  const files: string[] = [];
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFilesRecursively(fullPath, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  return files;
}

describe("Step 8 — Security, Privacy & CSP Hardening", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetResumeRequestStore();
    resetMockEmailProvider();
    resetRateLimitStore();
    resetResumeStorageAdapter();
    resetSecurityLogs();
    setTurnstileVerifierForTest(null);
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    setTurnstileVerifierForTest(null);
  });

  describe("1. Nonce-Based Content Security Policy & Next.js 16 Proxy", () => {
    it("generates unpredictable unique base64 nonces per request and forwards CSP + x-nonce headers", () => {
      const req1 = new NextRequest("https://hairuliqwan.my/en");
      const req2 = new NextRequest("https://hairuliqwan.my/ms/security");

      const res1 = proxy(req1);
      const res2 = proxy(req2);

      const csp1 = res1.headers.get("Content-Security-Policy");
      const csp2 = res2.headers.get("Content-Security-Policy");
      expect(csp1).toBeTruthy();
      expect(csp2).toBeTruthy();

      const nonceMatch1 = csp1!.match(/'nonce-([A-Za-z0-9+/_-]+={0,2})'/);
      const nonceMatch2 = csp2!.match(/'nonce-([A-Za-z0-9+/_-]+={0,2})'/);
      expect(nonceMatch1?.[1]).toBeTruthy();
      expect(nonceMatch2?.[1]).toBeTruthy();
      expect(nonceMatch1![1]).not.toBe(nonceMatch2![1]);

      // Verify NextResponse.next({ request: { headers } }) forwards x-nonce and Content-Security-Policy to SSR
      const forwardedNonce = res1.headers.get("x-middleware-request-x-nonce");
      const forwardedCsp = res1.headers.get(
        "x-middleware-request-content-security-policy",
      );
      expect(forwardedNonce).toBe(nonceMatch1![1]);
      expect(forwardedCsp).toBe(csp1);
    });

    it("enforces strict production CSP without bare script-src self and without unsafe-eval", () => {
      const nonce = generateCspNonce();
      const prodCsp = buildContentSecurityPolicy({ nonce, isDev: false });
      const devCsp = buildContentSecurityPolicy({ nonce, isDev: true });

      expect(prodCsp).toContain(
        `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
      );
      expect(prodCsp).not.toContain("'unsafe-eval'");
      expect(prodCsp).not.toMatch(/script-src\s+'self'\s*;/);
      expect(prodCsp).toContain(`style-src 'self' 'nonce-${nonce}'`);
      expect(prodCsp).toContain("object-src 'none'");
      expect(prodCsp).toContain("base-uri 'self'");
      expect(prodCsp).toContain("form-action 'self'");
      expect(prodCsp).toContain("frame-ancestors 'none'");
      expect(prodCsp).toContain("upgrade-insecure-requests");

      // Development mode permits unsafe-eval for React dev stack reconstruction only
      expect(devCsp).toContain("'unsafe-eval'");
      expect(devCsp).not.toContain("upgrade-insecure-requests");
    });

    it("supports CSP_REPORT_ONLY staging mode and rejects wildcard third-party origins", () => {
      process.env.CSP_REPORT_ONLY = "true";
      const req = new NextRequest("https://hairuliqwan.my/en");
      const res = proxy(req);

      expect(res.headers.get("Content-Security-Policy-Report-Only")).toContain(
        "'strict-dynamic'",
      );
      expect(res.headers.get("Content-Security-Policy")).toBeNull();

      expect(() => sanitizeCspOrigins(["https://*.example.com"])).toThrow();
      expect(() => sanitizeCspOrigins(["https:"])).toThrow();
      expect(() => sanitizeCspOrigins(["*"])).toThrow();
      expect(sanitizeCspOrigins(["https://challenges.cloudflare.com"])).toEqual(
        ["https://challenges.cloudflare.com"],
      );
    });

    it("configures Proxy matcher to exclude API routes, _next static assets and router prefetches", () => {
      expect(proxyConfig.matcher).toHaveLength(1);
      const rule = proxyConfig.matcher[0]!;
      expect(rule.source).toContain(
        "!api|_next/static|_next/image|favicon.ico",
      );
      expect(rule.missing).toEqual(
        expect.arrayContaining([
          { type: "header", key: "next-router-prefetch" },
          { type: "header", key: "purpose", value: "prefetch" },
        ]),
      );
    });
  });

  describe("2. Security Headers Configuration", () => {
    it("applies required security headers across Proxy, next.config.ts and API Route Handlers", async () => {
      expect(nextConfig.poweredByHeader).toBe(false);
      expect(typeof nextConfig.headers).toBe("function");

      const headerRules = await nextConfig.headers!();
      const globalRule = headerRules.find((r) => r.source === "/(.*)");
      const apiRule = headerRules.find((r) => r.source === "/api/(.*)");
      expect(globalRule).toBeDefined();
      expect(apiRule).toBeDefined();

      const headerMap = new Map(
        globalRule!.headers.map((h) => [h.key, h.value]),
      );
      expect(headerMap.get("Strict-Transport-Security")).toBe(
        "max-age=31536000",
      );
      expect(headerMap.get("Strict-Transport-Security")).not.toContain(
        "preload",
      );
      expect(headerMap.get("X-Content-Type-Options")).toBe("nosniff");
      expect(headerMap.get("Referrer-Policy")).toBe(
        "strict-origin-when-cross-origin",
      );
      expect(headerMap.get("Permissions-Policy")).toContain("camera=()");
      expect(headerMap.get("Permissions-Policy")).toContain("microphone=()");
      expect(headerMap.get("Permissions-Policy")).toContain("geolocation=()");
      expect(headerMap.get("X-Frame-Options")).toBe("DENY");

      // Verify live Proxy response carries all security headers
      const proxyRes = proxy(new NextRequest("https://hairuliqwan.my/en"));
      expect(proxyRes.headers.get("Strict-Transport-Security")).toBe(
        "max-age=31536000",
      );
      expect(proxyRes.headers.get("X-Content-Type-Options")).toBe("nosniff");
      expect(proxyRes.headers.get("X-Frame-Options")).toBe("DENY");

      // Verify API Route Handler response carries API security headers + no-store
      const apiRes = await getResumeStatusRoute(
        new Request(
          "https://hairuliqwan.my/api/resume/status?requestId=req_1234567890abcdef&locale=en",
          {
            method: "GET",
            headers: {
              "x-resume-status-token": "st_1234567890abcdef12345678",
            },
          },
        ),
      );
      expect(apiRes.headers.get("Cache-Control")).toBe("no-store, max-age=0");
      expect(apiRes.headers.get("X-Content-Type-Options")).toBe("nosniff");
      expect(apiRes.headers.get("X-Frame-Options")).toBe("DENY");
      expect(apiRes.headers.get("Content-Security-Policy")).toBe(
        "default-src 'none'; frame-ancestors 'none'",
      );
      expect(apiRes.headers.get("X-Robots-Tag")).toContain("noindex");
    });
  });

  describe("3. Strict Schema Validation, CSRF/Origin & Webhook Abuse Controls", () => {
    it("rejects unexpected schema keys, prototype pollution keys and wrong field types", () => {
      const unknownField = validateResumeRequestInput({
        name: "Valid Name",
        email: "valid@example.com",
        role: "admin",
      });
      expect(unknownField.valid).toBe(false);
      expect(unknownField.errorReason).toBe("UNEXPECTED_SCHEMA_FIELD");

      const protoPayload = JSON.parse(
        '{"name":"Valid Name","email":"valid@example.com","__proto__":{"polluted":true}}',
      );
      const protoCheck = validateResumeRequestInput(protoPayload);
      expect(protoCheck.valid).toBe(false);
      expect(protoCheck.errorReason).toBe("UNEXPECTED_SCHEMA_FIELD");

      const wrongVerifyKey = validateVerifyRequestInput({
        requestId: "req_1234567890abcdef",
        token: "482910",
        bypass: true,
      });
      expect(wrongVerifyKey.valid).toBe(false);
      expect(wrongVerifyKey.errorReason).toBe("UNEXPECTED_SCHEMA_FIELD");

      const badWebhook = validateProviderWebhookPayload({
        event: "delivered",
        request_id: "req_1234567890abcdef",
        unexpected: "evil",
      });
      expect(badWebhook.valid).toBe(false);
      expect(badWebhook.errorReason).toBe("UNEXPECTED_WEBHOOK_FIELD");
    });

    it("blocks non-JSON Content-Type (415) and cross-site Origin / Sec-Fetch-Site abuse (403)", async () => {
      const formPost = new Request(
        "https://hairuliqwan.my/api/resume/request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: "name=Attacker&email=attacker%40example.com",
        },
      );
      const formRes = await postResumeRequestRoute(formPost);
      expect(formRes.status).toBe(415);

      const crossOriginPost = new Request(
        "https://hairuliqwan.my/api/resume/request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "https://evil-attacker.example",
            "Sec-Fetch-Site": "cross-site",
          },
          body: JSON.stringify({
            name: "Cross Site",
            email: "victim@example.com",
          }),
        },
      );
      const crossOriginRes = await postResumeRequestRoute(crossOriginPost);
      expect(crossOriginRes.status).toBe(403);
      const crossJson = await crossOriginRes.json();
      expect(crossJson.code).toBe("FORBIDDEN_ORIGIN");

      // Also verify /api/resume/verify rejects unsigned/invalid webhook signatures with 401
      const forgedWebhookPost = new Request(
        "https://hairuliqwan.my/api/resume/verify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-provider-webhook-signature": "sha256=" + "0".repeat(64),
          },
          body: JSON.stringify({
            request_id: "req_1234567890abcdef",
            event: "delivered",
          }),
        },
      );
      const forgedWebhookRes = await postResumeVerifyRoute(forgedWebhookPost);
      expect(forgedWebhookRes.status).toBe(401);
    });

    it("fails closed in production when EMAIL_WEBHOOK_SIGNING_SECRET or Turnstile verification fails", async () => {
      (process.env as Record<string, string | undefined>).NODE_ENV =
        "production";
      delete process.env.EMAIL_WEBHOOK_SIGNING_SECRET;

      // Must reject even if signed with the dev mock secret when NODE_ENV === 'production'
      const body = JSON.stringify({
        request_id: "req_1234567890abcdef",
        event: "delivered",
      });
      expect(
        verifyProviderWebhookSignature(body, "sha256=" + "a".repeat(64)),
      ).toBe(false);

      // Configured Turnstile must fail closed when token is missing or verifier rejects
      process.env.TURNSTILE_SECRET_KEY = "turnstile-server-secret-test-key";
      setTurnstileVerifierForTest(async (token) => token === "valid-cf-token");

      const missingTokenRes = await submitResumeRequest({
        rawPayload: {
          name: "Turnstile User",
          email: "turnstile@example.com",
        },
      });
      expect(missingTokenRes.status).toBe(400);
      expect(missingTokenRes.body.code).toBe("BOT_DETECTED");

      const badTokenRes = await submitResumeRequest({
        rawPayload: {
          name: "Turnstile User",
          email: "turnstile@example.com",
          turnstileToken: "forged-token",
        },
      });
      expect(badTokenRes.status).toBe(400);
      expect(badTokenRes.body.code).toBe("BOT_DETECTED");

      const validTokenRes = await submitResumeRequest({
        rawPayload: {
          name: "Turnstile User",
          email: "turnstile@example.com",
          turnstileToken: "valid-cf-token",
        },
      });
      expect(validTokenRes.status).toBe(200);
      expect(validTokenRes.body.ok).toBe(true);
    });
  });

  describe("4. Rate Limiting & Bounded Memory Protection", () => {
    it("rate-limits sensitive endpoints and bounds bucket count against header-spoofing floods", async () => {
      const t0 = Date.parse("2026-11-21T15:00:00.000Z");

      // Exhaust resume_request_client quota (6 requests / 15m)
      for (let i = 0; i < 6; i += 1) {
        const res = await submitResumeRequest({
          rawPayload: {
            name: "Quota User",
            email: `user${i}@example.com`,
          },
          clientIdentifier: "198.51.100.200",
          nowMs: t0 + i * 100,
        });
        expect(res.status).toBe(200);
      }

      const seventh = await submitResumeRequest({
        rawPayload: {
          name: "Quota User",
          email: "user7@example.com",
        },
        clientIdentifier: "198.51.100.200",
        nowMs: t0 + 1000,
      });
      expect(seventh.status).toBe(429);
      expect(seventh.body.code).toBe("RATE_LIMITED");
      expect(seventh.body.retryAfterSeconds).toBeGreaterThan(0);

      // Verify bounded memory protection under 5,200 distinct spoofed clients
      resetRateLimitStore();
      for (let i = 0; i < MAX_RATE_LIMIT_BUCKETS + 200; i += 1) {
        checkRateLimit("resume_status_client", `spoofed-ip-${i}`, t0);
      }
      expect(getRateLimitBucketCountForTest()).toBeLessThanOrEqual(
        MAX_RATE_LIMIT_BUCKETS,
      );
    });
  });

  describe("5. Secure Cookie Configuration", () => {
    it("enforces HttpOnly, Secure, SameSite, __Host- prefix rules and lifetime bounds", () => {
      const prodCookie = serializeSecureCookie("__Host-ie_pref", "en", {
        isProduction: true,
        maxAgeSeconds: 999 * 24 * 60 * 60, // Exceeds 30d cap -> clamped
      });
      expect(prodCookie).toContain("HttpOnly");
      expect(prodCookie).toContain("Secure");
      expect(prodCookie).toContain("SameSite=Lax");
      expect(prodCookie).toContain("Path=/");
      expect(prodCookie).toContain(`Max-Age=${MAX_COOKIE_LIFETIME_SECONDS}`);

      // __Host- cookies must forbid Domain and non-root Path and Secure=false
      expect(() =>
        buildSecureCookieOptions("__Host-bad", {
          secure: true,
          domain: "hairuliqwan.my",
        }),
      ).toThrow();
      expect(() =>
        buildSecureCookieOptions("__Host-bad", {
          secure: true,
          path: "/en",
        }),
      ).toThrow();
      expect(() =>
        buildSecureCookieOptions("__Secure-bad", {
          secure: false,
        }),
      ).toThrow();
      expect(() =>
        buildSecureCookieOptions("cross_cookie", {
          sameSite: "none",
          secure: false,
        }),
      ).toThrow();
    });
  });

  describe("6. Safe Error Handling & Privacy-Conscious Logging", () => {
    it("withholds internal error details/stack traces on unexpected failures and scrubs PII/OTPs from logs", async () => {
      // Force an unexpected synchronous throw inside an adapter method not caught by inner delivery try/catch
      setTransactionalEmailAdapter({
        getMode() {
          throw new Error(
            "FATAL DB crash for user secret@company.com at 203.0.113.99 with Bearer sk_live_secret123 and OTP 482910",
          );
        },
        async sendVerificationEmail() {
          throw new Error("Unreachable");
        },
        async sendExecutiveBriefEmail() {
          throw new Error("Unreachable");
        },
        async sendAdminAlert() {
          throw new Error("Unreachable");
        },
      });

      const req = new Request("https://hairuliqwan.my/api/resume/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Safe Error Tester",
          email: "secret@company.com",
        }),
      });

      const res = await postResumeRequestRoute(req);
      const json = await res.json();

      expect(res.status).toBe(500);
      expect(json.ok).toBe(false);
      expect(json.code).toBe("INTERNAL_SERVER_ERROR");
      const serializedResponse = JSON.stringify(json);
      expect(serializedResponse).not.toContain("sk_live_secret123");
      expect(serializedResponse).not.toContain("secret@company.com");
      expect(serializedResponse).not.toContain("203.0.113.99");
      expect(serializedResponse).not.toContain("482910");

      // Also verify logger scrubbing directly across metadata and free-form strings
      logSecurityEvent({
        level: "warn",
        event: "verification_token_invalid",
        clientIdMinimized: "203.0.113.99", // raw IP accidentally passed -> redacted
        message:
          "Failed OTP 482910 for reviewer@example.com from 203.0.113.99 with Bearer eyJhbGciOiJIUzI1NiJ9",
        metadata: {
          otpCode: "482910",
          email: "reviewer@example.com",
          apiKey: "rk_live_999999",
          attempt: 2,
        },
      });

      const logsText = JSON.stringify(getCapturedSecurityLogs());
      expect(logsText).not.toContain("482910");
      expect(logsText).not.toContain("reviewer@example.com");
      expect(logsText).not.toContain("secret@company.com");
      expect(logsText).not.toContain("203.0.113.99");
      expect(logsText).not.toContain("sk_live_secret123");
      expect(logsText).not.toContain("rk_live_999999");
      expect(logsText).not.toContain("eyJhbGciOiJIUzI1NiJ9");
    });
  });

  describe("7. Data Retention Controls (30-Day Delivered & 7-Day Expired Purge)", () => {
    it("purges SENT records after 30 days and EXPIRED records after 7 days while preserving active requests", async () => {
      const dayMs = 24 * 60 * 60 * 1000;
      const t0 = Date.parse("2026-11-01T00:00:00.000Z");

      // 1. Delivered request (SENT at t0)
      const sentReq = await submitResumeRequest({
        rawPayload: { name: "Delivered User", email: "sent@example.com" },
        nowMs: t0,
      });
      const sentId = sentReq.body.requestId!;
      const sentOtp =
        getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;
      await verifyResumeRequest({
        rawPayload: { requestId: sentId, token: sentOtp },
        nowMs: t0 + 1000,
        simulateProviderDeliveryWebhook: true,
      });
      expect(getResumeRequestRecordForInspection(sentId)?.status).toBe("SENT");

      // 2. Expired unverified request (expires at t0 + 15m)
      const expReq = await submitResumeRequest({
        rawPayload: { name: "Expired User", email: "exp@example.com" },
        nowMs: t0,
      });
      const expId = expReq.body.requestId!;
      await verifyResumeRequest({
        rawPayload: { requestId: expId, token: "000000" },
        nowMs: t0 + 20 * 60 * 1000, // Past 15m TTL -> transitions to EXPIRED
      });
      expect(getResumeRequestRecordForInspection(expId)?.status).toBe(
        "EXPIRED",
      );

      // At +6 days: neither should be purged yet
      const sweepDay6 = enforceResumeDataRetention(t0 + 6 * dayMs);
      expect(sweepDay6.purgedRequestIds).toEqual([]);
      expect(getResumeRequestRecordForInspection(expId)).toBeDefined();
      expect(getResumeRequestRecordForInspection(sentId)).toBeDefined();

      // At +8 days (> 7d expired retention): EXPIRED record + its outbox are purged; SENT remains
      const sweepDay8 = enforceResumeDataRetention(
        t0 + (DEFAULT_EXPIRED_RETENTION_DAYS + 1) * dayMs,
      );
      expect(sweepDay8.purgedExpiredCount).toBe(1);
      expect(getResumeRequestRecordForInspection(expId)).toBeUndefined();
      expect(getResumeOutboxRecordsForInspection(expId)).toEqual([]);
      expect(getResumeRequestRecordForInspection(sentId)).toBeDefined();

      // Create a fresh active request at +29 days
      const activeReq = await submitResumeRequest({
        rawPayload: { name: "Recent User", email: "recent@example.com" },
        nowMs: t0 + 29 * dayMs,
      });
      const activeId = activeReq.body.requestId!;

      // At +31 days (> 30d delivered retention): SENT record + its outbox are purged; recent active remains
      const sweepDay31 = enforceResumeDataRetention(
        t0 + (DEFAULT_DELIVERED_RETENTION_DAYS + 1) * dayMs,
      );
      expect(sweepDay31.purgedSentCount).toBe(1);
      expect(getResumeRequestRecordForInspection(sentId)).toBeUndefined();
      expect(getResumeOutboxRecordsForInspection(sentId)).toEqual([]);
      expect(getResumeRequestRecordForInspection(activeId)).toBeDefined();
    });
  });

  describe("8. Secret Management, Client Bundle Hygiene & Honest Security Claims", () => {
    it("flags forbidden NEXT_PUBLIC_* secret variables, enforces server-only runtime guards, and documents Supabase RLS without false claims", () => {
      const badEnvAudit = auditEnvironmentSecurity({
        NODE_ENV: "production",
        NEXT_PUBLIC_SITE_URL: "https://hairuliqwan.my",
        NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY: "eyJ-leaked-service-role",
        NEXT_PUBLIC_EMAIL_API_KEY: "re_leaked",
      });
      expect(badEnvAudit.safeForClientBundle).toBe(false);
      expect(
        badEnvAudit.findings.filter(
          (f) => f.code === "FORBIDDEN_PUBLIC_SECRET_VAR",
        ),
      ).toHaveLength(2);

      const currentAudit = auditEnvironmentSecurity(process.env);
      expect(currentAudit.safeForClientBundle).toBe(true);
      expect(currentAudit.supabaseRlsStatus).toBe("NOT_CONFIGURED_LOCAL_MOCK");
      expect(SUPABASE_RLS_REQUIREMENTS_SQL).toContain(
        "ENABLE ROW LEVEL SECURITY",
      );

      // Simulate accidental browser execution of server-only guard
      const globalAny = globalThis as Record<string, unknown>;
      const prevWindow = globalAny.window;
      const prevDocument = globalAny.document;
      try {
        globalAny.window = {};
        globalAny.document = {};
        expect(() => assertServerOnlyRuntime("test-server-module")).toThrow(
          /Security boundary violation/,
        );
      } finally {
        if (prevWindow === undefined) delete globalAny.window;
        else globalAny.window = prevWindow;
        if (prevDocument === undefined) delete globalAny.document;
        else globalAny.document = prevDocument;
      }

      // Verify setup gaps explicitly record Supabase RLS as unconfigured/pending live test
      const gaps = getProductionSetupGaps();
      const rlsGap = gaps.find((g) => g.id === "supabase-rls-and-bucket-acl");
      expect(rlsGap).toBeDefined();
      expect(rlsGap!.configured).toBe(false);
    });

    it("ensures zero server secrets or server-only modules appear in client source files or built .next/static bundles", () => {
      const gitignore = readFileSync(join(process.cwd(), ".gitignore"), "utf8");
      expect(gitignore).toContain(".env");
      expect(gitignore).toContain("!.env.example");
      expect(gitignore).toContain("/private-assets/");

      const forbiddenInClient = [
        "SUPABASE_SERVICE_ROLE_KEY",
        "RESUME_EMAIL_PROVIDER_API_KEY",
        "RESUME_VERIFICATION_SECRET",
        "TURNSTILE_SECRET_KEY",
        "EMAIL_WEBHOOK_SIGNING_SECRET",
        "RATE_LIMIT_REDIS_TOKEN",
        "iqwanengine-v4-dev-mock-verification-secret-do-not-use-in-prod",
      ];

      // Check all 'use client' source files
      const srcFiles = collectFilesRecursively(join(process.cwd(), "src"), [
        ".ts",
        ".tsx",
      ]);
      for (const filePath of srcFiles) {
        const content = readFileSync(filePath, "utf8");
        const isClientComponent =
          content.startsWith("'use client'") ||
          content.startsWith('"use client"');
        if (!isClientComponent) continue;

        expect(content).not.toContain("@/lib/server/");
        for (const marker of forbiddenInClient) {
          expect(content).not.toContain(marker);
        }
      }

      // If production build artifacts exist in .next/static, scan every JS chunk as well
      const nextStaticDir = join(process.cwd(), ".next", "static");
      if (existsSync(nextStaticDir)) {
        const clientChunks = collectFilesRecursively(nextStaticDir, [".js"]);
        for (const chunkPath of clientChunks) {
          const chunkText = readFileSync(chunkPath, "utf8");
          for (const marker of forbiddenInClient) {
            expect(chunkText).not.toContain(marker);
          }
        }
      }
    });

    it("maintains EN/BM parity on SecurityOverview and excludes forbidden V4 Section 8.6 marketing claims", () => {
      const en = getSecurityPostureContent("en");
      const ms = getSecurityPostureContent("ms");

      expect(en.pillars).toHaveLength(4);
      expect(ms.pillars).toHaveLength(4);
      expect(en.headersSection.rows).toHaveLength(
        ms.headersSection.rows.length,
      );
      expect(en.verificationMatrix.rows).toHaveLength(
        ms.verificationMatrix.rows.length,
      );

      // Explicitly clarifies frontend matching is not a WAF and Supabase RLS is pending live provisioning
      expect(en.boundaryNoticeBody).toMatch(/not a Web Application Firewall/i);
      expect(ms.boundaryNoticeBody).toMatch(/bukan Web Application Firewall/i);
      expect(en.supabaseRlsSection.honestyBanner).toMatch(
        /NOT claimed active/i,
      );
      expect(ms.supabaseRlsSection.honestyBanner).toMatch(
        /TIDAK didakwa aktif/i,
      );

      const combinedCopy = JSON.stringify({ en, ms });
      expect(combinedCopy).not.toMatch(/100%\s*secure/i);
      expect(combinedCopy).not.toMatch(/\bunhackable\b/i);
      expect(combinedCopy).not.toMatch(/\bzero vulnerabilities\b/i);
      expect(combinedCopy).not.toMatch(/\bbank-grade security\b/i);
      expect(combinedCopy).not.toMatch(/\bzero downtime\b/i);
      expect(combinedCopy).not.toMatch(/\bA\+\s*security rating\b/i);
    });
  });
});
