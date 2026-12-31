# Hairul Iqwan // I.E — Portfolio

Bilingual (English / Bahasa Melayu) engineering portfolio and interactive systems showcase.

**Live:** https://hairuliqwan-portfolio.vercel.app/
**GitHub Pages:** https://iqwanengine.github.io/ redirects to the live site via the root `index.html`.

---

## Overview

A production Next.js App Router application presenting system architecture, automation, and infrastructure work across quantitative technology, web platforms, and applied AI. The site is fully localized in English and Bahasa Melayu and includes:

- Executive profile, capability matrix, and system topology views
- Engineering case studies with data-flow diagrams and visual evidence
- Three deterministic, client-side sandbox modules for demonstrating risk, reconciliation, and input-guardrail logic
- A controlled Executive Brief request workflow with email verification and delivery tracking

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| Language | TypeScript 5 (strict mode) |
| Linting | ESLint 9 with `eslint-config-next` |
| Styling pipeline | PostCSS with `@tailwindcss/postcss` |
| Deployment | Vercel (Next.js app) + GitHub Pages redirect |

## Architecture & Key Features

- **Localized routing** — `/en` and `/ms` routes with localized metadata, `hreflang` alternates, sitemap, and language switcher.
- **Rendered views** — executive hero, capability summary, interactive system topology, project evidence grid with lightbox, and structured case studies.
- **Interactive sandbox** — three deterministic modules evaluated entirely in the browser against synthetic data:
  - **Module A** — Pine Script-to-MT5 webhook and position-risk simulation
  - **Module B** — OWLFX ledger reconciliation and variance audit
  - **Module C** — security input guardrail demonstrator
- **Executive Brief workflow** — modal-driven request, one-time email verification, and delivery status tracking backed by:
  - `POST /api/resume/request`
  - `POST /api/resume/verify`
  - `GET /api/resume/status`
- **Security controls** — per-request nonce Content Security Policy via `src/proxy.ts` (Next.js 16 Proxy), hardened response headers, same-origin request checks, rate limiting, HMAC-hashed verification codes, privacy-scrubbed logging, and server-only runtime guards.
- **SEO & metadata** — localized metadata, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, and canonical URL resolution.

## Project Structure

```text
.
├── index.html                  # GitHub Pages redirect to the Vercel deployment
├── next.config.ts              # Redirects and global security headers
├── vercel.json                 # Vercel build and function configuration
├── package.json
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── .env.example                # Documented environment variables (no secrets)
├── .gitignore
├── public/                     # Static favicon and project screenshots
└── src/
    ├── app/
    │   ├── (root)/             # Root route redirect
    │   ├── [locale]/           # Localized home, projects, security, contact, error, 404
    │   ├── api/resume/         # Executive Brief route handlers
    │   ├── globals.css
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── architecture/
    │   ├── hero/
    │   ├── layout/
    │   ├── projects/
    │   ├── resume/
    │   ├── sandbox/
    │   ├── security/
    │   ├── ui/
    │   ├── ContactHubGrid.tsx
    │   └── DirectContactBar.tsx
    ├── data/                   # Localized messages, project data, and site configuration
    ├── lib/
    │   └── server/             # Server-only security, persistence, and delivery modules
    ├── types/
    └── proxy.ts                # Nonce-based CSP and security headers
```

## Local Development

```bash
npm ci
npm run dev          # Development server at http://localhost:3000
npm run lint         # ESLint
npm run type-check   # TypeScript check (tsc --noEmit)
npm run build        # Production build
npm run start        # Serve the production build locally
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in only the integrations you need. Never commit `.env`, `.env.local`, or real credentials.

- `NEXT_PUBLIC_*` variables are public and browser-safe.
- All server-side credentials are optional for local development.
- When external email, storage, or database providers are not configured, the Executive Brief request workflow runs in mock mode and displays the generated verification code in the UI so the full flow can be exercised locally.

## Deployment

- **Vercel** hosts the production Next.js application using the build settings in `vercel.json` (`npm ci`, `npm run build`).
- **GitHub Pages** serves the root `index.html`, which immediately redirects `https://iqwanengine.github.io/` to https://hairuliqwan-portfolio.vercel.app/.
