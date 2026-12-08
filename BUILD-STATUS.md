# HAIRUL IQWAN // I.E — PORTFOLIO V4 BUILD STATUS

**Document ID:** `IE-BUILD-STATUS-V4`  
**Authoritative Specification:** `Portfolio v4.md` (`IE-SPEC-PORTFOLIO-V4` v4.0.0) _(Note: stored in root as `Portfolio v4.md`; subsequent steps referencing `V4.md` map to `Portfolio v4.md` unless renamed or copied)_  
**Build Plan Reference:** `PROMPTV1.md`  
**Audit Date:** 2026-11-21  
**Current Phase:** Step 11 — Final Deep Audit (Read-Only) (`COMPLETE`)  
**Final Audit Recommendation:** `NOT READY` _(See `FINAL-AUDIT.md` — remediation of Critical/High blockers `F-01`..`F-03`, Medium gaps `F-04`..`F-07`, and owner cloud/content provisioning required before production release)_

---

## 1. DETECTED PROJECT STATE (STEP 0 AUDIT)

### 1.1 Folder Structure & Existing Files

The workspace root (`C:\Users\User-PC\Documents\IQWANENGINE-WORKSPACE\PORTFOLIO`) was inspected completely. No hidden directories or application files exist yet.

| File / Path       | Size (Bytes) | Status / Description                                                                                                           |
| ----------------- | -----------: | ------------------------------------------------------------------------------------------------------------------------------ |
| `Portfolio v4.md` |       96,658 | Authoritative master specification (`IE-SPEC-PORTFOLIO-V4`, Version `4.0.0`, 1,840 lines). Read in full from beginning to end. |
| `PROMPTV1.md`     |       25,734 | Gemini-only phased build plan (Steps 0–11).                                                                                    |
| `BUILD-STATUS.md` |            — | Created by Step 0 as the persistent build and verification log.                                                                |

### 1.2 Git Status

- **Git Repository:** **Not initialized** (`fatal: not a git repository (or any of the parent directories): .git`).
- No `.git` folder, `.gitignore`, commits, or branches currently exist.

### 1.3 Package Manager, Runtime & Dependencies

