# HAIRUL IQWAN // I.E — Portfolio V4 (`iqwanengine-portfolio`)

Bilingual (`EN` / `BM`) system architecture & technical portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Vitest**.

> **Operational Truthfulness Notice:** Until the owner provisions live external services (Supabase, private storage bucket, transactional email provider, and Redis/Turnstile) in Vercel environment variables, the Executive Brief / Resume workflow runs in deterministic **Safe Mock Mode** (`deliveryMode: 'mock'`). No live emails are sent and no unprovisioned cloud resources are claimed active.

---

## 1. Local Development & Verification

### Prerequisites

- Node.js `>= 22.x`
- `npm`

### Commands

```bash
npm ci
npm run dev          # Local development server (http://localhost:3000)
npm run lint         # ESLint check
npm run type-check   # TypeScript strict check (tsc --noEmit)
npm test             # Vitest unit & integration suite
npm run build        # Production Next.js build
npm run start        # Local production server (requires build)
```

Optional headless Chromium E2E audit (requires Python + Playwright + a running or testable build):

```bash
python tests/e2e_qa_audit.py
```

---

## 2. Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` for local testing. **Never commit `.env`, `.env.local`, or real credentials.**

### Public Configuration (`NEXT_PUBLIC_*` — browser-safe only)

| Variable                         | Purpose                                                         | Preview / Production Notes                                                    |
| -------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Canonical base origin for `metadataBase`, `sitemap.xml`, `robots.txt` | Preview: leave unset (auto-uses `VERCEL_URL`) or set Preview URL; Prod: canonical domain |
| `NEXT_PUBLIC_LINKEDIN_URL`       | Verified LinkedIn profile URL (omitted if unset)                | Owner-confirmed URL only                                                      |
| `NEXT_PUBLIC_GITHUB_URL`         | Verified GitHub profile URL (omitted if unset)                  | Owner-confirmed URL only                                                      |
| `NEXT_PUBLIC_CONTACT_EMAIL`      | Verified public contact email (omitted if unset)                | Owner-confirmed email only                                                    |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional Cloudflare Turnstile widget site key                   | Enables `challenges.cloudflare.com` in CSP `script-src` / `frame-src` when set |

### Server-Only Secrets & Integrations (never prefix with `NEXT_PUBLIC_`)

| Variable                         | Purpose                                                    |
| -------------------------------- | ---------------------------------------------------------- |
| `SUPABASE_URL`                   | Supabase project URL for `resume_requests` / `resume_outbox` & private storage |
| `SUPABASE_SERVICE_ROLE_KEY`      | Server-only Supabase service role key (never expose to client) |
| `RESUME_EMAIL_PROVIDER_API_KEY`  | Transactional email provider API key (Resend-compatible HTTPS API) |
| `RESUME_EMAIL_FROM`              | Verified sender address with SPF/DKIM/DMARC configured     |
| `RESUME_STORAGE_BUCKET`          | Private Supabase storage bucket name (default: `private-executive-brief`) |
| `RESUME_STORAGE_OBJECT_KEY`      | Private PDF object key (default: `executive-brief.pdf`)    |
| `RESUME_VERIFICATION_SECRET`     | HMAC-SHA256 signing secret (`>= 32` random chars recommended) |
| `EMAIL_WEBHOOK_SIGNING_SECRET`   | Webhook HMAC verification secret (`>= 24` random chars; required in production) |
| `RATE_LIMIT_REDIS_URL`           | Optional Upstash/Redis REST URL for distributed rate limiting |
| `RATE_LIMIT_REDIS_TOKEN`         | Optional Upstash/Redis REST token                          |
| `TURNSTILE_SECRET_KEY`           | Optional Cloudflare Turnstile server verification secret   |
| `CSP_REPORT_ONLY`                | Optional (`true` / `false`); stages CSP changes in Report-Only mode |
| `SECURITY_LOG_STDOUT`            | Optional (`true` / `false`); emits privacy-scrubbed security events to stdout |

---

## 3. Architecture, Security & SEO Summary

### Build & Runtime Configuration

- **Framework:** Next.js `16.4.6` App Router (`vercel.json` pins `installCommand: "npm ci"`, `buildCommand: "npm run build"`, and `maxDuration: 15` seconds for `src/app/api/resume/**/*.ts`).
- **Route Handlers:**
  - `POST /api/resume/request` — validates input, enforces Same-Origin (`Sec-Fetch-Site` / `Origin`) & `application/json`, rate-limits, persists request, sends OTP.
  - `POST /api/resume/verify` — validates OTP (or signed email-provider delivery webhook), updates state, and enqueues Executive Brief delivery.
  - `GET /api/resume/status` — returns non-sensitive status for an opaque `requestId` + short-lived token.
