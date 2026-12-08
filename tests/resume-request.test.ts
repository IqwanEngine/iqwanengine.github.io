import { createHmac } from "node:crypto";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { POST as postResumeRequestRoute } from "@/app/api/resume/request/route";
import { GET as getResumeStatusRoute } from "@/app/api/resume/status/route";
import { POST as postResumeVerifyRoute } from "@/app/api/resume/verify/route";
import { getMessages } from "@/data/messages";
import {
  getMockAdminAlerts,
  getMockDispatchedEmails,
  resetMockEmailProvider,
  setMockEmailProviderBehavior,
} from "@/lib/server/email-provider";
import { resetRateLimitStore } from "@/lib/server/rate-limit";
import {
  DEFAULT_VERIFICATION_TTL_MS,
  SLA_DELIVERY_WINDOW_MS,
} from "@/lib/server/verification";
import {
  evaluateSlaAtRiskRequests,
  getProductionSetupGaps,
  getResumeOutboxRecordsForInspection,
  getResumeRequestRecordForInspection,
  handleProviderDeliveryEvent,
  resetResumeRequestStore,
  retryFailedResumeDeliveries,
  setMockPersistenceFailure,
  submitResumeRequest,
  verifyResumeRequest,
} from "@/lib/server/resume-requests";
import {
  resetResumeStorageAdapter,
  setMockResumeStorageFailure,
} from "@/lib/server/resume-storage";

