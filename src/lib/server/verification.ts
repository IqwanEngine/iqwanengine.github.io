import {
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";
import { assertServerOnlyRuntime } from "./runtime-guard";

assertServerOnlyRuntime("verification");

const MOCK_FALLBACK_VERIFICATION_SECRET =
  "iqwanengine-v4-dev-mock-verification-secret-do-not-use-in-prod";

export const DEFAULT_VERIFICATION_TTL_MS = 15 * 60 * 1000; // 15 minutes
export const DEFAULT_STATUS_TOKEN_TTL_MS = 48 * 60 * 60 * 1000; // 48 hours
export const SLA_DELIVERY_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours
const TURNSTILE_VERIFY_TIMEOUT_MS = 4000;

export function isVerificationSecretConfigured(): boolean {
  const secret = process.env.RESUME_VERIFICATION_SECRET;
  return typeof secret === "string" && secret.trim().length >= 16;
}

export function isWebhookSigningSecretConfigured(): boolean {
  const secret = process.env.EMAIL_WEBHOOK_SIGNING_SECRET;
  return typeof secret === "string" && secret.trim().length >= 16;
}

function resolveVerificationSecret(secretOverride?: string): string {
  if (typeof secretOverride === "string" && secretOverride.trim().length > 0) {
    return secretOverride.trim();
  }
  const envSecret = process.env.RESUME_VERIFICATION_SECRET;
  if (typeof envSecret === "string" && envSecret.trim().length > 0) {
    return envSecret.trim();
  }
  if (
    process.env.NODE_ENV === "production" &&
    process.env.RESUME_EMAIL_PROVIDER_API_KEY?.trim()
  ) {
    throw new Error(
      "RESUME_VERIFICATION_SECRET must be configured in production when live email delivery is enabled.",
    );
  }
  return MOCK_FALLBACK_VERIFICATION_SECRET;
}

export function generateOtpCode(): string {
  const value = randomInt(100000, 1000000);
  return String(value);
}

export function generateRequestId(): string {
  return `req_${randomBytes(12).toString("hex")}`;
}

export function generateStatusToken(): string {
  return `st_${randomBytes(18).toString("hex")}`;
}

export function hashVerificationToken(
  token: string,
  requestId: string,
  secretOverride?: string,
): string {
  const secret = resolveVerificationSecret(secretOverride);
  const normalizedToken = token.trim();
  return createHmac("sha256", secret)
    .update(`otp:${requestId}:${normalizedToken}`)
    .digest("hex");
}

export function verifyTokenHash(
  candidateToken: string,
  requestId: string,
  expectedHash: string,
  secretOverride?: string,
): boolean {
  if (!expectedHash || expectedHash === "CONSUMED") {
    return false;
  }
  const candidateHash = hashVerificationToken(
    candidateToken,
    requestId,
    secretOverride,
  );
  const candidateBuffer = Buffer.from(candidateHash, "utf8");
  const expectedBuffer = Buffer.from(expectedHash, "utf8");

  if (candidateBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(candidateBuffer, expectedBuffer);
}

export function hashStatusToken(
  statusToken: string,
  requestId: string,
  secretOverride?: string,
): string {
  const secret = resolveVerificationSecret(secretOverride);
  return createHmac("sha256", secret)
    .update(`status:${requestId}:${statusToken.trim()}`)
    .digest("hex");
}

export function verifyStatusTokenHash(
  candidateStatusToken: string,
  requestId: string,
  expectedHash: string,
  secretOverride?: string,
): boolean {
  if (!candidateStatusToken || !expectedHash) {
    return false;
  }
  const candidateHash = hashStatusToken(
    candidateStatusToken,
    requestId,
    secretOverride,
  );
  const candidateBuffer = Buffer.from(candidateHash, "utf8");
  const expectedBuffer = Buffer.from(expectedHash, "utf8");

  if (candidateBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(candidateBuffer, expectedBuffer);
}

export function computeIdempotencyKey(
  scope: "request" | "delivery" | "verification_email",
  emailNormalized: string,
  qualifier: string,
): string {
  const digest = createHash("sha256")
    .update(`${scope}:${emailNormalized.toLowerCase()}:${qualifier}`)
    .digest("hex")
    .slice(0, 32);
  return `idem_${scope}_${digest}`;
}

export function isTimestampExpired(
  expiresAtIso: string,
  nowMs: number = Date.now(),
): boolean {
  const expiresMs = Date.parse(expiresAtIso);
  if (Number.isNaN(expiresMs)) {
    return true;
  }
  return nowMs >= expiresMs;
}

/**
 * Verifies signed email-provider delivery webhooks via constant-time HMAC comparison.
 * Fails closed in production (`NODE_ENV === 'production'`) if `EMAIL_WEBHOOK_SIGNING_SECRET`
 * is not configured so the development mock secret can never be used to forge production webhooks.
 */
export function verifyProviderWebhookSignature(
  rawPayload: string,
  signatureHeader: string | null,
  secretOverride?: string,
): boolean {
  if (!signatureHeader || signatureHeader.trim().length === 0) {
    return false;
  }

  const configuredSecret =
    secretOverride?.trim() || process.env.EMAIL_WEBHOOK_SIGNING_SECRET?.trim();

  if (!configuredSecret && process.env.NODE_ENV === "production") {
    return false;
  }

  const secret = configuredSecret || MOCK_FALLBACK_VERIFICATION_SECRET;

  const expectedSignature = createHmac("sha256", secret)
    .update(rawPayload)
    .digest("hex");

  const cleanHeader = signatureHeader.trim().replace(/^sha256=/i, "");
  if (!/^[a-fA-F0-9]{64}$/.test(cleanHeader)) {
    return false;
  }

  const candidateBuffer = Buffer.from(cleanHeader.toLowerCase(), "utf8");
  const expectedBuffer = Buffer.from(expectedSignature.toLowerCase(), "utf8");

  if (candidateBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(candidateBuffer, expectedBuffer);
}

export interface BotMitigationResult {
  allowed: boolean;
  mode: "mock" | "configured";
  reason?: string;
}

export type TurnstileVerifierFn = (
  token: string,
  secret: string,
) => Promise<boolean>;

let customTurnstileVerifier: TurnstileVerifierFn | null = null;

export function setTurnstileVerifierForTest(
  verifier: TurnstileVerifierFn | null,
): void {
  customTurnstileVerifier = verifier;
}

async function verifyTurnstileWithCloudflare(
  token: string,
  secret: string,
): Promise<boolean> {
  if (customTurnstileVerifier) {
    return customTurnstileVerifier(token, secret);
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    TURNSTILE_VERIFY_TIMEOUT_MS,
  );

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
    });
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
        signal: controller.signal,
      },
    );
    if (!response.ok) {
      return false;
    }
    const result = (await response.json()) as { success?: unknown };
    return result.success === true;
  } catch {
    // Fail closed if Turnstile is configured in environment and verification fails
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function verifyBotMitigationHook(input: {
  honeypotTriggered: boolean;
  turnstileToken?: string;
}): Promise<BotMitigationResult> {
  if (input.honeypotTriggered) {
    return {
      allowed: false,
      mode: process.env.TURNSTILE_SECRET_KEY?.trim() ? "configured" : "mock",
      reason: "HONEYPOT_TRIGGERED",
    };
  }

  if (input.turnstileToken === "__BOT_CHALLENGE_FAILED__") {
    return {
      allowed: false,
      mode: process.env.TURNSTILE_SECRET_KEY?.trim() ? "configured" : "mock",
      reason: "TURNSTILE_CHALLENGE_FAILED",
    };
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!turnstileSecret) {
    return {
      allowed: true,
      mode: "mock",
    };
  }

  if (!input.turnstileToken) {
    return {
      allowed: false,
      mode: "configured",
      reason: "MISSING_TURNSTILE_TOKEN",
    };
  }

  const verified = await verifyTurnstileWithCloudflare(
    input.turnstileToken,
    turnstileSecret,
  );
  if (!verified) {
    return {
      allowed: false,
      mode: "configured",
      reason: "TURNSTILE_CHALLENGE_FAILED",
    };
  }

  return {
    allowed: true,
    mode: "configured",
  };
}
