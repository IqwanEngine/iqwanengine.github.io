// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/lib/validation.ts
// Purpose: Client/Shared text sanitization and email format validation
// ==========================================

export type ProviderDeliveryEventType =
  | "accepted"
  | "delivered"
  | "bounced"
  | "failed";

export interface ProviderDeliveryWebhookPayload {
  request_id?: string;
  provider_message_id?: string;
  event: ProviderDeliveryEventType;
  timestamp?: string;
  error_reason?: string;
  permanent_failure?: boolean;
}

const EMAIL_PATTERN =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const CONTROL_OR_TAG_PATTERN = /[\u0000-\u001F\u007F<>]/;
const OTP_OR_TOKEN_PATTERN = /^[A-Za-z0-9_-]{6,64}$/;
const REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{8,96}$/;
const STATUS_TOKEN_PATTERN = /^[A-Za-z0-9_-]{12,128}$/;

export const MAX_RESUME_REQUEST_BYTES = 4096;
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 120;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
export const MAX_WEBHOOK_REASON_LENGTH = 500;

const FORBIDDEN_PROTOTYPE_KEYS = new Set([
  "__proto__",
  "constructor",
  "prototype",
]);

const ALLOWED_RESUME_REQUEST_KEYS = new Set([
  "name",
  "email",
  "locale",
  "honeypot",
  "company_website",
  "turnstileToken",
  "resendRequestId",
]);

const ALLOWED_RESUME_VERIFY_KEYS = new Set([
  "requestId",
  "token",
  "code",
  "locale",
]);

const ALLOWED_PROVIDER_WEBHOOK_KEYS = new Set([
  "request_id",
  "provider_message_id",
  "event",
  "timestamp",
  "error_reason",
  "permanent_failure",
]);

const ALLOWED_PROVIDER_EVENTS = new Set<ProviderDeliveryEventType>([
  "accepted",
  "delivered",
  "bounced",
  "failed",
]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function hasUnexpectedSchemaKeys(
  record: Record<string, unknown>,
  allowedKeys: ReadonlySet<string>,
): boolean {
  for (const key of Object.getOwnPropertyNames(record)) {
    if (FORBIDDEN_PROTOTYPE_KEYS.has(key) || !allowedKeys.has(key)) {
      return true;
    }
  }
  return false;
}

export function sanitizeSingleLineText(
  input: string,
  maxLength = MAX_NAME_LENGTH,
): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, maxLength);
}