- **CSP & Security Headers (`src/proxy.ts`, `next.config.ts`, `src/lib/server/security-headers.ts`):**
  - Uses Next.js 16 `src/proxy.ts` (`export function proxy(request)`) to generate a per-request 16-byte cryptographic nonce (`'strict-dynamic'`, zero `'unsafe-eval'` in production).
  - App Router layouts call `await headers()` so HTML routes render dynamically (`ƒ Dynamic`) with `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate` (nonces are never reused across visitors), while `/_next/static/*` assets remain immutable and edge-cached.
  - Global headers: `Strict-Transport-Security: max-age=31536000` (without `includeSubDomains`/`preload` until all subdomains are HTTPS-verified), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `poweredByHeader: false`.
  - API headers: `Cache-Control: no-store, max-age=0`, `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`, `X-Robots-Tag: noindex, nofollow, noarchive`.

### Canonical URL, EN/BM Metadata, Sitemap, Robots & Redirects

- **Canonical URL Strategy (`resolveCanonicalSiteUrl()` in `src/data/site-config.ts`):**
  - Uses `NEXT_PUBLIC_SITE_URL` when set.
  - On Vercel Preview (`VERCEL_ENV === 'preview'`) without `NEXT_PUBLIC_SITE_URL`, automatically uses `https://${VERCEL_URL}` so preview metadata never points `sitemap.xml` or `robots.txt` at production.
  - Falls back to `https://hairuliqwan.my` when unset locally/production.
- **EN/BM Metadata & Open Graph (`src/lib/metadata.ts`):**
  - Every page (`/en`, `/ms`, `/en/projects`, `/ms/projects`, `/en/security`, `/ms/security`, `/en/contact`, `/ms/contact`) sets unique localized `title`, `description`, `canonical`, `alternates.languages` (`en`, `ms`, `x-default`), `openGraph` (`en_US` / `ms_MY`), and `twitter` summary card metadata.
- **Sitemap & Robots (`src/app/sitemap.ts`, `src/app/robots.ts`):**
  - `/sitemap.xml` lists all 8 localized canonical routes with `hreflang` alternates.
  - `/robots.txt` **disallows `/`** on Preview deployments (`VERCEL_ENV === 'preview'` or `*.vercel.app`) and allows `/` (disallowing `/api/`) in production.
- **Redirects:**
  - `/` -> `/en` via `src/app/(root)/page.tsx`.
  - `/projects`, `/security`, `/contact` -> `/en/projects`, `/en/security`, `/en/contact` (`307` temporary redirect) via `next.config.ts`.
  - **GitHub Pages Migration Note:** `vercel.json` and `next.config.ts` only control requests reaching Vercel. Any legacy `iqwanengine.github.io` -> `iqwanengine.com` HTTP `301` redirect must be configured at the legacy GitHub Pages / DNS layer.

---

## 4. Supabase, Private Storage & Email Provider Setup (Required Before Live Cutover)

1. **Supabase Database & RLS:**
   - Create `public.resume_requests` and `public.resume_outbox`.
   - Enable `ENABLE ROW LEVEL SECURITY` and `FORCE ROW LEVEL SECURITY`, and `REVOKE ALL ... FROM PUBLIC, anon, authenticated` (see `SUPABASE_RLS_REQUIREMENTS_SQL` in `src/lib/server/secrets.ts`).
   - Verify with a negative test that the `anon` key cannot read or write either table.
   - Schedule the 30-day (`SENT`) / 7-day (`EXPIRED`) retention purge (`pg_cron` spec in `src/lib/server/data-retention.ts`).
2. **Private Executive Brief PDF Storage:**
   - Create a **private** Supabase Storage bucket (`public = false`, zero anonymous `storage.objects` policies).
   - Upload the final sanitized `executive-brief.pdf`.
   - Never place the PDF in `public/` or commit it to Git (`/private-assets/` is gitignored).
3. **Transactional Email Provider & Sender Domain:**
   - Configure `RESUME_EMAIL_PROVIDER_API_KEY`, `RESUME_EMAIL_FROM`, and `EMAIL_WEBHOOK_SIGNING_SECRET`.
   - Verify **SPF, DKIM, and DMARC** records on the sender domain before enabling live delivery.

---

## 5. Vercel Preview Deployment (Step-by-Step)

Do **not** deploy to production or attach production domains during preview verification.