function findPdfFilesRecursively(dirPath: string): string[] {
  if (!existsSync(dirPath)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...findPdfFilesRecursively(fullPath));
    } else if (entry.name.toLowerCase().endsWith(".pdf")) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Step 7 — Executive Brief / Resume Request & Delivery Workflow", () => {
  beforeEach(() => {
    resetResumeRequestStore();
    resetMockEmailProvider();
    resetRateLimitStore();
    resetResumeStorageAdapter();
  });

  it("uses the exact approved V4 Section 4.7 public modal copy in English and Bahasa Melayu", () => {
    const en = getMessages("en").executiveBriefModal;
    const ms = getMessages("ms").executiveBriefModal;

    expect(en.title).toBe("Request the Executive Brief");
    expect(en.description).toBe(
      "Enter your name and email address. Verify your email to receive the PDF. Your Executive Brief will be sent to your verified email address within 24 hours.",
    );
    expect(en.fullNameLabel).toBe("Full name");
    expect(en.emailLabel).toBe("Email address");
    expect(en.submitButton).toBe("CONTINUE");
    expect(en.states.success).toBe(
      "Request received. Please check your email to verify the address. Once verified, your Executive Brief will be sent within 24 hours.",
    );

    expect(ms.title).toBe("Dapatkan Profil Eksekutif");
    expect(ms.description).toBe(
      "Masukkan nama dan alamat emel anda. Sahkan emel untuk menerima PDF. Profil Eksekutif akan dihantar ke alamat emel yang disahkan dalam tempoh 24 jam.",
    );
    expect(ms.fullNameLabel).toBe("Nama penuh");
    expect(ms.emailLabel).toBe("Alamat emel");
    expect(ms.submitButton).toBe("TERUSKAN");
    expect(ms.states.success).toBe(
      "Permintaan diterima. Sila semak emel untuk mengesahkan alamat anda. Selepas pengesahan, Profil Eksekutif akan dihantar dalam tempoh 24 jam.",
    );
  });

  it("never exposes any PDF file inside the public static directory", () => {
    const publicDir = join(process.cwd(), "public");
    const publicPdfs = findPdfFilesRecursively(publicDir);
    expect(publicPdfs).toEqual([]);
  });

  it("validates input server-side, blocks honeypot/oversized payloads, and fails safely if persistence fails", async () => {
    const invalidResult = await submitResumeRequest({
      rawPayload: { name: "A", email: "not-an-email", locale: "en" },
    });
    expect(invalidResult.status).toBe(400);
    expect(invalidResult.body.ok).toBe(false);
    expect(invalidResult.body.code).toBe("VALIDATION_ERROR");
    expect(invalidResult.body.fieldErrors?.name).toBeDefined();
    expect(invalidResult.body.fieldErrors?.email).toBeDefined();

    const honeypotResult = await submitResumeRequest({
      rawPayload: {
        name: "Bot User",
        email: "bot@example.com",
        honeypot: "https://spam.example",
      },
    });
    expect(honeypotResult.status).toBe(400);
    expect(honeypotResult.body.code).toBe("BOT_DETECTED");
    expect(getMockDispatchedEmails()).toHaveLength(0);

    const oversizedResult = await submitResumeRequest({
      rawPayload: { name: "Valid Name", email: "valid@example.com" },
      rawBodyByteLength: 8192,
    });
    expect(oversizedResult.status).toBe(400);
    expect(oversizedResult.body.ok).toBe(false);

    // Persistence failure must return an error and never claim request was received
    setMockPersistenceFailure(true);
    const persistenceErrorResult = await submitResumeRequest({
      rawPayload: { name: "Hairul Reviewer", email: "reviewer@example.com" },
    });
    expect(persistenceErrorResult.status).toBe(503);
    expect(persistenceErrorResult.body.ok).toBe(false);
    expect(persistenceErrorResult.body.code).toBe("PERSISTENCE_ERROR");
    expect(getMockDispatchedEmails()).toHaveLength(0);
  });

  it("hashes OTP at rest, minimizes client IP identifiers, and completes successful mock verification and PDF delivery", async () => {
    const t0 = Date.parse("2026-11-21T08:00:00.000Z");
    const reqResult = await submitResumeRequest({
      rawPayload: {
        name: "  Dato   Reviewer  ",
        email: "  Reviewer@Company.COM ",
        locale: "en",
      },
      clientIdentifier: "203.0.113.42",
      nowMs: t0,
    });

    expect(reqResult.status).toBe(200);
    expect(reqResult.body.ok).toBe(true);
    expect(reqResult.body.code).toBe("VERIFICATION_SENT");
    expect(reqResult.body.requestId).toBeDefined();
    expect(reqResult.body.statusToken).toBeDefined();

    const requestId = reqResult.body.requestId!;
    const statusToken = reqResult.body.statusToken!;
    const dispatchedVerif = getMockDispatchedEmails()[0]!;
    expect(dispatchedVerif).toBeDefined();
    expect(dispatchedVerif.kind).toBe("verification");
    expect(dispatchedVerif.toEmail).toBe("reviewer@company.com");

    const otpCode = dispatchedVerif.mockOtpForTestInspectionOnly!;
    expect(otpCode).toMatch(/^\d{6}$/);

    // Verify stored record has hashed OTP (never plaintext) and minimized client identifier (never raw IP)
    const storedBeforeVerify = getResumeRequestRecordForInspection(requestId)!;
    expect(storedBeforeVerify.name).toBe("Dato Reviewer");
    expect(storedBeforeVerify.email_normalized).toBe("reviewer@company.com");
    expect(storedBeforeVerify.status).toBe("PENDING_VERIFICATION");
    expect(storedBeforeVerify.verification_hash).not.toBe(otpCode);
    expect(storedBeforeVerify.verification_hash).toMatch(/^[a-f0-9]{64}$/);
    expect(storedBeforeVerify.client_id_minimized).toMatch(
      /^anon_[a-f0-9]{16}$/,
    );
    expect(storedBeforeVerify.client_id_minimized).not.toContain(
      "203.0.113.42",
    );

    // Verify OTP -> transitions PENDING_VERIFICATION -> VERIFIED -> QUEUED
    const tVerify = t0 + 2 * 60 * 1000;
    const verifyResult = await verifyResumeRequest({
      rawPayload: { requestId, token: otpCode, locale: "en" },
      clientIdentifier: "203.0.113.42",
      nowMs: tVerify,
    });

    expect(verifyResult.status).toBe(200);
    expect(verifyResult.body.ok).toBe(true);
    expect(verifyResult.body.code).toBe("VERIFIED_AND_QUEUED");
    expect(verifyResult.body.status).toBe("QUEUED");

    const dispatchedEmails = getMockDispatchedEmails();
    expect(dispatchedEmails).toHaveLength(2);
    const pdfEmail = dispatchedEmails[1]!;
    expect(pdfEmail.kind).toBe("executive_brief");
    expect(pdfEmail.toEmail).toBe("reviewer@company.com");
    expect(pdfEmail.attachmentFilename).toBe(
      "Hairul-Iqwan-Executive-Brief.pdf",
    );
    expect(pdfEmail.attachmentBytes).toBeGreaterThan(50);

    // Admin notification sent on verification
    const alerts = getMockAdminAlerts();
    expect(alerts.some((a) => a.reason === "REQUEST_VERIFIED")).toBe(true);

    // Provider delivery webhook transitions QUEUED -> SENT
    const tDelivered = tVerify + 15 * 1000;
    const webhookOutcome = await handleProviderDeliveryEvent(
      {
        request_id: requestId,
        provider_message_id: pdfEmail.providerMessageId,
        event: "delivered",
        timestamp: new Date(tDelivered).toISOString(),
      },
      tDelivered,
    );
    expect(webhookOutcome.handled).toBe(true);
    expect(webhookOutcome.status).toBe("SENT");

    const storedAfterDelivery = getResumeRequestRecordForInspection(requestId)!;
    expect(storedAfterDelivery.status).toBe("SENT");
    expect(storedAfterDelivery.verification_hash).toBe("CONSUMED");
    expect(storedAfterDelivery.verified_at).toBe(
      new Date(tVerify).toISOString(),
    );
    expect(storedAfterDelivery.sent_at).toBe(
      new Date(tDelivered).toISOString(),
    );
    expect(storedAfterDelivery.transitions.map((t) => t.to_status)).toEqual([
      "PENDING_VERIFICATION",
      "VERIFIED",
      "QUEUED",
      "SENT",
    ]);

    // Check public status endpoint using short-lived status token
    const statusRouteReq = new Request(
      `https://example.com/api/resume/status?requestId=${encodeURIComponent(requestId)}&locale=en`,
      {
        method: "GET",
        headers: { "x-resume-status-token": statusToken },
      },
    );
    const statusRouteRes = await getResumeStatusRoute(statusRouteReq);
    const statusJson = await statusRouteRes.json();
    expect(statusRouteRes.status).toBe(200);
    expect(statusJson.ok).toBe(true);
    expect(statusJson.status).toBe("SENT");
  });

  it("enforces OTP expiry (EXPIRED) when verification is attempted after the TTL window", async () => {
    const t0 = Date.parse("2026-11-21T09:00:00.000Z");
    const reqResult = await submitResumeRequest({
      rawPayload: { name: "Expired Tester", email: "expired@example.com" },
      nowMs: t0,
    });
    const requestId = reqResult.body.requestId!;
    const otpCode = getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;

    const tExpired = t0 + DEFAULT_VERIFICATION_TTL_MS + 1000;
    const verifyResult = await verifyResumeRequest({
      rawPayload: { requestId, token: otpCode },
      nowMs: tExpired,
    });

    expect(verifyResult.status).toBe(410);
    expect(verifyResult.body.ok).toBe(false);
    expect(verifyResult.body.code).toBe("TOKEN_EXPIRED");
    expect(verifyResult.body.status).toBe("EXPIRED");

    const record = getResumeRequestRecordForInspection(requestId)!;
    expect(record.status).toBe("EXPIRED");
    expect(record.verification_hash).toBe("CONSUMED");
    expect(getMockDispatchedEmails()).toHaveLength(1); // No PDF sent
  });

  it("rejects invalid tokens and locks/expires the token after maximum failed verification attempts", async () => {
    const t0 = Date.parse("2026-11-21T10:00:00.000Z");
    const reqResult = await submitResumeRequest({
      rawPayload: {
        name: "Invalid Token Tester",
        email: "invalid@example.com",
      },
      nowMs: t0,
    });
    const requestId = reqResult.body.requestId!;

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      const badAttempt = await verifyResumeRequest({
        rawPayload: { requestId, token: "000000" },
        nowMs: t0 + attempt * 1000,
      });
      expect(badAttempt.status).toBe(400);
      expect(badAttempt.body.code).toBe("INVALID_TOKEN");
    }

    // 5th invalid attempt reaches MAX_VERIFICATION_ATTEMPTS -> transitions to EXPIRED
    const fifthAttempt = await verifyResumeRequest({
      rawPayload: { requestId, token: "000000" },
      nowMs: t0 + 5000,
    });
    expect(fifthAttempt.status).toBe(429);
    expect(fifthAttempt.body.code).toBe("MAX_ATTEMPTS_EXCEEDED");
    expect(fifthAttempt.body.status).toBe("EXPIRED");
  });

  it("supports OTP resend by rotating the single-use hash, invalidating the previous code, and enforcing resend limits", async () => {
    const t0 = Date.parse("2026-11-21T11:00:00.000Z");
    const initialReq = await submitResumeRequest({
      rawPayload: { name: "Resend Tester", email: "resend@example.com" },
      nowMs: t0,
    });
    const requestId = initialReq.body.requestId!;
    const firstOtp =
      getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;

    const tResend = t0 + 60 * 1000;
    const resendReq = await submitResumeRequest({
      rawPayload: {
        name: "Resend Tester",
        email: "resend@example.com",
        resendRequestId: requestId,
      },
      nowMs: tResend,
    });

    expect(resendReq.status).toBe(200);
    expect(resendReq.body.code).toBe("RESEND_SENT");
    expect(resendReq.body.requestId).toBe(requestId);

    const secondOtp =
      getMockDispatchedEmails()[1]!.mockOtpForTestInspectionOnly!;
    expect(secondOtp).toMatch(/^\d{6}$/);

    // If the two generated codes differ, the first code must be rejected
    if (firstOtp !== secondOtp) {
      const oldOtpTry = await verifyResumeRequest({
        rawPayload: { requestId, token: firstOtp },
        nowMs: tResend + 5000,
      });
      expect(oldOtpTry.status).toBe(400);
      expect(oldOtpTry.body.code).toBe("INVALID_TOKEN");
    }

    // Verifying with the latest resent code succeeds
    const validTry = await verifyResumeRequest({
      rawPayload: { requestId, token: secondOtp },
      nowMs: tResend + 10000,
    });
    expect(validTry.status).toBe(200);
    expect(validTry.body.ok).toBe(true);
    expect(validTry.body.status).toBe("QUEUED");
  });

  it("prevents duplicate requests and duplicate PDF deliveries idempotently", async () => {
    const t0 = Date.parse("2026-11-21T12:00:00.000Z");
    const req1 = await submitResumeRequest({
      rawPayload: { name: "Dup Tester", email: "dup@example.com" },
      nowMs: t0,
    });
    const requestId = req1.body.requestId!;
    const otpCode = getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;

    const verify1 = await verifyResumeRequest({
      rawPayload: { requestId, token: otpCode },
      nowMs: t0 + 10000,
      simulateProviderDeliveryWebhook: true,
    });
    expect(verify1.status).toBe(200);
    expect(verify1.body.status).toBe("SENT");
    expect(
      getMockDispatchedEmails().filter((e) => e.kind === "executive_brief"),
    ).toHaveLength(1);

    // Calling verify a second time on an already verified/sent request is idempotent
    const verify2 = await verifyResumeRequest({
      rawPayload: { requestId, token: otpCode },
      nowMs: t0 + 20000,
    });
    expect(verify2.status).toBe(200);
    expect(verify2.body.code).toBe("ALREADY_VERIFIED_IDEMPOTENT");
    expect(
      getMockDispatchedEmails().filter((e) => e.kind === "executive_brief"),
    ).toHaveLength(1);

    // Submitting a duplicate request for the same verified email within 24h returns generic success without sending another email
    const dupReq = await submitResumeRequest({
      rawPayload: { name: "Dup Tester", email: "DUP@example.com" },
      nowMs: t0 + 30000,
    });
    expect(dupReq.status).toBe(200);
    expect(dupReq.body.ok).toBe(true);
    expect(dupReq.body.code).toBe("DUPLICATE_REQUEST_HANDLED");
    expect(dupReq.body.requestId).toBe(requestId);
    expect(getMockDispatchedEmails()).toHaveLength(2); // Still only 1 verif + 1 PDF total
  });

  it("handles provider failure, schedules bounded retries (FAILED_RETRYABLE), recovers on retry, or escalates to MANUAL_FOLLOW_UP with admin alerts", async () => {
    const t0 = Date.parse("2026-11-21T13:00:00.000Z");

    // Scenario A: Transient failure on attempt 1 -> recovery on attempt 2
    const reqA = await submitResumeRequest({
      rawPayload: { name: "Retry Recover", email: "recover@example.com" },
      nowMs: t0,
    });
    const requestIdA = reqA.body.requestId!;
    const otpA = getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;

    setMockEmailProviderBehavior({
      failExecutiveBriefDelivery: true,
      failureMessage: "Provider 503 Gateway Timeout",
    });

    const verifyFail1 = await verifyResumeRequest({
      rawPayload: { requestId: requestIdA, token: otpA },
      nowMs: t0 + 10000,
    });
    expect(verifyFail1.status).toBe(202);
    expect(verifyFail1.body.code).toBe("DELIVERY_RETRY_SCHEDULED");
    expect(verifyFail1.body.status).toBe("FAILED_RETRYABLE");

    const recordAfterFail1 = getResumeRequestRecordForInspection(requestIdA)!;
    expect(recordAfterFail1.delivery_attempts).toBe(1);
    expect(recordAfterFail1.next_retry_at).not.toBeNull();
    expect(
      getMockAdminAlerts().some(
        (a) =>
          a.request_id === requestIdA &&
          a.reason === "DELIVERY_FAILED_RETRYABLE",
      ),
    ).toBe(true);

    // Provider recovers before next scheduled retry window (5 minutes)
    setMockEmailProviderBehavior({ failExecutiveBriefDelivery: false });
    const tRetry1 = t0 + 6 * 60 * 1000;
    const retrySummary = await retryFailedResumeDeliveries({
      nowMs: tRetry1,
      simulateProviderDeliveryWebhook: true,
    });
    expect(retrySummary.processedCount).toBe(1);
    expect(retrySummary.succeededIds).toContain(requestIdA);

    const recordRecovered = getResumeRequestRecordForInspection(requestIdA)!;
    expect(recordRecovered.status).toBe("SENT");
    expect(recordRecovered.delivery_attempts).toBe(2);

    // Scenario B: Persistent failure across all 3 bounded attempts -> MANUAL_FOLLOW_UP + CRITICAL admin alert
    const reqB = await submitResumeRequest({
      rawPayload: { name: "Persistent Fail", email: "escalate@example.com" },
      nowMs: t0 + 10 * 60 * 1000,
    });
    const requestIdB = reqB.body.requestId!;
    const otpB = getMockDispatchedEmails().find(
      (e) => e.requestId === requestIdB,
    )!.mockOtpForTestInspectionOnly!;

    setMockResumeStorageFailure("Private storage bucket unreachable");

    // Attempt 1 (on verify)
    await verifyResumeRequest({
      rawPayload: { requestId: requestIdB, token: otpB },
      nowMs: t0 + 11 * 60 * 1000,
    });
    expect(getResumeRequestRecordForInspection(requestIdB)!.status).toBe(
      "FAILED_RETRYABLE",
    );

    // Attempt 2 (retry worker at +20m)
    await retryFailedResumeDeliveries({ nowMs: t0 + 25 * 60 * 1000 });
    expect(getResumeRequestRecordForInspection(requestIdB)!.status).toBe(
      "FAILED_RETRYABLE",
    );

    // Attempt 3 (retry worker at +60m -> exhausts max_delivery_attempts = 3)
    const finalRetry = await retryFailedResumeDeliveries({
      nowMs: t0 + 95 * 60 * 1000,
    });
    expect(finalRetry.escalatedIds).toContain(requestIdB);

    const escalatedRecord = getResumeRequestRecordForInspection(requestIdB)!;
    expect(escalatedRecord.status).toBe("MANUAL_FOLLOW_UP");
    expect(escalatedRecord.delivery_attempts).toBe(3);

    const outboxRecordsB = getResumeOutboxRecordsForInspection(requestIdB);
    const pdfOutboxB = outboxRecordsB.find(
      (o) => o.job_type === "SEND_EXECUTIVE_BRIEF_PDF",
    )!;
    expect(pdfOutboxB.status).toBe("DEAD_LETTER");

    const criticalAlerts = getMockAdminAlerts().filter(
      (a) =>
        a.request_id === requestIdB &&
        a.reason === "DELIVERY_ESCALATED_MANUAL_FOLLOW_UP" &&
        a.severity === "CRITICAL",
    );
    expect(criticalAlerts).toHaveLength(1);
  });

  it("triggers owner/admin alerts when the 24-hour delivery SLA is at risk or a signed provider bounce webhook arrives", async () => {
    const t0 = Date.parse("2026-11-21T14:00:00.000Z");
    const req = await submitResumeRequest({
      rawPayload: { name: "SLA Watcher", email: "sla@example.com" },
      nowMs: t0,
    });
    const requestId = req.body.requestId!;
    const otp = getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;

    await verifyResumeRequest({
      rawPayload: { requestId, token: otp },
      nowMs: t0 + 1000,
    });
    expect(getResumeRequestRecordForInspection(requestId)!.status).toBe(
      "QUEUED",
    );

    // Advance clock to 21 hours after verification (within 4h of 24h SLA deadline)
    const t21Hours = t0 + 1000 + SLA_DELIVERY_WINDOW_MS - 3 * 60 * 60 * 1000;
    const atRiskIds = await evaluateSlaAtRiskRequests(t21Hours);
    expect(atRiskIds).toContain(requestId);

    const recordAfterSlaCheck = getResumeRequestRecordForInspection(requestId)!;
    expect(recordAfterSlaCheck.status).toBe("MANUAL_FOLLOW_UP");
    expect(
      getMockAdminAlerts().some(
        (a) =>
          a.request_id === requestId &&
          a.reason === "SLA_24H_AT_RISK" &&
          a.severity === "CRITICAL",
      ),
    ).toBe(true);
  });

  it("executes Route Handlers (/api/resume/request, /api/resume/verify, and signed provider webhook) end-to-end", async () => {
    const postReq = new Request("https://example.com/api/resume/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.77",
      },
      body: JSON.stringify({
        name: "Route Handler Reviewer",
        email: "route@example.com",
        locale: "ms",
      }),
    });

    const postRes = await postResumeRequestRoute(postReq);
    const postJson = await postRes.json();
    expect(postRes.status).toBe(200);
    expect(postJson.ok).toBe(true);
    expect(postJson.requestId).toBeDefined();

    const requestId = postJson.requestId as string;
    const otp = getMockDispatchedEmails()[0]!.mockOtpForTestInspectionOnly!;

    const verifyReq = new Request("https://example.com/api/resume/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.77",
      },
      body: JSON.stringify({
        requestId,
        token: otp,
        locale: "ms",
      }),
    });

    const verifyRes = await postResumeVerifyRoute(verifyReq);
    const verifyJson = await verifyRes.json();
    expect(verifyRes.status).toBe(200);
    expect(verifyJson.ok).toBe(true);
    expect(verifyJson.status).toBe("QUEUED");

    // Test signed provider webhook callback (bounced event)
    const webhookBody = JSON.stringify({
      request_id: requestId,
      event: "bounced",
      error_reason: "550 5.1.1 Mailbox does not exist",
    });
    const secret =
      process.env.EMAIL_WEBHOOK_SIGNING_SECRET ||
      "iqwanengine-v4-dev-mock-verification-secret-do-not-use-in-prod";
    const validSignature = createHmac("sha256", secret)
      .update(webhookBody)
      .digest("hex");

    const webhookReq = new Request("https://example.com/api/resume/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-provider-webhook-signature": `sha256=${validSignature}`,
      },
      body: webhookBody,
    });
    const webhookRes = await postResumeVerifyRoute(webhookReq);
    const webhookJson = await webhookRes.json();
    expect(webhookRes.status).toBe(200);
    expect(webhookJson.ok).toBe(true);
    expect(webhookJson.status).toBe("MANUAL_FOLLOW_UP");
    expect(
      getMockAdminAlerts().some(
        (a) =>
          a.request_id === requestId &&
          a.reason === "PROVIDER_BOUNCED_OR_FAILED",
      ),
    ).toBe(true);

    // Documented production setup gaps
    const gaps = getProductionSetupGaps();
    expect(gaps.length).toBeGreaterThanOrEqual(4);
  });
});