export function normalizeEmailAddress(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmailAddress(email: string): boolean {
  const normalized = normalizeEmailAddress(email);
  if (normalized.length < 5 || normalized.length > MAX_EMAIL_LENGTH) {
    return false;
  }
  if (normalized.includes("..") || CONTROL_OR_TAG_PATTERN.test(normalized)) {
    return false;
  }
  return EMAIL_PATTERN.test(normalized);
}

export function isValidVerificationTokenFormat(token: string): boolean {
  const cleaned = token.trim();
  return OTP_OR_TOKEN_PATTERN.test(cleaned);
}

export function isValidRequestIdFormat(requestId: string): boolean {
  return REQUEST_ID_PATTERN.test(requestId.trim());
}

export interface ValidatedResumeRequestInput {
  valid: boolean;
  name: string;
  emailNormalized: string;
  locale: "en" | "ms";
  honeypotTriggered: boolean;
  turnstileToken?: string;
  resendRequestId?: string;
  fieldErrors: {
    name?: string;
    email?: string;
  };
  errorReason?: string;
}

export function validateResumeRequestInput(
  rawPayload: unknown,
  rawBodyByteLength?: number,
): ValidatedResumeRequestInput {
  if (
    typeof rawBodyByteLength === "number" &&
    rawBodyByteLength > MAX_RESUME_REQUEST_BYTES
  ) {
    return {
      valid: false,
      name: "",
      emailNormalized: "",
      locale: "en",
      honeypotTriggered: false,
      fieldErrors: {},
      errorReason: "PAYLOAD_TOO_LARGE",
    };
  }

  if (!isPlainRecord(rawPayload)) {
    return {
      valid: false,
      name: "",
      emailNormalized: "",
      locale: "en",
      honeypotTriggered: false,
      fieldErrors: {},
      errorReason: "MALFORMED_JSON_OBJECT",
    };
  }

  const locale = rawPayload.locale === "ms" ? "ms" : "en";

  if (hasUnexpectedSchemaKeys(rawPayload, ALLOWED_RESUME_REQUEST_KEYS)) {
    return {
      valid: false,
      name: "",
      emailNormalized: "",
      locale,
      honeypotTriggered: false,
      fieldErrors: {},
      errorReason: "UNEXPECTED_SCHEMA_FIELD",
    };
  }

  if (
    rawPayload.locale !== undefined &&
    rawPayload.locale !== "en" &&
    rawPayload.locale !== "ms"
  ) {
    return {
      valid: false,
      name: "",
      emailNormalized: "",
      locale: "en",
      honeypotTriggered: false,
      fieldErrors: {},
      errorReason: "INVALID_LOCALE_ENUM",
    };
  }

  if (
    (rawPayload.honeypot !== undefined &&
      typeof rawPayload.honeypot !== "string") ||
    (rawPayload.company_website !== undefined &&
      typeof rawPayload.company_website !== "string") ||
    (rawPayload.turnstileToken !== undefined &&
      typeof rawPayload.turnstileToken !== "string") ||
    (rawPayload.resendRequestId !== undefined &&
      typeof rawPayload.resendRequestId !== "string")
  ) {
    return {
      valid: false,
      name: "",
      emailNormalized: "",
      locale,
      honeypotTriggered: false,
      fieldErrors: {},
      errorReason: "INVALID_FIELD_TYPE",
    };
  }

  const honeypotValue =
    typeof rawPayload.honeypot === "string"
      ? rawPayload.honeypot.trim()
      : typeof rawPayload.company_website === "string"
        ? rawPayload.company_website.trim()
        : "";

  if (honeypotValue.length > 0) {
    return {
      valid: false,
      name: "",
      emailNormalized: "",
      locale,
      honeypotTriggered: true,
      fieldErrors: {},
      errorReason: "HONEYPOT_TRIGGERED",
    };
  }

  const rawName = typeof rawPayload.name === "string" ? rawPayload.name : "";
  const rawEmail = typeof rawPayload.email === "string" ? rawPayload.email : "";
  const fieldErrors: { name?: string; email?: string } = {};

  if (typeof rawPayload.name !== "string") {
    fieldErrors.name =
      locale === "ms"
        ? "Sila masukkan nama penuh anda."
        : "Please enter your full name.";
  } else if (rawName.trim().length > MAX_NAME_LENGTH) {
    fieldErrors.name =
      locale === "ms"
        ? `Nama penuh tidak boleh melebihi ${MAX_NAME_LENGTH} aksara.`
        : `Full name must not exceed ${MAX_NAME_LENGTH} characters.`;
  } else if (CONTROL_OR_TAG_PATTERN.test(rawName)) {
    fieldErrors.name =
      locale === "ms"
        ? "Nama penuh mengandungi aksara yang tidak dibenarkan."
        : "Full name contains disallowed characters.";
  }

  const cleanName = sanitizeSingleLineText(rawName, MAX_NAME_LENGTH);
  if (!fieldErrors.name) {
    if (!cleanName) {
      fieldErrors.name =
        locale === "ms"
          ? "Sila masukkan nama penuh anda."
          : "Please enter your full name.";
    } else if (cleanName.length < MIN_NAME_LENGTH) {
      fieldErrors.name =
        locale === "ms"
          ? "Nama penuh mesti sekurang-kurangnya 2 aksara."
          : "Full name must be at least 2 characters.";
    }
  }

  const emailNormalized = normalizeEmailAddress(rawEmail);
  if (typeof rawPayload.email !== "string" || !emailNormalized) {
    fieldErrors.email =
      locale === "ms"
        ? "Sila masukkan alamat emel anda."
        : "Please enter your email address.";
  } else if (!isValidEmailAddress(emailNormalized)) {
    fieldErrors.email =
      locale === "ms"
        ? "Sila masukkan alamat emel yang sah."
        : "Please enter a valid email address.";
  }

  let turnstileToken: string | undefined;
  if (typeof rawPayload.turnstileToken === "string") {
    const trimmedTurnstile = rawPayload.turnstileToken.trim();
    if (trimmedTurnstile.length > MAX_TURNSTILE_TOKEN_LENGTH) {
      return {
        valid: false,
        name: cleanName,
        emailNormalized,
        locale,
        honeypotTriggered: false,
        fieldErrors,
        errorReason: "TURNSTILE_TOKEN_TOO_LONG",
      };
    }
    if (trimmedTurnstile.length > 0) {
      turnstileToken = trimmedTurnstile;
    }
  }

  let resendRequestId: string | undefined;
  if (typeof rawPayload.resendRequestId === "string") {
    const trimmedResendId = rawPayload.resendRequestId.trim();
    if (trimmedResendId.length > 0) {
      if (!isValidRequestIdFormat(trimmedResendId)) {
        return {
          valid: false,
          name: cleanName,
          emailNormalized,
          locale,
          honeypotTriggered: false,
          fieldErrors,
          errorReason: "INVALID_RESEND_REQUEST_ID",
        };
      }
      resendRequestId = trimmedResendId;
    }
  }

  const valid = Object.keys(fieldErrors).length === 0;

  return {
    valid,
    name: cleanName,
    emailNormalized,
    locale,
    honeypotTriggered: false,
    turnstileToken,
    resendRequestId,
    fieldErrors,
    errorReason: valid ? undefined : "FIELD_VALIDATION_FAILED",
  };
}

export interface ValidatedVerifyInput {
  valid: boolean;
  requestId: string;
  token: string;
  locale: "en" | "ms";
  errorReason?: string;
}

export function validateVerifyRequestInput(
  rawPayload: unknown,
  rawBodyByteLength?: number,
): ValidatedVerifyInput {
  if (
    typeof rawBodyByteLength === "number" &&
    rawBodyByteLength > MAX_RESUME_REQUEST_BYTES
  ) {
    return {
      valid: false,
      requestId: "",
      token: "",
      locale: "en",
      errorReason: "PAYLOAD_TOO_LARGE",
    };
  }

  if (!isPlainRecord(rawPayload)) {
    return {
      valid: false,
      requestId: "",
      token: "",
      locale: "en",
      errorReason: "MALFORMED_JSON_OBJECT",
    };
  }

  const locale = rawPayload.locale === "ms" ? "ms" : "en";

  if (hasUnexpectedSchemaKeys(rawPayload, ALLOWED_RESUME_VERIFY_KEYS)) {
    return {
      valid: false,
      requestId: "",
      token: "",
      locale,
      errorReason: "UNEXPECTED_SCHEMA_FIELD",
    };
  }

  if (
    rawPayload.locale !== undefined &&
    rawPayload.locale !== "en" &&
    rawPayload.locale !== "ms"
  ) {
    return {
      valid: false,
      requestId: "",
      token: "",
      locale: "en",
      errorReason: "INVALID_LOCALE_ENUM",
    };
  }

  const requestId =
    typeof rawPayload.requestId === "string" ? rawPayload.requestId.trim() : "";
  const token =
    typeof rawPayload.token === "string"
      ? rawPayload.token.trim()
      : typeof rawPayload.code === "string"
        ? rawPayload.code.trim()
        : "";

  if (!requestId || !isValidRequestIdFormat(requestId)) {
    return {
      valid: false,
      requestId: "",
      token: "",
      locale,
      errorReason: "INVALID_REQUEST_ID",
    };
  }

  if (!token || !isValidVerificationTokenFormat(token)) {
    return {
      valid: false,
      requestId,
      token: "",
      locale,
      errorReason: "INVALID_TOKEN_FORMAT",
    };
  }

  return {
    valid: true,
    requestId,
    token,
    locale,
  };
}

export interface ValidatedProviderWebhookResult {
  valid: boolean;
  payload?: ProviderDeliveryWebhookPayload;
  errorReason?: string;
}

export function validateProviderWebhookPayload(
  rawPayload: unknown,
): ValidatedProviderWebhookResult {
  if (!isPlainRecord(rawPayload)) {
    return {
      valid: false,
      errorReason: "MALFORMED_WEBHOOK_OBJECT",
    };
  }

  if (hasUnexpectedSchemaKeys(rawPayload, ALLOWED_PROVIDER_WEBHOOK_KEYS)) {
    return {
      valid: false,
      errorReason: "UNEXPECTED_WEBHOOK_FIELD",
    };
  }

  const event = rawPayload.event;
  if (
    typeof event !== "string" ||
    !ALLOWED_PROVIDER_EVENTS.has(event as ProviderDeliveryEventType)
  ) {
    return {
      valid: false,
      errorReason: "INVALID_WEBHOOK_EVENT",
    };
  }

  const requestId =
    typeof rawPayload.request_id === "string"
      ? rawPayload.request_id.trim()
      : undefined;
  const providerMessageId =
    typeof rawPayload.provider_message_id === "string"
      ? rawPayload.provider_message_id.trim()
      : undefined;

  if (
    (rawPayload.request_id !== undefined &&
      typeof rawPayload.request_id !== "string") ||
    (rawPayload.provider_message_id !== undefined &&
      typeof rawPayload.provider_message_id !== "string") ||
    (rawPayload.timestamp !== undefined &&
      typeof rawPayload.timestamp !== "string") ||
    (rawPayload.error_reason !== undefined &&
      typeof rawPayload.error_reason !== "string") ||
    (rawPayload.permanent_failure !== undefined &&
      typeof rawPayload.permanent_failure !== "boolean")
  ) {
    return {
      valid: false,
      errorReason: "INVALID_WEBHOOK_FIELD_TYPE",
    };
  }

  if (!requestId && !providerMessageId) {
    return {
      valid: false,
      errorReason: "MISSING_WEBHOOK_CORRELATION_ID",
    };
  }

  if (requestId && !isValidRequestIdFormat(requestId)) {
    return {
      valid: false,
      errorReason: "INVALID_WEBHOOK_REQUEST_ID",
    };
  }

  if (providerMessageId && !REQUEST_ID_PATTERN.test(providerMessageId)) {
    return {
      valid: false,
      errorReason: "INVALID_PROVIDER_MESSAGE_ID",
    };
  }

  let timestamp: string | undefined;
  if (typeof rawPayload.timestamp === "string" && rawPayload.timestamp.trim()) {
    const parsedTs = Date.parse(rawPayload.timestamp.trim());
    if (Number.isNaN(parsedTs)) {
      return {
        valid: false,
        errorReason: "INVALID_WEBHOOK_TIMESTAMP",
      };
    }
    timestamp = new Date(parsedTs).toISOString();
  }

  const errorReason =
    typeof rawPayload.error_reason === "string"
      ? sanitizeSingleLineText(
          rawPayload.error_reason,
          MAX_WEBHOOK_REASON_LENGTH,
        )
      : undefined;

  return {
    valid: true,
    payload: {
      event: event as ProviderDeliveryEventType,
      request_id: requestId,
      provider_message_id: providerMessageId,
      timestamp,
      error_reason: errorReason,
      permanent_failure:
        typeof rawPayload.permanent_failure === "boolean"
          ? rawPayload.permanent_failure
          : undefined,
    },
  };
}

export interface ValidatedStatusQueryResult {
  valid: boolean;
  requestId: string;
  statusToken: string;
  locale: "en" | "ms";
  errorReason?: string;
}

export function validateStatusQueryInput(input: {
  requestId: string;
  statusToken: string;
  localeParam?: string | null;
}): ValidatedStatusQueryResult {
  const locale = input.localeParam === "ms" ? "ms" : "en";
  const requestId = input.requestId.trim();
  const statusToken = input.statusToken.trim();

  if (!requestId || !isValidRequestIdFormat(requestId)) {
    return {
      valid: false,
      requestId: "",
      statusToken: "",
      locale,
      errorReason: "INVALID_REQUEST_ID",
    };
  }

  if (!statusToken || !STATUS_TOKEN_PATTERN.test(statusToken)) {
    return {
      valid: false,
      requestId,
      statusToken: "",
      locale,
      errorReason: "INVALID_STATUS_TOKEN_FORMAT",
    };
  }

  return {
    valid: true,
    requestId,
    statusToken,
    locale,
  };
}