### Option A — Vercel Dashboard (Recommended for Git Branches)

1. Import the repository into Vercel (`Framework Preset: Next.js`).
2. Confirm Build & Output settings match `vercel.json` (`npm ci`, `npm run build`).
3. Add Preview-scoped environment variables as needed (leave external secrets unset to test Safe Mock Mode, or use staging-only credentials).
4. Push a feature/preview branch and open the generated `https://<deployment>.vercel.app` Preview URL.

### Option B — Vercel CLI (Preview Only)

```bash
vercel link                 # Link to the target Vercel project (do not attach production domains)
vercel deploy               # Creates a Preview deployment ONLY (do NOT pass --prod)
```

---

## 6. Post-Deployment Smoke Test Steps (Preview URL)

Run these checks against the deployed Preview URL before considering production release:

1. **Routing & Redirects:**
   - `GET /` redirects to `/en`.
   - `GET /projects`, `/security`, `/contact` redirect to `/en/*`.
   - All 8 localized routes (`/en`, `/ms`, `/en/projects`, `/ms/projects`, `/en/security`, `/ms/security`, `/en/contact`, `/ms/contact`) return HTTP `200`.
2. **SEO, Robots & Sitemap:**
   - `GET /robots.txt` on Preview returns `Disallow: /`.
   - `GET /sitemap.xml` returns all 8 localized URLs with `hreflang` alternates.
   - View source confirms `<html lang="en">` / `<html lang="ms">`, `canonical`, `og:locale`, and `<meta name="robots" content="noindex, nofollow">` on Preview.
3. **CSP & Security Headers:**
   - Inspect response headers on `/en`: verify unique `Content-Security-Policy` nonce per request, no `'unsafe-eval'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security`.
   - Inspect `/api/resume/status`: verify `Cache-Control: no-store, max-age=0` and `X-Robots-Tag: noindex, nofollow, noarchive`.
   - Confirm zero CSP console errors during Next.js hydration, locale switching, Sandbox simulation, and modal open/close.
4. **Interactive Workflows:**
   - Test Sandbox Modules A, B, and C (deterministic results, reset button, zero external network calls).
   - Test Executive Brief modal in Safe Mock Mode (request -> OTP -> verify -> delivery state) and confirm `public/` exposes no PDF.
5. **Lighthouse / Core Web Vitals & Mobile Touch:**
   - Run Lighthouse on `/en` and `/ms` Preview URLs (Performance, Accessibility, Best Practices, SEO).
   - Verify mobile touch targets and keyboard navigation on physical iOS/Android devices.

---

## 7. Production Release Checklist & Rollback Procedure

### Production Release Checklist

- [ ] Owner confirms canonical domain (`hairuliqwan.my` vs `iqwanengine.com`) and sets `NEXT_PUBLIC_SITE_URL` in Vercel Production env.
- [ ] Owner confirms `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`.
- [ ] Supabase `resume_requests` & `resume_outbox` tables, `FORCE ROW LEVEL SECURITY`, and retention `pg_cron` job are provisioned and tested.
- [ ] Private `executive-brief.pdf` uploaded to private bucket (`public = false`) with zero public URL exposure.
- [ ] Email provider API key, `RESUME_EMAIL_FROM` (SPF/DKIM/DMARC verified), `RESUME_VERIFICATION_SECRET`, and `EMAIL_WEBHOOK_SIGNING_SECRET` configured in Vercel Production env.
- [ ] Distributed rate limiting (`RATE_LIMIT_REDIS_URL` / `TOKEN`) and optional Turnstile keys configured if public traffic requires multi-instance enforcement.
- [ ] Preview smoke tests, Lighthouse audit, and manual screen-reader/mobile checks pass.
- [ ] Deploy to production (`vercel deploy --prod` or merge to production branch) and re-run smoke tests on canonical domain.

### Rollback Procedure

1. **Instant Deployment Rollback (Vercel):**
   - In Vercel Dashboard -> **Deployments**, locate the previous known-good production deployment and click **Promote to Production** (or run `vercel rollback <deployment-url>`).
2. **Feature / Delivery Degradation Mitigation:**
   - If transactional email or Supabase experiences an outage while keeping the portfolio live, remove or rotate the failing integration env vars in Vercel and redeploy to revert `/api/resume/*` safely, or temporarily enable `CSP_REPORT_ONLY=true` if a third-party origin policy causes an unexpected block.
3. **DNS / Redirect Rollback:**
   - Revert DNS records / legacy platform redirects if domain cutover causes routing issues; never delete the prior working Vercel deployment until post-cutover smoke tests pass.
