import { assertServerOnlyRuntime } from './runtime-guard';

assertServerOnlyRuntime('logger');

export type SecurityLogLevel = 'info' | 'warn' | 'error';

export type SecurityEventType =
  | 'rate_limit_exceeded'
  | 'bot_mitigation_blocked'
  | 'schema_validation_failed'
  | 'unsupported_media_type'
  | 'cross_origin_blocked'
  | 'webhook_signature_invalid'
  | 'verification_token_invalid'
  | 'verification_max_attempts'
  | 'delivery_retry_scheduled'
  | 'delivery_escalated_manual'
  | 'data_retention_sweep'
  | 'unhandled_api_exception';

export interface SecurityLogEntry {
  timestamp: string;
  level: SecurityLogLevel;
  event: SecurityEventType;
  route?: string;
  requestId?: string;
  clientIdMinimized?: string;
  message: string;
  metadata?: Record<string, string | number | boolean | null>;
}

const SENSITIVE_KEY_PATTERN =
  /(otp|token|code|secret|password|apikey|api_key|authorization|cookie|service_role|verification_hash|status_token_hash|contentbase64|pdfartifact|rawip|^ip$|email|name)/i;

const EMAIL_SCRUB_PATTERN =
  /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+/g;
const IPV4_SCRUB_PATTERN = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const BEARER_SCRUB_PATTERN = /\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi;
const OTP_INLINE_SCRUB_PATTERN = /\b\d{6}\b/g;

const MAX_LOG_RING_BUFFER = 250;
const capturedLogs: SecurityLogEntry[] = [];

/**
 * Scrubs PII, raw IP addresses, bearer tokens, emails, and potential 6-digit OTPs
 * from free-form log strings (Portfolio v4 Section 8.5 & Section 9.5).
 */
export function scrubSensitiveString(input: string): string {
  return input
    .replace(BEARER_SCRUB_PATTERN, 'Bearer [REDACTED_TOKEN]')
    .replace(EMAIL_SCRUB_PATTERN, '[REDACTED_EMAIL]')
    .replace(IPV4_SCRUB_PATTERN, '[REDACTED_IP]')
    .replace(OTP_INLINE_SCRUB_PATTERN, '[REDACTED_CODE]')
    .slice(0, 500);
}

export function sanitizeLogMetadata(
  raw?: Record<string, unknown>,
): Record<string, string | number | boolean | null> | undefined {
  if (!raw) return undefined;

  const clean: Record<string, string | number | boolean | null> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      clean[key] = '[REDACTED]';
      continue;
    }

    if (value === null) {
      clean[key] = null;
    } else if (typeof value === 'boolean' || typeof value === 'number') {
      clean[key] = value;
    } else if (typeof value === 'string') {
      clean[key] = scrubSensitiveString(value);
    } else {
      clean[key] = '[OMITTED_COMPLEX_VALUE]';
    }
  }

  return clean;
}

export function sanitizeErrorForLog(error: unknown): {
  errorName: string;
  errorSummary: string;
} {
  if (error instanceof Error) {
    return {
      errorName: error.name || 'Error',
      errorSummary: scrubSensitiveString(error.message || 'Unhandled error'),
    };
  }
  return {
    errorName: 'UnknownError',
    errorSummary: 'Non-Error exception thrown',
  };
}

/**
 * Privacy-conscious structured security event logger.
 * Never writes plaintext OTPs, tokens, emails, raw IPs, or stack traces.
 */
export function logSecurityEvent(input: {
  level: SecurityLogLevel;
  event: SecurityEventType;
  message: string;
  route?: string;
  requestId?: string;
  clientIdMinimized?: string;
  metadata?: Record<string, unknown>;
  nowIso?: string;
}): SecurityLogEntry {
  const entry: SecurityLogEntry = {
    timestamp: input.nowIso ?? new Date().toISOString(),
    level: input.level,
    event: input.event,
    route: input.route,
    requestId: input.requestId,
    clientIdMinimized:
      input.clientIdMinimized && input.clientIdMinimized.startsWith('anon_')
        ? input.clientIdMinimized
        : input.clientIdMinimized
          ? '[REDACTED_CLIENT_ID]'
          : undefined,
    message: scrubSensitiveString(input.message),
    metadata: sanitizeLogMetadata(input.metadata),
  };

  if (capturedLogs.length >= MAX_LOG_RING_BUFFER) {
    capturedLogs.shift();
  }
  capturedLogs.push(entry);

  if (
    process.env.NODE_ENV !== 'test' &&
    process.env.SECURITY_LOG_STDOUT === 'true'
  ) {
    process.stderr.write(`${JSON.stringify(entry)}\n`);
  }

  return entry;
}

export function getCapturedSecurityLogs(): ReadonlyArray<SecurityLogEntry> {
  return [...capturedLogs];
}

export function resetSecurityLogs(): void {
  capturedLogs.length = 0;
}
