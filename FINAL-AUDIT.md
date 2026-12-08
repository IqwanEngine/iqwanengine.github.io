# HAIRUL IQWAN // I.E — STEP 11 FINAL INDEPENDENT ARCHITECTURE & SECURITY AUDIT

| Field | Detail |
| --- | --- |
| **Document ID** | `IE-FINAL-AUDIT-V4` |
| **Audit Phase** | Step 11 — Read-Only Principal Engineering & Security Audit |
| **Audit Date** | `2026-11-21` |
| **Authoritative Specification** | `Portfolio v4.md` (`IE-SPEC-PORTFOLIO-V4` v4.0.0, 1,848 lines — read in full) |
| **Build Log Inspected** | `BUILD-STATUS.md` (`IE-BUILD-STATUS-V4`, 706 lines — read in full) |
| **Codebase Modification Status** | **READ-ONLY** — Zero source, test, package, configuration, Git commit, or external service changes performed |
| **Final Recommendation** | **`NOT READY`** _(Not ready for production release / live cutover; suitable only for isolated Safe Mock Mode design review until Critical & High blockers are remediated)_ |

---

## 1. EXECUTIVE SUMMARY

An independent, read-only principal engineering and security review was conducted across the entire `iqwanengine-portfolio` repository against `Portfolio v4.md` (`IE-SPEC-PORTFOLIO-V4` v4.0.0) and `BUILD-STATUS.md`. Every source file, route handler, server adapter, localization dictionary, configuration file, and test suite was inspected directly, and existing read-only verification suites (`eslint`, `tsc --noEmit`, `vitest run` including live `next start` CSP/hydration verification, `npm audit`, and Playwright headless Chromium E2E checks) were re-executed independently.

### What Was Built Well (Verified Strengths)
- **Visual Design System & Frontend Discipline:** Clean Next.js `16.4.6` (App Router) + React `19.1.0` + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Tailwind CSS v4 implementation of the **Industrial Telemetry / Obsidian Gold** aesthetic. Zero purple-blue AI gradients, zero decorative 3D/particle bloat, zero skill percentage bars, and zero DevTools/copy/selection blocking.
- **CSP Nonce & Next.js Hydration Compatibility:** `src/proxy.ts` follows the Next.js 16 Proxy convention, generating a 16-byte cryptographic nonce per HTML request (`'strict-dynamic'`, zero `'unsafe-eval'` in production) with `await headers()` dynamic SSR in layouts so 100% of rendered `<script>` hydration tags receive matching `nonce` attributes and `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`.
- **QFX Prototype vs. Target Honesty:** System 02 (`src/data/projects.ts`) clearly separates `LOCAL DEVELOPMENT / PROTOTYPE` (`Ngrok` + `Windows Task Scheduler`) from `TARGET DEPLOYMENT TOPOLOGY` (managed HTTPS ingress, Dockerized FastAPI + `systemd` on Linux VPS, and an isolated MT5 node over VPN/mTLS), without claiming high availability, uptime, or trading profitability.
- **Deterministic Isolated Client Sandbox:** Modules A (`QfxRiskSimulator`), B (`LedgerAuditSimulator`), and C (`GuardrailSimulator`) run purely in-browser on synthetic datasets with zero external network calls, explicit mock contract specifications, required `SIMULATION MODE` banners, and clear non-WAF security disclaimers.
- **Zero-Secret Bundle Hygiene:** Zero API keys, service-role tokens, `.env` files, or private PDFs exist in the repository, `public/`, or `.next/static` client chunks.

### Why the Final Recommendation Is `NOT READY`
Despite passing all 68 existing Vitest tests and headless browser checks in Safe Mock Mode, deep source-level inspection uncovered **1 Critical** and **2 High** defects that break production durability and security as soon as real environment variables or public traffic are introduced, alongside **4 Medium** and **3 Low** specification/localization gaps:

