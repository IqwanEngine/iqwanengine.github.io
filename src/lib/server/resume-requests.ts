import { randomBytes } from "node:crypto";
import {
  validateResumeRequestInput,
  validateStatusQueryInput,
  validateVerifyRequestInput,
} from "@/lib/validation";
import type { SupportedLocale } from "@/types/project";
import type {
  ProviderDeliveryWebhookPayload,
  ResumeDeliveryMode,
  ResumeOutboxRecord,
  ResumeRequestApiResponse,
  ResumeRequestRecord,
  ResumeRequestStatus,
  ResumeStatusApiResponse,
  ResumeVerifyApiResponse,
} from "@/types/resume-request";
import {
  type DataRetentionSweepSummary,
  executeStoreRetentionSweep,
  resolveDataRetentionPolicy,
} from "./data-retention";
import {
  getTransactionalEmailAdapter,
  isEmailProviderConfigured,
} from "./email-provider";
import { logSecurityEvent } from "./logger";
import {
  checkRateLimit,
  isRateLimitRedisConfigured,
  minimizeClientIdentifier,
} from "./rate-limit";
import {
  getResumeStorageAdapter,
  isPrivateResumeStorageConfigured,
} from "./resume-storage";
import { assertServerOnlyRuntime } from "./runtime-guard";
import {
  DEFAULT_STATUS_TOKEN_TTL_MS,
  DEFAULT_VERIFICATION_TTL_MS,
  SLA_DELIVERY_WINDOW_MS,
  computeIdempotencyKey,
  generateOtpCode,
  generateRequestId,
  generateStatusToken,
  hashStatusToken,
  hashVerificationToken,
  isTimestampExpired,
  isVerificationSecretConfigured,
  verifyBotMitigationHook,
  verifyStatusTokenHash,
  verifyTokenHash,
} from "./verification";

assertServerOnlyRuntime("resume-requests");

export const MAX_VERIFICATION_ATTEMPTS = 5;
export const MAX_VERIFICATION_RESENDS = 3;
export const MAX_DELIVERY_ATTEMPTS = 3;
export const DUPLICATE_DEDUP_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours
export const SLA_AT_RISK_LEAD_TIME_MS = 4 * 60 * 60 * 1000; // Alert when <= 4h remain in 24h SLA

const requestStore = new Map<string, ResumeRequestRecord>();
const outboxStore = new Map<string, ResumeOutboxRecord>();
let mockPersistenceFailure = false;

export function setMockPersistenceFailure(shouldFail: boolean): void {
  mockPersistenceFailure = shouldFail;
}

export function isRequestDatabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
  );
}

export function getResumeWorkflowMode(): ResumeDeliveryMode {
  if (
    isRequestDatabaseConfigured() &&
    isEmailProviderConfigured() &&
    isPrivateResumeStorageConfigured() &&
    isVerificationSecretConfigured()
  ) {
    return "configured";
  }
  return "mock";
}

export interface ProductionSetupGap {
  id: string;
  component: string;
  envVars: string[];
  configured: boolean;
  fallbackMode: string;
}

export function getProductionSetupGaps(): ProductionSetupGap[] {
  return [
    {
      id: "database-store",
      component: "Durable Request & Outbox Store (Supabase / PostgreSQL)",
      envVars: ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"],
      configured: isRequestDatabaseConfigured(),
      fallbackMode: "In-memory durable state machine store (mock mode)",
    },
    {
      id: "private-pdf-storage",
      component: "Private Executive Brief PDF Storage Bucket",
      envVars: [
        "SUPABASE_URL",
        "SUPABASE_SERVICE_ROLE_KEY",
        "RESUME_STORAGE_BUCKET",
        "RESUME_STORAGE_OBJECT_KEY",
      ],
      configured: isPrivateResumeStorageConfigured(),
      fallbackMode:
        "Synthetic private PDF byte stream adapter (never exposed in public/)",
    },
    {
      id: "transactional-email",
      component: "Transactional Email Provider & Authenticated Sender Domain",
      envVars: [
        "RESUME_EMAIL_PROVIDER_API_KEY",
        "RESUME_EMAIL_FROM",
        "EMAIL_WEBHOOK_SIGNING_SECRET",
      ],
      configured: isEmailProviderConfigured(),
      fallbackMode: "In-memory mock transactional email & admin alert adapter",
    },
    {
      id: "verification-secret",
      component: "HMAC Verification & Status Token Signing Secret",
      envVars: ["RESUME_VERIFICATION_SECRET"],
      configured: isVerificationSecretConfigured(),
      fallbackMode:
        "Development-only HMAC fallback key (blocked in live prod mode)",
    },
    {
      id: "distributed-rate-limit-and-bot-guard",
      component:
        "Distributed Redis Rate Limiter & Cloudflare Turnstile Verification",
      envVars: [
        "RATE_LIMIT_REDIS_URL",
        "RATE_LIMIT_REDIS_TOKEN",
        "TURNSTILE_SECRET_KEY",
      ],
      configured:
        isRateLimitRedisConfigured() &&
        Boolean(process.env.TURNSTILE_SECRET_KEY?.trim()),
      fallbackMode:
        "Bounded in-memory sliding-window rate limiter & honeypot guard (per-instance scope)",
    },
    {
      id: "supabase-rls-and-bucket-acl",
      component:
        "External Supabase Row Level Security (RLS) & Private Bucket Policies",
      envVars: ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"],
      configured: false,
      fallbackMode:
        "SQL policy specification documented in src/lib/server/secrets.ts — NOT claimed active until provisioned and verified against live Supabase instance",
    },
  ];
}

export function enforceResumeDataRetention(
  nowMs: number = Date.now(),
): DataRetentionSweepSummary {
  const policy = resolveDataRetentionPolicy();
  const summary = executeStoreRetentionSweep(
    requestStore,
    outboxStore,
    nowMs,
    policy,
  );

  if (summary.purgedRequestIds.length > 0) {
    logSecurityEvent({
      level: "info",
      event: "data_retention_sweep",
      message:
        "Purged expired or post-retention Executive Brief request records.",
      nowIso: new Date(nowMs).toISOString(),
      metadata: {
        purgedSentCount: summary.purgedSentCount,
        purgedExpiredCount: summary.purgedExpiredCount,
        purgedStaleOperationalCount: summary.purgedStaleOperationalCount,
        purgedOutboxCount: summary.purgedOutboxCount,
        deliveredRetentionDays: policy.deliveredRetentionDays,
        expiredRetentionDays: policy.expiredRetentionDays,
      },
    });
  }

  return summary;
}