- **Node.js Runtime:** `v24.18.0` (detected via terminal)
- **npm Version:** `11.16.0` (detected via terminal)
- **Package Manager Lockfiles:** None exist (`package.json`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lockb` are all absent).
- **Installed Dependencies:** None (`node_modules` does not exist).
- **Existing Application Source Files:** None (`src/`, `public/`, `next.config.ts`, `tsconfig.json`, `.env*` do not exist).
- **Available Test / Build Commands:** None configured yet; will be established in Step 1 (`lint`, `type-check`, `test`, `build`).

---

## 2. INTENDED ARCHITECTURE (PER V4 SPECIFICATION)

### 2.1 Core Technical Stack

- **Framework:** Next.js App Router (latest stable version compatible with Node `v24.18.0` and React/TypeScript ecosystem).
- **Language:** TypeScript with `strict: true`.
- **Styling & Design System:** Tailwind CSS + CSS Custom Variables implementing the **Industrial Telemetry / Obsidian Gold** palette (`--bg-obsidian: #09090B`, `--bg-surface: #111114`, `--bg-elevated: #18181C`, `--border-hairline: #27272A`, `--border-active: #3F3F46`, `--text-primary: #FAFAFA`, `--text-secondary: #A1A1AA`, `--text-muted: #71717A`, `--accent-gold: #D4AF37`, `--status-operational: #10B981`, `--status-warning: #F59E0B`, `--status-blocked: #EF4444`, `--focus-ring: #E5C76B`).
- **Typography:** `Inter` or `Geist Sans` for headings/body (400–700); `JetBrains Mono` for code, metrics, and logs (400–600) with `font-variant-numeric: tabular-nums`.
- **Localization Architecture:** English default (`/en`, with `/` resolving to `/en`) and complete Bahasa Melayu alternate locale (`/ms`). Document `lang="en"` and `lang="ms"`, localized titles/descriptions, `hreflang` alternates, and zero mixed-language paragraphs within a selected locale.
- **Diagrams:** Accessible, lightweight custom SVG architecture and topology diagrams with text alternatives.
- **State Management:** Deterministic `useReducer` / pure TypeScript engine modules for client-side sandbox simulations, strictly separated from UI components.

### 2.2 Application Information Architecture (Decision Funnel)

1. **00 — Global Navigation:** Brand lockup (`HAIRUL IQWAN // I.E`), Systems, Projects, Sandbox, Security, Contact, `Download Executive Brief` modal trigger, verified social links (or omitted/tracked TODO until owner-verified), and `EN | BM` language switcher.
2. **01 — Telemetry Header:** Honest interface status (`PORTFOLIO INTERFACE READY` / `PORTFOLIO ONLINE`), `REGION: MY / UTC+8`, `BUILD: v4.x`, `MODE: DEMONSTRATION` (no fake external live system monitoring).
3. **02 — Hero / Executive Summary:** Eyebrow `SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA` (`SENI BINA SISTEM & AUTOMASI // MALAYSIA` in BM), approved headline, supporting copy, primary CTA (`EXPLORE SYSTEMS`), secondary CTA (`DOWNLOAD EXECUTIVE BRIEF`).
4. **03 — System Topology:** Categorized engineering layer diagram across Quantitative Systems, Web & Data Infrastructure, and Applied AI & Automation, anchored by Security / Validation / Logging.
5. **04 — Capability Areas & Working Principles:** 6 capability domains (Workflow Automation, Python Engineering, Web & Data Infrastructure, Quantitative Systems, Applied AI, Operational Security) without percentage bars, plus 5 working principles.
6. **05 — Featured Engineering Case Studies:**
   - **System 01:** OWLFX Enterprise Web, MIB Portal & Automated Audit Ecosystem.
   - **System 02:** QFX Quantitative Pine Script & Hybrid Algorithmic Execution Pipeline (explicitly separating `LOCAL DEVELOPMENT / PROTOTYPE` using Ngrok/Windows Task Scheduler from `TARGET DEPLOYMENT TOPOLOGY` using Linux VPS, Docker/systemd, managed ingress, and isolated Windows MT5 execution node).
   - **System 03:** AtommotA Distributed Bot & Community Automation Infrastructure (`Atom_GatekeeperBot`, `Atom_SentinelBot`, `Atom_CommanderBot`, Streamlit dashboard).
   - **System 04:** Applied AI, Digital Products & Telemetry (`HealthAtlas.my` concept, `IqwanEngine Editor / IqwanStudio`, `Home Edge Voice Assistant & Automation`, `Desktop & Network Telemetry`).
7. **06 — Interactive System Sandbox (“Uji Sistem”):**
   - **Module A:** QFX Pine-to-MT5 Webhook & Risk Simulator (explicit mock contract specs, risk formula, schema/risk checks).
   - **Module B:** OWLFX Ledger Reconciliation & Audit Scanner (5 synthetic records with 1 seeded discrepancy, variance formula $\Delta = |\text{Balance}_{API} - \text{Balance}_{DB}|$, JSON report copy).
   - **Module C:** Security Input Guardrail Demonstrator (4 deterministic test cases: valid query `200`, SQLi pattern `403`, prompt override `403`, burst rate-limit simulation `429`, with explicit architectural limitation notes).
8. **07 — Engineering & Security Overview:** Zero-secret frontend, trust boundaries, input/output handling, transparent engineering, and CSP posture.
9. **08 — Working Approach:** Discover → Design → Build → Validate → Operate.
10. **09 — Contact / Enquiry & 10 — Footer:** Professional enquiry channels, privacy notice, copyright, and language toggle.

### 2.3 Backend & Security Architecture

- **Executive Brief / Resume Request API:**
  - `POST /api/resume/request`: Server-side validation (name, email), rate-limiting, bot mitigation hook, durable request persistence (`PENDING_VERIFICATION`), hashed single-use OTP/token generation, and verification email dispatch.
  - `POST /api/resume/verify`: Token hash validation, expiry check, transition to `VERIFIED` → `QUEUED`, and private PDF email delivery within 24-hour target SLA (with bounded retry, `FAILED_RETRYABLE`, `MANUAL_FOLLOW_UP`, and owner/admin alerting).
  - `GET /api/resume/status` (optional): Non-sensitive status check via opaque short-lived token.
  - Adapter interfaces with safe mock mode when external credentials (Supabase, Resend/Postmark/SES, Redis/Upstash, Turnstile) are not yet provisioned.
- **Content Security Policy (CSP) & Headers:**
  - Next.js App Router compatible nonce-based CSP (`src/proxy.ts` or version-matched `src/middleware.ts`) or explicitly documented static-first alternative; never bare `script-src 'self'`.
  - Security headers: `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, and CSP `frame-ancestors 'none'`.

---

## 3. CURRENT RISKS & MITIGATIONS

|   # | Risk Category                                                | Description                                                                                                                                                       | Mitigation Strategy                                                                                                                                                                                                                          |
| --: | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   1 | **Specification File Naming (`Portfolio v4.md` vs `V4.md`)** | The repository file is named `Portfolio v4.md`, whereas prompts in `PROMPTV1.md` refer to `V4.md`.                                                                | Record `Portfolio v4.md` as the authoritative V4 specification in `BUILD-STATUS.md`. In Step 1 (when file operations are permitted), we can optionally maintain `V4.md` or ensure all agents resolve `Portfolio v4.md` / `V4.md` seamlessly. |
|   2 | **Unverified Public Claims & Metrics**                       | V2 legacy claims (e.g., "4,000+ registered users", specific broker API disclosures, unverified latency/uptime) risk violating V4's Evidence Governance rule.      | Apply V4 Section 2.4 & Section 6.2 safe outcome wording ("Specific scale figures are published only where supported by verified records"). Withhold unverified numbers from public copy until owner confirms evidence.                       |
|   3 | **Missing Social & Contact URLs**                            | Real LinkedIn, GitHub, and contact email addresses are not specified in `Portfolio v4.md` and must not be invented or replaced with `#` dead links in production. | Render social/contact items cleanly without fake URLs or `#` placeholders; track them as explicit owner-configuration inputs in `BUILD-STATUS.md` and environment/config constants.                                                          |
|   4 | **External Service Credentials Not Yet Provisioned**         | Transactional email provider, Supabase request store, private storage bucket, Redis rate limiter, and Turnstile keys do not exist in the repo yet.                | Design clean server-side TypeScript adapters with a deterministic local/test mock mode and comprehensive unit/integration tests so the application builds, runs, and verifies cleanly while listing exact production env requirements.       |
|   5 | **Next.js App Router CSP & Hydration Compatibility**         | Strict CSP without proper nonce forwarding or framework compatibility breaks Next.js client hydration.                                                            | Match the exact installed Next.js version convention (`proxy.ts` vs `middleware.ts`), forward `x-nonce` and `Content-Security-Policy` request/response headers properly, and verify production build hydration.                              |
|   6 | **Git Repository Not Initialized**                           | The workspace is not yet a Git repository, so version history and diff auditing (Step 11) would lack Git tracking unless initialized.                             | Initialize Git (or confirm in Step 1) with a strict `.gitignore` preventing `.env*`, `node_modules/`, `.next/`, and `private-assets/` from ever being committed.                                                                             |

---

## 4. DECISIONS & INPUTS REQUIRING OWNER CONFIRMATION

In compliance with V4 Section 14 (Content & Evidence Register), the following items require confirmation from **Hairul Iqwan** before final production publication (they will not block Steps 1–10 development, as safe defaults and configuration hooks will be used):

1. **Professional Identity & Title:**
   - Confirm display name format (`Hairul Iqwan`) and whether the title `Principal Systems Architect & Full-Stack Automation Lead` is approved for public display.
   - Confirm that the neutral eyebrow `SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA` is preferred (and whether `INDEPENDENT` should remain excluded).
2. **Official Contact & Social URLs:**
   - Official **LinkedIn** URL.
   - Official **GitHub** URL.
   - Official **Contact Email** or preferred enquiry channel.
3. **Project Evidence & Scale Figures (Section 14):**
   - **OWLFX:** Confirm whether the "4,000+ registered users" figure has a verified snapshot date and definition, or if the V4 safe non-numeric wording should be used permanently. Confirm permissible public mention of `owlfx.my`, `admin.owlfx.my`, `dashboard.owlfx.my`, Valetax API, PU Prime, VT Markets, and Meta WhatsApp Business Cloud API.
   - **QFX:** Confirm current maturity status (`LOCAL DEVELOPMENT`, `CONTROLLED PILOT`, or `PRODUCTION TARGET`) and approved public naming for `Atommota FX`, `OWLAlgo Premium v9.1`, `OWLFX ZeroDivisionEngine v5`, and `OWLFX-VIP-SMC`.
   - **AtommotA & Applied AI / Telemetry:** Confirm status labels (`IMPLEMENTED`, `IN-PROGRESS`, `PROPOSED`) for `HealthAtlas.my`, `IqwanStudio`, `Home Edge Voice Assistant`, and `Desktop & Network Telemetry`.
4. **Executive Brief Delivery Infrastructure:**
   - Supply the final `executive-brief.pdf` file for private storage upload (must not be committed to `public/`).
   - Select the transactional email provider (e.g., Resend, Postmark, or Amazon SES) and verify sender domain (`RESUME_EMAIL_FROM`).
   - Confirm data retention period for resume requests (V4 suggested default: 30 days after successful delivery).
5. **Domain & CSP Caching Strategy:**
   - Confirm canonical domain between `hairuliqwan.my` and `iqwanengine.com` (and whether `iqwanengine.github.io` 301 redirect is still active).
   - Confirm preference between dynamic nonce-based CSP (maximum script strictness, dynamic HTML rendering) vs. documented static-first CSP compromise.

---

## 5. IMPLEMENTATION SEQUENCE & ACCEPTANCE CRITERIA (STEPS 1–10)

### Step 1 — Application Foundation

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Initialize Next.js App Router, TypeScript (`strict: true`), Tailwind CSS, ESLint, test runner (Vitest), base folder structure (`src/app`, `src/components`, `src/data`, `src/lib`, `src/types`, `tests`), `.gitignore`, and package scripts (`dev`, `build`, `start`, `lint`, `type-check`, `test`).
- **Acceptance Criteria:**
  - [x] Next.js App Router with TypeScript `strict: true` and Tailwind CSS is configured.
  - [x] Base directory structure matches V4 architecture principles.
  - [x] No secrets or unverified claims are introduced.
  - [x] `npm run lint`, `npm run type-check`, `npm test`, and `npm run build` all execute and pass.

### Step 2 — Design System

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Implement the **Industrial Telemetry / Obsidian Gold** design tokens (`--bg-obsidian`, `--bg-surface`, `--bg-elevated`, `--border-hairline`, `--border-active`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-gold`, semantic status colors, `--focus-ring`), typography (`Inter`/`Geist Sans` + `JetBrains Mono` with `tabular-nums`), and reusable UI primitives (buttons, cards, telemetry badges, panels, layout containers, accessible modal primitive).
- **Acceptance Criteria:**
  - [x] Official V4 CSS variables and Tailwind tokens are configured and applied consistently.
  - [x] Zero purple-blue neon gradients, floating particles, decorative 3D assets, or skill percentage bars.
  - [x] WCAG 2.2 AA contrast targets, visible focus rings (`--focus-ring`), and `prefers-reduced-motion` support are implemented.
  - [x] Lint, type-check, and production build pass.

### Step 3 — App Shell, Navigation & EN/BM Localization

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Implement locale routing (`/en` and `/ms`, with `/` resolving to `/en`), dictionary structure (`src/data/messages/en.ts` and `ms.ts`), `SiteHeader`, `LanguageSwitcher` (`EN | BM`), `TelemetryBar`, mobile navigation, `SiteFooter`, and localized metadata (`lang`, `title`, `description`, `hreflang`, Open Graph).
- **Acceptance Criteria:**
  - [x] `/` redirects or resolves cleanly to `/en`.
  - [x] `/en` and `/ms` routes render with accurate `<html lang="en">` and `<html lang="ms">`.
  - [x] `EN | BM` switcher toggles to the equivalent localized route with `aria-current` and keyboard accessibility.
  - [x] All shared UI labels, navigation, telemetry strip, footer, and state messages are fully translated without mixing EN and BM paragraphs.
  - [x] Unverified social links are never rendered as `#` or fake URLs.
  - [x] Lint, type-check, locale-routing tests, and production build pass.

### Step 4 — Executive Hero, Capabilities & System Topology

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Build the home page (`/[locale]`) featuring `ExecutiveHero` (with approved V4 EN/BM copy and eyebrow `SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA`), `CapabilitySummary` (6 capability groups without percentage bars + 5 working principles), and `SystemTopology` (responsive accessible SVG diagram with text alternative).
- **Acceptance Criteria:**
  - [x] Hero uses exact approved V4 EN and BM copy; does not use `INDEPENDENT` or fake live monitoring claims.
  - [x] Telemetry bar uses honest labels (`PORTFOLIO INTERFACE READY`, `REGION: MY / UTC+8`, `BUILD: v4.0`, `MODE: DEMONSTRATION`).
  - [x] System Topology diagram clearly represents categorized systems engineering layers and is accessible to screen readers and mobile viewports.
  - [x] Capability map presents the 6 domains and evidence types without any skill percentage bars.
  - [x] Lint, type-check, tests, and production build pass.

### Step 5 — Engineering Case Studies

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Build structured, data-driven case studies (`src/data/projects.ts`, `CaseStudySection.tsx`, `ProjectCard.tsx`, `DataFlowDiagram.tsx`) for System 01 (OWLFX), System 02 (QFX), System 03 (AtommotA), and System 04 (Applied AI, Digital Products & Telemetry) in both English and Bahasa Melayu.
- **Acceptance Criteria:**
  - [x] All 4 case studies follow the V4 standard template: Problem, Approach, Architecture, Controls, Outcome, Evidence & Limitations.
  - [x] Safe, non-fabricated outcome copy is used (no unverified user counts, ROI, uptime, or latency claims).
  - [x] System 02 (QFX) explicitly separates `LOCAL DEVELOPMENT / PROTOTYPE` (Ngrok / Windows Task Scheduler) from `TARGET DEPLOYMENT TOPOLOGY` (Linux VPS, Docker/systemd, managed ingress, isolated Windows MT5 execution node).
  - [x] System 04 subprojects (`HealthAtlas.my`, `IqwanStudio`, `Home Edge Voice Assistant`, `Desktop & Network Telemetry`) include appropriate privacy/clinical disclaimers and hide internal host/port/IP details.
  - [x] Complete EN and BM parity across all case studies; lint, type-check, tests, and build pass.

### Step 6 — Interactive System Sandbox (“Uji Sistem”)

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Implement `SandboxShell`, pure calculation/validation logic (`src/lib/sandbox-engine.ts`), synthetic datasets (`src/data/sandbox-mock-data.ts`), and the 3 interactive modules:
  - Module A: `QfxRiskSimulator`
  - Module B: `LedgerAuditSimulator`
  - Module C: `GuardrailSimulator`
- **Acceptance Criteria:**
  - [x] Every module displays the required banner: `SIMULATION MODE — Uses synthetic data. No live broker, customer database or production service is connected.` (and BM equivalent).
  - [x] Zero external network/API requests occur during sandbox execution.
  - [x] Module A uses explicit mock instrument contract specifications, calculates risk amount and position size deterministically, validates schema/risk limits, and outputs structured event logs.
  - [x] Module B compares 5 synthetic records using $\Delta = |\text{Balance}_{API} - \text{Balance}_{DB}|$, flags the 1 seeded discrepancy (`DISCREPANCY_FLAGGED` vs `MATCHED`), supports JSON audit report copying, and resets cleanly.
  - [x] Module C demonstrates the 4 test cases (`200`, `403` SQLi pattern, `403` prompt override, `429` burst rate-limit) and prominently displays the production security limitations notice.
  - [x] Comprehensive unit tests cover calculations, discrepancy detection, guardrail rules, and deterministic state transitions.

### Step 7 — Executive Brief / Resume Request Workflow

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Build `ResumeRequestModal`, `EmailVerificationForm`, server-only modules (`email-provider.ts`, `resume-storage.ts`, `resume-requests.ts`, `rate-limit.ts`, `verification.ts`), and Route Handlers (`POST /api/resume/request`, `POST /api/resume/verify`, `GET /api/resume/status`).
- **Acceptance Criteria:**
  - [x] Accessible modal opens from `Download Executive Brief` CTA in Header and Hero, supporting full EN and BM copy.
  - [x] Server-side validation enforces name and normalized email constraints.
  - [x] OTP / verification tokens are short-lived, single-use, hashed at rest (`verification_hash`), and enforce expiry (`EXPIRED`).
  - [x] Durable state machine supports `PENDING_VERIFICATION` → `VERIFIED` → `QUEUED` → `SENT`, plus `FAILED_RETRYABLE` and `MANUAL_FOLLOW_UP` with owner/admin alert triggers.
  - [x] Duplicate requests are handled idempotently without sending duplicate deliveries.
  - [x] Private PDF is never stored in `public/` or exposed via a static URL.
  - [x] Safe mock adapter mode allows full automated testing of OTP verification, expiry, invalid token, duplicate prevention, provider failure, retry, and admin alert while documenting production environment variables.

### Step 8 — Security & Privacy Hardening

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Implement Next.js App Router compatible nonce-based CSP (`src/proxy.ts` or version-matched middleware), security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`), server-side rate-limiting and schema validation hardening, privacy notice & 30-day retention policy documentation, and zero-secret bundle verification.
- **Acceptance Criteria:**
  - [x] Per-request unpredictable CSP nonce is generated and forwarded so Next.js hydration, navigation, locale switching, and modals work without console CSP violations.
  - [x] Production CSP excludes `'unsafe-eval'`.
  - [x] All required security headers are configured and verified.
  - [x] Zero secrets or sensitive keys appear in client bundles or `NEXT_PUBLIC_*` variables.
  - [x] Automated tests verify CSP header generation, security headers, input validation, and rate-limiting behavior.

### Step 9 — Full QA, Accessibility & Performance

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Execute end-to-end quality pass across EN/BM route parity, WCAG 2.2 AA accessibility (semantic landmarks, heading hierarchy, ARIA labels, `aria-live` status announcements, keyboard navigation, focus trapping in modal, `prefers-reduced-motion`), responsive viewports (mobile, tablet, desktop without horizontal overflow), and performance optimization.
- **Acceptance Criteria:**
  - [x] All unit, integration, accessibility, and locale-parity tests pass.
  - [x] No dead buttons, `#` placeholder links, or broken routes exist.
  - [x] Production build succeeds cleanly with zero TypeScript or ESLint errors.
  - [x] Automated verification results and remaining manual human checks are clearly separated and documented in `BUILD-STATUS.md`.

### Step 10 — Vercel Preview & Release Preparation

- **Status:** `COMPLETE` (2026-11-21)
- **Scope:** Finalize `vercel.json`, `.env.example`, `sitemap.ts` / `robots.ts`, canonical URL and Open Graph metadata configuration, deployment & rollback documentation in `README.md`, and the release gate checklist in `BUILD-STATUS.md`.
- **Acceptance Criteria:**
  - [x] `.env.example` contains all required variable names with safe placeholders only.
  - [x] Sitemap, robots rules, localized metadata, and canonical URL configuration are complete.
  - [x] Step-by-step Vercel Preview setup, production release checklist, rollback procedure, and owner action items are documented.
  - [x] Final production build passes all checks.

---

## 6. PROGRESS CHECKLIST

- [x] **Step 0 — Repository Audit & Build Plan** (`COMPLETE` — 2026-11-21)
- [x] **Step 1 — Application Foundation** (`COMPLETE` — 2026-11-21)
- [x] **Step 2 — Design System** (`COMPLETE` — 2026-11-21)
- [x] **Step 3 — App Shell, Navigation & EN/BM Localization** (`COMPLETE` — 2026-11-21)
- [x] **Step 4 — Executive Hero, Capabilities & System Topology** (`COMPLETE` — 2026-11-21)
- [x] **Step 5 — Engineering Case Studies** (`COMPLETE` — 2026-11-21)
- [x] **Step 6 — Interactive System Sandbox** (`COMPLETE` — 2026-11-21)
- [x] **Step 7 — Executive Brief / Resume Request Workflow** (`COMPLETE` — 2026-11-21)
- [x] **Step 8 — Security & Privacy Hardening** (`COMPLETE` — 2026-11-21)
- [x] **Step 9 — Full QA, Accessibility & Performance** (`COMPLETE` — 2026-11-21)
- [x] **Step 10 — Vercel Preview & Release Preparation** (`COMPLETE` — 2026-11-21)
- [x] **Step 11 — Final Deep Audit (Read-Only)** (`COMPLETE` — 2026-11-21 · Recommendation: **`NOT READY`** — see `FINAL-AUDIT.md`)

---

## 7. PHASE EXECUTION LOG

### 7.1 Step 1 — Application Foundation (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Master Specification File Alignment (`V4.md` & `Portfolio v4.md`):** Preserved `Portfolio v4.md` intact and created an exact copy at `V4.md` in the root directory so any tool or build phase referencing `V4.md` resolves directly without risk No user files were deleted.
2. **Git Initialization & Secret Protection:** Initialized a local Git repository (`git init`) and created `.gitignore` excluding `/node_modules`, `/.next/`, `/out/`, `.env`, `.env.*` (while keeping `!.env.example`), and `/private-assets/` so the private Executive Brief PDF and secrets are never committed.
3. **Package Manager & Framework Selection:** Used `npm` (`v11.16.0` on Node.js `v24.18.0`), installing `next@16.4.6`, `react@19.1.0`, `react-dom@19.1.0`, `typescript@5.8.3`, `tailwindcss@4.1.0`, `@tailwindcss/postcss@4.1.0`, `eslint@9.x`, `eslint-config-next@16.4.6`, and `vitest@5.1.1`. Upgraded Next.js and Vitest to current stable patched releases (`16.4.6` and `5.1.1`), achieving `0 vulnerabilities` in `npm audit` and native compatibility with the Next.js 16 `src/proxy.ts` convention documented in V4 Section 8.2.
4. **TypeScript Strict Mode:** Configured `tsconfig.json` with `"strict": true`, `"noUncheckedIndexedAccess": true`, and `@/*` path alias mapped to `./src/*`.
5. **Baseline Styles & Scope Boundaries:** Configured `src/app/globals.css` with the official V4 CSS custom variables (`--bg-obsidian`, `--bg-surface`, `--bg-elevated`, `--border-hairline`, `--border-active`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-gold`, `--status-operational`, `--status-warning`, `--status-blocked`, `--focus-ring`), visible focus indicator, `tabular-nums`, and `prefers-reduced-motion` support. Created minimal foundation entry points (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/not-found.tsx`), foundational types (`src/types/project.ts`, `src/types/sandbox.ts`, `src/types/resume-request.ts`), base utilities (`src/lib/validation.ts`, `src/lib/formatters.ts`), and unit tests (`tests/validation.test.ts`). Did not build Step 2+ portfolio pages, case studies, sandbox modules, or backend API features prematurely.

#### B. Files Created / Changed

- `V4.md` (Copied from `Portfolio v4.md` to satisfy exact root `V4.md` path lookup while preserving `Portfolio v4.md`)
- `.gitignore` (Created)
- `.env.example` (Created with safe V4 Section 9.4 placeholder keys only)
- `package.json` (Created with `dev`, `build`, `start`, `lint`, `type-check`, `test`, `test:watch` scripts)
- `package-lock.json` (Generated by `npm install`)
- `tsconfig.json` (Created with `strict: true`)
- `next.config.ts` (Created with `reactStrictMode: true`, `poweredByHeader: false`)
- `postcss.config.mjs` (Created for Tailwind CSS v4 PostCSS plugin)
- `eslint.config.mjs` (Created using native flat config from `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`)
- `vitest.config.mts` (Created for Vitest 5 with `@` alias resolution)
- `src/app/globals.css` (Created with V4 Obsidian Gold CSS variables and safe baseline resets)
- `src/app/layout.tsx` (Created root layout shell)
- `src/app/page.tsx` (Created minimal foundation status entry point)
- `src/app/not-found.tsx` (Created 404 route handler)
- `src/types/project.ts` (Created base evidence certainty and locale types)
- `src/types/sandbox.ts` (Created base sandbox mode types)
- `src/types/resume-request.ts` (Created base resume request lifecycle status types)
- `src/lib/validation.ts` (Created base input sanitization and email validation helpers)
- `src/lib/formatters.ts` (Created base telemetry decimal and timezone formatters)
- `tests/validation.test.ts` (Created unit tests for foundation utilities)
- Directory hierarchy scaffolded: `public/images`, `public/icons`, `src/components/{layout,hero,resume,architecture,projects,sandbox,security}`, `src/data/messages`, `src/lib/server`
- `BUILD-STATUS.md` (Updated with Step 1 results and status)

#### C. Commands Run & Exact Results

| Command              | Exit Code | Result Summary                                                                                             |
| -------------------- | --------: | ---------------------------------------------------------------------------------------------------------- |
| `git init`           |       `0` | Initialized empty Git repository in workspace root                                                         |
| `npm install`        |       `0` | Audited 391 packages, `found 0 vulnerabilities`                                                            |
| `npm run lint`       |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                             |
| `npm run type-check` |       `0` | `tsc --noEmit` passed with 0 errors                                                                        |
| `npm test`           |       `0` | `vitest run` passed: 1 test file, 3 tests passed (`tests/validation.test.ts`)                              |
| `npm run build`      |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled and generated static routes `/` and `/_not-found` cleanly |

---

### 7.2 Step 2 — Design System (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Official V4 Color & Tailwind v4 Token Mapping:** Configured all official `:root` CSS variables in `src/app/globals.css` (`--bg-obsidian`, `--bg-surface`, `--bg-elevated`, `--border-hairline`, `--border-active`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent-gold`, `--status-operational`, `--status-warning`, `--status-blocked`, `--focus-ring`, `--overlay`) plus subtle semantic dim surfaces (`--accent-gold-dim`, `--status-operational-dim`, `--status-warning-dim`, `--status-blocked-dim`) and `@theme inline` bindings for Tailwind CSS v4.
2. **Typography (`next/font/google`):** Loaded `Inter` (weights 400, 500, 600, 700) and `JetBrains_Mono` (weights 400, 500, 600) in `src/app/layout.tsx` via `--font-inter` and `--font-jetbrains-mono`, mapped to `--font-sans` and `--font-mono` with `tabular-nums` support for telemetry metrics.
3. **Accessibility & Motion Discipline:** Enforced visible keyboard focus rings (`--focus-ring`), WCAG 2.2 AA contrast pairings, non-color-only shape indicators in `TelemetryBadge`, `prefers-reduced-motion` overrides, and zero purple/blue gradients, particles, decorative 3D assets, or fake skill bars.
4. **Reusable UI Primitives (`src/components/ui/`):** Created restrained, composable primitives (`Container`, `Section`, `SectionHeader`, `Button`, `LinkButton`, `buttonVariants`, `TelemetryBadge`, `Card` family, `Panel` family, and accessible `Modal` with Escape handling, backdrop close, scroll lock, and focus restoration). Did not implement Step 3 localization/navigation, project content, or business logic.

#### B. Files Created / Changed

- `src/app/layout.tsx` (Configured `Inter` and `JetBrains_Mono` font variables and root body classes)
- `src/app/globals.css` (Configured official V4 CSS variables, Tailwind `@theme inline` tokens, `.blueprint-grid`, `.tabular-nums`, `:focus-visible`, and `prefers-reduced-motion`)
- `src/lib/cn.ts` (Created lightweight class-name merging utility)
- `src/components/ui/container.tsx` (Created responsive `Container` layout primitive)
- `src/components/ui/section.tsx` (Created `Section` vertical rhythm primitive)
- `src/components/ui/section-header.tsx` (Created `SectionHeader` typography primitive)
- `src/components/ui/button.tsx` (Created `Button`, `LinkButton`, and `buttonVariants`)
- `src/components/ui/badge.tsx` (Created `TelemetryBadge` with semantic variants and non-color-only indicator shapes)
- `src/components/ui/card.tsx` (Created `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`)
- `src/components/ui/panel.tsx` (Created `Panel`, `PanelHeader`, `PanelBody`, `PanelFooter`)
- `src/components/ui/modal.tsx` (Created accessible `Modal` dialog primitive)
- `src/components/ui/index.ts` (Created barrel export for UI primitives)
- `src/app/page.tsx` (Updated foundation status page to use Step 2 design system primitives)
- `src/app/not-found.tsx` (Updated 404 page to use Step 2 design system primitives)
- `tests/design-system.test.ts` (Added unit tests for `cn` and `buttonVariants`)
- `BUILD-STATUS.md` (Updated Step 2 status, checklist, and execution log)

#### C. Commands Run & Exact Results

| Command              | Exit Code | Result Summary                                                                                                |
| -------------------- | --------: | ------------------------------------------------------------------------------------------------------------- |
| `npm run lint`       |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                |
| `npm run type-check` |       `0` | `tsc --noEmit` passed with 0 errors                                                                           |
| `npm test`           |       `0` | `vitest run` passed: 2 test files, 5 tests passed (`tests/validation.test.ts`, `tests/design-system.test.ts`) |
| `npm run build`      |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled and generated static routes `/` and `/_not-found` cleanly    |

---

### 7.3 Step 3 — App Shell, Navigation & EN/BM Localization (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **App Router Locale Architecture (`(root)` + `[locale]`):** Replaced the single root layout with `src/app/(root)/layout.tsx` + `src/app/(root)/page.tsx` (redirecting `/` to `/en` by default) and `src/app/[locale]/layout.tsx` (`generateStaticParams` for `en` and `ms`). Each locale renders its exact `<html lang="en">` or `<html lang="ms">` attribute, localized `title`/`description`, `hreflang` alternates (`en`, `ms`, `x-default`), and Open Graph locale metadata via `src/lib/metadata.ts`.
2. **Equivalent-Route Locale Switching (`src/lib/i18n.ts`):** Implemented `resolveLocaleSwitchPath(currentPathname, targetLocale)` so the `EN | BM` `LanguageSwitcher` switches to the equivalent translated route (`/projects`, `/security`, `/contact`) when available, and falls back to `/${targetLocale}` when a route has no translation. Active locale links expose `aria-current="page"`, `hrefLang`, and `lang`.
3. **Complete EN/BM Dictionaries (`src/data/messages/`):** Defined a strict `Messages` TypeScript interface (`types.ts`) with full parity between `en.ts` and `ms.ts` covering navigation, telemetry strip, mobile menu labels, `LanguageSwitcher`, `ExecutiveBriefPreviewModal` (labels, validation errors, states), footer, and shell routes without mixing English and BM paragraphs.
4. **Global Shell & Accessibility:** Built `TelemetryBar` (honest `PORTFOLIO INTERFACE READY` / `ANTARAMUKA PORTFOLIO SEDIA`, `MY / UTC+8`, `v4.0`), `SiteHeader` (skip-to-content link, desktop nav, accessible mobile drawer with Escape handling, `Download Executive Brief` modal trigger), `ExecutiveBriefPreviewModal` (localized client-side validation preview prior to Step 7 backend integration), and `SiteFooter` (positioning, navigation, privacy notice, language toggle).
5. **Social & Contact URL Governance:** Configured `src/data/site-config.ts` with `TODO(owner-verification)` markers for `linkedinUrl`, `githubUrl`, and `contactEmail`; unverified links are omitted rather than rendered as `#` or fabricated URLs.

#### B. Files Created / Changed

- `src/data/site-config.ts` (Created site configuration with `TODO(owner-verification)` for unverified social/contact URLs)
- `src/lib/i18n.ts` (Created locale constants, path extraction, and `resolveLocaleSwitchPath` helper)
- `src/lib/metadata.ts` (Created localized `Metadata` and `hreflang` generator)
- `src/data/messages/types.ts` (Created strict `Messages` dictionary interface)
- `src/data/messages/en.ts` (Created English dictionary)
- `src/data/messages/ms.ts` (Created Bahasa Melayu dictionary)
- `src/data/messages/index.ts` (Created `getMessages(locale)` selector)
- `src/components/layout/LanguageSwitcher.tsx` (Created accessible `EN | BM` switcher with `aria-current`)
- `src/components/layout/TelemetryBar.tsx` (Created localized top telemetry bar)
- `src/components/layout/SiteHeader.tsx` (Created responsive header with desktop & mobile navigation)
- `src/components/layout/SiteFooter.tsx` (Created 3-column localized footer with privacy notice)
- `src/components/resume/ExecutiveBriefPreviewModal.tsx` (Created localized Executive Brief modal shell with client-side validation)
- `src/app/(root)/layout.tsx` & `src/app/(root)/page.tsx` (Created default `/` -> `/en` redirect)
- `src/app/[locale]/layout.tsx`, `page.tsx`, `projects/page.tsx`, `security/page.tsx`, `contact/page.tsx`, `not-found.tsx` (Created localized shell routes)
- Removed superseded `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/not-found.tsx`
- `tests/locale-routing.test.ts` (Created 7 unit tests for locale routing, fallback, dictionary parity, and `hreflang` metadata)
- `BUILD-STATUS.md` (Updated Step 3 status, checklist, and execution log)

#### C. Commands Run & Exact Results

| Command               | Exit Code | Result Summary                                                                                                                                      |
| --------------------- | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npx next typegen`    |       `0` | Regenerated Next.js route types for `(root)` and `[locale]`                                                                                         |
| `npm run lint`        |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                      |
| `npm run type-check`  |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                 |
| `npm test`            |       `0` | `vitest run` passed: 3 test files, 12 tests passed (`tests/validation.test.ts`, `tests/design-system.test.ts`, `tests/locale-routing.test.ts`)      |
| `npm run build`       |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled and generated `/`, `/en`, `/ms`, `/en                                                              | ms/projects`, `/en | ms/security`, `/en | ms/contact` |
| Built HTML inspection |       `0` | Verified `.next/server/app/en.html` and `ms.html` contain `<html lang="en">` / `<html lang="ms">`, `hreflang` alternates, and `aria-current="page"` |

### 7.4 Step 4 — Executive Hero, Capabilities & System Topology (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Approved V4 Executive Hero (`src/components/hero/ExecutiveHero.tsx`):** Implemented a two-column responsive hero using the exact approved V4 English and Bahasa Melayu copy, eyebrow (`SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA` / `SENI BINA SISTEM & AUTOMASI // MALAYSIA`), identity line (`HAIRUL IQWAN // I.E — IQWANENGINE`), `EXPLORE SYSTEMS` anchor CTA (`#systems`), `DOWNLOAD EXECUTIVE BRIEF` modal trigger (`ExecutiveBriefPreviewModal`), quick links to `/projects` and `/security`, and conditional rendering of verified LinkedIn/GitHub links from `siteConfig` (no `#` or invented links). The right-column snapshot panel presents the approved Section 5.1 profile summary and core domain badges without `INDEPENDENT` or fake live monitoring claims.
2. **Restrained Telemetry Strip (`src/components/layout/TelemetryBar.tsx`):** Updated `modeLabel` to `MODE: DEMONSTRATION` (`MOD: DEMONSTRASI` in BM) and made it visible across all viewports alongside `PORTFOLIO INTERFACE READY`, `REGION: MY / UTC+8`, and `BUILD: v4.0`.
3. **Accessible & Responsive System Topology (`src/components/architecture/SystemTopology.tsx`):** Built the categorized portfolio topology diagram (`Quantitative Systems`, `Web & Data Infrastructure`, `Applied AI & Automation` under `HAIRUL IQWAN // I.E` and `SYSTEMS ENGINEERING LAYER`, underpinned by `SECURITY / VALIDATION / LOGGING`) with an explicit demonstration-only disclaimer, desktop/tablet SVG (`role="img"`, `aria-labelledby`, `<title>`, `<desc>`), mobile stacked card layout (`md:hidden`) to prevent horizontal overflow, and a keyboard-accessible `<details>` text alternative.
4. **Capability Map & Working Principles (`src/components/architecture/CapabilitySummary.tsx`):** Rendered all 6 capability domains with scope and verifiable evidence types (zero percentage bars) and the 5 working principles (`01`–`05`) in both EN and BM.

#### B. Files Created / Changed

- `src/data/messages/types.ts` (Added `homePage` dictionary types for `hero`, `topology`, and `capabilities`)
- `src/data/messages/en.ts` (Added approved V4 English home-page copy and updated `telemetry.modeLabel` to `MODE: DEMONSTRATION`)
- `src/data/messages/ms.ts` (Added complete Bahasa Melayu home-page copy and updated `telemetry.modeLabel` to `MOD: DEMONSTRASI`)
- `src/components/layout/TelemetryBar.tsx` (Ensured `modeLabel` remains visible across mobile and desktop viewports)
- `src/components/hero/ExecutiveHero.tsx` (Created responsive 2-column executive hero with Executive Brief modal trigger)
- `src/components/architecture/SystemTopology.tsx` (Created responsive, accessible SVG + mobile stacked topology with text alternative)
- `src/components/architecture/CapabilitySummary.tsx` (Created 6-domain capability grid and 5 working principles section)
- `src/app/[locale]/page.tsx` (Replaced Step 3 shell content with `ExecutiveHero`, `SystemTopology`, and `CapabilitySummary`)
- `tests/home-page-copy.test.ts` (Created 5 unit tests verifying approved V4 copy, telemetry labels, absence of `INDEPENDENT` / `ALL SYSTEMS NOMINAL`, 6 capability groups, 5 principles, and topology structure)
- `BUILD-STATUS.md` (Updated Step 4 status, checklist, and execution log)

#### C. Commands Run & Exact Results

| Command                 | Exit Code | Result Summary                                                                                                                                                                               |
| ----------------------- | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`          |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                                                               |
| `npm run type-check`    |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                                                          |
| `npm test`              |       `0` | `vitest run` passed: 4 test files, 17 tests passed (`validation.test.ts`, `home-page-copy.test.ts`, `locale-routing.test.ts`, `design-system.test.ts`)                                       |
| `npm run build`         |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled and prerendered `/`, `/en`, `/ms`, `/en \| ms/projects`, `/en \| ms/security`, `/en \| ms/contact`                                          |
| `Built HTML inspection` |       `0` | Verified `.next/server/app/en.html` and `ms.html` contain `<html lang="en">` / `<html lang="ms">`, approved eyebrows, `MODE: DEMONSTRATION` / `MOD: DEMONSTRASI`, SVG ARIA, and no `#` links |

### 7.5 Step 5 — Engineering Case Studies (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Data-Driven Case Study Model (`src/types/project.ts`, `src/data/projects.ts`):** Defined strongly typed `CaseStudy`, `CaseStudyDiagram`, `CaseStudyMigrationRow`, `CaseStudySubproject`, and `CaseStudiesSectionLabels` structures with full EN/BM parity across all four V4 systems (`system-01-owlfx`, `system-02-qfx`, `system-03-atommota`, `system-04-applied-ai`).
2. **Consistent 4-Pillar Layout (`src/components/projects/CaseStudySection.tsx`, `ProjectCard.tsx`, `DataFlowDiagram.tsx`):** Implemented `CaseStudySection` in `featured` mode on `/[locale]` (Section 05 of the Home decision funnel) and `full` mode on `/[locale]/projects` with a quick-jump system index, Challenge & Scope, Architecture & Data Flow, Security & Operational Controls, and Outcome, Evidence & Limitations.
3. **V4 Honesty & Sanitization Guardrails:**
   - System 01 (OWLFX) uses the V4 safe outcome statement without unverified user-scale claims and omits internal database table names.
   - System 02 (QFX) explicitly separates `LOCAL DEVELOPMENT / PROTOTYPE` (`Ngrok`, `Windows Task Scheduler`) from `TARGET DEPLOYMENT TOPOLOGY` (`Linux VPS`, `Docker`, `systemd`, managed HTTPS ingress, private authenticated link to dedicated `MT5` execution node) and includes the 4-stage migration table.
   - System 03 (AtommotA) frames the multi-bot diagram as logical responsibility separation (`Gatekeeper`, `Sentinel`, `Commander` + `Streamlit`) rather than claiming isolated microservices.
   - System 04 (Applied AI, Digital Products & Telemetry) renders all 4 subprojects (`HealthAtlas.my`, `IqwanStudio`, `Home Edge Voice Assistant`, `Desktop & Network Telemetry`) with individual statuses, clinical/privacy disclaimers, and zero leaked internal ports (`9999`), IPs, or MAC addresses.

#### B. Files Created / Changed

- `src/types/project.ts` (Extended with `CaseStudy`, `CaseStudyDiagram`, `CaseStudyMigrationRow`, `CaseStudySubproject`, and `CaseStudiesSectionLabels`)
- `src/data/projects.ts` (Created complete EN/BM case-study dataset and localized section/status labels)
- `src/components/projects/DataFlowDiagram.tsx` (Created responsive, accessible flow-diagram component with branching step support)
- `src/components/projects/ProjectCard.tsx` (Created summary card linking to full case studies)
- `src/components/projects/CaseStudySection.tsx` (Created `featured` and `full` case-study views)
- `src/app/[locale]/projects/page.tsx` (Replaced shell placeholder with full `CaseStudySection`)
- `src/app/[locale]/page.tsx` (Added `CaseStudySection` in `featured` mode to Home page)
- `tests/projects-case-studies.test.ts` (Added 5 tests covering EN/BM structural parity, non-fabricated claims, QFX topology separation, and System 04 sanitization/disclaimers)
- `BUILD-STATUS.md` (Updated Step 5 status, checklist, and execution log)

#### C. Commands Run & Exact Results

| Command              | Exit Code | Result Summary                                                                                                                                      |
| -------------------- | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`       |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                      |
| `npm run type-check` |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                 |
| `npm test`           |       `0` | `vitest run` passed: 5 test files, 22 tests passed (`validation`, `projects-case-studies`, `home-page-copy`, `locale-routing`, `design-system`)     |
| `npm run build`      |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled and prerendered `/`, `/en`, `/ms`, `/en \| ms/projects`, `/en \| ms/security`, `/en \| ms/contact` |

### 7.6 Step 6 — Interactive System Sandbox (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Strict Separation of Pure Business Logic from UI (`src/lib/sandbox-engine.ts`, `src/data/sandbox-mock-data.ts`, `src/types/sandbox.ts`):** All calculations, schema/geometry checks, variance evaluations, and input guardrail rules are implemented as pure deterministic TypeScript functions operating exclusively on local synthetic datasets with zero external network calls (`fetch`, MT5, broker APIs, Supabase, webhooks).
2. **Module A — QFX Pine-to-MT5 Webhook & Risk Simulator (`src/components/sandbox/QfxRiskSimulator.tsx`):**
   - Explicitly states both monetary risk ($\text{Risk Amount} = \text{Balance} \times \frac{\text{Risk Percentage}}{100}$) and position sizing ($\text{Position Size} = \frac{\text{Risk Amount}}{\text{Stop Distance} \times \text{Value per Price Unit per Lot}}$) formulas alongside mock contract specifications (`XAUUSD` 100 oz / $100 per 1.0 price unit / 0.10 tick = $10/lot; `EURUSD` 100,000 units / $100,000 per 1.0 price unit / 0.0001 pip = $10/lot; `0.01` lot step; `0.01`–`50.00` lot bounds; `2.00%` risk policy cap).
   - Explicitly disclaims any live broker connection or trading advice, labels `simulated_latency_ms: 14.2` as a static synthetic payload value, provides 4 repeatable test presets (`XAUUSD 1.0% Pass`, `EURUSD 1.5% Pass`, `3.5% Risk Cap Breach`, `Malformed Schema Reject`), outputs `VALIDATION: PASS / FAIL`, `RISK CHECK: APPROVED / REJECTED`, sanitized event logs, and supports `RESET SIMULATION`.
3. **Module B — OWLFX Ledger Reconciliation & Audit Scanner (`src/components/sandbox/LedgerAuditSimulator.tsx`):**
   - Uses 5 fictional synthetic records (`SYN-REC-1001` through `SYN-REC-1005`) with 1 deliberately seeded mismatch on `SYN-REC-1003` (`source_balance: 18450.00`, `stored_balance: 18225.50`, $\Delta = 224.50$).
   - `RUN AUDIT RECONCILIATION` deterministically compares all pairs using $\Delta = |\text{Balance}_{API} - \text{Balance}_{DB}|$, marks 4 records `MATCHED` and 1 record `DISCREPANCY_FLAGGED`, generates a structured JSON audit report (`record_id`, `source_balance`, `stored_balance`, `variance`, `status`, `audit_timestamp`), and provides `COPY REPORT` and `RESET SIMULATION`.
4. **Module C — Security Input Guardrail Demonstrator (`src/components/sandbox/GuardrailSimulator.tsx`):**
   - Demonstrates all 4 V4 test cases (`200 — SANITIZED / APPROVED`, `403 — PATTERN FLAGGED` for SQLi signature, `403 — POLICY FLAGGED` for prompt override, and `429 — RATE LIMIT DEMONSTRATED` for 20 rapid actions) plus custom input evaluation with safe HTML/text escaping.
   - Prominently displays the mandatory non-WAF / UX-demonstration-only disclaimer and all 7 production defense-in-depth requirements from V4 Section 7.5 in both English and Bahasa Melayu.
5. **Mandatory Simulation Labeling & Reset Coordination (`src/components/sandbox/SandboxShell.tsx`):** Every module renders the `SIMULATION` badge and required `SIMULATION MODE — Uses synthetic data. No live broker, customer database or production service is connected.` banner (and BM equivalent), individual `RESET SIMULATION` controls, and a global `RESET ALL SIMULATIONS` control.

#### B. Files Created / Changed

- `src/types/sandbox.ts` (Extended with full type definitions for Modules A, B, and C)
- `src/data/sandbox-mock-data.ts` (Created synthetic datasets, mock contract specs, preset cases, and complete EN/BM UI copy)
- `src/lib/sandbox-engine.ts` (Created pure deterministic calculation, reconciliation, and guardrail engine)
- `src/components/sandbox/QfxRiskSimulator.tsx` (Created Module A component)
- `src/components/sandbox/LedgerAuditSimulator.tsx` (Created Module B component)
- `src/components/sandbox/GuardrailSimulator.tsx` (Created Module C component)
- `src/components/sandbox/SandboxShell.tsx` (Created Section 06 Sandbox shell with module filter and global reset)
- `src/app/[locale]/page.tsx` (Mounted `SandboxShell` in Section 06 of the Home page)
- `tests/sandbox-engine.test.ts` (Created 9 unit test suites covering Module A formulas/validation/lot-stepping, Module B discrepancy detection/JSON report, Module C test cases/escaping/burst throttling, and EN/BM copy parity)
- `BUILD-STATUS.md` (Updated Step 6 status, checklist, and execution log)

#### C. Commands Run & Exact Results

| Command                 | Exit Code | Result Summary                                                                                                                                                    |
| ----------------------- | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`          |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                                    |
| `npm run type-check`    |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                               |
| `npm test`              |       `0` | `vitest run` passed: 6 test files, 31 tests passed (`sandbox-engine`, `projects-case-studies`, `validation`, `home-page-copy`, `locale-routing`, `design-system`) |
| `npm run build`         |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled and prerendered `/`, `/en`, `/ms`, `/en \| ms/projects`, `/en \| ms/security`, `/en \| ms/contact`               |
| `Built HTML inspection` |       `0` | Verified `.next/server/app/en.html` and `ms.html` contain `#sandbox`, all 3 modules, required EN/BM `SIMULATION MODE` banners, and synthetic data                 |

### 7.7 Step 7 — Executive Brief / Resume Request Workflow (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Next.js App Router Route Handlers (`src/app/api/resume/request/route.ts`, `src/app/api/resume/verify/route.ts`, `src/app/api/resume/status/route.ts`):**
   - Implemented short-lived, non-cached (`Cache-Control: no-store, max-age=0`) serverless Route Handlers without client-side `mailto:` links, public PDF URLs, or long-polling Telegram bots.
   - `POST /api/resume/request`: Enforces payload size bounds (`<= 4096` bytes), trims and length-limits `name` (`2–120` chars), normalizes and validates `email`, runs bot-mitigation hooks (honeypot + optional Turnstile token verification), enforces privacy-minimized per-client and per-email rate limits, persists request + outbox state (`PENDING_VERIFICATION`) **before** dispatching verification email, and returns a generic non-enumerating confirmation response stating the 24-hour delivery target.
   - `POST /api/resume/verify`: Validates single-use OTP against `verification_hash` via constant-time `timingSafeEqual`, enforces 15-minute expiry (`EXPIRED`) and max attempt lockouts (`MAX_VERIFICATION_ATTEMPTS = 5`), consumes the token (`CONSUMED`), transitions `PENDING_VERIFICATION` → `VERIFIED` → `QUEUED`, retrieves the private PDF via `resume-storage.ts`, dispatches the PDF attachment via `email-provider.ts` with a unique `delivery_idempotency_key`, and also supports signed provider delivery-event webhook callbacks (`x-provider-webhook-signature`) to transition `QUEUED` → `SENT` on `delivered` or escalate `bounced`/`failed` events.
   - `GET /api/resume/status`: Authenticates short-lived opaque `statusToken` against `status_token_hash` and returns only non-sensitive lifecycle status fields (`requestId`, `status`, `createdAt`, `verifiedAt`, `sentAt`, `slaDeadlineAt`, `slaWindowHours: 24`, `deliveryMode`).
2. **Short-Lived Single-Use OTPs, HMAC Hashing & Privacy Minimization (`src/lib/server/verification.ts`, `src/lib/server/rate-limit.ts`):**
   - Plaintext OTPs are never stored in `ResumeRequestRecord` or logged to stdout; only HMAC-SHA256 `verification_hash` is persisted.
   - Raw IP addresses are never stored; client headers are hashed with a daily rotating salt into a truncated non-reversible identifier (`anon_<16-hex>`).
3. **Bounded Retries, Outbox & Owner/Admin Escalation (`src/lib/server/resume-requests.ts`, `src/lib/server/email-provider.ts`):**
   - Distinguishes provider API acceptance (`QUEUED`) from provider delivery confirmation (`SENT`).
   - When verification email or PDF delivery fails, records `FAILED_RETRYABLE` with bounded exponential backoff (`max_delivery_attempts = 3`) and triggers an admin warning alert (`VERIFICATION_EMAIL_FAILED` or `DELIVERY_FAILED_RETRYABLE`).
   - When retries are exhausted or a permanent bounce arrives, transitions to `MANUAL_FOLLOW_UP` (`DEAD_LETTER` outbox) and triggers a `CRITICAL` admin alert (`DELIVERY_ESCALATED_MANUAL_FOLLOW_UP` or `PROVIDER_BOUNCED_OR_FAILED`).
   - Includes `evaluateSlaAtRiskRequests()` to escalate any verified request approaching the 24-hour SLA deadline (`<= 4h` remaining) to `MANUAL_FOLLOW_UP` with a `CRITICAL` `SLA_24H_AT_RISK` owner/admin alert.
4. **Bilingual Accessible UI (`src/components/resume/ResumeRequestModal.tsx`, `src/components/resume/EmailVerificationForm.tsx`, `src/components/resume/ContactBriefLauncher.tsx`):**
   - Implements the exact approved EN and BM copy from V4 Section 4.7, including the 24-hour delivery target, minimum data collection & 30-day retention privacy notice, no-marketing-list guarantee, and the inbox-access-only identity verification boundary notice.
   - When running in safe mock mode (`deliveryMode === 'mock'`), transparently displays a `SAFE MOCK MODE // GENERATED OTP` preview banner so reviewers can test the complete 3-step verification flow interactively without claiming a live external email was sent.

#### B. Production Setup Gaps & Required Environment Variables

Until the owner provisions live external services in Vercel environment variables, the workflow operates in deterministic **Safe Mock Mode** (`deliveryMode: 'mock'`). No credentials have been invented. To activate live production delivery, the following environment variables (documented in `.env.example` and inspected via `getProductionSetupGaps()`) must be configured:

| Component                                        | Required Server-Only Environment Variables                                                        | Current Local/Repo State                                                                               | Safe Fallback Active in Codebase                                                                    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| **Durable Request & Outbox Database**            | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`                                                       | Unconfigured                                                                                           | In-memory durable state machine & outbox store (`resume-requests.ts`)                               |
| **Private Executive Brief PDF Storage**          | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESUME_STORAGE_BUCKET`, `RESUME_STORAGE_OBJECT_KEY` | Unconfigured (Owner must upload final `executive-brief.pdf` to private bucket; zero PDFs in `public/`) | Synthetic private PDF byte stream adapter (`resume-storage.ts`)                                     |
| **Transactional Email Provider & Sender Domain** | `RESUME_EMAIL_PROVIDER_API_KEY`, `RESUME_EMAIL_FROM`, `EMAIL_WEBHOOK_SIGNING_SECRET`              | Unconfigured (Owner must verify SPF/DKIM/DMARC on sender domain)                                       | In-memory mock transactional email & admin alert outbox (`email-provider.ts`)                       |
| **HMAC Token Signing Secret**                    | `RESUME_VERIFICATION_SECRET`                                                                      | Unconfigured                                                                                           | Development-only HMAC fallback key (`verification.ts`)                                              |
| **Distributed Rate Limiter & Bot Turnstile**     | `RATE_LIMIT_REDIS_URL`, `RATE_LIMIT_REDIS_TOKEN`, `TURNSTILE_SECRET_KEY`                          | Unconfigured                                                                                           | Privacy-minimized sliding-window rate limiter & honeypot guard (`rate-limit.ts`, `verification.ts`) |

#### C. Files Created / Changed

- `src/types/resume-request.ts` (Extended with full data model, outbox, transitions, admin alerts, and API response contracts)
- `src/lib/validation.ts` (Added `validateResumeRequestInput`, `validateVerifyRequestInput`, payload byte-size guard, and honeypot validation)
- `src/lib/server/verification.ts` (Created OTP generator, HMAC-SHA256 hashing, constant-time verification, idempotency key derivation, webhook signature check, and bot mitigation hook)
- `src/lib/server/rate-limit.ts` (Created privacy-minimized client identifier hashing and server-side sliding-window rate limiter)
- `src/lib/server/resume-storage.ts` (Created private PDF storage adapter with safe mock PDF stream and zero public static URL exposure)
- `src/lib/server/email-provider.ts` (Created transactional email and admin alert adapter with idempotency registry and safe mock outbox)
- `src/lib/server/resume-requests.ts` (Created durable request/outbox state machine, duplicate prevention, resend rotation, bounded retry worker, provider webhook handler, and 24-hour SLA monitor)
- `src/app/api/resume/request/route.ts` (Created `POST /api/resume/request` Route Handler)
- `src/app/api/resume/verify/route.ts` (Created `POST /api/resume/verify` Route Handler + signed provider webhook handler)
- `src/app/api/resume/status/route.ts` (Created `GET /api/resume/status` Route Handler)
- `src/components/resume/EmailVerificationForm.tsx` (Created Step 2 OTP verification and resend form component)
- `src/components/resume/ResumeRequestModal.tsx` (Created 3-step Executive Brief request, verification, and status tracking modal)
- `src/components/resume/ContactBriefLauncher.tsx` (Created interactive modal launcher for Contact page)
- `src/components/resume/ExecutiveBriefPreviewModal.tsx` (Updated to delegate to `ResumeRequestModal`)
- `src/components/layout/SiteHeader.tsx` & `src/components/hero/ExecutiveHero.tsx` & `src/app/[locale]/contact/page.tsx` (Wired `ResumeRequestModal` with active `locale`)
- `src/data/messages/types.ts`, `src/data/messages/en.ts`, `src/data/messages/ms.ts` (Added complete EN/BM verification, confirmation, privacy, and identity boundary copy)
- `tests/resume-request.test.ts` (Created 11 comprehensive integration and unit tests covering EN/BM copy, zero public PDF exposure, validation/persistence failure, OTP hashing/privacy minimization, full mock delivery, OTP expiry, invalid token lockout, resend rotation, duplicate request idempotency, provider failure/retry/escalation, 24h SLA alert, and Route Handlers)
- `BUILD-STATUS.md` (Updated Step 7 status, checklist, production setup gaps, and execution log)

#### D. Commands Run & Exact Results

| Command              | Exit Code | Result Summary                                                                                                                                                                                                                                     |
| -------------------- | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`       |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                                                                                                                     |
| `npm run type-check` |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                                                                                                                |
| `npm test`           |       `0` | `vitest run` passed: 7 test files, 42 tests passed (`resume-request`, `sandbox-engine`, `projects-case-studies`, `validation`, `home-page-copy`, `locale-routing`, `design-system`)                                                                |
| `npm run build`      |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled static routes (`/`, `/en`, `/ms`, `/en \| ms/projects`, `/en \| ms/security`, `/en \| ms/contact`) and dynamic Route Handlers (`/api/resume/request`, `/api/resume/verify`, `/api/resume/status`) |

### 7.8 Step 8 — Security & Privacy Hardening (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Next.js 16.4.6 Native `src/proxy.ts` Nonce-Based CSP & Dynamic SSR Trade-Off (`src/proxy.ts`, `src/lib/server/security-headers.ts`, `src/app/[locale]/layout.tsx`, `src/app/(root)/layout.tsx`):**
   - Verified installed Next.js version is `16.4.6`, which uses the `src/proxy.ts` (`export function proxy(request: NextRequest)`) convention (`PROXY_FILENAME = "proxy"` in `next/dist/lib/constants`). No `middleware.ts` was created to avoid mixed-convention conflicts.
   - Generates a fresh 16-byte cryptographic base64 nonce (`crypto.getRandomValues`) on every non-prefetched HTML request, forwarding `x-nonce` and `Content-Security-Policy` on the request headers via `NextResponse.next({ request: { headers } })` and attaching `Content-Security-Policy` to the response.
   - **Production CSP Policy:** `default-src 'self'; script-src 'self' 'nonce-<per-request>' 'strict-dynamic'; style-src 'self' 'nonce-<per-request>'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`. Never emits bare `script-src 'self'` (which blocks Next.js inline hydration scripts) and strictly excludes `'unsafe-eval'` in production (`isDev === false`). Supports `CSP_REPORT_ONLY=true` for staging changes before enforcement and rejects wildcard (`*`) or bare-scheme (`https:`) origin additions.
   - **Dynamic Rendering & Caching Trade-Off:** App Router root layouts (`src/app/[locale]/layout.tsx` and `src/app/(root)/layout.tsx`) call `await headers()` (and omit build-time `generateStaticParams`), opting HTML routes (`/`, `/[locale]`, `/[locale]/projects`, `/[locale]/security`, `/[locale]/contact`) into per-request dynamic rendering (`ƒ Dynamic`). HTML responses carry `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate` so nonces are never reused across visitors at shared CDN edges, while `/_next/static/*` bundles remain content-hashed and long-term cacheable. The static-first alternative (`script-src 'self' 'unsafe-inline'` or experimental SRI) is documented in `/[locale]/security` and kept disabled in favor of strict inline-script isolation.
2. **HTTP Security Headers (`next.config.ts`, `src/proxy.ts`, `src/lib/server/security-headers.ts`):**
   - Configured globally (`/(.*)`) and on Proxy/API responses: `Strict-Transport-Security: max-age=31536000` (intentionally omitting `includeSubDomains` and `preload` until the domain owner confirms HTTPS readiness across all subdomains per V4 Section 8.2), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()`, `X-Frame-Options: DENY`, `X-DNS-Prefetch-Control: off`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and `poweredByHeader: false`.
   - API endpoints (`/api/resume/*`) additionally enforce `Cache-Control: no-store, max-age=0`, `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`, and `X-Robots-Tag: noindex, nofollow, noarchive`.
3. **Server-Side Schema Validation, Abuse Controls, Rate Limiting & Cookies (`src/lib/validation.ts`, `src/lib/server/rate-limit.ts`, `src/lib/server/verification.ts`, `src/lib/server/cookies.ts`):**
   - Hardened `validateResumeRequestInput`, `validateVerifyRequestInput`, `validateProviderWebhookPayload`, and `validateStatusQueryInput` to reject unexpected object keys, `__proto__`/`constructor`/`prototype` pollution keys, non-plain objects, invalid field types, and payloads `> 4,096` bytes (`413`).
   - API Route Handlers enforce `Content-Type: application/json` (`415`) and `verifySameOriginRequest` (`Sec-Fetch-Site` + `Origin` validation returning `403` on cross-site requests).
   - Hardened `verifyProviderWebhookSignature` to fail closed in `NODE_ENV === 'production'` when `EMAIL_WEBHOOK_SIGNING_SECRET` is unset (preventing fallback to the development mock key in production), and wired real Cloudflare Turnstile `siteverify` verification with a 4s timeout and fail-closed error handling when `TURNSTILE_SECRET_KEY` is configured.
   - Added `resume_verify_request_id` (8 / 15m) and `resume_webhook_client` (30 / 15m) rate-limit scopes, plus `MAX_RATE_LIMIT_BUCKETS = 5,000` bounded eviction against spoofed-header memory exhaustion.
   - Added `src/lib/server/cookies.ts` enforcing `HttpOnly`, `Secure`, `SameSite`, `__Host-`/`__Secure-` prefix invariants, and a 30-day max lifetime cap (zero tracking/session cookies are set by default).
4. **Safe Error Handling, Privacy-Scrubbed Logging, Data Retention & Secret Boundaries (`src/lib/server/logger.ts`, `src/lib/server/data-retention.ts`, `src/lib/server/secrets.ts`, `src/lib/server/runtime-guard.ts`, `src/app/[locale]/error.tsx`):**
   - Wrapped all `/api/resume/*` Route Handlers in safe error boundaries returning sanitized `500 INTERNAL_SERVER_ERROR` JSON responses without stack traces, paths, or raw error messages; added localized client error boundary `src/app/[locale]/error.tsx`.
   - Implemented `logSecurityEvent` which redacts sensitive metadata keys and scrubs emails, IPv4 addresses, Bearer tokens, and 6-digit OTPs from free-form strings.
   - Implemented `enforceResumeDataRetention` (`src/lib/server/data-retention.ts`) purging delivered (`SENT`) requests/outbox entries after **30 days** and unverified (`EXPIRED`) requests after **7 days** (with a 90-day maximum operational cap), alongside reference `pg_cron` SQL for production Supabase.
   - Added `assertServerOnlyRuntime` across all `src/lib/server/*` modules and `auditEnvironmentSecurity` to flag any secret-bearing `NEXT_PUBLIC_*` variable.
5. **Bilingual Security & Privacy Overview (`src/components/security/SecurityOverview.tsx`, `src/data/security-posture.ts`, `src/app/[locale]/security/page.tsx`, `src/app/[locale]/page.tsx`):**
   - Populated Section 07 (`SecurityOverview` in `featured` mode on `/[locale]` and `full` mode on `/[locale]/security`) in complete English and Bahasa Melayu without forbidden security claims (`100% secure`, `unhackable`, `bank-grade security`, etc.), explicitly clarifying that client sandbox matching is not a WAF and that Supabase RLS policies are pending live provisioning.

#### B. Supabase Access, RLS Requirements & Remaining Owner Configuration

No unprovisioned external controls are claimed active. Before switching from Safe Mock Mode to live cloud services in Vercel, the owner must complete and verify:

| Area                                              | Owner Action Required Before Production Cutover                                                                                                                                                                                                                                                      | Current Status                                                           |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Supabase Database & RLS**                       | Provision `public.resume_requests` & `public.resume_outbox`, apply `ENABLE ROW LEVEL SECURITY` / `FORCE ROW LEVEL SECURITY` and `REVOKE ALL ... FROM PUBLIC, anon, authenticated` (`SUPABASE_RLS_REQUIREMENTS_SQL` in `src/lib/server/secrets.ts`), and test that `anon` key cannot read/write rows. | **Pending live provisioning & testing** (Safe Mock Mode active)          |
| **Private PDF Storage Bucket**                    | Create private bucket (`public = false`) with zero anonymous `storage.objects` policies, upload final `executive-brief.pdf`, and set `RESUME_STORAGE_BUCKET` + `RESUME_STORAGE_OBJECT_KEY`.                                                                                                          | **Pending owner PDF & bucket setup** (`public/` verified to have 0 PDFs) |
| **Production Secrets & Email Domain**             | Configure `RESUME_VERIFICATION_SECRET` (`>= 32` random chars), `EMAIL_WEBHOOK_SIGNING_SECRET` (`>= 24` random chars), `RESUME_EMAIL_PROVIDER_API_KEY`, and SPF/DKIM/DMARC-authenticated `RESUME_EMAIL_FROM`.                                                                                         | **Pending owner credentials**                                            |
| **Distributed Rate Limiting & Bot Protection**    | Provision Upstash/Redis (`RATE_LIMIT_REDIS_URL`, `RATE_LIMIT_REDIS_TOKEN`) for multi-instance edge enforcement and optional Cloudflare Turnstile (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`).                                                                                         | **Bounded per-instance sliding window & honeypot active**                |
| **HSTS Subdomain Scope & Retention Confirmation** | Confirm final retention duration (default: 30 days post-delivery) and confirm HTTPS across all subdomains before considering HSTS `includeSubDomains` or `preload`.                                                                                                                                  | **`max-age=31536000` active; 30d/7d purge implemented**                  |

#### C. Files Created / Changed

- `src/proxy.ts` (Created Next.js 16 Proxy generating per-request CSP nonces and applying response security headers)
- `src/lib/server/runtime-guard.ts` (Created server-only browser-execution boundary guard)
- `src/lib/server/security-headers.ts` (Created CSP builder, origin allowlist sanitizer, security headers constants, Content-Type & Same-Origin CSRF validators)
- `src/lib/server/cookies.ts` (Created secure cookie attribute builder enforcing `HttpOnly`, `Secure`, `SameSite`, `__Host-` invariants, and 30-day max-age cap)
- `src/lib/server/logger.ts` (Created privacy-conscious structured security logger with automatic PII/OTP/IP/token scrubbing)
- `src/lib/server/secrets.ts` (Created `NEXT_PUBLIC_*` secret-leakage auditor and Supabase RLS pre-launch SQL specification)
- `src/lib/server/data-retention.ts` (Created 30-day delivered / 7-day expired retention evaluator, sweep executor, and PostgreSQL retention SQL spec)
- `next.config.ts` (Added global `/(.*)` and `/api/(.*)` security response headers)
- `src/app/[locale]/layout.tsx` & `src/app/(root)/layout.tsx` (Enabled dynamic SSR via `await headers()` for per-request CSP nonce propagation)
- `src/app/[locale]/error.tsx` (Created localized client error boundary withholding internal error details)
- `src/components/ui/modal.tsx` (Replaced direct `document.body.style.overflow` mutation with class-based `overflow-hidden` toggling)
- `src/lib/validation.ts` & `src/types/resume-request.ts` (Added strict schema key allowlists, prototype-pollution key rejection, webhook & status query validators)
- `src/lib/server/rate-limit.ts`, `src/lib/server/verification.ts`, `src/lib/server/resume-requests.ts`, `src/lib/server/email-provider.ts`, `src/lib/server/resume-storage.ts` (Added server-only guards, production fail-closed webhook/secret handling, Turnstile `siteverify`, bounded rate-limit buckets, retention sweeps, and security logging)
- `src/app/api/resume/request/route.ts`, `src/app/api/resume/verify/route.ts`, `src/app/api/resume/status/route.ts` (Hardened with Content-Type, Same-Origin, webhook rate-limit/schema checks, secure API headers, and sanitized `500` error boundaries)
- `src/data/security-posture.ts`, `src/components/security/SecurityOverview.tsx`, `src/app/[locale]/security/page.tsx`, `src/app/[locale]/page.tsx` (Implemented bilingual EN/BM Security & Privacy Overview on Home Section 07 and `/[locale]/security`)
- `tests/security-hardening.test.ts` & `tests/production-csp-hydration.test.ts` (Created 17 security unit, integration, bundle-hygiene, and live `next start` production CSP/hydration smoke tests)
- `BUILD-STATUS.md` (Recorded Step 8 decisions, trade-offs, RLS requirements, and verification evidence)

#### D. Commands Run & Exact Results

| Command                                | Exit Code | Result Summary                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------------------------- | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                         |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run type-check`                   |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                                                                                                                                                                                                                                                                                                           |
| `npm run build`                        |       `0` | `next build` (Next.js 16.4.6 Turbopack) compiled `ƒ Proxy (Middleware)`, dynamic SSR routes (`/`, `/[locale]`, `/[locale]/projects`, `/[locale]/security`, `/[locale]/contact`), and `/api/resume/*` Route Handlers                                                                                                                                                                                                                           |
| `npm test`                             |       `0` | `vitest run` passed: 9 test files, 59 tests passed — including `security-hardening.test.ts` (15 tests scanning `.next/static` chunks for zero secrets) and `production-csp-hydration.test.ts` (2 end-to-end tests booting `next start` and verifying unique per-request CSP nonces on 100% of rendered `<script>` hydration tags, zero `'unsafe-eval'`, RSC client navigation, security headers, and `/api/resume/*` Origin/CSRF & OTP flows) |
| `git --no-optional-locks status -uall` |       `0` | Verified zero `.env` files, zero private PDFs, and zero secrets exist in workspace or `.next/static` client bundles                                                                                                                                                                                                                                                                                                                           |

### 7.9 Step 9 — Full QA, Accessibility & Performance (`COMPLETE` — 2026-11-21)

#### A. Defects Found & Fixed During Step 9 QA

1. **Missing `<h1>` on `/[locale]/projects` (`src/components/projects/CaseStudySection.tsx`):**
   - `CaseStudySection` in `mode="full"` defaulted `SectionHeader` to `as="h2"`, leaving `/en/projects` and `/ms/projects` with 0 `<h1>` elements. Updated `mode="full"` to pass `as="h1"`, establishing a clean `h1 -> h2 -> h3 -> h4` hierarchy.
2. **Heading Level Skip on `/[locale]/security` (`src/components/security/SecurityOverview.tsx`):**
   - `SecurityOverview` in `mode="full"` rendered `<h1>` via `SectionHeader` and then jumped directly to `<h3>` for the CSP section. Parameterized `CspHeading` (`mode === "full" ? "h2" : "h3"`) and `CspSubHeading` (`mode === "full" ? "h3" : "h4"`) so both Home (`featured`) and `/[locale]/security` (`full`) preserve sequential heading levels.
3. **Modal Focus Trapping & Focus Restoration (`src/components/ui/modal.tsx`):**
   - `Modal` previously handled `Escape` only, allowing `Tab` / `Shift+Tab` to escape into background page content, and depended on `[open, onClose]` in `useEffect`. Added full `Tab` / `Shift+Tab` focus wrapping within visible focusable dialog elements, stabilized `onCloseRef`, and restored focus to `previousFocusRef.current` via `requestAnimationFrame` on close.
4. **Muted Text Contrast Below 4.5:1 (`src/app/globals.css`):**
   - `--text-muted` (`#71717a`) measured `3.90:1` on `--bg-surface` (`#111114`) and `4.12:1` on `--bg-obsidian` (`#09090b`). Adjusted `--text-muted` to `#8c8c96` (`>= 5.1:1` on `--bg-elevated`, `>= 5.4:1` on `--bg-surface`, `>= 5.7:1` on `--bg-obsidian`) while preserving the Obsidian Gold palette.
5. **Hardcoded Quick-Fill Button Label in BM Locale (`src/components/resume/EmailVerificationForm.tsx`, `src/data/messages/*`):**
   - Replaced hardcoded `"USE CODE"` with localized `messages.verificationStep.useCodeButton` (`"USE CODE"` in EN, `"GUNA KOD"` in BM).

#### B. Files Created / Changed

- `src/components/ui/modal.tsx` (Added `Tab` / `Shift+Tab` focus trapping, `onCloseRef`, and `requestAnimationFrame` focus restoration)
- `src/components/projects/CaseStudySection.tsx` (Set `as="h1"` on `SectionHeader` in `mode="full"`)
- `src/components/security/SecurityOverview.tsx` (Fixed `h1 -> h3` heading skip in CSP section)
- `src/app/globals.css` (Adjusted `--text-muted` to `#8c8c96` for WCAG 2.2 AA `>= 4.5:1` contrast)
- `src/data/messages/types.ts`, `src/data/messages/en.ts`, `src/data/messages/ms.ts`, `src/components/resume/EmailVerificationForm.tsx` (Localized `useCodeButton`)
- `tests/accessibility-qa.test.ts` (Added Vitest unit checks for WCAG contrast ratios, localized verification button copy, modal focus-trap source invariants, and heading hierarchy)
- `tests/e2e_qa_audit.py` (Added headless Chromium E2E audit script against `next start` covering all 8 routes, EN/BM switching, case studies, all 3 sandbox modules, modal keyboard/focus-trap/OTP flow, 375px/768px/1440px overflow, reduced motion, contrast, metadata, and console/network errors)
- `BUILD-STATUS.md` (Recorded Step 9 defects, fixes, automated test results, and remaining manual checks)

#### C. Automated Verification Results (All Passed)

| Command                        | Exit Code | Result Summary                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------ | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                 |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `npm run type-check`           |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `npm run build`                |       `0` | `next build` (Next.js 16.4.6 Turbopack) succeeded cleanly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `npm test`                     |       `0` | `vitest run` passed: **10 test files, 62 tests passed** (including `tests/accessibility-qa.test.ts`, `tests/resume-request.test.ts` covering OTP expiry, duplicate prevention, mock email failure/retry, `tests/sandbox-engine.test.ts`, `tests/locale-routing.test.ts`, `tests/security-hardening.test.ts`, `tests/production-csp-hydration.test.ts`)                                                                                                                                                                                                                                                      |
| `python tests/e2e_qa_audit.py` |       `0` | Headless Chromium E2E against live `next start` passed all checks: `/` -> `/en`, 200 status & `lang` & metadata (`title`, `description`, `canonical`, `hreflang` >= 3) & landmarks & single `<h1>` & sequential headings across all 8 EN/BM routes, EN/BM route parity switch, 4 case studies + expand toggle, Sandbox Modules A/B/C, Resume Modal open/focus-trap/Escape/focus-restore/full mock OTP flow, 0 horizontal overflow across `375x812`, `768x1024`, `1440x900`, `prefers-reduced-motion: reduce`, 0 contrast failures, 0 console errors, 0 page errors, 0 unexpected `>= 400` network responses |

#### D. Manual Human Checks Remaining (Not Claimed Automated)

- **Screen Reader / AT Verification:** Manual walkthrough with NVDA / VoiceOver / Narrator across modal focus, `aria-live` announcements in Sandbox Modules A/B/C, and mobile navigation drawer.
- **Physical Mobile & Tablet Touch QA:** Real-device testing on iOS Safari and Android Chrome for touch targets, sticky header behavior, and virtual keyboard handling inside the Executive Brief modal.
- **Lighthouse / Core Web Vitals on Deployed Preview:** Performance, Accessibility, Best Practices, and SEO scores have **not** been run against a live Vercel deployment yet; must be measured on the Step 10 Vercel Preview URL.
- **Owner Content & External URL Verification:** Confirming official LinkedIn, GitHub, and contact email URLs (`NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`), plus live Supabase/Resend/PDF bucket cutover.

### 7.10 Step 10 — Vercel Preview & Release Preparation (`COMPLETE` — 2026-11-21)

#### A. Decisions & Architectural Notes

1. **Canonical URL Strategy & Preview Indexing Guard (`src/data/site-config.ts`, `src/lib/metadata.ts`):**
   - Added `resolveCanonicalSiteUrl()` and `isPreviewDeployment()`: uses `NEXT_PUBLIC_SITE_URL` when explicitly set, automatically resolves `https://${VERCEL_URL}` when `VERCEL_ENV === 'preview'` without `NEXT_PUBLIC_SITE_URL`, and falls back to `https://hairuliqwan.my`.
   - `createLocalizedMetadata()` sets localized `title`, `description`, `canonical`, `alternates.languages` (`en`, `ms`, `x-default`), `openGraph` (`en_US` / `ms_MY`), `twitter` (`summary` card), and `robots` (`noindex, nofollow` on Vercel Preview deployments; `index, follow` in production).
2. **Sitemap, Robots & Redirects (`src/app/sitemap.ts`, `src/app/robots.ts`, `next.config.ts`):**
   - `sitemap.ts` emits all 8 canonical EN/BM routes (`/en`, `/ms`, `/en/projects`, `/ms/projects`, `/en/security`, `/ms/security`, `/en/contact`, `/ms/contact`) with `hreflang` alternates.
   - `robots.ts` disallows `/` on Vercel Preview deployments (`VERCEL_ENV === 'preview'` or `*.vercel.app`) and allows `/` while disallowing `/api/` in production, linking `/sitemap.xml`.
   - `next.config.ts` adds `307` (`permanent: false`) redirects from unprefixed `/projects`, `/security`, and `/contact` to `/en/projects`, `/en/security`, and `/en/contact` (while `/` -> `/en` remains handled by `src/app/(root)/page.tsx`). Legacy `iqwanengine.github.io` -> `iqwanengine.com` HTTP `301` redirects must be configured at the legacy GitHub Pages / DNS layer, not in `vercel.json`.
3. **Vercel Runtime Configuration & Environment Template (`vercel.json`, `.env.example`, `README.md`):**
   - Created `vercel.json` pinning `"framework": "nextjs"`, `"installCommand": "npm ci"`, `"buildCommand": "npm run build"`, and `"maxDuration": 15` for `src/app/api/resume/**/*.ts`.
   - Updated `.env.example` with all 18 public (`NEXT_PUBLIC_*`) and server-only variable names using safe placeholders only (zero real secrets).
   - Created `README.md` documenting local development, environment variables, Supabase/RLS/private-storage setup, email SPF/DKIM/DMARC setup, step-by-step Vercel Preview deployment, post-deployment smoke tests, production release checklist, and rollback procedure.

#### B. Files Created / Changed

- `src/data/site-config.ts` (Added `resolveCanonicalSiteUrl()` and `isPreviewDeployment()`)
- `src/lib/metadata.ts` (Added `robots` preview guard, `twitter` summary card, and `resolveCanonicalSiteUrl()`)
- `src/app/sitemap.ts` (Created Next.js App Router sitemap covering all 8 EN/BM routes with `hreflang`)
- `src/app/robots.ts` (Created Next.js App Router robots rules with preview disallow)
- `next.config.ts` (Added unprefixed `/projects`, `/security`, `/contact` -> `/en/*` redirects)
- `vercel.json` (Created Vercel Next.js build & serverless function duration configuration)
- `.env.example` (Updated with complete public and server-only variable names and safe placeholders)
- `README.md` (Created deployment, setup, smoke-test, release checklist, and rollback documentation)
- `tests/preview-readiness.test.ts` (Created 6 tests verifying canonical URLs, sitemap, robots, metadata, redirects, `vercel.json`, and `.env.example` secret hygiene)
- `BUILD-STATUS.md` (Updated Step 10 status, acceptance criteria, and execution log)

#### C. Commands Run & Exact Results

| Command              | Exit Code | Result Summary                                                                                                                                      |
| -------------------- | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`       |       `0` | `eslint .` passed with 0 errors and 0 warnings                                                                                                      |
| `npm run type-check` |       `0` | `tsc --noEmit` passed with 0 errors                                                                                                                 |
| `npm run build`      |       `0` | `next build` (Next.js 16.4.6 Turbopack) built `/robots.txt`, `/sitemap.xml`, `ƒ Proxy (Middleware)`, dynamic SSR routes, and `/api/resume/*` routes |
| `npm test`           |       `0` | `vitest run` passed: **11 test files, 68 tests passed** (including `tests/preview-readiness.test.ts` — 6 tests)                                     |

#### D. Remaining Owner Actions & Deployment Blockers (Not Executed Automatically)

- **Vercel Preview Deployment:** Project is not yet linked or deployed via `vercel deploy` (no production deploy, DNS change, or domain attachment was performed).
- **External Cloud Provisioning:** Supabase (`resume_requests`, `resume_outbox`, `FORCE ROW LEVEL SECURITY`, retention `pg_cron`), private PDF storage bucket + `executive-brief.pdf` upload, transactional email provider + SPF/DKIM/DMARC, and optional Redis/Turnstile remain unprovisioned (Safe Mock Mode active).
- **Domain & Identity Confirmation:** Owner must confirm canonical production domain (`hairuliqwan.my` vs `iqwanengine.com`), legacy GitHub Pages `301` redirect configuration, and official `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, and `NEXT_PUBLIC_CONTACT_EMAIL` values.

---

### 7.11 Step 11 — Final Deep Audit (Read-Only) (`COMPLETE` — 2026-11-21)

#### A. Audit Outcome & Final Recommendation

- **Final Recommendation:** **`NOT READY`** _(Not ready for production release or live cloud cutover; ready only for local/isolated Safe Mock Mode design review until Critical/High code blockers and owner provisioning items are resolved.)_
- **Authoritative Report:** `FINAL-AUDIT.md` (`IE-FINAL-AUDIT-V4`)
- **Read-Only Guarantee:** Zero application source files (`src/**`), test files (`tests/**`), dependencies (`package.json`, `package-lock.json`), configuration files (`next.config.ts`, `vercel.json`, `tsconfig.json`, `.env*`), Git commits, or external services were modified during Step 11.

#### B. Summary of Verified Findings (`F-01` – `F-10`)

| ID     | Severity     | Component / File                                                                                              | Summary                                                                                                                                                                                                                                                                                                                                                                                  |
| ------ | ------------ | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `F-01` | **Critical** | `src/lib/server/resume-requests.ts:63-88`, `rate-limit.ts:57-162`, `email-provider.ts:300-319`, `vercel.json` | Setting Supabase/Redis env vars flips `getResumeWorkflowMode()` to `"configured"` (`"LIVE PROVIDER"` badge), yet `resume-requests.ts` has **zero Supabase DB reads/writes** (in-memory `Map` only), `rate-limit.ts` has **zero Redis calls**, `sendAdminAlert()` never dispatches live alerts, and no cron/worker runs `retryFailedResumeDeliveries()` or `evaluateSlaAtRiskRequests()`. |
| `F-02` | **High**     | `src/lib/server/verification.ts:280-294`, `src/components/resume/ResumeRequestModal.tsx:110-121`              | Setting `TURNSTILE_SECRET_KEY` rejects every request missing `turnstileToken` (`400 BOT_DETECTED`), while `ResumeRequestModal.tsx` never mounts the Turnstile widget or sends `turnstileToken`.                                                                                                                                                                                          |
| `F-03` | **High**     | `src/lib/server/resume-requests.ts:480-633`, `ResumeRequestModal.tsx:143-152`                                 | Unauthenticated `POST /api/resume/request` leaks whether an email was already verified (`DUPLICATE_REQUEST_HANDLED`, `requestId`, `status`), **rotates and returns a valid `statusToken` to the unauthenticated caller** (exposing `/api/resume/status` timestamps and revoking the legitimate user's token), and mutates pending `name`/OTP without verification.                       |
| `F-04` | **Medium**   | `src/lib/server/security-headers.ts:202-259`, `src/data/site-config.ts:74-82`                                 | `verifySameOriginRequest` allows requests missing `Origin` (when `Sec-Fetch-Site !== 'cross-site'`) and populates `allowedOrigins` from `x-forwarded-host` (including `http://`).                                                                                                                                                                                                        |
| `F-05` | **Medium**   | `src/app/[locale]/page.tsx:35-47`, `CapabilitySummary.tsx:66-121`, `contact/page.tsx:38-72`                   | Home page omits Section `09 Contact / Enquiry`, places `08 // WORKING APPROACH` out-of-order inside Section `04` (with 5 principles instead of `Discover → Design → Build → Validate → Operate`), and `/[locale]/contact` still displays `"PROFESSIONAL ENQUIRY // SHELL"`.                                                                                                              |
| `F-06` | **Medium**   | `src/app/[locale]/not-found.tsx:13-38`, `sandbox-mock-data.ts`, Sandbox & Modal components                    | `LocaleNotFound` hardcodes `DEFAULT_LOCALE` (`'en'`), rendering English 404 copy inside `/ms/*`; `SANDBOX_COPY_MS` leaves Module A/B/C reset/audit/copy buttons in English; Sandbox footers and Modal Step 3 adapter badges remain hardcoded in English.                                                                                                                                 |
| `F-07` | **Medium**   | `src/data/projects.ts`, `ProjectCard.tsx`, `CaseStudySection.tsx`                                             | Public Home and `/projects` views render internal governance badges (`OWNER-PROVIDED`, `NEEDS-VERIFICATION` on `OWLFX Assistant`) and `PENDING VERIFICATION` checklists instead of withholding unverified claims per V4 Section 2.4.                                                                                                                                                     |
| `F-08` | **Low**      | `src/components/ui/modal.tsx:49-52, 133-181`                                                                  | `Modal` locks `body` scroll without `max-h` or `overflow-y-auto`, risking clipping on compact mobile viewports, virtual keyboards, or `200%` text zoom.                                                                                                                                                                                                                                  |
| `F-09` | **Low**      | `src/components/architecture/SystemTopology.tsx:306`, `src/app/globals.css:16`                                | Undefined CSS variable `--accent-gold-hover` on `<summary>` hover; `--text-muted` (`#8c8c96` for WCAG AA contrast) differs from V4 spec `#71717a`.                                                                                                                                                                                                                                       |
| `F-10` | **Low**      | Git workspace (`master`), `V4.md`, `BUILD-STATUS.md`                                                          | Repository has `0` Git commits (all files untracked), duplicate `V4.md` alongside `Portfolio v4.md`, and previously stale header metadata in `BUILD-STATUS.md`.                                                                                                                                                                                                                          |

#### C. Independent Verification Commands Run in Step 11

| Command                          | Exit Code | Verified Result                                                                                                                                                |
| -------------------------------- | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `git --no-optional-locks status` |       `0` | Verified 0 commits on `master`, zero `.env` files, zero `.pdf` files in workspace                                                                              |
| `npm run lint`                   |       `0` | `eslint .` passed (`0` errors, `0` warnings)                                                                                                                   |
| `npm run type-check`             |       `0` | `tsc --noEmit` passed (`0` errors)                                                                                                                             |
| `npm test`                       |       `0` | `vitest run` passed: **11 test files, 68 tests passed** (including live `next start` CSP nonce/hydration & bundle secret scan)                                 |
| `npm audit`                      |       `0` | `found 0 vulnerabilities`                                                                                                                                      |
| `python tests/e2e_qa_audit.py`   |       `0` | Headless Chromium E2E passed across all 8 EN/BM routes, viewports (`375`/`768`/`1440`), contrast, modal keyboard/OTP flow, and `0` console/page/network errors |
