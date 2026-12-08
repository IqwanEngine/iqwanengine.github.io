import type { SupportedLocale } from "./project";

export type ResumeRequestStatus =
  | "PENDING_VERIFICATION"
  | "VERIFIED"
  | "QUEUED"
  | "SENT"
  | "FAILED_RETRYABLE"
  | "MANUAL_FOLLOW_UP"
  | "EXPIRED";

export type ResumeDeliveryMode = "mock" | "configured";

export type ProviderDeliveryEventType =
  "accepted" | "delivered" | "bounced" | "failed";

export type AdminAlertReason =
  | "REQUEST_VERIFIED"
  | "VERIFICATION_EMAIL_FAILED"
  | "DELIVERY_FAILED_RETRYABLE"
  | "DELIVERY_ESCALATED_MANUAL_FOLLOW_UP"
  | "PROVIDER_BOUNCED_OR_FAILED"
  | "SLA_24H_AT_RISK";

export type AdminAlertSeverity = "INFO" | "WARNING" | "CRITICAL";

export interface AdminAlertRecord {
  alert_id: string;
  request_id: string;
  reason: AdminAlertReason;
  severity: AdminAlertSeverity;
  message: string;
  created_at: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface ResumeRequestTransition {
  from_status: ResumeRequestStatus | null;
  to_status: ResumeRequestStatus;
  timestamp: string;
  reason: string;
}

export type ResumeOutboxJobType =
  "SEND_VERIFICATION_EMAIL" | "SEND_EXECUTIVE_BRIEF_PDF";

export type ResumeOutboxStatus =
  "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED_RETRYABLE" | "DEAD_LETTER";

export interface ResumeOutboxRecord {
  outbox_id: string;
  request_id: string;
  job_type: ResumeOutboxJobType;
  idempotency_key: string;
  status: ResumeOutboxStatus;
  attempts: number;
  max_attempts: number;
  next_retry_at: string | null;
  last_error: string | null;
  provider_message_id: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Durable data model for Executive Brief requests (Portfolio v4 Section 9.5).
 * Plaintext OTP/verification tokens are NEVER stored here — only `verification_hash`.
 */
export interface ResumeRequestRecord {
  request_id: string;
  name: string;
  email_normalized: string;
  locale: SupportedLocale;
  verification_hash: string;
  verification_expires_at: string;
  verification_attempts: number;
  max_verification_attempts: number;
  resend_count: number;
  max_resends: number;
  last_verification_sent_at: string;
  status_token_hash: string;
  status_token_expires_at: string;
  status: ResumeRequestStatus;
  created_at: string;
  updated_at: string;
  verified_at: string | null;
  queued_at: string | null;
  sent_at: string | null;
  sla_deadline_at: string | null;
  idempotency_key: string;
  delivery_idempotency_key: string | null;
  provider_message_id: string | null;
  delivery_attempts: number;
  max_delivery_attempts: number;
  next_retry_at: string | null;
  last_error: string | null;
  client_id_minimized: string;
  transitions: ResumeRequestTransition[];
}

export interface ResumeRequestPayload {
  name: string;
  email: string;
  locale?: SupportedLocale;
  honeypot?: string;
  turnstileToken?: string;
  resendRequestId?: string;
}

export interface ResumeVerifyPayload {
  requestId: string;
  token: string;
  locale?: SupportedLocale;
}

export interface ProviderDeliveryWebhookPayload {
  request_id?: string;
  provider_message_id?: string;
  event: ProviderDeliveryEventType;
  timestamp?: string;
  error_reason?: string;
  permanent_failure?: boolean;
}

export interface ResumeRequestApiResponse {
  ok: boolean;
  code:
    | "VERIFICATION_SENT"
    | "RESEND_SENT"
    | "DUPLICATE_REQUEST_HANDLED"
    | "VALIDATION_ERROR"
    | "BOT_DETECTED"
    | "RATE_LIMITED"
    | "PERSISTENCE_ERROR"
    | "VERIFICATION_DELIVERY_PENDING_RETRY"
    | "UNSUPPORTED_MEDIA_TYPE"
    | "FORBIDDEN_ORIGIN"
    | "INTERNAL_SERVER_ERROR";
  message: string;
  requestId?: string;
  statusToken?: string;
  expiresAt?: string;
  status?: ResumeRequestStatus;
  deliveryMode: ResumeDeliveryMode;
  slaWindowHours: 24;
  fieldErrors?: {
    name?: string;
    email?: string;
  };
  retryAfterSeconds?: number;
  /**
   * Populated ONLY when running in safe local/test mock mode (`deliveryMode === 'mock'`)
   * so reviewers and automated tests can inspect the single-use OTP without claiming
   * a live external email provider transmitted a message. Never populated in production provider mode.
   */
  mockVerificationCodePreview?: string;
}

export interface ResumeVerifyApiResponse {
  ok: boolean;
  code:
    | "VERIFIED_AND_QUEUED"
    | "VERIFIED_AND_SENT"
    | "ALREADY_VERIFIED_IDEMPOTENT"
    | "DELIVERY_RETRY_SCHEDULED"
    | "DELIVERY_MANUAL_FOLLOW_UP"
    | "INVALID_TOKEN"
    | "TOKEN_EXPIRED"
    | "MAX_ATTEMPTS_EXCEEDED"
    | "REQUEST_NOT_FOUND"
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "UNSUPPORTED_MEDIA_TYPE"
    | "FORBIDDEN_ORIGIN"
    | "INTERNAL_SERVER_ERROR";
  message: string;
  requestId?: string;
  status?: ResumeRequestStatus;
  verifiedAt?: string | null;
  sentAt?: string | null;
  slaDeadlineAt?: string | null;
  slaWindowHours: 24;
  deliveryMode: ResumeDeliveryMode;
  retryAfterSeconds?: number;
}

export interface ResumeStatusApiResponse {
  ok: boolean;
  code:
    | "STATUS_OK"
    | "UNAUTHORIZED_STATUS_TOKEN"
    | "STATUS_TOKEN_EXPIRED"
    | "REQUEST_NOT_FOUND"
    | "RATE_LIMITED"
    | "VALIDATION_ERROR"
    | "FORBIDDEN_ORIGIN"
    | "INTERNAL_SERVER_ERROR";
  message: string;
  requestId?: string;
  status?: ResumeRequestStatus;
  createdAt?: string;
  verifiedAt?: string | null;
  sentAt?: string | null;
  slaDeadlineAt?: string | null;
  slaWindowHours: 24;
  deliveryMode: ResumeDeliveryMode;
}