function transitionRequestStatus(
  record: ResumeRequestRecord,
  nextStatus: ResumeRequestStatus,
  reason: string,
  nowIso: string,
): void {
  if (record.status === nextStatus) {
    record.updated_at = nowIso;
    return;
  }
  const previousStatus = record.status;
  record.status = nextStatus;
  record.updated_at = nowIso;
  record.transitions.push({
    from_status: previousStatus,
    to_status: nextStatus,
    timestamp: nowIso,
    reason,
  });
}

function computeRetryDelayMs(attemptNumber: number): number {
  // Bounded exponential backoff: attempt 1 -> 5m, attempt 2 -> 20m, attempt 3 -> 60m
  const baseMinutes = 5 * Math.pow(4, Math.max(0, attemptNumber - 1));
  return Math.min(baseMinutes, 60) * 60 * 1000;
}

function getLocalizedMessages(locale: SupportedLocale) {
  if (locale === "ms") {
    return {
      requestReceived:
        "Permintaan diterima. Sila semak emel untuk mengesahkan alamat anda. Selepas pengesahan, Profil Eksekutif akan dihantar dalam tempoh 24 jam.",
      validationError: "Sila semak semula nama penuh dan alamat emel anda.",
      botRejected: "Permintaan tidak dapat diproses.",
      rateLimited:
        "Terlalu banyak permintaan dalam tempoh singkat. Sila cuba sebentar lagi.",
      persistenceError:
        "Ralat sistem semasa menyimpan permintaan. Sila cuba semula.",
      verifiedQueued:
        "Emel disahkan. Profil Eksekutif anda telah dimasukkan ke dalam baris gilir penghantaran (sasaran dalam tempoh 24 jam).",
      verifiedSent:
        "Emel disahkan dan Profil Eksekutif telah dihantar ke alamat emel anda.",
      alreadyVerified:
        "Alamat emel ini telah disahkan. Penghantaran Profil Eksekutif sedang diproses atau telah dihantar.",
      deliveryRetryScheduled:
        "Emel disahkan. Penghantaran automatik menghadapi gangguan sementara dan telah dijadualkan untuk cubaan semula dalam sasaran 24 jam.",
      deliveryManualFollowUp:
        "Emel disahkan. Pentadbir telah dimaklumkan untuk tindakan susulan manual dalam tempoh 24 jam.",
      invalidToken:
        "Kod pengesahan tidak sah. Sila semak kod 6 digit anda dan cuba lagi.",
      tokenExpired:
        "Kod pengesahan telah tamat tempoh. Sila minta kod pengesahan baharu.",
      maxAttemptsExceeded:
        "Had percubaan pengesahan telah dicapai. Sila minta kod pengesahan baharu.",
      requestNotFound: "Rekod permintaan tidak ditemui.",
      statusOk: "Status permintaan Profil Eksekutif berjaya disemak.",
      unauthorizedStatusToken: "Token semakan status tidak sah.",
      statusTokenExpired: "Token semakan status telah tamat tempoh.",
    };
  }

  return {
    requestReceived:
      "Request received. Please check your email to verify the address. Once verified, your Executive Brief will be sent within 24 hours.",
    validationError: "Please check your full name and email address.",
    botRejected: "Request could not be processed.",
    rateLimited:
      "Too many requests in a short period. Please wait before trying again.",
    persistenceError:
      "System error while persisting your request. Please try again.",
    verifiedQueued:
      "Email verified. Your Executive Brief has been queued for delivery within the 24-hour target window.",
    verifiedSent:
      "Email verified and your Executive Brief PDF has been delivered to your verified address.",
    alreadyVerified:
      "This request is already verified. Your Executive Brief delivery is queued or has already been sent.",
    deliveryRetryScheduled:
      "Email verified. Automatic delivery encountered a temporary provider error and is scheduled for retry within the 24-hour window.",
    deliveryManualFollowUp:
      "Email verified. An owner/admin alert has been triggered for manual follow-up within the 24-hour window.",
    invalidToken:
      "Invalid verification code. Please check your 6-digit code and try again.",
    tokenExpired:
      "This verification code has expired. Please request a new code.",
    maxAttemptsExceeded:
      "Maximum verification attempts reached. Please request a new verification code.",
    requestNotFound: "Resume request record could not be located.",
    statusOk: "Executive Brief request status retrieved.",
    unauthorizedStatusToken: "Invalid status token.",
    statusTokenExpired: "Status token has expired.",
  };
}

function findLatestRequestByEmail(
  emailNormalized: string,
): ResumeRequestRecord | undefined {
  let latest: ResumeRequestRecord | undefined;
  for (const record of requestStore.values()) {
    if (record.email_normalized === emailNormalized) {
      if (
        !latest ||
        Date.parse(record.created_at) >= Date.parse(latest.created_at)
      ) {
        latest = record;
      }
    }
  }
  return latest;
}

export interface SubmitResumeRequestOptions {
  rawPayload: unknown;
  rawBodyByteLength?: number;
  clientIdentifier?: string;
  nowMs?: number;
}

