import { createHmac } from "node:crypto";
import { assertServerOnlyRuntime } from "./runtime-guard";

assertServerOnlyRuntime("rate-limit");

const DEFAULT_IDENTIFIER_SALT = "iqwanengine-v4-privacy-rate-limit-salt";
export const MAX_RATE_LIMIT_BUCKETS = 5_000;

export type RateLimitScope =
  | "resume_request_client"
  | "resume_request_email"
  | "resume_verify_client"
  | "resume_verify_request_id"
  | "resume_status_client"
  | "resume_webhook_client";

export interface RateLimitPolicy {
  maxRequests: number;
  windowMs: number;
}

export const RATE_LIMIT_POLICIES: Record<RateLimitScope, RateLimitPolicy> = {
  resume_request_client: {
    maxRequests: 6,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  resume_request_email: {
    maxRequests: 3,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  resume_verify_client: {
    maxRequests: 10,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  resume_verify_request_id: {
    maxRequests: 8,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  resume_status_client: {
    maxRequests: 20,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  resume_webhook_client: {
    maxRequests: 30,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
};

export interface RateLimitDecision {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  minimizedKey: string;
}

export function isRateLimitRedisConfigured(): boolean {
  return Boolean(
    process.env.RATE_LIMIT_REDIS_URL?.trim() &&
    process.env.RATE_LIMIT_REDIS_TOKEN?.trim(),
  );
}

/**
 * Privacy minimization (Portfolio v4 Section 4.7 & Section 8.5):
 * Hashes any raw IP / header value into a non-reversible truncated identifier
 * so raw IP addresses are never retained in memory or logs.
 */
export function minimizeClientIdentifier(
  rawIdentifier?: string | null,
): string {
  const input = (rawIdentifier || "anonymous-client").trim().slice(0, 128);
  const salt =
    process.env.RESUME_VERIFICATION_SECRET?.trim() || DEFAULT_IDENTIFIER_SALT;
  const dayBucket = new Date().toISOString().slice(0, 10);
  const digest = createHmac("sha256", salt)
    .update(`client-id:${dayBucket}:${input}`)
    .digest("hex")
    .slice(0, 16);
  return `anon_${digest}`;
}

export function extractMinimizedClientIdentifierFromHeaders(
  headers?: Headers | null,
): string {
  if (!headers) {
    return minimizeClientIdentifier("anonymous-client");
  }
  const forwardedFor = headers.get("x-forwarded-for");
  const firstHop = forwardedFor ? forwardedFor.split(",")[0]?.trim() : null;
  const realIp = headers.get("x-real-ip")?.trim();
  return minimizeClientIdentifier(firstHop || realIp || "anonymous-client");
}

const slidingWindowBuckets = new Map<string, number[]>();

function pruneStaleRateLimitBuckets(nowMs: number, maxWindowMs: number): void {
  const cutoff = nowMs - maxWindowMs;
  for (const [key, timestamps] of slidingWindowBuckets.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      slidingWindowBuckets.delete(key);
    } else if (active.length !== timestamps.length) {
      slidingWindowBuckets.set(key, active);
    }
  }

  // Hard cap against spoofed-header memory exhaustion
  while (slidingWindowBuckets.size >= MAX_RATE_LIMIT_BUCKETS) {
    const oldestInsertedKey = slidingWindowBuckets.keys().next().value;
    if (!oldestInsertedKey) break;
    slidingWindowBuckets.delete(oldestInsertedKey);
  }
}

export function checkRateLimit(
  scope: RateLimitScope,
  rawSubject: string,
  nowMs: number = Date.now(),
  policyOverride?: RateLimitPolicy,
): RateLimitDecision {
  const policy = policyOverride ?? RATE_LIMIT_POLICIES[scope];
  const minimizedSubject = rawSubject.startsWith("anon_")
    ? rawSubject
    : minimizeClientIdentifier(rawSubject);
  const bucketKey = `${scope}:${minimizedSubject}`;

  if (
    !slidingWindowBuckets.has(bucketKey) &&
    slidingWindowBuckets.size >= MAX_RATE_LIMIT_BUCKETS
  ) {
    pruneStaleRateLimitBuckets(nowMs, 15 * 60 * 1000);
  }

  const windowStart = nowMs - policy.windowMs;
  const existingTimestamps = slidingWindowBuckets.get(bucketKey) ?? [];
  const activeTimestamps = existingTimestamps.filter((ts) => ts > windowStart);

  if (activeTimestamps.length >= policy.maxRequests) {
    const oldestActive = activeTimestamps[0] ?? nowMs;
    const retryAfterMs = Math.max(1000, oldestActive + policy.windowMs - nowMs);
    slidingWindowBuckets.set(bucketKey, activeTimestamps);
    return {
      allowed: false,
      limit: policy.maxRequests,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      minimizedKey: minimizedSubject,
    };
  }

  activeTimestamps.push(nowMs);
  slidingWindowBuckets.set(bucketKey, activeTimestamps);

  return {
    allowed: true,
    limit: policy.maxRequests,
    remaining: Math.max(0, policy.maxRequests - activeTimestamps.length),
    retryAfterSeconds: 0,
    minimizedKey: minimizedSubject,
  };
}

export function buildRateLimitHeaders(
  decision: RateLimitDecision,
): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(decision.limit),
    "X-RateLimit-Remaining": String(decision.remaining),
  };
  if (!decision.allowed && decision.retryAfterSeconds > 0) {
    headers["Retry-After"] = String(decision.retryAfterSeconds);
  }
  return headers;
}

export function getRateLimitBucketCountForTest(): number {
  return slidingWindowBuckets.size;
}

export function resetRateLimitStore(): void {
  slidingWindowBuckets.clear();
}
