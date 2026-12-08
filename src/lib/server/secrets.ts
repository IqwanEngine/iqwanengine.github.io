import { assertServerOnlyRuntime } from './runtime-guard';

assertServerOnlyRuntime('secrets');

/**
 * Safe public environment variables explicitly permitted for browser exposure.
 * Every other operational variable MUST remain server-only (no `NEXT_PUBLIC_` prefix).
 */
export const ALLOWED_PUBLIC_ENV_VARS = new Set<string>([
  'NEXT_PUBLIC_SITE_URL',
  'NEXT_PUBLIC_LINKEDIN_URL',
  'NEXT_PUBLIC_GITHUB_URL',
  'NEXT_PUBLIC_CONTACT_EMAIL',
  'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
]);

const FORBIDDEN_PUBLIC_SECRET_NAME_PATTERN =
  /^NEXT_PUBLIC_.*(SECRET|PRIVATE|SERVICE_ROLE|API_KEY|PASSWORD|WEBHOOK|REDIS|DATABASE|SUPABASE_KEY|BOT_TOKEN|ACCESS_TOKEN|AUTH_TOKEN)/i;

export interface EnvironmentSecurityFinding {
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  code:
    | 'FORBIDDEN_PUBLIC_SECRET_VAR'
    | 'UNRECOGNIZED_PUBLIC_VAR'
    | 'WEAK_VERIFICATION_SECRET'
    | 'WEAK_WEBHOOK_SECRET'
    | 'PRODUCTION_MISSING_VERIFICATION_SECRET'
    | 'SUPABASE_RLS_UNVERIFIED_EXTERNAL';
  variableName?: string;
  detail: string;
}

export interface EnvironmentSecurityAuditReport {
  safeForClientBundle: boolean;
  supabaseConfigured: boolean;
  supabaseRlsStatus: 'NOT_CONFIGURED_LOCAL_MOCK' | 'REQUIRES_LIVE_RLS_TEST_BEFORE_RELEASE';
  findings: EnvironmentSecurityFinding[];
}

export function auditEnvironmentSecurity(
  env: Record<string, string | undefined> = process.env,
): EnvironmentSecurityAuditReport {
  const findings: EnvironmentSecurityFinding[] = [];
  let safeForClientBundle = true;
  const isProd = env.NODE_ENV === 'production';

  for (const [key, value] of Object.entries(env)) {
    if (!key.startsWith('NEXT_PUBLIC_')) continue;
    if (value === undefined) continue;

    if (FORBIDDEN_PUBLIC_SECRET_NAME_PATTERN.test(key)) {
      safeForClientBundle = false;
      findings.push({
        severity: 'CRITICAL',
        code: 'FORBIDDEN_PUBLIC_SECRET_VAR',
        variableName: key,
        detail: `Environment variable "${key}" uses the NEXT_PUBLIC_ prefix with a privileged secret naming pattern and would be leaked into browser bundles.`,
      });
      continue;
    }

    if (!ALLOWED_PUBLIC_ENV_VARS.has(key)) {
      findings.push({
        severity: 'WARNING',
        code: 'UNRECOGNIZED_PUBLIC_VAR',
        variableName: key,
        detail: `Environment variable "${key}" is prefixed with NEXT_PUBLIC_ but is not in the approved public configuration allowlist.`,
      });
    }
  }

  const verificationSecret = env.RESUME_VERIFICATION_SECRET?.trim() ?? '';
  const emailConfigured = Boolean(
    env.RESUME_EMAIL_PROVIDER_API_KEY?.trim() && env.RESUME_EMAIL_FROM?.trim(),
  );

  if (isProd && emailConfigured && verificationSecret.length < 32) {
    findings.push({
      severity: 'CRITICAL',
      code: 'PRODUCTION_MISSING_VERIFICATION_SECRET',
      variableName: 'RESUME_VERIFICATION_SECRET',
      detail:
        'Production email delivery requires RESUME_VERIFICATION_SECRET of at least 32 characters.',
    });
  } else if (verificationSecret.length > 0 && verificationSecret.length < 32) {
    findings.push({
      severity: 'WARNING',
      code: 'WEAK_VERIFICATION_SECRET',
      variableName: 'RESUME_VERIFICATION_SECRET',
      detail:
        'RESUME_VERIFICATION_SECRET should be at least 32 random characters for strong HMAC entropy.',
    });
  }

  const webhookSecret = env.EMAIL_WEBHOOK_SIGNING_SECRET?.trim() ?? '';
  if (webhookSecret.length > 0 && webhookSecret.length < 24) {
    findings.push({
      severity: 'WARNING',
      code: 'WEAK_WEBHOOK_SECRET',
      variableName: 'EMAIL_WEBHOOK_SIGNING_SECRET',
      detail:
        'EMAIL_WEBHOOK_SIGNING_SECRET should be at least 24 random characters.',
    });
  }

  const supabaseConfigured = Boolean(
    env.SUPABASE_URL?.trim() && env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
  );

  findings.push({
    severity: 'INFO',
    code: 'SUPABASE_RLS_UNVERIFIED_EXTERNAL',
    detail: supabaseConfigured
      ? 'Supabase credentials are present in environment, but Row Level Security (RLS) policies and private bucket ACLs reside in the external Supabase project and MUST be verified directly against the live database before launch.'
      : 'Supabase is not configured in this environment (Safe Mock Mode active). RLS policies and private storage bucket rules are documented as pre-launch requirements and are NOT claimed active until provisioned and tested.',
  });

  return {
    safeForClientBundle,
    supabaseConfigured,
    supabaseRlsStatus: supabaseConfigured
      ? 'REQUIRES_LIVE_RLS_TEST_BEFORE_RELEASE'
      : 'NOT_CONFIGURED_LOCAL_MOCK',
    findings,
  };
}

/**
 * Reference SQL & access-control requirements for external Supabase provisioning
 * (Portfolio v4 Section 4.7, 8.1, 8.5 & 9.5).
 * IMPORTANT: Having this specification in the repository does NOT activate RLS automatically;
 * the owner must apply and test these policies in the target Supabase project before launch.
 */
export const SUPABASE_RLS_REQUIREMENTS_SQL = `
-- 1. Enable Row Level Security on durable request & outbox tables (default-deny for anon/authenticated)
ALTER TABLE public.resume_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_requests FORCE ROW LEVEL SECURITY;

ALTER TABLE public.resume_outbox ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_outbox FORCE ROW LEVEL SECURITY;

-- 2. Revoke direct table privileges from public browser roles (zero client-side Supabase access)
REVOKE ALL ON TABLE public.resume_requests FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.resume_outbox FROM PUBLIC, anon, authenticated;

-- 3. Private Storage Bucket requirement for Executive Brief PDF
-- Ensure bucket "private-executive-brief" has public = false and zero anon SELECT policies on storage.objects.
-- UPDATE storage.buckets SET public = false WHERE id = 'private-executive-brief';
`.trim();