export async function submitResumeRequest(
  options: SubmitResumeRequestOptions,
): Promise<{ status: number; body: ResumeRequestApiResponse }> {
  const nowMs = options.nowMs ?? Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const deliveryMode = getResumeWorkflowMode();

  if (requestStore.size > 0) {
    enforceResumeDataRetention(nowMs);
  }

  const clientMinimized = minimizeClientIdentifier(options.clientIdentifier);
  const validation = validateResumeRequestInput(
    options.rawPayload,
    options.rawBodyByteLength,
  );
  const copy = getLocalizedMessages(validation.locale);

  if (validation.honeypotTriggered) {
    logSecurityEvent({
      level: "warn",
      event: "bot_mitigation_blocked",
      route: "/api/resume/request",
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Blocked Executive Brief request due to honeypot trigger.",
      metadata: { reason: "HONEYPOT_TRIGGERED" },
    });
    return {
      status: 400,
      body: {
        ok: false,
        code: "BOT_DETECTED",
        message: copy.botRejected,
        deliveryMode,
        slaWindowHours: 24,
      },
    };
  }

  if (!validation.valid) {
    logSecurityEvent({
      level: "info",
      event: "schema_validation_failed",
      route: "/api/resume/request",
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Executive Brief request failed server-side schema validation.",
      metadata: { errorReason: validation.errorReason ?? "VALIDATION_FAILED" },
    });
    return {
      status: 400,
      body: {
        ok: false,
        code: "VALIDATION_ERROR",
        message: copy.validationError,
        deliveryMode,
        slaWindowHours: 24,
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const clientRate = checkRateLimit(
    "resume_request_client",
    clientMinimized,
    nowMs,
  );
  if (!clientRate.allowed) {
    logSecurityEvent({
      level: "warn",
      event: "rate_limit_exceeded",
      route: "/api/resume/request",
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Per-client rate limit exceeded on Executive Brief request.",
      metadata: {
        scope: "resume_request_client",
        retryAfterSeconds: clientRate.retryAfterSeconds,
      },
    });
    return {
      status: 429,
      body: {
        ok: false,
        code: "RATE_LIMITED",
        message: copy.rateLimited,
        deliveryMode,
        slaWindowHours: 24,
        retryAfterSeconds: clientRate.retryAfterSeconds,
      },
    };
  }

  const botCheck = await verifyBotMitigationHook({
    honeypotTriggered: false,
    turnstileToken: validation.turnstileToken,
  });

  if (!botCheck.allowed) {
    logSecurityEvent({
      level: "warn",
      event: "bot_mitigation_blocked",
      route: "/api/resume/request",
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Blocked Executive Brief request due to bot challenge failure.",
      metadata: { reason: botCheck.reason ?? "BOT_CHALLENGE_FAILED" },
    });
    return {
      status: 400,
      body: {
        ok: false,
        code: "BOT_DETECTED",
        message: copy.botRejected,
        deliveryMode,
        slaWindowHours: 24,
      },
    };
  }

  const emailRate = checkRateLimit(
    "resume_request_email",
    validation.emailNormalized,
    nowMs,
  );
  if (!emailRate.allowed) {
    logSecurityEvent({
      level: "warn",
      event: "rate_limit_exceeded",
      route: "/api/resume/request",
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Per-address rate limit exceeded on Executive Brief request.",
      metadata: {
        scope: "resume_request_email",
        retryAfterSeconds: emailRate.retryAfterSeconds,
      },
    });
    return {
      status: 429,
      body: {
        ok: false,
        code: "RATE_LIMITED",
        message: copy.rateLimited,
        deliveryMode,
        slaWindowHours: 24,
        retryAfterSeconds: emailRate.retryAfterSeconds,
      },
    };
  }

  if (mockPersistenceFailure) {
    return {
      status: 503,
      body: {
        ok: false,
        code: "PERSISTENCE_ERROR",
        message: copy.persistenceError,
        deliveryMode,
        slaWindowHours: 24,
      },
    };
  }

  const existingById = validation.resendRequestId
    ? requestStore.get(validation.resendRequestId)
    : undefined;
  const existingRecord =
    existingById && existingById.email_normalized === validation.emailNormalized
      ? existingById
      : findLatestRequestByEmail(validation.emailNormalized);

  // 1. Duplicate request prevention: if already verified/queued/sent within 24h window,
  // handle idempotently without creating a duplicate delivery or sending another email.
  if (
    existingRecord &&
    (existingRecord.status === "VERIFIED" ||
      existingRecord.status === "QUEUED" ||
      existingRecord.status === "SENT" ||
      existingRecord.status === "FAILED_RETRYABLE" ||
      existingRecord.status === "MANUAL_FOLLOW_UP") &&
    nowMs - Date.parse(existingRecord.created_at) < DUPLICATE_DEDUP_WINDOW_MS
  ) {
    const freshStatusToken = generateStatusToken();
    existingRecord.status_token_hash = hashStatusToken(
      freshStatusToken,
      existingRecord.request_id,
    );
    existingRecord.status_token_expires_at = new Date(
      nowMs + DEFAULT_STATUS_TOKEN_TTL_MS,
    ).toISOString();
    existingRecord.updated_at = nowIso;
    requestStore.set(existingRecord.request_id, existingRecord);

    return {
      status: 200,
      body: {
        ok: true,
        code: "DUPLICATE_REQUEST_HANDLED",
        message: copy.requestReceived,
        requestId: existingRecord.request_id,
        statusToken: freshStatusToken,
        status: existingRecord.status,
        deliveryMode,
        slaWindowHours: 24,
      },
    };
  }

  // 2. Resend / update existing PENDING_VERIFICATION or EXPIRED request
  if (
    existingRecord &&
    (existingRecord.status === "PENDING_VERIFICATION" ||
      existingRecord.status === "EXPIRED")
  ) {
    if (existingRecord.resend_count >= existingRecord.max_resends) {
      return {
        status: 429,
        body: {
          ok: false,
          code: "RATE_LIMITED",
          message: copy.rateLimited,
          deliveryMode,
          slaWindowHours: 24,
          retryAfterSeconds: 900,
        },
      };
    }

    const otpCode = generateOtpCode();
    const expiresAtIso = new Date(
      nowMs + DEFAULT_VERIFICATION_TTL_MS,
    ).toISOString();
    const statusToken = generateStatusToken();

    existingRecord.name = validation.name;
    existingRecord.locale = validation.locale;
    existingRecord.verification_hash = hashVerificationToken(
      otpCode,
      existingRecord.request_id,
    );
    existingRecord.verification_expires_at = expiresAtIso;
    existingRecord.verification_attempts = 0;
    existingRecord.resend_count += 1;
    existingRecord.last_verification_sent_at = nowIso;
    existingRecord.status_token_hash = hashStatusToken(
      statusToken,
      existingRecord.request_id,
    );
    existingRecord.status_token_expires_at = new Date(
      nowMs + DEFAULT_STATUS_TOKEN_TTL_MS,
    ).toISOString();
    transitionRequestStatus(
      existingRecord,
      "PENDING_VERIFICATION",
      `OTP_RESENT_${existingRecord.resend_count}`,
      nowIso,
    );

    const verifOutboxKey = computeIdempotencyKey(
      "verification_email",
      existingRecord.email_normalized,
      `${existingRecord.request_id}:resend:${existingRecord.resend_count}`,
    );
    const outboxId = `outbox_${randomBytes(10).toString("hex")}`;
    const outboxRecord: ResumeOutboxRecord = {
      outbox_id: outboxId,
      request_id: existingRecord.request_id,
      job_type: "SEND_VERIFICATION_EMAIL",
      idempotency_key: verifOutboxKey,
      status: "PENDING",
      attempts: 0,
      max_attempts: 3,
      next_retry_at: null,
      last_error: null,
      provider_message_id: null,
      created_at: nowIso,
      updated_at: nowIso,
    };

    // Persist state BEFORE dispatching verification email
    requestStore.set(existingRecord.request_id, existingRecord);
    outboxStore.set(outboxId, outboxRecord);

    const emailAdapter = getTransactionalEmailAdapter();
    try {
      outboxRecord.status = "PROCESSING";
      outboxRecord.attempts += 1;
      const dispatchResult = await emailAdapter.sendVerificationEmail({
        requestId: existingRecord.request_id,
        toEmail: existingRecord.email_normalized,
        recipientName: existingRecord.name,
        otpCode,
        expiresAtIso,
        locale: existingRecord.locale,
        idempotencyKey: verifOutboxKey,
      });
      outboxRecord.status = "COMPLETED";
      outboxRecord.provider_message_id = dispatchResult.providerMessageId;
      outboxRecord.updated_at = nowIso;
      outboxStore.set(outboxId, outboxRecord);

      return {
        status: 200,
        body: {
          ok: true,
          code: "RESEND_SENT",
          message: copy.requestReceived,
          requestId: existingRecord.request_id,
          statusToken,
          expiresAt: expiresAtIso,
          status: existingRecord.status,
          deliveryMode,
          slaWindowHours: 24,
          mockVerificationCodePreview:
            deliveryMode === "mock" ? otpCode : undefined,
        },
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Verification email failed";
      outboxRecord.status = "FAILED_RETRYABLE";
      outboxRecord.last_error = errorMessage;
      outboxRecord.next_retry_at = new Date(
        nowMs + computeRetryDelayMs(1),
      ).toISOString();
      outboxRecord.updated_at = nowIso;
      outboxStore.set(outboxId, outboxRecord);

      existingRecord.last_error = errorMessage;
      requestStore.set(existingRecord.request_id, existingRecord);

      await emailAdapter.sendAdminAlert({
        requestId: existingRecord.request_id,
        reason: "VERIFICATION_EMAIL_FAILED",
        severity: "WARNING",
        message: `Verification email resend failed for request ${existingRecord.request_id}: ${errorMessage}`,
      });

      return {
        status: 202,
        body: {
          ok: true,
          code: "VERIFICATION_DELIVERY_PENDING_RETRY",
          message: copy.requestReceived,
          requestId: existingRecord.request_id,
          statusToken,
          expiresAt: expiresAtIso,
          status: existingRecord.status,
          deliveryMode,
          slaWindowHours: 24,
        },
      };
    }
  }

  // 3. Create brand-new request record in PENDING_VERIFICATION
  const requestId = generateRequestId();
  const otpCode = generateOtpCode();
  const statusToken = generateStatusToken();
  const expiresAtIso = new Date(
    nowMs + DEFAULT_VERIFICATION_TTL_MS,
  ).toISOString();
  const dayBucket = nowIso.slice(0, 10);
  const requestIdempotencyKey = computeIdempotencyKey(
    "request",
    validation.emailNormalized,
    dayBucket,
  );
  const verifOutboxKey = computeIdempotencyKey(
    "verification_email",
    validation.emailNormalized,
    `${requestId}:initial`,
  );

  const newRecord: ResumeRequestRecord = {
    request_id: requestId,
    name: validation.name,
    email_normalized: validation.emailNormalized,
    locale: validation.locale,
    verification_hash: hashVerificationToken(otpCode, requestId),
    verification_expires_at: expiresAtIso,
    verification_attempts: 0,
    max_verification_attempts: MAX_VERIFICATION_ATTEMPTS,
    resend_count: 0,
    max_resends: MAX_VERIFICATION_RESENDS,
    last_verification_sent_at: nowIso,
    status_token_hash: hashStatusToken(statusToken, requestId),
    status_token_expires_at: new Date(
      nowMs + DEFAULT_STATUS_TOKEN_TTL_MS,
    ).toISOString(),
    status: "PENDING_VERIFICATION",
    created_at: nowIso,
    updated_at: nowIso,
    verified_at: null,
    queued_at: null,
    sent_at: null,
    sla_deadline_at: null,
    idempotency_key: requestIdempotencyKey,
    delivery_idempotency_key: null,
    provider_message_id: null,
    delivery_attempts: 0,
    max_delivery_attempts: MAX_DELIVERY_ATTEMPTS,
    next_retry_at: null,
    last_error: null,
    client_id_minimized: clientMinimized,
    transitions: [
      {
        from_status: null,
        to_status: "PENDING_VERIFICATION",
        timestamp: nowIso,
        reason: "REQUEST_CREATED",
      },
    ],
  };

  const outboxId = `outbox_${randomBytes(10).toString("hex")}`;
  const outboxRecord: ResumeOutboxRecord = {
    outbox_id: outboxId,
    request_id: requestId,
    job_type: "SEND_VERIFICATION_EMAIL",
    idempotency_key: verifOutboxKey,
    status: "PENDING",
    attempts: 0,
    max_attempts: 3,
    next_retry_at: null,
    last_error: null,
    provider_message_id: null,
    created_at: nowIso,
    updated_at: nowIso,
  };

  // Persist request & outbox BEFORE sending email
  requestStore.set(requestId, newRecord);
  outboxStore.set(outboxId, outboxRecord);

  const emailAdapter = getTransactionalEmailAdapter();
  try {
    outboxRecord.status = "PROCESSING";
    outboxRecord.attempts += 1;
    const dispatchResult = await emailAdapter.sendVerificationEmail({
      requestId,
      toEmail: newRecord.email_normalized,
      recipientName: newRecord.name,
      otpCode,
      expiresAtIso,
      locale: newRecord.locale,
      idempotencyKey: verifOutboxKey,
    });
    outboxRecord.status = "COMPLETED";
    outboxRecord.provider_message_id = dispatchResult.providerMessageId;
    outboxRecord.updated_at = nowIso;
    outboxStore.set(outboxId, outboxRecord);

    return {
      status: 200,
      body: {
        ok: true,
        code: "VERIFICATION_SENT",
        message: copy.requestReceived,
        requestId,
        statusToken,
        expiresAt: expiresAtIso,
        status: newRecord.status,
        deliveryMode,
        slaWindowHours: 24,
        mockVerificationCodePreview:
          deliveryMode === "mock" ? otpCode : undefined,
      },
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Verification email failed";
    outboxRecord.status = "FAILED_RETRYABLE";
    outboxRecord.last_error = errorMessage;
    outboxRecord.next_retry_at = new Date(
      nowMs + computeRetryDelayMs(1),
    ).toISOString();
    outboxRecord.updated_at = nowIso;
    outboxStore.set(outboxId, outboxRecord);

    newRecord.last_error = errorMessage;
    requestStore.set(requestId, newRecord);

    await emailAdapter.sendAdminAlert({
      requestId,
      reason: "VERIFICATION_EMAIL_FAILED",
      severity: "WARNING",
      message: `Initial verification email failed for request ${requestId}: ${errorMessage}`,
    });

    return {
      status: 202,
      body: {
        ok: true,
        code: "VERIFICATION_DELIVERY_PENDING_RETRY",
        message: copy.requestReceived,
        requestId,
        statusToken,
        expiresAt: expiresAtIso,
        status: newRecord.status,
        deliveryMode,
        slaWindowHours: 24,
      },
    };
  }
}

export interface VerifyResumeRequestOptions {
  rawPayload: unknown;
  rawBodyByteLength?: number;
  clientIdentifier?: string;
  nowMs?: number;
  /**
   * When true, simulates the provider's asynchronous `delivered` webhook callback
   * immediately after the provider accepts (`QUEUED`) the Executive Brief email.
   */
  simulateProviderDeliveryWebhook?: boolean;
}

export async function verifyResumeRequest(
  options: VerifyResumeRequestOptions,
): Promise<{ status: number; body: ResumeVerifyApiResponse }> {
  const nowMs = options.nowMs ?? Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const deliveryMode = getResumeWorkflowMode();

  const validation = validateVerifyRequestInput(
    options.rawPayload,
    options.rawBodyByteLength,
  );
  const copy = getLocalizedMessages(validation.locale);

  if (!validation.valid) {
    return {
      status: 400,
      body: {
        ok: false,
        code: "VALIDATION_ERROR",
        message: copy.invalidToken,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const clientMinimized = minimizeClientIdentifier(options.clientIdentifier);
  const verifyRate = checkRateLimit(
    "resume_verify_client",
    clientMinimized,
    nowMs,
  );
  if (!verifyRate.allowed) {
    logSecurityEvent({
      level: "warn",
      event: "rate_limit_exceeded",
      route: "/api/resume/verify",
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Per-client rate limit exceeded on verification endpoint.",
      metadata: {
        scope: "resume_verify_client",
        retryAfterSeconds: verifyRate.retryAfterSeconds,
      },
    });
    return {
      status: 429,
      body: {
        ok: false,
        code: "RATE_LIMITED",
        message: copy.rateLimited,
        slaWindowHours: 24,
        deliveryMode,
        retryAfterSeconds: verifyRate.retryAfterSeconds,
      },
    };
  }

  const requestIdRate = checkRateLimit(
    "resume_verify_request_id",
    validation.requestId,
    nowMs,
  );
  if (!requestIdRate.allowed) {
    logSecurityEvent({
      level: "warn",
      event: "rate_limit_exceeded",
      route: "/api/resume/verify",
      requestId: validation.requestId,
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Per-request rate limit exceeded on verification endpoint.",
      metadata: {
        scope: "resume_verify_request_id",
        retryAfterSeconds: requestIdRate.retryAfterSeconds,
      },
    });
    return {
      status: 429,
      body: {
        ok: false,
        code: "RATE_LIMITED",
        message: copy.rateLimited,
        slaWindowHours: 24,
        deliveryMode,
        retryAfterSeconds: requestIdRate.retryAfterSeconds,
      },
    };
  }

  const record = requestStore.get(validation.requestId);
  if (!record) {
    return {
      status: 404,
      body: {
        ok: false,
        code: "REQUEST_NOT_FOUND",
        message: copy.requestNotFound,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const recordCopy = getLocalizedMessages(record.locale);

  // Idempotent replay if already verified, queued, or sent
  if (
    record.status === "VERIFIED" ||
    record.status === "QUEUED" ||
    record.status === "SENT"
  ) {
    return {
      status: 200,
      body: {
        ok: true,
        code: "ALREADY_VERIFIED_IDEMPOTENT",
        message: recordCopy.alreadyVerified,
        requestId: record.request_id,
        status: record.status,
        verifiedAt: record.verified_at,
        sentAt: record.sent_at,
        slaDeadlineAt: record.sla_deadline_at,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  // Enforce OTP expiry
  if (
    record.status === "EXPIRED" ||
    isTimestampExpired(record.verification_expires_at, nowMs)
  ) {
    if (record.status !== "EXPIRED") {
      transitionRequestStatus(
        record,
        "EXPIRED",
        "VERIFICATION_TTL_EXPIRED",
        nowIso,
      );
      record.verification_hash = "CONSUMED";
      requestStore.set(record.request_id, record);
    }

    return {
      status: 410,
      body: {
        ok: false,
        code: "TOKEN_EXPIRED",
        message: recordCopy.tokenExpired,
        requestId: record.request_id,
        status: record.status,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  // Enforce maximum verification attempts
  if (record.verification_attempts >= record.max_verification_attempts) {
    transitionRequestStatus(
      record,
      "EXPIRED",
      "MAX_VERIFICATION_ATTEMPTS_EXCEEDED",
      nowIso,
    );
    record.verification_hash = "CONSUMED";
    requestStore.set(record.request_id, record);

    return {
      status: 429,
      body: {
        ok: false,
        code: "MAX_ATTEMPTS_EXCEEDED",
        message: recordCopy.maxAttemptsExceeded,
        requestId: record.request_id,
        status: record.status,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const isTokenValid = verifyTokenHash(
    validation.token,
    record.request_id,
    record.verification_hash,
  );

  if (!isTokenValid) {
    record.verification_attempts += 1;
    record.updated_at = nowIso;

    if (record.verification_attempts >= record.max_verification_attempts) {
      transitionRequestStatus(
        record,
        "EXPIRED",
        "MAX_VERIFICATION_ATTEMPTS_EXCEEDED",
        nowIso,
      );
      record.verification_hash = "CONSUMED";
      requestStore.set(record.request_id, record);

      logSecurityEvent({
        level: "warn",
        event: "verification_max_attempts",
        route: "/api/resume/verify",
        requestId: record.request_id,
        clientIdMinimized: clientMinimized,
        nowIso,
        message:
          "Verification token invalidated after reaching maximum failed attempts.",
        metadata: { attempts: record.verification_attempts },
      });

      return {
        status: 429,
        body: {
          ok: false,
          code: "MAX_ATTEMPTS_EXCEEDED",
          message: recordCopy.maxAttemptsExceeded,
          requestId: record.request_id,
          status: record.status,
          slaWindowHours: 24,
          deliveryMode,
        },
      };
    }

    requestStore.set(record.request_id, record);
    logSecurityEvent({
      level: "info",
      event: "verification_token_invalid",
      route: "/api/resume/verify",
      requestId: record.request_id,
      clientIdMinimized: clientMinimized,
      nowIso,
      message: "Rejected invalid single-use verification attempt.",
      metadata: {
        attempt: record.verification_attempts,
        maxAttempts: record.max_verification_attempts,
      },
    });
    return {
      status: 400,
      body: {
        ok: false,
        code: "INVALID_TOKEN",
        message: recordCopy.invalidToken,
        requestId: record.request_id,
        status: record.status,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  // Single-use token verified: consume hash and transition PENDING_VERIFICATION -> VERIFIED
  record.verification_hash = "CONSUMED";
  record.verified_at = nowIso;
  record.sla_deadline_at = new Date(
    nowMs + SLA_DELIVERY_WINDOW_MS,
  ).toISOString();
  record.delivery_idempotency_key = computeIdempotencyKey(
    "delivery",
    record.email_normalized,
    record.request_id,
  );
  transitionRequestStatus(record, "VERIFIED", "EMAIL_OTP_VERIFIED", nowIso);

  const deliveryOutboxId = `outbox_${randomBytes(10).toString("hex")}`;
  const deliveryOutbox: ResumeOutboxRecord = {
    outbox_id: deliveryOutboxId,
    request_id: record.request_id,
    job_type: "SEND_EXECUTIVE_BRIEF_PDF",
    idempotency_key: record.delivery_idempotency_key,
    status: "PENDING",
    attempts: 0,
    max_attempts: record.max_delivery_attempts,
    next_retry_at: null,
    last_error: null,
    provider_message_id: null,
    created_at: nowIso,
    updated_at: nowIso,
  };

  transitionRequestStatus(record, "QUEUED", "DELIVERY_OUTBOX_ENQUEUED", nowIso);
  record.queued_at = nowIso;

  // Persist verified + queued state before attempting external delivery
  requestStore.set(record.request_id, record);
  outboxStore.set(deliveryOutboxId, deliveryOutbox);

  const emailAdapter = getTransactionalEmailAdapter();
  await emailAdapter.sendAdminAlert({
    requestId: record.request_id,
    reason: "REQUEST_VERIFIED",
    severity: "INFO",
    message: `Executive Brief request ${record.request_id} verified and queued for PDF delivery.`,
  });

  return executeExecutiveBriefDeliveryAttempt(record.request_id, {
    nowMs,
    simulateProviderDeliveryWebhook: options.simulateProviderDeliveryWebhook,
  });
}

export async function executeExecutiveBriefDeliveryAttempt(
  requestId: string,
  options?: {
    nowMs?: number;
    simulateProviderDeliveryWebhook?: boolean;
  },
): Promise<{ status: number; body: ResumeVerifyApiResponse }> {
  const nowMs = options?.nowMs ?? Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const deliveryMode = getResumeWorkflowMode();
  const record = requestStore.get(requestId);

  if (!record) {
    return {
      status: 404,
      body: {
        ok: false,
        code: "REQUEST_NOT_FOUND",
        message: "Resume request record could not be located.",
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const copy = getLocalizedMessages(record.locale);
  const emailAdapter = getTransactionalEmailAdapter();
  const storageAdapter = getResumeStorageAdapter();

  let deliveryOutbox: ResumeOutboxRecord | undefined;
  for (const item of outboxStore.values()) {
    if (
      item.request_id === requestId &&
      item.job_type === "SEND_EXECUTIVE_BRIEF_PDF"
    ) {
      deliveryOutbox = item;
      break;
    }
  }

  try {
    record.delivery_attempts += 1;
    if (deliveryOutbox) {
      deliveryOutbox.status = "PROCESSING";
      deliveryOutbox.attempts = record.delivery_attempts;
      deliveryOutbox.updated_at = nowIso;
      outboxStore.set(deliveryOutbox.outbox_id, deliveryOutbox);
    }

    const pdfArtifact = await storageAdapter.retrieveExecutiveBriefPdf();
    const idempotencyKey =
      record.delivery_idempotency_key ||
      computeIdempotencyKey(
        "delivery",
        record.email_normalized,
        record.request_id,
      );

    const dispatchResult = await emailAdapter.sendExecutiveBriefEmail({
      requestId: record.request_id,
      toEmail: record.email_normalized,
      recipientName: record.name,
      locale: record.locale,
      idempotencyKey,
      pdfArtifact,
    });

    record.provider_message_id = dispatchResult.providerMessageId;
    record.last_error = null;
    record.next_retry_at = null;
    transitionRequestStatus(
      record,
      "QUEUED",
      "PROVIDER_ACCEPTED_DELIVERY",
      nowIso,
    );

    if (deliveryOutbox) {
      deliveryOutbox.status = "COMPLETED";
      deliveryOutbox.provider_message_id = dispatchResult.providerMessageId;
      deliveryOutbox.last_error = null;
      deliveryOutbox.next_retry_at = null;
      deliveryOutbox.updated_at = nowIso;
      outboxStore.set(deliveryOutbox.outbox_id, deliveryOutbox);
    }

    requestStore.set(record.request_id, record);

    if (options?.simulateProviderDeliveryWebhook) {
      await handleProviderDeliveryEvent(
        {
          request_id: record.request_id,
          provider_message_id: dispatchResult.providerMessageId,
          event: "delivered",
          timestamp: nowIso,
        },
        nowMs,
      );
    }

    const updatedRecord = requestStore.get(record.request_id)!;
    const isSent = updatedRecord.status === "SENT";

    return {
      status: 200,
      body: {
        ok: true,
        code: isSent ? "VERIFIED_AND_SENT" : "VERIFIED_AND_QUEUED",
        message: isSent ? copy.verifiedSent : copy.verifiedQueued,
        requestId: updatedRecord.request_id,
        status: updatedRecord.status,
        verifiedAt: updatedRecord.verified_at,
        sentAt: updatedRecord.sent_at,
        slaDeadlineAt: updatedRecord.sla_deadline_at,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Executive Brief delivery failed";
    record.last_error = errorMessage;

    if (record.delivery_attempts < record.max_delivery_attempts) {
      const retryDelayMs = computeRetryDelayMs(record.delivery_attempts);
      const nextRetryIso = new Date(nowMs + retryDelayMs).toISOString();
      record.next_retry_at = nextRetryIso;
      transitionRequestStatus(
        record,
        "FAILED_RETRYABLE",
        `DELIVERY_ATTEMPT_${record.delivery_attempts}_FAILED`,
        nowIso,
      );

      if (deliveryOutbox) {
        deliveryOutbox.status = "FAILED_RETRYABLE";
        deliveryOutbox.last_error = errorMessage;
        deliveryOutbox.next_retry_at = nextRetryIso;
        deliveryOutbox.updated_at = nowIso;
        outboxStore.set(deliveryOutbox.outbox_id, deliveryOutbox);
      }

      requestStore.set(record.request_id, record);

      await emailAdapter.sendAdminAlert({
        requestId: record.request_id,
        reason: "DELIVERY_FAILED_RETRYABLE",
        severity: "WARNING",
        message: `Executive Brief delivery attempt ${record.delivery_attempts}/${record.max_delivery_attempts} failed for ${record.request_id}: ${errorMessage}. Scheduled retry at ${nextRetryIso}.`,
        metadata: {
          attempt: record.delivery_attempts,
          maxAttempts: record.max_delivery_attempts,
          nextRetryAt: nextRetryIso,
        },
      });

      return {
        status: 202,
        body: {
          ok: true,
          code: "DELIVERY_RETRY_SCHEDULED",
          message: copy.deliveryRetryScheduled,
          requestId: record.request_id,
          status: record.status,
          verifiedAt: record.verified_at,
          sentAt: record.sent_at,
          slaDeadlineAt: record.sla_deadline_at,
          slaWindowHours: 24,
          deliveryMode,
        },
      };
    }

    // Retries exhausted -> escalate to MANUAL_FOLLOW_UP and alert owner/admin
    record.next_retry_at = null;
    transitionRequestStatus(
      record,
      "MANUAL_FOLLOW_UP",
      "MAX_DELIVERY_RETRIES_EXHAUSTED",
      nowIso,
    );

    if (deliveryOutbox) {
      deliveryOutbox.status = "DEAD_LETTER";
      deliveryOutbox.last_error = errorMessage;
      deliveryOutbox.next_retry_at = null;
      deliveryOutbox.updated_at = nowIso;
      outboxStore.set(deliveryOutbox.outbox_id, deliveryOutbox);
    }

    requestStore.set(record.request_id, record);

    await emailAdapter.sendAdminAlert({
      requestId: record.request_id,
      reason: "DELIVERY_ESCALATED_MANUAL_FOLLOW_UP",
      severity: "CRITICAL",
      message: `Executive Brief delivery exhausted ${record.max_delivery_attempts} attempts for ${record.request_id}: ${errorMessage}. Escalated to MANUAL_FOLLOW_UP within 24-hour SLA.`,
      metadata: {
        attempt: record.delivery_attempts,
        maxAttempts: record.max_delivery_attempts,
        slaDeadlineAt: record.sla_deadline_at,
      },
    });

    return {
      status: 202,
      body: {
        ok: true,
        code: "DELIVERY_MANUAL_FOLLOW_UP",
        message: copy.deliveryManualFollowUp,
        requestId: record.request_id,
        status: record.status,
        verifiedAt: record.verified_at,
        sentAt: record.sent_at,
        slaDeadlineAt: record.sla_deadline_at,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }
}

export async function retryFailedResumeDeliveries(options?: {
  nowMs?: number;
  simulateProviderDeliveryWebhook?: boolean;
}): Promise<{
  processedCount: number;
  succeededIds: string[];
  retryableIds: string[];
  escalatedIds: string[];
}> {
  const nowMs = options?.nowMs ?? Date.now();
  const succeededIds: string[] = [];
  const retryableIds: string[] = [];
  const escalatedIds: string[] = [];
  let processedCount = 0;

  for (const record of requestStore.values()) {
    if (record.status !== "FAILED_RETRYABLE") {
      continue;
    }
    if (record.next_retry_at && Date.parse(record.next_retry_at) > nowMs) {
      continue;
    }

    processedCount += 1;
    const result = await executeExecutiveBriefDeliveryAttempt(
      record.request_id,
      {
        nowMs,
        simulateProviderDeliveryWebhook:
          options?.simulateProviderDeliveryWebhook,
      },
    );

    const updated = requestStore.get(record.request_id);
    if (updated?.status === "QUEUED" || updated?.status === "SENT") {
      succeededIds.push(record.request_id);
    } else if (updated?.status === "FAILED_RETRYABLE") {
      retryableIds.push(record.request_id);
    } else if (
      updated?.status === "MANUAL_FOLLOW_UP" ||
      result.body.code === "DELIVERY_MANUAL_FOLLOW_UP"
    ) {
      escalatedIds.push(record.request_id);
    }
  }

  return {
    processedCount,
    succeededIds,
    retryableIds,
    escalatedIds,
  };
}

export async function handleProviderDeliveryEvent(
  payload: ProviderDeliveryWebhookPayload,
  nowMs: number = Date.now(),
): Promise<{
  handled: boolean;
  requestId?: string;
  status?: ResumeRequestStatus;
}> {
  const nowIso = payload.timestamp || new Date(nowMs).toISOString();
  let targetRecord: ResumeRequestRecord | undefined;

  if (payload.request_id) {
    targetRecord = requestStore.get(payload.request_id);
  }
  if (!targetRecord && payload.provider_message_id) {
    for (const record of requestStore.values()) {
      if (record.provider_message_id === payload.provider_message_id) {
        targetRecord = record;
        break;
      }
    }
  }

  if (!targetRecord) {
    return { handled: false };
  }

  const emailAdapter = getTransactionalEmailAdapter();

  if (payload.event === "accepted") {
    if (targetRecord.status === "VERIFIED") {
      transitionRequestStatus(
        targetRecord,
        "QUEUED",
        "PROVIDER_EVENT_ACCEPTED",
        nowIso,
      );
      targetRecord.queued_at = targetRecord.queued_at || nowIso;
      requestStore.set(targetRecord.request_id, targetRecord);
    }
    return {
      handled: true,
      requestId: targetRecord.request_id,
      status: targetRecord.status,
    };
  }

  if (payload.event === "delivered") {
    if (targetRecord.status !== "SENT") {
      transitionRequestStatus(
        targetRecord,
        "SENT",
        "PROVIDER_EVENT_DELIVERED",
        nowIso,
      );
      targetRecord.sent_at = nowIso;
      targetRecord.next_retry_at = null;
      targetRecord.last_error = null;
      requestStore.set(targetRecord.request_id, targetRecord);
    }
    return {
      handled: true,
      requestId: targetRecord.request_id,
      status: targetRecord.status,
    };
  }

  if (payload.event === "bounced" || payload.event === "failed") {
    const reasonText =
      payload.error_reason || `Provider reported ${payload.event} event`;
    targetRecord.last_error = reasonText;

    const shouldEscalateImmediately =
      payload.permanent_failure === true ||
      payload.event === "bounced" ||
      targetRecord.delivery_attempts >= targetRecord.max_delivery_attempts;

    if (shouldEscalateImmediately) {
      targetRecord.next_retry_at = null;
      transitionRequestStatus(
        targetRecord,
        "MANUAL_FOLLOW_UP",
        `PROVIDER_EVENT_${payload.event.toUpperCase()}_ESCALATED`,
        nowIso,
      );
      requestStore.set(targetRecord.request_id, targetRecord);

      await emailAdapter.sendAdminAlert({
        requestId: targetRecord.request_id,
        reason: "PROVIDER_BOUNCED_OR_FAILED",
        severity: "CRITICAL",
        message: `Provider delivery event '${payload.event}' for request ${targetRecord.request_id}: ${reasonText}. Escalated to MANUAL_FOLLOW_UP.`,
      });
    } else {
      const nextRetryIso = new Date(
        nowMs + computeRetryDelayMs(targetRecord.delivery_attempts || 1),
      ).toISOString();
      targetRecord.next_retry_at = nextRetryIso;
      transitionRequestStatus(
        targetRecord,
        "FAILED_RETRYABLE",
        `PROVIDER_EVENT_${payload.event.toUpperCase()}_RETRYABLE`,
        nowIso,
      );
      requestStore.set(targetRecord.request_id, targetRecord);

      await emailAdapter.sendAdminAlert({
        requestId: targetRecord.request_id,
        reason: "PROVIDER_BOUNCED_OR_FAILED",
        severity: "WARNING",
        message: `Provider delivery event '${payload.event}' for request ${targetRecord.request_id}: ${reasonText}. Scheduled retry at ${nextRetryIso}.`,
      });
    }

    return {
      handled: true,
      requestId: targetRecord.request_id,
      status: targetRecord.status,
    };
  }

  return { handled: false };
}

export async function evaluateSlaAtRiskRequests(
  nowMs: number = Date.now(),
): Promise<string[]> {
  const nowIso = new Date(nowMs).toISOString();
  const alertedIds: string[] = [];
  const emailAdapter = getTransactionalEmailAdapter();

  for (const record of requestStore.values()) {
    if (
      record.status !== "VERIFIED" &&
      record.status !== "QUEUED" &&
      record.status !== "FAILED_RETRYABLE"
    ) {
      continue;
    }
    if (!record.sla_deadline_at) {
      continue;
    }

    const deadlineMs = Date.parse(record.sla_deadline_at);
    const timeRemainingMs = deadlineMs - nowMs;

    if (timeRemainingMs <= SLA_AT_RISK_LEAD_TIME_MS) {
      transitionRequestStatus(
        record,
        "MANUAL_FOLLOW_UP",
        "SLA_24H_WINDOW_AT_RISK",
        nowIso,
      );
      requestStore.set(record.request_id, record);
      alertedIds.push(record.request_id);

      await emailAdapter.sendAdminAlert({
        requestId: record.request_id,
        reason: "SLA_24H_AT_RISK",
        severity: "CRITICAL",
        message: `24-hour Executive Brief delivery SLA is at risk for request ${record.request_id} (deadline: ${record.sla_deadline_at}). Escalated to MANUAL_FOLLOW_UP.`,
        metadata: {
          slaDeadlineAt: record.sla_deadline_at,
          timeRemainingMinutes: Math.round(timeRemainingMs / 60000),
        },
      });
    }
  }

  return alertedIds;
}

export function getResumeRequestPublicStatus(options: {
  requestId: string;
  statusToken: string;
  locale?: SupportedLocale;
  clientIdentifier?: string;
  nowMs?: number;
}): { status: number; body: ResumeStatusApiResponse } {
  const nowMs = options.nowMs ?? Date.now();
  const locale = options.locale === "ms" ? "ms" : "en";
  const copy = getLocalizedMessages(locale);
  const deliveryMode = getResumeWorkflowMode();

  const clientMinimized = minimizeClientIdentifier(options.clientIdentifier);
  const statusRate = checkRateLimit(
    "resume_status_client",
    clientMinimized,
    nowMs,
  );
  if (!statusRate.allowed) {
    logSecurityEvent({
      level: "warn",
      event: "rate_limit_exceeded",
      route: "/api/resume/status",
      clientIdMinimized: clientMinimized,
      nowIso: new Date(nowMs).toISOString(),
      message: "Per-client rate limit exceeded on status endpoint.",
      metadata: {
        scope: "resume_status_client",
        retryAfterSeconds: statusRate.retryAfterSeconds,
      },
    });
    return {
      status: 429,
      body: {
        ok: false,
        code: "RATE_LIMITED",
        message: copy.rateLimited,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const queryValidation = validateStatusQueryInput({
    requestId: options.requestId,
    statusToken: options.statusToken,
    localeParam: locale,
  });
  if (!queryValidation.valid) {
    return {
      status: 400,
      body: {
        ok: false,
        code: "VALIDATION_ERROR",
        message:
          queryValidation.errorReason === "INVALID_STATUS_TOKEN_FORMAT"
            ? copy.unauthorizedStatusToken
            : copy.requestNotFound,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const record = requestStore.get(queryValidation.requestId);
  if (!record) {
    return {
      status: 404,
      body: {
        ok: false,
        code: "REQUEST_NOT_FOUND",
        message: copy.requestNotFound,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  if (isTimestampExpired(record.status_token_expires_at, nowMs)) {
    return {
      status: 401,
      body: {
        ok: false,
        code: "STATUS_TOKEN_EXPIRED",
        message: copy.statusTokenExpired,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  const validToken = verifyStatusTokenHash(
    options.statusToken,
    record.request_id,
    record.status_token_hash,
  );
  if (!validToken) {
    return {
      status: 401,
      body: {
        ok: false,
        code: "UNAUTHORIZED_STATUS_TOKEN",
        message: copy.unauthorizedStatusToken,
        slaWindowHours: 24,
        deliveryMode,
      },
    };
  }

  return {
    status: 200,
    body: {
      ok: true,
      code: "STATUS_OK",
      message: copy.statusOk,
      requestId: record.request_id,
      status: record.status,
      createdAt: record.created_at,
      verifiedAt: record.verified_at,
      sentAt: record.sent_at,
      slaDeadlineAt: record.sla_deadline_at,
      slaWindowHours: 24,
      deliveryMode,
    },
  };
}

export function getResumeRequestRecordForInspection(
  requestId: string,
): ResumeRequestRecord | undefined {
  const record = requestStore.get(requestId);
  if (!record) return undefined;
  return {
    ...record,
    transitions: [...record.transitions],
  };
}

export function getResumeOutboxRecordsForInspection(
  requestId?: string,
): ResumeOutboxRecord[] {
  const all = Array.from(outboxStore.values());
  if (!requestId) return all;
  return all.filter((item) => item.request_id === requestId);
}

export function resetResumeRequestStore(): void {
  requestStore.clear();
  outboxStore.clear();
  mockPersistenceFailure = false;
}