1. **`[CRITICAL]` F-01 — Unimplemented Production Persistence, Distributed Rate Limiting, Live Admin Alerts & Background Retry Worker:** `isRequestDatabaseConfigured()` (`src/lib/server/resume-requests.ts:71-88`) switches the workflow from `"mock"` to `"configured"` (`"LIVE PROVIDER"` badge in UI) whenever `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, **yet zero Supabase database queries exist anywhere in `resume-requests.ts`**. All request and outbox records remain in process-local JavaScript `Map`s. Likewise, `checkRateLimit()` (`src/lib/server/rate-limit.ts:116-162`) never calls Redis even when `RATE_LIMIT_REDIS_URL` is set; `sendAdminAlert()` (`src/lib/server/email-provider.ts:300-319`) only pushes to an in-memory array and never sends live owner alerts; and no Vercel Cron or queue consumer invokes `retryFailedResumeDeliveries()` or `evaluateSlaAtRiskRequests()`. On Vercel Serverless Functions, enabling production env vars will send real OTP emails via Resend while failing `POST /api/resume/verify` with `404 REQUEST_NOT_FOUND` across instances/cold starts and losing all request/audit records.
2. **`[HIGH]` F-02 — Cloudflare Turnstile Frontend–Backend Deadlock:** Setting `TURNSTILE_SECRET_KEY` causes `verifyBotMitigationHook()` (`src/lib/server/verification.ts:280-294`) to reject every request missing `turnstileToken` (`400 BOT_DETECTED`), **but `ResumeRequestModal.tsx` never renders a Turnstile widget or transmits `turnstileToken`**, blocking 100% of legitimate human submissions if enabled.
3. **`[HIGH]` F-03 — Email Enumeration, Unauthenticated `statusToken` Hijacking & Unverified State Mutation:** Submitting an already-verified email to `POST /api/resume/request` (`src/lib/server/resume-requests.ts:490-560`) violates V4 Section 9.5 (`L1472`) by returning `DUPLICATE_REQUEST_HANDLED`, leaking the existing `requestId` and lifecycle `status` (`QUEUED`/`SENT`), **rotating and returning a valid `statusToken` to the unauthenticated caller** (enabling unauthorized `GET /api/resume/status` timestamp inspection and revoking the legitimate requester's token), and overwriting `name`/OTP on pending requests without proof of inbox access.
4. **`[MEDIUM]` F-04 to F-07 — Origin Validation Edge Cases, Home Funnel / Contact Shell Gaps, Incomplete BM Localization (`404` & Sandbox/Modal Controls), and Public `NEEDS-VERIFICATION` Badge Exposure.**

### Explicit Non-Claims Notice
In accordance with independent audit standards and `Portfolio v4.md` Section 8.6 / Section 11:
- **No security certification, penetration-test sign-off, or regulatory/privacy compliance (e.g., PDPA/GDPR/SOC2/WCAG 2.2 AA certification) is claimed.**
- **No production security posture is claimed:** external Supabase tables, Row Level Security (`RLS`), private storage ACLs, Redis rate limiting, Turnstile, and SPF/DKIM/DMARC email authentication are **not provisioned or tested live**.
- **No 24-hour delivery SLA achievement is claimed:** email delivery was tested only against in-process mock adapters, and live durability is currently blocked by **F-01**.
- **No Lighthouse or Core Web Vitals score is claimed:** Lighthouse has not been executed against a deployed preview/production URL.
- **No Vercel Preview or Production deployment success is claimed:** no deployment has been executed.

---

## 2. STEP 0–10 COMPLETION & REPOSITORY / GIT AUDIT

### 2.1 Required Files & Phase Completion Check
- `Portfolio v4.md`: **Present** (`1,848` lines, read completely). Note: a duplicate unformatted copy `V4.md` (`1,840` lines) also exists in the workspace root (`BUILD-STATUS.md:261`).
- `BUILD-STATUS.md`: **Present** (`706` lines prior to Step 11 update, read completely).
- **Steps 0–10 Completion Status:**
  - In `BUILD-STATUS.md` Section 6 (`PROGRESS CHECKLIST`, `L240-250`) and Section 7 (`PHASE EXECUTION LOG`, Subsections `7.1`–`7.10`), **all phases from Step 0 through Step 10 are marked `COMPLETE` (`2026-11-21`)**.
  - **Recorded Documentation Discrepancy (See F-10):** `BUILD-STATUS.md` top metadata (`L7-8`) remained stale at `Current Phase: Step 8 — Security & Privacy Hardening (COMPLETE)` / `Next Phase: Step 9`, and Section 5 (`Step 9` at `L218-226` and `Step 10` at `L227-235`) checked `[x]` all acceptance boxes but omitted the `- **Status:** COMPLETE` bullet line.

### 2.2 Git History & Diff Inspection
- **Verified Command:** `git --no-optional-locks status` and `git --no-pager log -n 20 --oneline`
- **Verified Result:** `.git` is initialized on branch `master`, **0 commits exist** (`fatal: your current branch 'master' does not have any commits yet`), and all workspace files (`.env.example`, `.gitignore`, `BUILD-STATUS.md`, `Portfolio v4.md`, `V4.md`, `README.md`, config files, `src/`, `tests/`) are untracked.
- **Audit Implication:** Phase-by-phase Git commit history and diffs across Steps 1–10 do not exist for forensic comparison; the entire repository working tree was therefore audited in full (`100%` of files under `src/`, `tests/`, `public/`, and root configurations).

---

## 3. DOMAIN-BY-DOMAIN AUDIT SUMMARY

| Audit Domain | Assessment | Summary of Verified Evidence |
| --- | --- | --- |
| **Architecture & Code Quality** | **Mixed (Strong UI/Sandbox; Critical Server Gap)** | Clean module separation, strict TypeScript (`0` errors), zero runtime dependencies beyond `next`, `react`, `react-dom`. Blocked for live cutover by **F-01** (in-memory `Map` stores masquerading as `"configured"` when Supabase/Redis env vars are set). |
| **Public-Content Accuracy** | **Mostly Compliant (Medium Gap F-07)** | Hero uses exact approved V4 copy (`SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA`), excludes `INDEPENDENT` and `ALL SYSTEMS NOMINAL`, withholds unverified OWLFX `4,000` user count, and hides internal port `9999`/IPs/MACs. However, public cards/pages expose internal `OWNER-PROVIDED` and `NEEDS-VERIFICATION` governance labels (**F-07**) and `/[locale]/contact` retains `"// SHELL"` copy (**F-05**). |
| **EN / BM Completeness** | **Partial Defect (Medium Gap F-06)** | `/en` and `/ms` routes, metadata, `hreflang`, Hero, Case Studies, and Security Posture have strong EN/BM parity. However, `/ms/<404>` renders English (`LocaleNotFound` hardcodes `DEFAULT_LOCALE`), and Sandbox Module B/A/C buttons/footers and Resume Modal Step 3 badges contain untranslated English strings in BM (**F-06**). |
| **Responsive Behaviour** | **Pass on Pages; Low Modal Risk (F-08)** | Headless Chromium verified `0` horizontal overflow across `375x812`, `768x1024`, and `1440x900` on `/en`, `/ms`, `/en/projects`, `/en/security`, and `/en/contact`; SVG topology switches cleanly to stacked mobile cards (`md:hidden`). `Modal` lacks `max-h` / `overflow-y-auto` for very short viewports or 200% zoom (**F-08**). |
| **Sandbox Isolation** | **Verified Pass** | All 3 modules (`QfxRiskSimulator`, `LedgerAuditSimulator`, `GuardrailSimulator`) execute deterministic pure TypeScript functions (`src/lib/sandbox-engine.ts`) on local synthetic data (`SYN-REC-1001..1005`), make zero network calls, escape HTML previews, support reset, and display mandatory `SIMULATION MODE` and non-WAF notices. |
| **QFX Prototype vs. Target Claims** | **Verified Pass** | `src/data/projects.ts` (`system-02-qfx`) explicitly labels `Ngrok` and `Windows Task Scheduler` as `LOCAL DEVELOPMENT / PROTOTYPE` only, separates `TARGET DEPLOYMENT TOPOLOGY` (WAF/HTTPS -> Linux VPS Dockerized FastAPI + `systemd` -> VPN/mTLS -> dedicated Windows MT5 node), includes the 4-stage migration table, and disclaims HA/uptime/profitability. |
| **Resume Email Workflow** | **Critical Production Gap (F-01, F-02, F-03)** | Resend HTTPS email dispatch (`email-provider.ts:172,260`) and Supabase Storage HTTP fetch (`resume-storage.ts:78-92`) are coded, and Safe Mock Mode works end-to-end in single-process tests. However, durable DB persistence, live admin alerts, and scheduled retry/SLA workers are unimplemented (**F-01**), Turnstile deadlocks the UI (**F-02**), and duplicate submissions leak `statusToken`/`status` (**F-03**). |
| **Privacy & Data Retention** | **Partial (In-Memory Only)** | Collects minimum fields, states 24h target & 30d retention & inbox-only identity boundary clearly, sets zero tracking cookies, hashes client IPs with a daily salt (`anon_<16-hex>`), and scrubs PII/OTPs from security logs. Production DB retention depends on resolving **F-01** and provisioning Supabase `pg_cron`. |
| **Storage Access & RLS** | **Pending Provisioning (Honest in Docs, Misleading Flag in Code)** | Zero PDFs exist in `public/` (verified). `SUPABASE_RLS_REQUIREMENTS_SQL` is documented accurately in `src/lib/server/secrets.ts` and `/[locale]/security` explicitly states RLS is **not** active yet. External bucket & RLS remain unprovisioned/untested. |
| **OTP / Token Handling** | **Mixed (Good Crypto; High Token Leak F-03)** | 6-digit OTPs (`crypto.randomInt`) and status tokens are hashed with HMAC-SHA256 (`src/lib/server/verification.ts`), compared via `timingSafeEqual`, expire in 15m, lock after 5 failed attempts, and are consumed on single use. Undermined by **F-03** (rotating/returning `statusToken` to unauthenticated duplicate-email callers). |
| **Rate Limiting** | **Per-Instance Only (Part of F-01)** | Bounded (`MAX_RATE_LIMIT_BUCKETS = 5,000`) sliding-window limiter covers 6 scopes (`request_client`, `request_email`, `verify_client`, `verify_request_id`, `status_client`, `webhook_client`), **but** is strictly in-memory per serverless instance; `RATE_LIMIT_REDIS_URL` is checked for config reporting yet never called. |
| **Secret Exposure** | **Verified Pass** | `.gitignore` blocks `.env*` (except `.env.example`) and `/private-assets/`. `.env.example` holds placeholders only. `assertServerOnlyRuntime` guards `src/lib/server/*`. Automated scan of all `'use client'` files and `.next/static/*.js` chunks confirmed zero secret markers. |
| **CSP Nonce / Hydration** | **Verified Pass** | Live `next start` test (`tests/production-csp-hydration.test.ts`) and Chromium E2E (`tests/e2e_qa_audit.py`) verified unique base64 nonces per request, 100% `<script nonce="...">` match, zero inline `style="..."` violations, zero `'unsafe-eval'`, working RSC navigation, and `0` console/page errors. |
| **Security Headers** | **Verified Pass (Medium Origin Caveat F-04)** | `Strict-Transport-Security: max-age=31536000` (prudently omitting `includeSubDomains`/`preload`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`, `COOP`/`CORP: same-origin`, `poweredByHeader: false`, and API `no-store` + `X-Robots-Tag: noindex`. See **F-04** on `verifySameOriginRequest`. |
| **Error Handling** | **Verified Pass** | `/api/resume/*` routes catch unhandled exceptions and return generic `500 INTERNAL_SERVER_ERROR` JSON without stack traces or internal paths; `src/app/[locale]/error.tsx` provides a localized client boundary; `logger.ts` scrubs emails, IPv4s, Bearer tokens, and 6-digit codes. |
| **Test Coverage** | **68 Unit/Integration + E2E Pass (Gaps Noted)** | `11` Vitest suites (`68` tests) + Playwright E2E pass (`0` failures). Coverage gaps: no test exercised live `"configured"` Supabase/Redis adapters (masking **F-01**), no browser E2E tested Turnstile enabled (masking **F-02**), no negative security test checked cross-user duplicate email enumeration (**F-03**), and `/ms/<404>` was not tested (**F-06**). |
| **Accessibility Evidence** | **Strong Automated Evidence; Manual AT Untested** | Automated checks confirm `<html lang="en|ms">`, skip link, landmarks, single `<h1>`, sequential headings, `>= 4.5:1` contrast (`--text-muted` adjusted to `#8c8c96`), `prefers-reduced-motion`, modal `Tab`/`Shift+Tab` trap & `Escape` focus restore. Real screen-reader (NVDA/VoiceOver) and physical mobile touch QA remain **untested**. |
| **SEO & Vercel Readiness** | **Config Ready; Deployment Untested** | `vercel.json`, `sitemap.ts` (8 EN/BM URLs + `hreflang`), `robots.ts` (`Disallow: /` on Preview; `/api/` disallowed in Prod), `createLocalizedMetadata` (`canonical`, `og:locale`, `noindex` on Preview), and `/projects|/security|/contact -> /en/*` `307` redirects are verified locally. Not yet deployed to Vercel. |

---

## 4. DETAILED FINDINGS REGISTER

### F-01 — `[CRITICAL]` Live-Mode Illusion: Unimplemented Supabase Persistence, Redis Rate Limiting, Live Admin Alerts & Retry/SLA Worker
- **Severity:** **Critical**
- **Verification Basis:** Verified in Source Code (`src/lib/server/resume-requests.ts`, `src/lib/server/rate-limit.ts`, `src/lib/server/email-provider.ts`, `vercel.json`)
- **Affected Files & Lines:**
  - `src/lib/server/resume-requests.ts:63-88`, `140-153`, `490-821`, `926-1592`
  - `src/lib/server/rate-limit.ts:57-62`, `95-162`
  - `src/lib/server/email-provider.ts:300-319`
  - `vercel.json:1-11`
- **Evidence:**
  1. `isRequestDatabaseConfigured()` (`resume-requests.ts:71-76`) returns `true` whenever `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are non-empty strings, switching `getResumeWorkflowMode()` (`L78-88`) to `"configured"` (which renders the green `"LIVE PROVIDER"` badge in `ResumeRequestModal.tsx:446` and disables `mockVerificationCodePreview`). Yet **`resume-requests.ts` contains zero Supabase database queries or REST calls** — `requestStore` (`L63`) and `outboxStore` (`L64`) are exclusively process-local JavaScript `new Map()` instances.
  2. `isRateLimitRedisConfigured()` (`rate-limit.ts:57-62`) marks Redis as `configured: true` in `getProductionSetupGaps()` (`resume-requests.ts:148-150`), **yet `checkRateLimit()` (`rate-limit.ts:116-162`) is synchronous and never connects to `RATE_LIMIT_REDIS_URL`**, operating strictly on in-memory `slidingWindowBuckets`.
  3. `DefaultTransactionalEmailAdapter.sendAdminAlert()` (`email-provider.ts:300-319`) **only pushes alerts into the in-memory `mockAdminAlerts` array** even when `isEmailProviderConfigured()` is `true`; no admin email, webhook, or persistent alert is ever dispatched.
  4. `retryFailedResumeDeliveries()` (`resume-requests.ts:1368-1420`) and `evaluateSlaAtRiskRequests()` (`L1546-1592`) are exported functions called **only** by unit tests — no Vercel Cron endpoint (`vercel.json`) or background queue worker invokes them in production.
- **Realistic Impact:**
  - If the owner provisions production environment variables in Vercel as instructed by `README.md` Section 4, `POST /api/resume/request` will send a real OTP email via Resend (`email-provider.ts:172`) while storing the request record only in ephemeral serverless instance memory. When the visitor submits the OTP to `POST /api/resume/verify` on another Vercel Function instance or after a cold start, verification will fail with HTTP `404 REQUEST_NOT_FOUND`. Provider delivery webhooks (`POST /api/resume/verify`), bounded retries, 24-hour SLA breach alerts, owner escalations (`MANUAL_FOLLOW_UP`), and 30-day retention records will be lost whenever instances recycle — directly violating `Portfolio v4.md` Section 4.7 (`L456-458`) and Section 9.5 (`L1474-1484`).
- **Specific Remediation:**
  1. Implement a server-only Supabase PostgREST / PostgreSQL repository for `public.resume_requests` and `public.resume_outbox` when `isRequestDatabaseConfigured()` is `true` (retaining in-memory `Map` storage strictly for `deliveryMode === 'mock'`).
  2. Implement an async Upstash/Redis REST adapter inside `checkRateLimit()` when `RATE_LIMIT_REDIS_URL` and `RATE_LIMIT_REDIS_TOKEN` are set.
  3. Update `sendAdminAlert()` in `email-provider.ts` to send real operator notification emails (e.g., to a required `RESUME_ADMIN_ALERT_EMAIL` env var) when in `"configured"` mode.
  4. Create an authenticated cron Route Handler (e.g., `GET /api/internal/resume-worker` verifying `Authorization: Bearer ${CRON_SECRET}`) and register a schedule in `vercel.json` to execute `retryFailedResumeDeliveries()`, `evaluateSlaAtRiskRequests()`, and `enforceResumeDataRetention()`.

---

### F-02 — `[HIGH]` Cloudflare Turnstile Deadlock Between Server Enforcement and Frontend Modal
- **Severity:** **High**
- **Verification Basis:** Verified in Source Code (`src/lib/server/verification.ts`, `src/components/resume/ResumeRequestModal.tsx`, `src/proxy.ts`)
- **Affected Files & Lines:**
  - `src/lib/server/verification.ts:280-294` (`verifyBotMitigationHook`)
  - `src/components/resume/ResumeRequestModal.tsx:110-121`, `211-222`
  - `src/proxy.ts:23-36`
- **Evidence:**
  - When `TURNSTILE_SECRET_KEY` is set on the server, `verifyBotMitigationHook()` (`verification.ts:288-294`) rejects any request lacking `turnstileToken` (`reason: "MISSING_TURNSTILE_TOKEN"` -> HTTP `400 BOT_DETECTED` in `resume-requests.ts:414-434`).
  - While `src/proxy.ts:23-36` adds `https://challenges.cloudflare.com` to CSP when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set, **`ResumeRequestModal.tsx` never reads `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, never loads/mounts the Turnstile widget, and never passes `turnstileToken` in the `fetch('/api/resume/request')` request body (`L115-120` and `L216-221`)**.
- **Realistic Impact:**
  - Configuring `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in Vercel (as documented in `.env.example` and `README.md` Section 2 & Section 7) will cause 100% of legitimate visitor Executive Brief requests from the browser UI to fail with `"Request could not be processed."` (`400 BOT_DETECTED`).
- **Specific Remediation:**
  - Conditionally render the Cloudflare Turnstile widget inside `ResumeRequestModal.tsx` when `process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY` is configured (loading the script compatibly with the CSP nonce / `'strict-dynamic'`), store the solved challenge token in state, attach `turnstileToken` to `/api/resume/request` payloads, and reset the widget after submission or error.

---

### F-03 — `[HIGH]` Email Enumeration, Unauthenticated `statusToken` Hijacking, and Unverified Pending-Request Mutation
- **Severity:** **High**
- **Verification Basis:** Verified in Source Code (`src/lib/server/resume-requests.ts`, `src/components/resume/ResumeRequestModal.tsx`, `tests/resume-request.test.ts:381-389`)
- **Affected Files & Lines:**
  - `src/lib/server/resume-requests.ts:480-633` (`submitResumeRequest`)
  - `src/components/resume/ResumeRequestModal.tsx:143-152`, `465-482`
- **Evidence:**
  - `Portfolio v4.md` Section 9.5 (`L1472`) requires: *"Return a generic success message after a verification email is queued/sent; do not reveal whether an address already exists in the request store."*
  - In `submitResumeRequest()` (`resume-requests.ts:483-523`), any unauthenticated caller submitting `{ name, email }` triggers `findLatestRequestByEmail(validation.emailNormalized)`:
    1. **Account/Request Enumeration & Bypass to Step 3 UI:** If the email has a `VERIFIED`, `QUEUED`, `SENT`, `FAILED_RETRYABLE`, or `MANUAL_FOLLOW_UP` record within 24 hours, the API returns `code: "DUPLICATE_REQUEST_HANDLED"`, `requestId: existingRecord.request_id`, and `status: existingRecord.status` (omitting `expiresAt`). `ResumeRequestModal.tsx:143-150` immediately skips OTP verification and displays Step 3 (`confirmed`) with the victim's `requestId` and delivery status (`SENT`/`QUEUED`).
    2. **Unauthenticated `statusToken` Takeover (`resume-requests.ts:499-520`):** In that same unauthenticated duplicate path, the server generates `freshStatusToken`, **overwrites `existingRecord.status_token_hash`**, and returns `statusToken: freshStatusToken` to the unauthenticated caller. An attacker who knows `executive@client.com` can call `POST /api/resume/request` to obtain a valid `statusToken`, query `GET /api/resume/status` to read exact `createdAt`, `verifiedAt`, `sentAt`, and `slaDeadlineAt` timestamps, and simultaneously revoke the legitimate recipient's `statusToken`.
    3. **Unauthenticated Pending Mutation (`resume-requests.ts:526-573`):** If a `PENDING_VERIFICATION` or `EXPIRED` record exists for that email, an unauthenticated request without `resendRequestId` returns `code: "RESEND_SENT"`, overwrites `existingRecord.name = validation.name`, and rotates `verification_hash`, invalidating the legitimate user's active OTP.
- **Realistic Impact:**
  - Enables third parties to enumerate whether specific executives, HR recruiters, or clients have requested and verified the Executive Brief within the past 24 hours, read their verification/delivery timestamps via `/api/resume/status`, and disrupt legitimate pending OTP verifications.
- **Specific Remediation:**
  - Return a uniform `200` response (`code: "VERIFICATION_SENT"`, generic `message`, and `expiresAt`) for all accepted requests regardless of prior email state, keeping the modal on Step 2 (`verify`).
  - When a verified/delivered record already exists within 24h, suppress duplicate email dispatch server-side **without** returning the existing record's `requestId`, `status`, or rotating/returning its `statusToken`.
  - Only rotate an existing `PENDING_VERIFICATION` record when the caller proves possession of both matching `resendRequestId` and `x-resume-status-token` issued to that browser session.

---

### F-04 — `[MEDIUM]` `verifySameOriginRequest` Accepts Missing `Origin` Header and Trusts `X-Forwarded-Host`
- **Severity:** **Medium**
- **Verification Basis:** Verified in Source Code (`src/lib/server/security-headers.ts`, `src/data/site-config.ts`)
- **Affected Files & Lines:**
  - `src/lib/server/security-headers.ts:202-259`
  - `src/data/site-config.ts:74-82`
- **Evidence:**
  - `verifySameOriginRequest()` (`security-headers.ts:214-218`) returns `{ allowed: true }` when `Origin` is absent (provided `Sec-Fetch-Site` is not `'cross-site'`).
  - Lines `243-249` read the first comma-separated value of `x-forwarded-host` (falling back to `host`) and add both `https://${hostHeader}` and `http://${hostHeader}` to `allowedOrigins`. If deployed behind a non-Vercel proxy that appends rather than overwrites `X-Forwarded-Host`, a spoofed `X-Forwarded-Host` matching a spoofed `Origin` would pass validation. Additionally, `siteConfig.siteUrl` (`security-headers.ts:238`) is frozen at module-evaluation time (`site-config.ts:78`) rather than calling `resolveCanonicalSiteUrl()`.
- **Realistic Impact:**
  - Mitigated on Vercel Edge (which overwrites `X-Forwarded-Host` and where `Content-Type: application/json` triggers CORS preflight in standard browsers), but weakens server-side CSRF/origin defense-in-depth in alternative hosting setups or with stripped headers.
- **Specific Remediation:**
  - Require a valid `Origin` header on browser `POST` requests (`/api/resume/request` and non-webhook `/api/resume/verify`) when `NODE_ENV === 'production'`, evaluate `resolveCanonicalSiteUrl()` dynamically, drop `http://` allowance in production, and validate host headers against an explicit allowlist (`hairuliqwan.my`, `iqwanengine.com`, and `process.env.VERCEL_URL`).

---

### F-05 — `[MEDIUM]` Home Decision-Funnel Omissions (Sections 08 & 09) and Leftover `"// SHELL"` Copy on `/[locale]/contact`
- **Severity:** **Medium**
- **Verification Basis:** Verified in Source Code & Rendered HTML (`src/app/[locale]/page.tsx`, `src/app/[locale]/contact/page.tsx`, `src/components/architecture/CapabilitySummary.tsx`, `src/data/messages/{en,ms}.ts`)
- **Affected Files & Lines:**
  - `src/app/[locale]/page.tsx:35-47`
  - `src/components/architecture/CapabilitySummary.tsx:66-121`
  - `src/app/[locale]/contact/page.tsx:38-72`
  - `src/data/messages/en.ts:237-270`, `311-321` & `src/data/messages/ms.ts:238-271`, `312-322`
- **Evidence:**
  1. `Portfolio v4.md` Section 4.1 (`L283-295`) defines Sections `00` through `10` in order, including `08 Working Approach` (`Discover → Design → Build → Validate → Operate`) after `07 Engineering & Security`, followed by `09 Contact / Enquiry` (`Saluran rasmi dan jenis projek yang boleh dibincangkan`).
  2. On `/[locale]` (`src/app/[locale]/page.tsx:35-47`), `08 // WORKING APPROACH` is embedded inside `CapabilitySummary` **before** `05 // FEATURED CASE STUDIES` (causing visible eyebrow numbering to jump `03 -> 04 -> 08 -> 05 -> 06 -> 07`), renders Section 5.3's Five Working Principles rather than `Discover → Design → Build → Validate → Operate`, and **Section `09 Contact / Enquiry` is completely absent from the Home page**.
  3. `/[locale]/contact` (`src/app/[locale]/contact/page.tsx:38-60`) still consumes Step 3 scaffold strings (`messages.shellPages.contact`), displaying `PROFESSIONAL ENQUIRY // SHELL` (`PERTANYAAN PROFESIONAL // RANGKA` in BM) and `ROUTE: /en/contact`, without listing the project/engagement types open for discussion.
- **Realistic Impact:**
  - Breaks the executive decision-funnel ending on the Home page, leaves visible Step 3 `"// SHELL"` placeholder framing on the public Contact page, and scrambles section eyebrow numbering.
- **Specific Remediation:**
  - Keep the 5 Working Principles under Section `04`, add dedicated Section `08 // WORKING APPROACH` (`Discover → Design → Build → Validate → Operate`) and Section `09 // CONTACT & ENQUIRY` below `SecurityOverview` on `/[locale]/page.tsx`, and replace `shellPages.contact` on `/[locale]/contact/page.tsx` with finalized EN/BM enquiry copy and discussion topics.

---

### F-06 — `[MEDIUM]` Incomplete Bahasa Melayu (`ms`) Localization on `404` Route, Sandbox Controls & Modal Badges
- **Severity:** **Medium**
- **Verification Basis:** Verified in Source Code (`src/app/[locale]/not-found.tsx`, `src/data/sandbox-mock-data.ts`, Sandbox & Resume components)
- **Affected Files & Lines:**
  - `src/app/[locale]/not-found.tsx:13-38`
  - `src/data/sandbox-mock-data.ts:477`, `521-524`, `560`
  - `src/components/sandbox/LedgerAuditSimulator.tsx:336`
  - `src/components/sandbox/GuardrailSimulator.tsx:298`, `349`
  - `src/components/sandbox/QfxRiskSimulator.tsx:251-252`, `473-474`, `617`
  - `src/components/resume/ResumeRequestModal.tsx:446`, `479`
- **Evidence:**
  1. `LocaleNotFound` (`src/app/[locale]/not-found.tsx:14, 35`) hardcodes `getMessages(DEFAULT_LOCALE)` (`'en'`) and `href="/en"` (`RETURN TO ENGLISH HOME`), leaving `msMessages.shellPages.notFound` (`src/data/messages/ms.ts:323-330`) dead/unused and mixing an English 404 body inside the BM `<html lang="ms">` header/footer shell on `/ms/<unknown>`.
  2. In `SANDBOX_COPY_MS` (`sandbox-mock-data.ts`), action buttons `moduleA.resetButton` (`"RESET SIMULATION"`, `L477`), `moduleB.runAuditButton` (`"RUN AUDIT RECONCILIATION"`, `L521`), `moduleB.copyReportButton` (`"COPY REPORT"`, `L522`), `moduleB.resetButton` (`"RESET SIMULATION"`, `L524`), and `moduleC.resetButton` (`"RESET SIMULATION"`, `L560`) remain in English despite `resetAllButton` being translated (`"TETAP SEMULA SEMUA SIMULASI"`).
  3. Hardcoded English strings render directly inside BM components: `"MODE: SIMULATION // DATASET: 5 SYNTHETIC RECORDS"` (`LedgerAuditSimulator.tsx:336`), ``MODE: ${result.mode} // UX DEMONSTRATION ONLY (NON-WAF)`` (`GuardrailSimulator.tsx:349`), `XAUUSD (Mock Gold)` / `Step ... | Min ... | Max ...` (`QfxRiskSimulator.tsx:251, 473`), and `'LIVE PROVIDER'` / `'MOCK ADAPTER'` + raw status enum (`ResumeRequestModal.tsx:446, 479`).
- **Realistic Impact:**
  - Violates `Portfolio v4.md` Section 4.6 (`L396-398`, *"Translate all user-visible text... Never mix English and BM paragraphs within one selected locale"*) on `/ms/*` 404 routes, Sandbox interactive controls, and Step 3 of the Executive Brief modal.
- **Specific Remediation:**
  - Make `src/app/[locale]/not-found.tsx` locale-aware via `'use client'` + `usePathname()` (matching `src/app/[locale]/error.tsx`) so `/ms/*` renders `msMessages.shellPages.notFound` and links to `/ms`. Translate the remaining `SANDBOX_COPY_MS` button labels, move hardcoded Sandbox footer strings into `SandboxSectionCopy`, and localize modal adapter/status labels in `en.ts` and `ms.ts`.

---

### F-07 — `[MEDIUM]` Internal Governance Labels (`OWNER-PROVIDED`, `NEEDS-VERIFICATION`) Exposed on Public Pages
- **Severity:** **Medium**
- **Verification Basis:** Verified in Source Code (`src/data/projects.ts`, `src/components/projects/ProjectCard.tsx`, `src/components/projects/CaseStudySection.tsx`)
- **Affected Files & Lines:**
  - `src/data/projects.ts:30-31`, `64-66`, `80-81`, `114-116`, `130`, `176`, `289`, `532`
  - `src/components/projects/ProjectCard.tsx:25-36`
  - `src/components/projects/CaseStudySection.tsx:83-85`, `122-134`, `265-269`, `471-495`
- **Evidence:**
  - `Portfolio v4.md` Section 2.4 (`L163`, `L168-173`) states: *"Elakkan memaparkan label dalaman seperti `NEEDS-VERIFICATION`, senarai risiko, atau frasa defensif pada Hero dan halaman utama... Kekalkan status `OWNER-PROVIDED`, `IMPLEMENTED`, `IN-PROGRESS`, `PROPOSED`, `SIMULATED` dan `NEEDS-VERIFICATION` dalam dokumen, CMS atau rekod editorial dalaman. Jika sesuatu dakwaan belum disahkan, jangan paparkan dakwaan itu kepada awam."*
  - Currently, `ProjectCard` on the Home page (`/[locale]#projects`) displays `OWNER-PROVIDED` (`DIBEKALKAN PEMILIK`) warning badges across 3 of the 4 featured systems, and `/[locale]/projects` renders `NEEDS-VERIFICATION` (`PERLU PENGESAHAN`) on `OWLFX Assistant` (`projects.ts:176`) alongside internal `PENDING VERIFICATION` checklists (`CaseStudySection.tsx:488-490`).
- **Realistic Impact:**
  - Undercuts executive confidence on the public Home and Projects pages by surfacing internal editorial workflow tags (`OWNER-PROVIDED`, `NEEDS-VERIFICATION`) and publishing an unverified component (`OWLFX Assistant`) with a warning badge rather than withholding it until verified.
- **Specific Remediation:**
  - Retain `OWNER-PROVIDED`, `NEEDS-VERIFICATION`, and unverified checklist items strictly in internal metadata / `BUILD-STATUS.md`. Withhold `NEEDS-VERIFICATION` items (`OWLFX Assistant`) from public rendering until owner-confirmed, and display concise, accurate engineering maturity labels on public cards (`Implemented`, `Active Prototype`, `Architecture Concept`).

---

### F-08 — `[LOW]` `Modal` Component Lacks Viewport Max-Height & Internal Vertical Scroll Container
- **Severity:** **Low**
- **Verification Basis:** Verified in Source Code (`src/components/ui/modal.tsx`)
- **Affected Files & Lines:**
  - `src/components/ui/modal.tsx:49-52`, `133-181`
- **Evidence:**
  - `Modal` locks background scrolling via `document.body.classList.add("overflow-hidden")` (`L51`), while neither the fixed backdrop (`L134`) nor the dialog box (`L148-151`) sets `max-h` or `overflow-y-auto`.
- **Realistic Impact:**
  - On compact viewports (e.g., `375x667`, mobile landscape, when an on-screen mobile keyboard opens, or at `200%` WCAG text zoom), top/bottom controls inside `ResumeRequestModal` can extend beyond the viewport without scroll access.
- **Specific Remediation:**
  - Add `overflow-y-auto` on the backdrop wrapper (`L134`) and `max-h-[calc(100dvh-2rem)] flex flex-col` on the dialog container (`L148`) with `overflow-y-auto` on the content wrapper (`L179`).

---

### F-09 — `[LOW]` Undefined CSS Custom Property `--accent-gold-hover` & Unsynced `--text-muted` Spec Token
- **Severity:** **Low**
- **Verification Basis:** Verified in Source Code (`src/components/architecture/SystemTopology.tsx`, `src/app/globals.css`)
- **Affected Files & Lines:**
  - `src/components/architecture/SystemTopology.tsx:306`
  - `src/app/globals.css:16` (compared with `Portfolio v4.md:209`)
- **Evidence:**
  - `SystemTopology.tsx:306` references `hover:text-[var(--accent-gold-hover)]`, which is never declared in `src/app/globals.css`.
  - `src/app/globals.css:16` sets `--text-muted: #8c8c96` instead of `Portfolio v4.md:209` `#71717a` (intentionally adjusted in Step 9 so muted text passes WCAG 2.2 AA `>= 4.5:1` contrast on `#111114` and `#18181c`).
- **Realistic Impact:**
  - Minor hover color fallback on the System Topology `<summary>` toggle; benign documentation drift between `globals.css` and `Portfolio v4.md` Section 3.2.
- **Specific Remediation:**
  - Declare `--accent-gold-hover: #e5c76b;` in `src/app/globals.css` (or use `hover:text-[var(--focus-ring)]` in `SystemTopology.tsx:306`), and note `#8c8c96` in future revisions of `Portfolio v4.md`.

---

### F-10 — `[LOW]` Zero Git Commits, Duplicate Root Spec File (`V4.md`), and Stale Top Header in `BUILD-STATUS.md`
- **Severity:** **Low**
- **Verification Basis:** Verified via Git CLI & File Inspection
- **Affected Files & Lines:**
  - Workspace Git state (`master` branch, 0 commits)
  - `V4.md` vs `Portfolio v4.md`
  - `BUILD-STATUS.md:7-8`, `218-235`
- **Evidence:**
  - `git status` shows all repository files untracked with zero commits on `master`.
  - `V4.md` (`95,006` normalized chars) and `Portfolio v4.md` (`111,005` normalized chars, prettier-formatted) coexist at root, creating a dual-source drift hazard.
  - `BUILD-STATUS.md:7-8` still listed `Current Phase: Step 8` / `Next Phase: Step 9` and omitted `- **Status:** COMPLETE` bullets under Section 5 Steps 9–10, despite Section 6 and Section 7 recording Steps 0–10 `COMPLETE`. (Synchronized in `BUILD-STATUS.md` during this Step 11 audit update.)
- **Realistic Impact:**
  - Prevents Git commit-level rollback/diff auditing across Steps 1–10 and blocks Git-connected Vercel deployments until committed and pushed.
- **Specific Remediation:**
  - Commit the reviewed baseline to Git on a feature/release branch after remediating blockers, consolidate `V4.md` / `Portfolio v4.md` to a single canonical file once agent scripts no longer require both names, and maintain single-place phase status headers.

---

## 5. VERIFIED FINDINGS vs. ASSUMPTIONS vs. UNTESTED ITEMS

| Classification | Items |
| --- | --- |
| **Verified by Direct Code & Runtime Inspection** | • All 10 findings (**F-01** through **F-10**) with exact file/line evidence.<br>• `0` ESLint errors/warnings, `0` TypeScript (`strict: true`) compiler errors, `0` `npm audit` vulnerabilities.<br>• `68/68` Vitest tests passing across `11` test files, including live `next start` per-request CSP nonce uniqueness, 100% `<script nonce>` hydration coverage, zero `'unsafe-eval'`, security headers, RSC flight responses, and `.next/static` zero-secret chunk scanning.<br>• Headless Chromium E2E passing across all 8 localized routes (`/en`, `/ms`, `/en|ms/projects`, `/en|ms/security`, `/en|ms/contact`), `/` -> `/en` redirect, `0` horizontal overflow at `375px`/`768px`/`1440px`, `>= 4.5:1` computed text contrast, modal keyboard trap/restore, Sandbox determinism, and `0` console/page/network errors.<br>• Zero PDFs in `public/` and zero `.env` secrets in workspace. |
| **Explicit Architectural Assumptions** | • Assumes Vercel Edge overwrites incoming `X-Forwarded-Host` and `X-Forwarded-For` headers in production (if self-hosted behind a misconfigured proxy, **F-04** increases in severity and rate-limit IP hashing can be bypassed via header spoofing).<br>• Assumes `hairuliqwan.my` as fallback canonical URL (`src/data/site-config.ts:63`) until owner confirms `hairuliqwan.my` vs `iqwanengine.com`.<br>• Assumes Resend-compatible HTTPS API (`https://api.resend.com/emails`) as the transactional email provider in `src/lib/server/email-provider.ts:172,260`. |
| **Untested / Unverified External & Human Items** | • **Live Supabase Database & RLS Policies:** Tables `resume_requests` / `resume_outbox` and `FORCE ROW LEVEL SECURITY` do not exist in any connected cloud project and have **not** been tested with negative `anon`-role queries.<br>• **Private Storage Bucket & Final PDF:** `executive-brief.pdf` has **not** been provided or uploaded to a private bucket.<br>• **Live Email Delivery & SPF/DKIM/DMARC:** Real inbox OTP reception, PDF attachment delivery, bounce webhooks, and 24-hour SLA operations have **not** been tested against a live email provider.<br>• **Distributed Redis & Cloudflare Turnstile:** Live Upstash/Redis and Cloudflare Turnstile challenges have **not** been provisioned or tested end-to-end.<br>• **Vercel Preview / Production Deployment & Domain Redirects:** Project has **not** been deployed to Vercel; DNS, HTTPS certificates, HSTS subdomain readiness, and legacy `iqwanengine.github.io` `301` redirects are **untested**.<br>• **Lighthouse / Core Web Vitals:** Not run; no scores are claimed.<br>• **Manual Assistive Technology & Real Mobile Hardware:** NVDA / VoiceOver / Narrator screen-reader walkthroughs and physical iOS Safari / Android Chrome touch/virtual-keyboard tests have **not** been executed.<br>• **Owner Content Sign-Off (V4 Section 14):** Official LinkedIn URL, GitHub URL, contact email, professional title confirmation, and project evidence snapshots remain pending owner verification. |

---

## 6. RELEASE BLOCKERS

### A. Application Code & Security Blockers (Must Fix in Code Before Release)
1. **`[CRITICAL]` F-01:** Implement real Supabase persistence (`resume_requests` + `resume_outbox`), Upstash/Redis distributed rate limiting, live admin alert dispatch (`sendAdminAlert`), and an authenticated cron/worker for retries, 24h SLA escalation, and data retention — or hard-lock the app from reporting `"configured"` / `"LIVE PROVIDER"` until implemented.
2. **`[HIGH]` F-02:** Wire the Cloudflare Turnstile widget and `turnstileToken` submission into `ResumeRequestModal.tsx` so enabling `TURNSTILE_SECRET_KEY` does not block all human users.
3. **`[HIGH]` F-03:** Eliminate email enumeration, unauthenticated `statusToken` rotation/disclosure, and unauthenticated pending-request mutation in `submitResumeRequest()` (`src/lib/server/resume-requests.ts:480-633`).
4. **`[MEDIUM]` F-05, F-06, F-07:** Replace `"// SHELL"` copy on `/[locale]/contact`, add missing Home Section 09 (`Contact / Enquiry`) & properly ordered Section 08 (`Discover → Design → Build → Validate → Operate`), fix English-only `LocaleNotFound` (`404`) on `/ms/*` plus untranslated BM Sandbox/Modal strings, and withhold internal `NEEDS-VERIFICATION` / `OWNER-PROVIDED` governance badges from public views.

### B. Owner Configuration, Infrastructure & Manual QA Blockers (Must Complete Before Production Cutover)
1. **Owner Identity, Links & Evidence Sign-Off (`Portfolio v4.md` Section 14):** Confirm official `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, canonical domain (`hairuliqwan.my` vs `iqwanengine.com`), and sanitized Executive Brief PDF (`executive-brief.pdf`).
2. **External Cloud Provisioning & Security Verification:** Provision Supabase tables with `ENABLE/FORCE ROW LEVEL SECURITY` (verified via negative `anon` tests), private storage bucket (`public = false`), verified SPF/DKIM/DMARC sender domain + API key, strong `RESUME_VERIFICATION_SECRET` (`>= 32` chars) & `EMAIL_WEBHOOK_SIGNING_SECRET` (`>= 24` chars), and Redis/Turnstile credentials.
3. **Preview Deployment & Human QA:** Commit repository to Git, deploy a `vercel deploy` Preview environment, verify CSP/headers/end-to-end email delivery on the Preview URL, record actual Lighthouse metrics, and complete manual screen-reader (NVDA/VoiceOver) and physical mobile device QA.

---

## 7. VERIFIED TEST EVIDENCE (STEP 11 INDEPENDENT EXECUTION)

All commands below were executed in read-only mode during Step 11 on `2026-11-21` without modifying source or configuration files:

| Command Executed | Exit Code | Verified Output Summary |
| --- | ---: | --- |
| `git --no-optional-locks status` | `0` | Branch `master`, 0 commits, 16 untracked root entries; zero `.env` or `.pdf` files present. |
| `npm run lint` (`eslint .`) | `0` | Passed with `0` errors and `0` warnings. |
| `npm run type-check` (`tsc --noEmit`) | `0` | Passed with `0` TypeScript errors (`strict: true`, `noUncheckedIndexedAccess: true`). |
| `npm test` (`vitest run`) | `0` | **11 test files passed, 68 tests passed** (`3.78s`), including `production-csp-hydration.test.ts` (`next start` live nonce/hydration/RSC/API check) and `security-hardening.test.ts` (`.next/static` secret scan). |
| `npm audit` | `0` | `found 0 vulnerabilities`. |
| `python tests/e2e_qa_audit.py` | `0` | **All headless Chromium checks passed:** `/` -> `/en`, HTTP `200` + `lang` + `canonical` + `hreflang` + single `<h1>` + landmarks on all 8 EN/BM routes, EN<->BM switcher parity, 4 case studies, Sandbox Modules A/B/C, Modal focus trap/Escape/focus restore/mock OTP flow, `0` horizontal overflow (`375x812`, `768x1024`, `1440x900`), `0` contrast failures, `prefers-reduced-motion`, `0` console/page/network errors. |

---

## 8. RESIDUAL RISKS

1. **Dynamic SSR Performance & Vercel Function Cost Trade-Off:** Because per-request CSP nonces (`src/proxy.ts` + `await headers()` in layouts) disable shared CDN HTML caching (`Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`), every page view invokes a serverless SSR render on Vercel. Under traffic spikes or bot scraping, TTFB and Vercel Function usage will be higher than static generation unless edge bot/rate protection is enabled.
2. **Serverless Memory Ephemerality in Safe Mock Mode:** Even during Preview testing in Safe Mock Mode, Vercel may route sequential `/api/resume/request` and `/api/resume/verify` calls to separate warm instances, causing intermittent `404 REQUEST_NOT_FOUND` until **F-01** (external database state) is implemented.
3. **Subdomain HSTS Exclusion:** `Strict-Transport-Security` intentionally omits `includeSubDomains` and `preload` (`max-age=31536000`). Any unconfigured subdomain remains outside HSTS protection until the owner audits all subdomains for HTTPS support.
4. **Legacy Domain Redirect Scope:** Any `iqwanengine.github.io` -> canonical domain `301` redirect cannot be enforced by `vercel.json` alone and remains dependent on external GitHub Pages / DNS configuration.

---

## 9. FINAL RECOMMENDATION

### **`NOT READY`**

The repository demonstrates strong frontend craftsmanship, honest QFX prototype-versus-target architectural framing, clean client-side sandbox isolation, and verified Next.js 16 per-request CSP nonce hydration. However, **it is `NOT READY` for production deployment or final release sign-off** due to:
- **1 Critical blocker (`F-01`)** where production database persistence, Redis rate limiting, live admin alerting, and scheduled retry/SLA workers are unimplemented behind environment flags that falsely report `"configured"` / `"LIVE PROVIDER"`;
- **2 High blockers (`F-02`, `F-03`)** covering the Cloudflare Turnstile UI deadlock and unauthenticated email enumeration / `statusToken` hijacking on `/api/resume/request`; and
- **4 Medium findings (`F-04`–`F-07`)** covering `verifySameOriginRequest` hardening, missing Home Section 09 / `"// SHELL"` Contact copy, incomplete BM `404` & Sandbox localization, and public `NEEDS-VERIFICATION` badge exposure — alongside pending owner content/credential provisioning.

**Recommended Next Step:** Remediate **F-01 through F-07** (and low-effort UI fixes **F-08, F-09**), add regression tests for multi-instance persistence, Turnstile UI submission, non-enumerating duplicate requests, and `/ms` `404` rendering, commit the repository to Git (**F-10**), provision staging/production services, and re-run verification to advance to `READY FOR HUMAN REVIEW`.
