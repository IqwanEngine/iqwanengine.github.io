import type {
  ResumeOutboxRecord,
  ResumeRequestRecord,
} from '@/types/resume-request';
import { assertServerOnlyRuntime } from './runtime-guard';

assertServerOnlyRuntime('data-retention');

export const DEFAULT_DELIVERED_RETENTION_DAYS = 30;
export const DEFAULT_EXPIRED_RETENTION_DAYS = 7;
export const MAX_OPERATIONAL_RETENTION_DAYS = 90;

const DAY_MS = 24 * 60 * 60 * 1000;

export interface DataRetentionPolicy {
  deliveredRetentionDays: number;
  expiredRetentionDays: number;
  maxOperationalRetentionDays: number;
}

export interface DataRetentionSweepSummary {
  evaluatedCount: number;
  purgedSentCount: number;
  purgedExpiredCount: number;
  purgedStaleOperationalCount: number;
  purgedOutboxCount: number;
  purgedRequestIds: string[];
  policy: DataRetentionPolicy;
}

export function resolveDataRetentionPolicy(
  env: NodeJS.ProcessEnv = process.env,
): DataRetentionPolicy {
  const rawDays = env.RESUME_RETENTION_DAYS?.trim();
  let deliveredDays = DEFAULT_DELIVERED_RETENTION_DAYS;

  if (rawDays) {
    const parsed = Number.parseInt(rawDays, 10);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 365) {
      deliveredDays = parsed;
    }
  }

  return {
    deliveredRetentionDays: deliveredDays,
    expiredRetentionDays: DEFAULT_EXPIRED_RETENTION_DAYS,
    maxOperationalRetentionDays: Math.max(
      deliveredDays,
      MAX_OPERATIONAL_RETENTION_DAYS,
    ),
  };
}

export type RetentionAction =
  | { shouldPurge: false }
  | {
      shouldPurge: true;
      reason: 'DELIVERED_RETENTION_ELAPSED' | 'EXPIRED_RETENTION_ELAPSED' | 'MAX_OPERATIONAL_CAP_ELAPSED';
    };

/**
 * Evaluates whether a stored Executive Brief request record has exceeded its
 * permitted retention window (Portfolio v4 Section 4.7 & Section 8.5):
 * - `SENT`: purged 30 days after `sent_at` (or `updated_at` fallback).
 * - `EXPIRED`: purged 7 days after `verification_expires_at` so unverified PII is minimized.
 * - Any stale unresolved record: hard-capped at `maxOperationalRetentionDays` (90 days).
 */
export function evaluateRecordRetention(
  record: ResumeRequestRecord,
  nowMs: number = Date.now(),
  policy: DataRetentionPolicy = resolveDataRetentionPolicy(),
): RetentionAction {
  if (record.status === 'SENT') {
    const referenceMs = Date.parse(record.sent_at || record.updated_at);
    if (
      Number.isFinite(referenceMs) &&
      nowMs - referenceMs >= policy.deliveredRetentionDays * DAY_MS
    ) {
      return {
        shouldPurge: true,
        reason: 'DELIVERED_RETENTION_ELAPSED',
      };
    }
    return { shouldPurge: false };
  }

  if (record.status === 'EXPIRED') {
    const referenceMs = Date.parse(
      record.verification_expires_at || record.updated_at,
    );
    if (
      Number.isFinite(referenceMs) &&
      nowMs - referenceMs >= policy.expiredRetentionDays * DAY_MS
    ) {
      return {
        shouldPurge: true,
        reason: 'EXPIRED_RETENTION_ELAPSED',
      };
    }
    return { shouldPurge: false };
  }

  const createdMs = Date.parse(record.created_at);
  if (
    Number.isFinite(createdMs) &&
    nowMs - createdMs >= policy.maxOperationalRetentionDays * DAY_MS
  ) {
    return {
      shouldPurge: true,
      reason: 'MAX_OPERATIONAL_CAP_ELAPSED',
    };
  }

  return { shouldPurge: false };
}

/**
 * Sweeps durable request and outbox maps to purge records past their retention window.
 */
export function executeStoreRetentionSweep(
  requestMap: Map<string, ResumeRequestRecord>,
  outboxMap: Map<string, ResumeOutboxRecord>,
  nowMs: number = Date.now(),
  policy: DataRetentionPolicy = resolveDataRetentionPolicy(),
): DataRetentionSweepSummary {
  let evaluatedCount = 0;
  let purgedSentCount = 0;
  let purgedExpiredCount = 0;
  let purgedStaleOperationalCount = 0;
  const purgedRequestIds: string[] = [];

  for (const [requestId, record] of requestMap.entries()) {
    evaluatedCount += 1;
    const decision = evaluateRecordRetention(record, nowMs, policy);
    if (!decision.shouldPurge) continue;

    requestMap.delete(requestId);
    purgedRequestIds.push(requestId);

    if (decision.reason === 'DELIVERED_RETENTION_ELAPSED') {
      purgedSentCount += 1;
    } else if (decision.reason === 'EXPIRED_RETENTION_ELAPSED') {
      purgedExpiredCount += 1;
    } else {
      purgedStaleOperationalCount += 1;
    }
  }

  let purgedOutboxCount = 0;
  if (purgedRequestIds.length > 0) {
    const purgedSet = new Set(purgedRequestIds);
    for (const [outboxId, outbox] of outboxMap.entries()) {
      if (purgedSet.has(outbox.request_id)) {
        outboxMap.delete(outboxId);
        purgedOutboxCount += 1;
      }
    }
  }

  return {
    evaluatedCount,
    purgedSentCount,
    purgedExpiredCount,
    purgedStaleOperationalCount,
    purgedOutboxCount,
    purgedRequestIds,
    policy,
  };
}

/**
 * Reference scheduled SQL purge statement for production Supabase / PostgreSQL (`pg_cron`).
 */
export const SUPABASE_RETENTION_SQL_SPEC = `
-- Delete delivered Executive Brief requests older than 30 days and unverified expired requests older than 7 days
DELETE FROM public.resume_outbox
WHERE request_id IN (
  SELECT request_id FROM public.resume_requests
  WHERE (status = 'SENT' AND COALESCE(sent_at, updated_at) <= NOW() - INTERVAL '30 days')
     OR (status = 'EXPIRED' AND verification_expires_at <= NOW() - INTERVAL '7 days')
     OR (created_at <= NOW() - INTERVAL '90 days')
);

DELETE FROM public.resume_requests
WHERE (status = 'SENT' AND COALESCE(sent_at, updated_at) <= NOW() - INTERVAL '30 days')
   OR (status = 'EXPIRED' AND verification_expires_at <= NOW() - INTERVAL '7 days')
   OR (created_at <= NOW() - INTERVAL '90 days');
`.trim();
