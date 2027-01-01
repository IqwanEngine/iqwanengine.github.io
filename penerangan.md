# Penerangan Projek — HAIRUL IQWAN // I.E (IqwanEngine Portfolio V4)

> **Skop analisis:** kod sumber dalam `src/`, aset dalam `public/`, fail konfigurasi root, `index.html`, `README.md`, dan `package.json`. Folder `node_modules/`, `.git/`, `.next/`, fail cache, dan fail generated seperti `tsconfig.tsbuildinfo` diabaikan.
>
> **Kaedah:** analisis statik. Tiada `dev`, `build`, `lint`, `type-check`, atau `test` dijalankan. Semua kenyataan di bawah disahkan daripada kod kecuali bahagian yang ditanda **“perlu disemak”**.

---

## 1. Ringkasan Projek

### 1.1 Identiti

| Aspek                | Nilai                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Nama pakej           | `iqwanengine-portfolio`                                                                                            |
| Versi                | `4.0.0`                                                                                                            |
| Deskripsi pakej      | `HAIRUL IQWAN // I.E (IqwanEngine) — System Architecture & Technical Portfolio V4`                                 |
| Jenis aplikasi       | Portfolio kejuruteraan bilingual + showcase sistem + simulator interaktif + halaman keselamatan + saluran hubungan |
| Framework            | Next.js `^16.4.6` dengan App Router                                                                                |
| UI                   | React `^19.1.0`, React DOM `^19.1.0`                                                                               |
| Styling              | Tailwind CSS `^4.1.0` melalui `@tailwindcss/postcss`                                                               |
| Bahasa               | TypeScript `^5.8.3`, mod `strict`                                                                                  |
| Testing              | Vitest `^5.1.1`                                                                                                    |
| Lint                 | ESLint `^9.24.0` dengan `eslint-config-next`                                                                       |
| Deployment           | Vercel untuk aplikasi Next.js; GitHub Pages untuk `index.html` yang mengalih ke laman Vercel                       |
| Laman rujukan README | `https://hairuliqwan-portfolio.vercel.app/`                                                                        |

### 1.2 Tujuan

Projek ini membina portfolio profesional Hairul Iqwan / IqwanEngine yang:

1. Memaparkan identiti eksekutif dan keupayaan kejuruteraan dalam bahasa Inggeris (`en`) dan Bahasa Melayu (`ms`).
2. Mempamerkan sistem sebenar dalam bentuk kajian kes: OWLFX, QFX, AtommotA, dan Applied AI.
3. Menyediakan tiga simulator deterministik di bahagian pelayar:
   - risiko webhook QFX / Pine-to-MT5,
   - audit rekonsiliasi ledger OWLFX,
   - guardrail keselamatan input.
4. Menerangkan postur keselamatan dan privasi secara berlapis.
5. Menyediakan halaman hubungan dan aliran permintaan “Executive Brief”.
6. Menyediakan backend API untuk aliran permintaan Executive Brief, pengesahan, status, dan webhook penghantaran.

### 1.3 Tema dan Gaya Visual Keseluruhan

Gaya yang jelas daripada kod ialah **dark engineering command center / telemetry portfolio**:

- Latar utama obsidian navy gelap.
- Aksen utama emas (“brushed gold”) dan aksen interaktif cyan ais.
- Warna status: emerald untuk operasi, amber untuk amaran, rose untuk disekat.
- Tipografi `Inter` untuk kandungan dan `JetBrains Mono` untuk label telemetri, kod, metadata, dan butang.
- Panel kaca gelap (`glass-panel`) dengan border halus, bayang dalam, dan garisan spesular emas 1px.
- Corak grid blueprint, grid titik, topologi SVG, garis isyarat animasi, dan node bernadi.
- Label monospace uppercase dengan letter-spacing luas, penomboran `01 // ...`, `SYSTEM 01`, `07 // ...`.
- Animasi halus dan terkawal: garis isyarat bergerak, denyut node, cincin portal berputar, kad hover naik sedikit.
- Tiada mod cerah. `color-scheme: dark` ditetapkan pada `html`.

---

## 2. Pepohon Struktur Direktori

```text
PORTFOLIO/
├── .env.example
├── .gitignore
├── README.md
├── eslint.config.mjs
├── index.html
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
├── vercel.json
├── vitest.config.mts
├── public/
│   ├── favicon.ico
│   ├── cursors/
│   │   ├── ie-arrow.svg
│   │   └── ie-hand.svg
│   ├── icons/                         # kosong
│   ├── images/
│   │   └── iqwanengine.webp
│   └── project/
│       ├── admin 1.png
│       ├── admin 2.png
│       ├── Ai Recruitment 1.png
│       ├── Ai Recruitment 2.png
│       ├── Atommota 1.png
│       ├── Atommota 2.png
│       ├── Bot 1.jpeg
│       ├── Bot 2.jpeg
│       ├── dashboard 1.png
│       ├── dashboard 2.png
│       ├── Dekstop 1.png
│       ├── Dekstop 2.png
│       ├── H.I Profile.png
│       ├── IE ASSISTANT.png
│       ├── IE ASSISTANT 2.png
│       ├── Iqwanengine FX 1.png
│       ├── news 1.png
│       ├── news 2.png
│       ├── owlfx.my 1.png
│       ├── owlfx.my 2.png
│       ├── TV 1.png
│       └── TV 2.png
└── src/
    ├── proxy.ts
    ├── app/
    │   ├── globals.css
    │   ├── icon.webp
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   ├── (root)/
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   ├── [locale]/
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   ├── error.tsx
    │   │   ├── not-found.tsx
    │   │   ├── contact/
    │   │   │   └── page.tsx
    │   │   ├── projects/
    │   │   │   └── page.tsx
    │   │   ├── sandbox/
    │   │   │   └── page.tsx
    │   │   └── security/
    │   │       └── page.tsx
    │   └── api/
    │       └── resume/
    │           ├── request/route.ts
    │           ├── verify/route.ts
    │           └── status/route.ts
    ├── components/
    │   ├── ContactHubGrid.tsx
    │   ├── DirectContactBar.tsx
    │   ├── architecture/
    │   │   ├── CapabilitySummary.tsx
    │   │   └── SystemTopology.tsx
    │   ├── hero/
    │   │   └── ExecutiveHero.tsx
    │   ├── home/
    │   │   ├── PortalCards.tsx
    │   │   └── SystemsShowcase.tsx
    │   ├── layout/
    │   │   ├── BackToTopButton.tsx
    │   │   ├── LanguageSwitcher.tsx
    │   │   ├── MobileNavDrawer.tsx
    │   │   ├── ScrollToTopOnRoute.tsx
    │   │   ├── SiteFooter.tsx
    │   │   └── SiteHeader.tsx
    │   ├── projects/
    │   │   ├── CaseStudySection.tsx
    │   │   ├── DataFlowDiagram.tsx
    │   │   ├── ProjectCard.tsx
    │   │   ├── ProjectEvidenceGrid.tsx
    │   │   ├── projectMeta.ts
    │   │   └── ProjectsExplorer.tsx
    │   ├── resume/
    │   │   ├── ContactBriefLauncher.tsx
    │   │   ├── ExecutiveBriefPreviewModal.tsx
    │   │   └── ResumeRequestModal.tsx
    │   ├── sandbox/
    │   │   ├── GuardrailSimulator.tsx
    │   │   ├── LedgerAuditSimulator.tsx
    │   │   ├── QfxRiskSimulator.tsx
    │   │   ├── SandboxAccordion.tsx
    │   │   ├── SandboxShell.tsx
    │   │   └── SandboxVerdictBanner.tsx
    │   ├── security/
    │   │   ├── SecurityHero.tsx
    │   │   └── SecurityOverview.tsx
    │   ├── ui/
    │   │   ├── badge.tsx
    │   │   ├── button.tsx
    │   │   ├── card.tsx
    │   │   ├── container.tsx
    │   │   ├── index.ts
    │   │   ├── modal.tsx
    │   │   ├── panel.tsx
    │   │   ├── section.tsx
    │   │   └── section-header.tsx
    │   └── visuals/
    │       ├── CosmicNetworkBg.tsx
    │       └── NeuralBackdrop.tsx
    ├── data/
    │   ├── navigation.ts
    │   ├── portfolioEvidence.ts
    │   ├── projects.ts
    │   ├── sandbox-mock-data.ts
    │   ├── security-posture.ts
    │   ├── site-config.ts
    │   └── messages/
    │       ├── en.ts
    │       ├── index.ts
    │       ├── ms.ts
    │       ├── parity.test.ts
    │       └── types.ts
    ├── lib/
    │   ├── cn.ts
    │   ├── formatters.ts
    │   ├── i18n.ts
    │   ├── metadata.ts
    │   ├── sandbox-engine.ts
    │   ├── sandbox-engine.test.ts
    │   ├── validation.ts
    │   └── server/
    │       ├── cookies.ts
    │       ├── data-retention.ts
    │       ├── email-provider.ts
    │       ├── logger.ts
    │       ├── rate-limit.ts
    │       ├── resume-requests.ts
    │       ├── resume-storage.ts
    │       ├── runtime-guard.ts
    │       ├── secrets.ts
    │       ├── security-headers.ts
    │       └── verification.ts
    └── types/
        ├── project.ts
        ├── resume-request.ts
        └── sandbox.ts
```

---

## 3. Indeks Fail Utama

| Laluan                                                                                          | Peranan                                           | Nota                                                                                       |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `package.json`, `package-lock.json`                                                             | Metadata pakej, skrip, dependencies               | `next`, `react`, `react-dom`; dev: Tailwind, TypeScript, ESLint, Vitest                    |
| `next.config.ts`                                                                                | Redirect dan header keselamatan                   | Redirect `/systems`, `/projects`, `/security`, `/contact`; header global dan API           |
| `tsconfig.json`                                                                                 | Konfigurasi TypeScript                            | `strict`, `noUncheckedIndexedAccess`, alias `@/*` → `./src/*`                              |
| `postcss.config.mjs`                                                                            | Pipeline PostCSS                                  | Plugin `@tailwindcss/postcss`                                                              |
| `eslint.config.mjs`                                                                             | Konfigurasi ESLint                                | `eslint-config-next/core-web-vitals` + TypeScript                                          |
| `vitest.config.mts`                                                                             | Konfigurasi ujian                                 | Environment `node`, hanya `src/**/*.test.ts`                                               |
| `vercel.json`                                                                                   | Konfigurasi Vercel                                | `npm ci`, `npm run build`; API resume `maxDuration: 15`                                    |
| `.gitignore`                                                                                    | Pengecualian Git                                  | Mengabaikan `.env*`, PDF, `private-assets/`, build/cache                                   |
| `.env.example`                                                                                  | Dokumentasi env                                   | **Wujud tetapi tidak dapat dibaca oleh alat kerana tetapan `private_files`**               |
| `README.md`                                                                                     | Dokumentasi projek                                | Berguna tetapi **tidak sepenuhnya selaras dengan UI semasa**; lihat Bahagian 6             |
| `index.html`                                                                                    | Halaman redirect statik GitHub Pages              | Berdiri sendiri, bukan sebahagian build Next.js                                            |
| `public/favicon.ico`, `public/images/iqwanengine.webp`, `src/app/icon.webp`                     | Ikon dan imej jenama                              | LOGO digunakan dalam header/footer/metadata                                                |
| `public/cursors/ie-arrow.svg`, `ie-hand.svg`                                                    | Kursor neon cyan desktop                          | Aktif hanya untuk `pointer: fine`, `hover`, `min-width: 1024px`                            |
| `public/project/*`                                                                              | 22 tangkapan skrin projek dan profil              | Nama fail mengandungi ruang; digunakan dengan `encodeURI`                                  |
| `public/icons/`                                                                                 | Folder kosong                                     | Tiada fail ikon                                                                            |
| `src/proxy.ts`                                                                                  | Nonce CSP dan header keselamatan Next.js 16 Proxy | Dinamik per request; matcher mengecualikan API dan aset statik                             |
| `src/app/(root)/layout.tsx`, `page.tsx`                                                         | Layout root dan redirect ke `/en`                 | Menggunakan `headers()` untuk dynamic rendering                                            |
| `src/app/[locale]/layout.tsx`                                                                   | Layout utama lokal                                | Font, `NeuralBackdrop`, header, footer, back-to-top, scroll-to-top                         |
| `src/app/[locale]/page.tsx`                                                                     | Halaman utama                                     | `ExecutiveHero`, `SystemsShowcase`, `PortalCards`                                          |
| `src/app/[locale]/projects/page.tsx`                                                            | Halaman projek                                    | Memuatkan `ProjectsExplorer`                                                               |
| `src/app/[locale]/sandbox/page.tsx`                                                             | Halaman sandbox                                   | Memuatkan `SandboxShell`                                                                   |
| `src/app/[locale]/security/page.tsx`                                                            | Halaman keselamatan                               | Memuatkan `SecurityOverview mode="full"`                                                   |
| `src/app/[locale]/contact/page.tsx`                                                             | Halaman hubungan                                  | Dua panel: saluran langsung dan Executive Brief                                            |
| `src/app/[locale]/error.tsx`, `not-found.tsx`                                                   | Error boundary dan 404                            | Reka bentuk panel telemetri; tidak mendedahkan stack trace                                 |
| `src/app/api/resume/request/route.ts`                                                           | `POST` permintaan Executive Brief                 | Validasi, origin, saiz body, submit workflow                                               |
| `src/app/api/resume/verify/route.ts`                                                            | `POST` pengesahan dan webhook provider            | Boleh jadi pengesahan OTP atau callback webhook bertandatangan                             |
| `src/app/api/resume/status/route.ts`                                                            | `GET` status permintaan                           | Status token melalui header atau query                                                     |
| `src/app/globals.css`                                                                           | Sistem reka bentuk global                         | Token warna, tipografi, `glass-panel`, grid, animasi, kursor                               |
| `src/app/robots.ts`, `sitemap.ts`                                                               | SEO                                               | Sitemap bilingual dengan `alternates`; preview disekat                                     |
| `src/components/ui/*`                                                                           | Primitif UI                                       | `Button`, `LinkButton`, `Card`, `Panel`, `Section`, `Modal`, `TelemetryBadge`, `Container` |
| `src/components/layout/*`                                                                       | Chrome aplikasi                                   | Header, footer, drawer mobile, language switcher, back-to-top, scroll restoration          |
| `src/components/hero/ExecutiveHero.tsx`                                                         | Hero halaman utama                                | Kiri: copy/CTA/kontak; kanan: panel kaca profil + pipeline SVG                             |
| `src/components/home/*`                                                                         | Bahagian halaman utama                            | `SystemsShowcase` 2x2 dan `PortalCards` 3 kad                                              |
| `src/components/projects/*`                                                                     | Halaman projek dan kajian kes                     | Explorer 2x2, artikel kajian kes, diagram aliran, peta status                              |
| `src/components/architecture/*`                                                                 | Komponen topologi dan keupayaan                   | **Tidak dipasang pada halaman aktif**                                                      |
| `src/components/sandbox/*`                                                                      | Tiga simulator dan shell tab                      | QFX, ledger, guardrail, accordion, verdict banner                                          |
| `src/components/security/*`                                                                     | Hero dan overview keselamatan                     | Shield SVG, 4 lapisan pertahanan, accordion spesifikasi                                    |
| `src/components/resume/*`                                                                       | Modal Executive Brief                             | Semasa: borang 2 langkah → WhatsApp; bukan aliran API                                      |
| `src/components/visuals/*`                                                                      | Latar visual                                      | `NeuralBackdrop` SVG dan `CosmicNetworkBg` canvas                                          |
| `src/components/ContactHubGrid.tsx`                                                             | Grid kad hubungan                                 | **Tidak dipasang pada laluan aktif**                                                       |
| `src/components/DirectContactBar.tsx`                                                           | Bar ikon hubungan ringkas                         | Digunakan dalam hero; salin emel ke clipboard                                              |
| `src/data/messages/{en,ms,types,index,parity.test}.ts`                                          | Kamus UI bilingual                                | Ujian pariti kunci dan kandungan terlarang                                                 |
| `src/data/navigation.ts`                                                                        | Item navigasi utama                               | Label sengaja kekal Bahasa Inggeris; href dilokalkan                                       |
| `src/data/site-config.ts`                                                                       | Konfigurasi jenama dan URL                        | Nilai env awam; fallback URL kanonik                                                       |
| `src/data/portfolioEvidence.ts`                                                                 | Data 9 projek dan saluran hubungan                | Dua bahasa; gambar, metrik, stack, URL langsung                                            |
| `src/data/projects.ts`                                                                          | Data 4 kajian kes terperinci                      | Status, cabaran, seni bina, kawalan, bukti, had                                            |
| `src/data/sandbox-mock-data.ts`                                                                 | Data sintetik sandbox dan copy                    | Instrumen, ledger, guardrail, teks bilingual                                               |
| `src/data/security-posture.ts`                                                                  | Kandungan halaman keselamatan                     | Dua bahasa; termasuk RLS, CSP, header, matriks pengesahan                                  |
| `src/lib/i18n.ts`, `metadata.ts`                                                                | Navigasi locale dan SEO                           | Laluan terjemahan, canonical, `hreflang`, OG/Twitter                                       |
| `src/lib/cn.ts`, `formatters.ts`                                                                | Utiliti kecil                                     | Gabung kelas dan format nombor/label waktu                                                 |
| `src/lib/sandbox-engine.ts`                                                                     | Enjin simulasi deterministik                      | Tiada rangkaian; logik QFX, ledger, guardrail                                              |
| `src/lib/sandbox-engine.test.ts`                                                                | Ujian enjin sandbox                               | 11 ujian Vitest                                                                            |
| `src/lib/validation.ts`                                                                         | Validasi server dan klien                         | Skema ketat, had saiz, penolakan prototype pollution                                       |
| `src/lib/server/security-headers.ts`                                                            | Pembinaan CSP dan header                          | Nonce, `strict-dynamic`, origin allowlist ketat                                            |
| `src/lib/server/resume-requests.ts`                                                             | Mesin keadaan Executive Brief                     | Simpanan memori, outbox, retry, SLA, webhook, retention                                    |
| `src/lib/server/rate-limit.ts`                                                                  | Had kadar                                         | Sliding window; pengecam klien diminimumkan                                                |
| `src/lib/server/verification.ts`                                                                | OTP, token status, HMAC                           | TTL, perbandingan masa selamat, tandatangan webhook                                        |
| `src/lib/server/email-provider.ts`, `resume-storage.ts`                                         | Penghantaran emel dan PDF                         | Mod `mock` atau `configured`                                                               |
| `src/lib/server/secrets.ts`, `logger.ts`, `cookies.ts`, `data-retention.ts`, `runtime-guard.ts` | Infrastruktur keselamatan server                  | Audit env, log bersih, cookie selamat, retention, guard runtime                            |
| `src/types/project.ts`, `resume-request.ts`, `sandbox.ts`                                       | Kontrak TypeScript                                | Bentuk data projek, aliran Executive Brief, sandbox                                        |

---

## 4. Penerangan Terperinci Mengikut Folder & Fail

### 4.1 Root dan Konfigurasi

#### `package.json`

- Nama: `iqwanengine-portfolio`.
- Versi: `4.0.0`.
- Skrip:
  - `dev`: `next dev`
  - `build`: `next build`
  - `start`: `next start`
  - `lint`: `eslint .`
  - `type-check`: `tsc --noEmit`
  - `test`: `vitest run`
- Dependencies utama hanya `next`, `react`, `react-dom`.
- Tiada pustaka UI komponen, tiada pustaka ikon, tiada pustaka animasi. Semua ikon dan visual dilukis dengan SVG inline atau canvas.
- Tailwind v4 digunakan melalui `@tailwindcss/postcss`.

#### `next.config.ts`

- `reactStrictMode: true`.
- `poweredByHeader: false`.
- Redirect bukan kekal:
  - `/systems` → `/projects`
  - `/:locale(en|ms)/systems` → `/:locale/projects`
  - `/projects` → `/en/projects`
  - `/security` → `/en/security`
  - `/contact` → `/en/contact`
- Header:
  - Semua laluan mendapat `COMMON_SECURITY_HEADERS`.
  - `/api/*` mendapat `API_SECURITY_HEADERS` termasuk `Cache-Control: no-store`, CSP `default-src 'none'`, dan `X-Robots-Tag`.
- Header keselamatan sebenar datang daripada `src/lib/server/security-headers.ts`.

#### `tsconfig.json`

- `target: ES2022`.
- `strict: true`.
- `noUncheckedIndexedAccess: true`.
- `jsx: react-jsx`.
- `moduleResolution: bundler`.
- `incremental: true`.
- Alias `@/*` → `./src/*`.
- Plugin Next.js.
- `next-env.d.ts` dan jenis `.next` disertakan.

#### `postcss.config.mjs`

- Hanya plugin `@tailwindcss/postcss`.
- Tiada konfigurasi Tailwind berasingan; token tema ditakrifkan dalam `src/app/globals.css` menggunakan `@theme inline`.

#### `eslint.config.mjs`

- Mengabaikan `.next/`, `node_modules/`, `out/`, `build/`, `next-env.d.ts`.
- Menggunakan `eslint-config-next/core-web-vitals` dan `eslint-config-next/typescript`.

#### `vitest.config.mts`

- Environment `node`.
- Alias `@` → `./src`.
- Hanya fail `src/**/*.test.ts`.
- Ujian sedia ada:
  - `src/lib/sandbox-engine.test.ts` — 11 ujian.
  - `src/data/messages/parity.test.ts` — pariti EN/BM dan kandungan.
- Tiada ujian komponen React, tiada ujian E2E, tiada ujian visual regression.

#### `vercel.json`

- Framework `nextjs`.
- `installCommand: npm ci`.
- `buildCommand: npm run build`.
- Function `src/app/api/resume/**/*.ts` mempunyai `maxDuration: 15`.

#### `.gitignore`

- Mengabaikan `.env`, `.env.*`, `.env*.local`, tetapi `!.env.example` dikecualikan.
- Mengabaikan `private-assets/`, `*.pdf`, kredensial dan fail kunci.
- Ini penting kerana PDF Executive Brief tidak boleh disajikan secara statik daripada repo.
- Mengabaikan `.next/`, `out/`, `build/`, `dist/`, cache ujian, `*.tsbuildinfo`, `next-env.d.ts`.

#### `.env.example`

- Fail wujud di root.
- Alat analisis menolak bacaan kerana padanan tetapan `private_files`.
- Jangan andaikan kandungannya. Nama pemboleh ubah yang **disahkan daripada kod**:
  - Awam: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
  - Server: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESUME_STORAGE_BUCKET`, `RESUME_STORAGE_OBJECT_KEY`, `RESUME_EMAIL_PROVIDER_API_KEY`, `RESUME_EMAIL_FROM`, `EMAIL_WEBHOOK_SIGNING_SECRET`, `RESUME_VERIFICATION_SECRET`, `RATE_LIMIT_REDIS_URL`, `RATE_LIMIT_REDIS_TOKEN`, `RESUME_RETENTION_DAYS`, `TURNSTILE_SECRET_KEY`, `CSP_REPORT_ONLY`, `SECURITY_LOG_STDOUT`.
- Semua pemboleh ubah `NEXT_PUBLIC_*` lain di luar senarai allowlist dianggap tidak dikenali oleh audit `secrets.ts`.

#### `README.md`

- Menerangkan visi, stack, ciri, struktur, pembangunan, env, dan deployment.
- Menyatakan aliran Executive Brief menggunakan API `POST /api/resume/request`, `POST /api/resume/verify`, `GET /api/resume/status`.
- **Namun UI semasa tidak memanggil API tersebut.** Modal semasa hanya menjalankan borang dua langkah dan handoff ke WhatsApp.
- README juga menyebut GitHub Pages redirect melalui `index.html`.
- Anggap kod sebagai sumber kebenaran; README perlu disemak jika reka bentuk atau aliran diubah.

#### `index.html`

- Halaman statik berasingan untuk GitHub Pages.
- Mengalih ke `https://hairuliqwan-portfolio.vercel.app/`.
- Mempunyai fallback `<meta http-equiv="refresh" content="5; ...">`, tetapi JavaScript mengira 3 saat dan mengalih selepas kira-kira 3.5 saat.
- Reka bentuk halaman ini **berbeza** daripada aplikasi utama:
  - Palet: `#09090B` obsidian, `#111114` surface, `#27272A` hairline, `#FAFAFA` teks utama, `#A1A1AA` teks sekunder, `#71717A` teks malap.
  - Aksen: `#D4AF37`, `#F5DE8B`, `#8A6A14`.
  - Font: `Inter` dan `JetBrains Mono` melalui Google Fonts.
  - Kesannya: panel tengah, sudut emas, aurora berkelip (emas dan ungu), grid halus, progress bar berkilau, vignette.
- Menggunakan `prefers-reduced-motion` untuk mematikan animasi.
- Tiada kaitan dengan token `globals.css` aplikasi utama.

---

### 4.2 `public/`

| Lokasi                           | Peranan                                                        |
| -------------------------------- | -------------------------------------------------------------- |
| `public/favicon.ico`             | Ikon favicon klasik                                            |
| `public/images/iqwanengine.webp` | Logo jenama; digunakan dalam header, footer, dan metadata ikon |
| `src/app/icon.webp`              | Ikon App Router                                                |
| `public/cursors/ie-arrow.svg`    | Kursor anak panah neon cyan untuk desktop                      |
| `public/cursors/ie-hand.svg`     | Kursor tangan neon cyan untuk desktop                          |
| `public/icons/`                  | Folder kosong; tiada aset                                      |
| `public/project/*`               | 22 tangkapan skrin/imej projek dan profil                      |

Tangkapan skrin projek yang disahkan:

- `admin 1.png`, `admin 2.png`
- `Ai Recruitment 1.png`, `Ai Recruitment 2.png`
- `Atommota 1.png`, `Atommota 2.png`
- `Bot 1.jpeg`, `Bot 2.jpeg`
- `dashboard 1.png`, `dashboard 2.png`
- `Dekstop 1.png`, `Dekstop 2.png`
- `H.I Profile.png`
- `IE ASSISTANT.png`, `IE ASSISTANT 2.png`
- `Iqwanengine FX 1.png`
- `news 1.png`, `news 2.png`
- `owlfx.my 1.png`, `owlfx.my 2.png`
- `TV 1.png`, `TV 2.png`

Nota penting:

- Nama fail mengandungi ruang dan huruf besar. Kod menggunakan `encodeURI()` sebelum meletakkan `src`.
- Tiada manifest PWA, tiada service worker, tiada PDF awam, tiada video, dan tiada `og-image` khusus yang disahkan.
- `H.I Profile.png` digunakan oleh hero melalui `getProfileMedia(locale)`.
- `iqwanengine.webp` digunakan sebagai logo jenama dan ikon metadata.

---

### 4.3 `src/` — Entry, Layout, Halaman, API

#### `src/proxy.ts`

- Proxy Next.js 16 untuk CSP berasaskan nonce.
- Menjana nonce kriptografik baru setiap request.
- Menetapkan `x-nonce` dan header CSP pada request dan response.
- Menambah `COMMON_SECURITY_HEADERS`.
- Jika `NEXT_PUBLIC_TURNSTILE_SITE_KEY` wujud, origin `https://challenges.cloudflare.com` ditambah pada `script-src` dan `frame-src`.
- CSP production:
  - `script-src 'self' 'nonce-...' 'strict-dynamic'`
  - `style-src 'self' 'nonce-...'`
  - `img-src 'self' data: blob:`
  - `font-src 'self'`
  - `connect-src 'self'`
  - `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`
  - `upgrade-insecure-requests` dalam production
  - Development menambah `'unsafe-eval'` dan `'unsafe-inline'` untuk style.
- Matcher tidak melindungi API, `_next/static`, `_next/image`, `favicon.ico`, `robots.txt`, `sitemap.xml`.
- `CSP_REPORT_ONLY=true` menukar nama header kepada `Content-Security-Policy-Report-Only`.

#### `src/app/(root)/`

- `layout.tsx`:
  - Membaca `headers()` untuk memastikan dynamic rendering dan nonce CSP.
  - Render `<html lang="en">` dan `<body>` dengan latar obsidian.
  - Mengimport `../globals.css`.
- `page.tsx`:
  - `redirect(`/${DEFAULT_LOCALE}`)`.
  - Locale lalai ialah `en`.

#### `src/app/[locale]/layout.tsx`

- Mengimport `Inter` dan `JetBrains_Mono` melalui `next/font/google`.
  - Inter: 400, 500, 600, 700; variable `--font-inter`.
  - JetBrains Mono: 400, 500, 600; variable `--font-jetbrains-mono`.
- `generateMetadata` menggunakan `createLocalizedMetadata(locale, "home")`.
- Menolak locale tidak sah dengan `notFound()`.
- `await headers()` untuk nonce CSP.
- Susun atur body:
  - `NeuralBackdrop` tetap di belakang (`fixed inset-0 z-0 opacity-60`).
  - `SiteHeader`.
  - `<main id="main-content">`.
  - `SiteFooter`.
  - `ScrollToTopOnRoute`.
  - `BackToTopButton`.
- Body menggunakan `flex min-h-screen flex-col`, `overflow-x-hidden`, `relative isolate`.

#### `src/app/[locale]/page.tsx`

Komposisi halaman utama:

1. `ExecutiveHero`
2. `SystemsShowcase`
3. `PortalCards`

Komponen berikut **tidak dipasang** pada halaman utama walaupun wujud:

- `CapabilitySummary`
- `SystemTopology`
- `CaseStudySection`
- `ProjectEvidenceGrid`

#### Halaman lain

| Laluan                    | Komponen                             | Catatan                                                     |
| ------------------------- | ------------------------------------ | ----------------------------------------------------------- |
| `/[locale]/projects`      | `ProjectsExplorer`                   | Hero + topologi SVG + indeks 2x2 + paparan kajian kes aktif |
| `/[locale]/sandbox`       | `SandboxShell`                       | Tiga tab simulator                                          |
| `/[locale]/security`      | `SecurityOverview mode="full"`       | Hero keselamatan + overview penuh                           |
| `/[locale]/contact`       | Halaman server dengan panel hubungan | Kad saluran + pelancar Executive Brief                      |
| `/[locale]/error.tsx`     | Error boundary klien                 | Copy EN/MS berdasarkan pathname; butang reset dan kembali   |
| `/[locale]/not-found.tsx` | Halaman 404                          | Copy daripada `shellPages.notFound`                         |

#### `src/app/api/resume/request/route.ts`

- `POST`.
- Semakan:
  - origin sama melalui `verifySameOriginRequest`,
  - `Content-Type: application/json`,
  - had saiz `MAX_RESUME_REQUEST_BYTES = 4096`,
  - JSON sah.
- Memanggil `submitResumeRequest`.
- Response menggunakan `buildSecureApiHeaders`; `Retry-After` ditambah jika perlu.
- Kod ralat: `FORBIDDEN_ORIGIN`, `UNSUPPORTED_MEDIA_TYPE`, `VALIDATION_ERROR`, `INTERNAL_SERVER_ERROR`, dan kod aliran lain daripada `ResumeRequestApiResponse`.

#### `src/app/api/resume/verify/route.ts`

- `POST`.
- Jika header `x-provider-webhook-signature` ada:
  - dianggap webhook provider,
  - rate limit `resume_webhook_client`,
  - semak HMAC `EMAIL_WEBHOOK_SIGNING_SECRET`,
  - validasi payload webhook,
  - panggil `handleProviderDeliveryEvent`.
- Jika tiada signature:
  - semakan origin,
  - JSON dan had saiz,
  - panggil `verifyResumeRequest`.
- Menyokong `accepted`, `delivered`, `bounced`, `failed`.

#### `src/app/api/resume/status/route.ts`

- `GET`.
- Semakan origin.
- Had panjang URI 1024.
- `requestId` melalui query.
- `statusToken` melalui header `x-resume-status-token` atau query `token`.
- Locale query `ms` atau `en`.
- Memanggil `getResumeRequestPublicStatus`.

#### `src/app/globals.css`

- `@import "tailwindcss";`
- Token warna, jarak, radius, font.
- `@theme inline` memetakan token kepada utiliti Tailwind.
- `glass-panel` dalam `@layer components`.
- Gaya asas: dark color scheme, smooth scroll, selection emas, focus ring cyan.
- Kelas visual:
  - `.blueprint-grid` — grid 32px.
  - `.neural-edge`, `.neural-signal`, `.neural-node`, delay classes.
  - `.pipeline-base`, `.pipeline-flow`, `.pipeline-node`, `.pipeline-pulse`.
  - `.portal-ring`, `.portal-dot`.
  - `.security-shield-pulse`, `.security-step-dot`.
  - `.mobile-drawer-enter`, `.mobile-backdrop-enter`.
  - `.sandbox-result-enter`, `.sandbox-reset-flash`, `.sandbox-circuit-*`, `.sandbox-core-pulse`, `.sandbox-node-pulse`.
  - `.cosmic-hero-mask`, `.cosmic-hero-canvas`, `.cosmic-hero-scrim`, `.hero-glass-card`.
- Kursor kustom hanya pada peranti desktop dengan `pointer: fine` dan `hover`.
- Semua animasi dimatikan/dipendekkan di bawah `prefers-reduced-motion: reduce`.

#### `src/app/robots.ts`, `src/app/sitemap.ts`

- `robots`:
  - Preview: disallow `/`.
  - Production: allow `/`, disallow `/api/`, sitemap `${baseUrl}/sitemap.xml`.
- `sitemap`:
  - 5 segmen (`''`, `/projects`, `/sandbox`, `/security`, `/contact`) × 2 locale.
  - `lastModified` tetap: `2026-11-21T00:00:00.000Z`.
  - `alternates.languages` untuk `en`, `ms`, `x-default`.

---

### 4.4 `src/components/ui/`

Primitif UI yang konsisten:

| Komponen                                                                  | Varian/API                                                      | Ciri                                                           |
| ------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------- |
| `Container`                                                               | `narrow` `max-w-4xl`, `default` `max-w-6xl`, `wide` `max-w-7xl` | Padding `px-4 sm:px-6 lg:px-8`                                 |
| `Section`                                                                 | `compact`, `default`, `spacious`; `bordered`                    | Padding vertikal responsif                                     |
| `SectionHeader`                                                           | `eyebrow`, `title`, `description`, `actions`, `as`              | Eyebrow emas monospace uppercase                               |
| `Panel`                                                                   | `elevated`                                                      | `glass-panel`, rounded-xl, overflow hidden                     |
| `PanelHeader`                                                             | `title`, `meta`                                                 | Header mono uppercase dengan latar putih 3%                    |
| `PanelBody` / `PanelFooter`                                               | —                                                               | Padding dan footer tabular-nums                                |
| `Card`                                                                    | `surface`, `elevated`, `obsidian`; `interactive`                | `glass-panel rounded-xl`                                       |
| `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | —                                                               | Struktur kad standard                                          |
| `Button`                                                                  | `primary`, `secondary`, `ghost`, `danger`; `sm`, `md`, `lg`     | Teks monospace, focus ring, disabled opacity                   |
| `LinkButton`                                                              | Sama seperti `Button`                                           | Membungkus `next/link`                                         |
| `TelemetryBadge`                                                          | `neutral`, `gold`, `operational`, `warning`, `blocked`          | Indicator berbentuk berbeza: bulatan, berlian, segi empat      |
| `Modal`                                                                   | `sm`, `md`, `lg`                                                | Focus trap, Escape, klik backdrop, kunci scroll, restore focus |

Corak butang:

- `primary`: emas penuh, teks `#070b14`.
- `secondary`: slate gelap lut cahaya, border putih 10%, hover cyan.
- `ghost`: tanpa border, hover slate.
- `danger`: rose dengan latar rose lut cahaya.

---

### 4.5 `src/components/layout/`

- `SiteHeader.tsx`
  - Header sticky `z-40`, tinggi `h-16 lg:h-[4.5rem]`.
  - Latar `#070B14/80`, `backdrop-blur-xl`, border bawah putih 10%.
  - Skip link ke `#main-content`.
  - Logo bulat 40px dengan `ring-amber-400/40`.
  - Nama jenama `HAIRUL IQWAN // I.E` dan subtitle `IQWANENGINE PORTFOLIO`.
  - Navigasi desktop: Home, Projects, Sandbox, Security, Contact.
  - Label aktif emas; garis bawah 2px cyan.
  - Tindakan desktop: pautan sosial LinkedIn/GitHub, butang emas `Contact Me`, `LanguageSwitcher`.
  - Mobile: butang menu 44px dan `MobileNavDrawer`.
  - Modal Executive Brief dibuka dari header.
- `MobileNavDrawer.tsx`
  - Drawer kanan `w-[min(22rem,88vw)]`, overlay gelap, `role="dialog"`.
  - Escape menutup, kunci scroll, fokus pada butang tutup.
  - Item aktif dengan bar cyan dan titik cyan.
  - Termasuk language switcher, sosial, dan butang CTA emas.
- `LanguageSwitcher.tsx`
  - Segmented control `EN` / `BM`.
  - Aktif: border emas, latar emas lut cahaya, teks emas.
  - Saiz mobile 44px.
- `SiteFooter.tsx`
  - Grid 12 kolum: jenama 5, navigasi 3, governans 4.
  - Garis spesular emas di atas.
  - Pautan sosial bergaya chip.
  - Kotak notis privasi dengan bar cyan di kiri.
  - Strip hak cipta dengan titik emerald.
- `BackToTopButton.tsx`
  - Muncul selepas `scrollY > 300`.
  - Butang bulat kaca 44px, `z-30`.
- `ScrollToTopOnRoute.tsx`
  - Smooth scroll ke atas pada perubahan pathname.
  - Mengendalikan klik pautan dalaman; abaikan hash, download, target lain, dan modifier keys.
  - Menghormati `prefers-reduced-motion`.

---

### 4.6 `src/components/hero/` dan `src/components/home/`

#### `ExecutiveHero.tsx`

- Klien kerana mengurus modal.
- Latar `CosmicNetworkBg` + `.cosmic-hero-scrim`.
- Grid 12 kolum:
  - Kiri `lg:col-span-7`: eyebrow emas, identity line, H1 besar, copy, tiga CTA, `DirectContactBar`.
  - Kanan `lg:col-span-5`: `Panel` kaca (`hero-glass-card`), header snapshot, profil pengguna, pipeline SVG, empat pill fokus.
- Pipeline SVG:
  - Tiga node: `TradingView / Broker API`, `Python Engine`, `MT5 / MIB Portal`.
  - Garis dasar dan garis animasi emas dengan delay.
- Profil:
  - Avatar `/project/H.I Profile.png`.
  - Nama `Hairul Iqwan`.
  - Peranan EN: `Full-Stack Agentic Systems Engineer`; MS: `Arkitek Sistem & Automasi Sistem AI`.
  - Lokasi tetap: `Selangor, Malaysia • UTC+8`.
- CTA:
  - `Explore Projects` → halaman projek.
  - `Try Live Sandbox` → halaman sandbox.
  - `Download Executive Brief` → membuka `ResumeRequestModal` (bukan muat turun fail sebenar).

#### `SystemsShowcase.tsx`

- Seksyen `id="systems"`, 2x2 kad.
- Mengambil 4 projek daripada `portfolioEvidence`:
  - `owlfx-web` → `#system-01-owlfx`
  - `owlalgo-tv` → `#system-02-qfx`
  - `iqwanengine-fx` → `#system-02-qfx`
  - `atommota-ecosystem` → `#system-03-atommota`
- Kad:
  - Imej `aspect-video`, `object-cover object-top`.
  - Hover: kad naik 1 unit, border emas, image scale 1.04.
  - Badge status kiri atas.
  - Metrik monospace emas.
  - CTA bawah dengan anak panah bergerak.
- Glow radial emas di bahagian atas seksyen.

#### `PortalCards.tsx`

- Tiga kad: Projects, Sandbox, Security.
- Setiap kad mempunyai ikon SVG animasi:
  - cincin putus-putus berputar,
  - cincin dalam emas,
  - ikon unik: lapisan projek, denyut sandbox, perisai keselamatan.
- Kad 1 kolum → 3 kolum pada `md`.
- Hover: naik, border emas, bayang gelap, garis atas emas.

---

### 4.7 `src/components/architecture/`

- `CapabilitySummary.tsx`
  - Kad matriks keupayaan 3 kolum.
  - Panel “Operating Principles” 5 item.
  - CTA ke Projects dan Security.
  - Menggunakan `messages.homePage.capabilities`.
- `SystemTopology.tsx`
  - Topologi SVG 920×470 dengan root, layer, tiga domain, foundation.
  - Grid titik blueprint, garis bas, glow emas.
  - Versi desktop SVG dan fallback mudah alih.
  - Menggunakan `messages.homePage.topology`.
- **Status pemasangan:** kedua-duanya tidak diimport oleh halaman aktif berdasarkan carian import. Ia kelihatan seperti ciri yang pernah dirancang atau telah digantikan oleh `SystemsShowcase` dan topologi dalam `ProjectsExplorer`.

---

### 4.8 `src/components/projects/`

#### `ProjectsExplorer.tsx`

- Klien.
- Bahagian:
  1. Hero dua kolum: tajuk projek + `SystemTopologySvg` 400×236.
  2. Indeks sistem 2x2 (`md:grid-cols-2`).
  3. Paparan kajian kes aktif di bawah.
- `SystemTopologySvg`:
  - Node pusat `IQWANENGINE`.
  - Empat node sistem dengan kod dan label pendek.
  - Garis animasi `pipeline-flow`.
  - Grid titik.
- Kad indeks:
  - Imej `aspect-video`.
  - Kod sistem, badge status, tag audiens.
  - Tajuk, ringkasan `line-clamp-2`.
  - CTA `Inspect Architecture`.
  - Keadaan aktif: border emas dan CTA emas penuh.
- Interaksi:
  - Membaca `window.location.hash` untuk membuka kajian kes.
  - `scrollIntoView({ behavior: "smooth", block: "start" })`.
  - Butang `Close Case Study` menutup paparan.
- Deep link daripada `SystemsShowcase` bergantung pada ID seperti `#system-02-qfx`.

#### `CaseStudySection.tsx`

- Eksport `CaseStudyArticle` digunakan oleh `ProjectsExplorer`.
- Juga membina `CaseStudySection` dengan dua mod:
  - `featured`: grid `ProjectCard` 2 kolum.
  - `full`: halaman penuh dengan quick-jump dan semua artikel.
- **Mod `featured` dan `full` tidak dipasang terus pada laluan semasa.**
- `CaseStudyArticle` mengandungi empat pil:
  1. `01 // Challenge & Scope`
  2. `02 // Architecture & Data Flow`
  3. `03 // Security & Operational Controls`
  4. `04 // Outcome, Evidence & Limitations`
- Elemen:
  - Header panel dengan kod dan badge status.
  - Ringkasan, audiens, catatan status, tag.
  - Tiga kad cabaran: konteks, masalah, sumbangan.
  - Jadual komponen desktop; kad bertimbun mobile.
  - `DataFlowDiagram`.
  - Laluan migrasi jika ada.
  - Subprojek jika ada.
  - Senarai semak bukti, had, dan pengesahan.
- Reka bentuk jadual: latar obsidian, header `bg-elevated`, label mono uppercase, border hairline.

#### `DataFlowDiagram.tsx`

- Memaparkan `CaseStudyDiagram` sebagai aliran langkah menegak.
- Setiap langkah boleh mempunyai 1–3 node.
- Tone node: `default`, `gold`, `warning`, `operational`.
- Node mempunyai bar aksen kiri, titik status, nombor langkah.
- Penyambung menegak dengan titik, garis, label penyambung pilihan, dan chevron emas.
- Latar titik halus 16px.
- Footer caption dengan berlian emas.

#### `ProjectCard.tsx`

- Kad projek ringkas dengan kod, status, tajuk, ringkasan, audiens, tag, dan CTA `View Case Study`.
- Menggunakan `STATUS_BADGE_VARIANTS` daripada `data/projects.ts`.
- Hanya digunakan oleh `CaseStudySection` mod `featured`; oleh itu tidak muncul dalam laluan semasa.

#### `ProjectEvidenceGrid.tsx`

- Grid bukti visual 3 kolum.
- Penapis kategori:
  - `ALL`
  - `FINTECH & WEB`
  - `ALGO & QUANT`
  - `AI & AUTOMATION`
  - `DESKTOP & HUD`
- Label kategori diterjemah untuk `ms` (`SEMUA`, `ALGO & KUANT`, `AI & AUTOMASI`, dll.).
- Kad:
  - Imej `aspect-video`.
  - Badge status emas.
  - Pengganti gambar `IMG 1/2` atau `GAMBAR 1/2`.
  - Metrik monospace emas.
  - Stack teknologi.
  - Pautan `LAUNCH LIVE SYSTEM` jika `liveUrl`.
- Lightbox:
  - Overlay gelap `backdrop-blur-md`.
  - Border emas.
  - Tutup dengan klik backdrop, butang `ESC / CLOSE`, atau kekunci Escape.
- **Komponen ini tidak diimport oleh halaman aktif.** Halaman `/projects` menggunakan `ProjectsExplorer`, bukan grid ini.

#### `projectMeta.ts`

- Peta thumbnail sistem:
  - `system-01-owlfx` → `/project/owlfx.my 1.png`
  - `system-02-qfx` → `/project/Iqwanengine FX 1.png`
  - `system-03-atommota` → `/project/Atommota 1.png`
  - `system-04-applied-ai` → `/project/Ai Recruitment 1.png`
- Label pendek: `OWLFX`, `QFX`, `ATOMMOTA`, `APPLIED AI`.
- Tag audiens bilingual.
- `CLEAN_STATUS_VARIANTS`:
  - `IMPLEMENTED` → operational
  - `IN-PROGRESS` → gold
  - `PROPOSED` → neutral
  - `OWNER-PROVIDED` → gold
  - `SIMULATED` → warning
  - `NEEDS-VERIFICATION` → warning
- **Perhatian:** `data/projects.ts` juga mempunyai `STATUS_BADGE_VARIANTS` yang memetakan `OWNER-PROVIDED` kepada `warning`, bukan `gold`. Dua peta ini tidak konsisten.

---

### 4.9 `src/components/sandbox/`

#### `SandboxShell.tsx`

- Klien.
- Tajuk dan deskripsi daripada `getSandboxCopy(locale)`.
- Banner visual sirkuit SVG animasi.
- Peringatan mod simulasi dan jaminan tiada rangkaian.
- Tablist 3 pilihan:
  1. `module-a-qfx`
  2. `module-b-ledger`
  3. `module-c-guardrail`
- Setiap tab mempunyai ikon SVG, tajuk, deskripsi.
- Panduan mikro 2 langkah.
- Hanya satu simulator dipaparkan pada satu masa.
- Latar glow radial emas.

#### `QfxRiskSimulator.tsx`

- Modul A: simulasi risiko webhook Pine Script → MT5.
- Input:
  - simbol `XAUUSD` atau `EURUSD`,
  - tindakan `BUY_LIMIT` / `SELL_LIMIT`,
  - baki USD,
  - peratus risiko,
  - harga masuk,
  - stop-loss,
  - toggle kegagalan skema.
- Preset: `validXau`, `validEur`, `highRiskReject`, `schemaFail`.
- Butang: Run, Reset.
- Output:
  - badge validasi dan keputusan risiko,
  - `SandboxVerdictBanner` success/danger,
  - metrik: jumlah risiko, saiz lot, jarak stop, risiko efektif, reason code.
- Accordion teknikal:
  - formula risiko dan lot,
  - spesifikasi instrumen,
  - payload JSON sintetik,
  - aliran pipeline,
  - event log.
- Semua pengiraan deterministik di klien.
- Had dasar yang disahkan dalam data:
  - risiko maksimum `2.0%`,
  - baki minimum `$100`,
  - baki maksimum `$1,000,000`,
  - latensi simulasi `14.2ms`.

#### `LedgerAuditSimulator.tsx`

- Modul B: rekonsiliasi ledger OWLFX.
- Dua preset:
  - `seeded` — data dengan percanggahan sengaja.
  - `clean` — data kawalan bersih.
- Butang: Run Audit, Reset, Copy Report.
- Output:
  - verdict banner success/danger,
  - ringkasan 4 metrik: jumlah rekod, matched, discrepancy, jumlah varians mutlak,
  - jadual desktop dan kad mobile,
  - status `PENDING`, `MATCHED`, `DISCREPANCY_FLAGGED`,
  - accordion formula + laporan JSON.
- Timestamp audit tetap: `2026-11-21T08:00:00+08:00`.
- Rekod sintetik seperti `SYN-REC-1001`, `SYN-REC-1002`.
- Salin laporan menggunakan `navigator.clipboard`.

#### `GuardrailSimulator.tsx`

- Modul C: demonstrasi guardrail input.
- Preset:
  - pertanyaan operasi bersih,
  - pola SQL injection,
  - prompt override,
  - burst rate limit,
  - input tersuai.
- Had:
  - `GUARDRAIL_MAX_REQUESTS_PER_WINDOW = 15`
  - `GUARDRAIL_BURST_SIMULATION_COUNT = 20`
  - `GUARDRAIL_MAX_INPUT_LENGTH = 240`
- Butang: Run, Trigger Burst, Reset.
- Output:
  - kod HTTP `200`, `400`, `403`, `429`,
  - verdict, kategori peraturan, preview sanitasi,
  - penjelasan EN/MS.
- Peringatan jelas bahawa ini demo UX, bukan firewall sebenar.

#### Komponen sokongan

- `SandboxAccordion.tsx`: `<details>` kolapsibel, label mono uppercase, chevron berputar, border atas spesular emas.
- `SandboxVerdictBanner.tsx`: tone `success`, `danger`, `neutral`; ikon check/cross; `role="status"` dan `aria-live="polite"`.

---

### 4.10 `src/components/security/`

#### `SecurityHero.tsx`

- Tajuk H1/H2 bergantung `compact`.
- Grid 12 kolum: copy di kiri, panel kaca di kanan.
- Panel kanan:
  - Shield SVG 120×120 dengan cincin luar `portal-ring`, garis perisai emas, ikon kunci.
  - Label aliran 4 lapisan.
  - Empat lapisan:
    1. Browser CSP
    2. Input Validation
    3. Server Isolation
    4. Database RLS
  - Setiap lapisan mempunyai titik emas berdenyut dan anak panah/tanda selesai.
- Badge operasi emerald.

#### `SecurityOverview.tsx`

- Mod `featured` atau `full`; halaman semasa menggunakan `full`.
- Bahagian:
  1. `SecurityHero`.
  2. Banner kejujuran “trust boundary”.
  3. Empat pilar keselamatan dalam grid 2 kolum.
  4. Hanya `full`:
     - Seksyen privasi dan retention.
     - Accordion “Technical Security Headers & CSP Specs”.
     - Ringkasan CSP dan tradeoff.
     - Jadual header HTTP desktop; kad bertimbun mobile.
     - Keperluan Supabase RLS dengan banner kejujuran.
     - Matriks pengesahan kawalan.
- Reka bentuk jadual seiras kajian kes: obsidian, header elevated, mono uppercase, border hairline.
- Latar glow radial emas.

---

### 4.11 `src/components/resume/`

#### `ResumeRequestModal.tsx`

- Klien.
- Dua langkah:
  1. `request`: borang nama penuh dan emel.
  2. `whatsapp`: pengesahan butiran dan handoff WhatsApp.
- Validasi klien:
  - nama wajib, minimum 2 aksara,
  - emel wajib dan sah,
  - `sanitizeSingleLineText` dan `isValidEmailAddress` daripada `lib/validation`.
- Borang tidak memanggil `/api/resume/*`.
- Langkah WhatsApp:
  - Membina mesej `prefilledMessage` dengan `{name}` dan `{email}`.
  - `buildWhatsAppUrl` menghasilkan `https://wa.me/60172135172?text=...`.
  - Pautan membuka tab baru.
  - Butang tolak “No, Return Home” menutup modal dan `router.push(`/${locale}`)`.
- Copy menyatakan penghantaran emel automatik dimatikan dan pengguna boleh terus ke WhatsApp.
- Modal menggunakan `size="md"` dan `Modal` primitif.

#### `ContactBriefLauncher.tsx`

- Butang kecil yang membuka `ResumeRequestModal`.
- Digunakan dalam halaman contact.

#### `ExecutiveBriefPreviewModal.tsx`

- Hanya alias nipis kepada `ResumeRequestModal`.
- Tidak diimport pada laluan aktif.

#### Isu penting

- Header menggunakan label `Contact Me`.
- Hero menggunakan label `Download Executive Brief`.
- Kedua-duanya membuka modal yang sama, tetapi modal tidak memuat turun PDF; ia mengarah ke WhatsApp.
- API backend wujud, tetapi **tiada pemanggil frontend** untuk `/api/resume/request`, `/api/resume/verify`, atau `/api/resume/status`.

---

### 4.12 `src/components/visuals/`

#### `NeuralBackdrop.tsx`

- SVG inline 1440×900, `preserveAspectRatio="xMidYMid slice"`.
- Rangkaian neural dengan:
  - deep edges,
  - gold edges,
  - cyan edges,
  - bridge edges,
  - micro nodes,
  - gold/cyan nodes,
  - hub rings.
- Animasi melalui kelas CSS:
  - `neural-signal` dengan `pathLength=100`,
  - `neural-node-breathe`,
  - delay classes.
- Tiada canvas, tiada suntikan `<style>`, selamat di bawah CSP nonce.
- `aria-hidden`.

#### `CosmicNetworkBg.tsx`

- Klien, canvas 2D.
- Lukisan:
  - terain neural 3D,
  - bokeh DSLR,
  - konstelasi AI 3 tier,
  - uplink sinaps menegak.
- Konfigurasi prestasi:
  - Breakpoint mobile `1024`.
  - DPR maksimum `2`.
  - Desktop: 68 node, 30×12 kolum terain, 115 titik jauh, 20 bokeh.
  - Mobile: 32 node, 18×8 kolum, 48 titik jauh, 9 bokeh.
- Menghormati `prefers-reduced-motion` dan berhenti apabila tab tidak kelihatan.
- Menggunakan `requestAnimationFrame`.
- Digunakan hanya dalam `ExecutiveHero`.

---

### 4.13 `src/components/ContactHubGrid.tsx`, `DirectContactBar.tsx`

- `ContactHubGrid.tsx`
  - Grid kad hubungan besar dengan salin emel.
  - Menggunakan `CONTACT_CHANNELS`.
  - **Tidak dipasang pada laluan aktif.**
- `DirectContactBar.tsx`
  - Bar ikon satu baris: WhatsApp, Telegram, GitHub, LinkedIn, emel salin.
  - Label `CONNECT:` / `HUBUNGI:`.
  - Tooltip dan `aria-label`.
  - Keadaan “✓ Copied!” / “✓ Disalin!” selama 2 saat.
  - Digunakan dalam `ExecutiveHero`.

---

### 4.14 `src/data/`

#### `messages/`

- `types.ts`: kontrak ketat untuk semua teks UI.
- `en.ts`, `ms.ts`: kamus lengkap.
- `index.ts`: `getMessages(locale)`.
- `parity.test.ts`:
  - Memastikan struktur kunci EN dan BM sama.
  - Tiada string kosong.
  - Tiada copy telemetri lama seperti `SYSTEMS READY`.
  - Tiada OTP mock awam dalam copy.
  - Label navigasi utama kekal Bahasa Inggeris.
  - Pariti copy sandbox.
- Bahasa Melayu menggunakan `BM` sebagai label pendek, walaupun kod locale ialah `ms`.

#### `navigation.ts`

- Item utama: `home`, `projects`, `sandbox`, `security`, `contact`.
- Label sengaja tetap Bahasa Inggeris: `Home`, `Projects`, `Sandbox`, `Security`, `Contact`.
- Href dibina dengan `buildLocalePath(locale, ...)`.
- Fungsi aktif:
  - Home aktif hanya jika path sama tepat.
  - Item lain aktif jika path sama atau bermula dengan `path/`.

#### `site-config.ts`

- `brandLockup: "HAIRUL IQWAN // I.E"`.
- `brandSubtitle: "IQWANENGINE PORTFOLIO"`.
- `buildVersion: "v4.0"`.
- `siteUrl` dibaca daripada `NEXT_PUBLIC_SITE_URL`; fallback production `https://hairuliqwan.my`; fallback preview Vercel.
- Pautan LinkedIn, GitHub, dan emel adalah pilihan; nilai tidak sah atau `#` menjadi `null`.
- Nombor WhatsApp tetap `60172135172`.
- `buildWhatsAppUrl(message)`.

#### `portfolioEvidence.ts`

- `CONTACT_CHANNELS`: GitHub, LinkedIn, emel, Telegram, TikTok, Instagram, WhatsApp.
- Profil bilingual.
- 9 projek dalam Bahasa Inggeris dan Bahasa Melayu:
  1. OWLFX Institutional Trading Ecosystem
  2. OWLFX × VT Market Partner & Clearance Desk
  3. Autonomous Database & 2-Week Compliance Auditor
  4. OWLFX AI Predictive Volatility & Macro Terminal
  5. OWLALGO Multi-Timeframe Quantitative Engine
  6. IQWANENGINE FX (QFX) Hybrid Execution Pipeline
  7. AtommotA Multi-Bot Telegram Command Center
  8. IqwanEngine Interactive AI Recruiter Terminal
  9. IE Assistant & Live Wallpaper Telemetry HUD
- Setiap projek mempunyai `category`, `title`, `status`, `liveUrl` pilihan, `images`, `metrics`, `summary`, `stack`.
- Kategori: `FINTECH & WEB`, `ALGO & QUANT`, `AI & AUTOMATION`, `DESKTOP & HUD`.

#### `projects.ts`

- 4 kajian kes terperinci, setiap satu dalam EN dan MS:
  1. `system-01-owlfx` — `SYSTEM 01` — OWLFX Enterprise & Audit Ecosystem — status `OWNER-PROVIDED`.
  2. `system-02-qfx` — `SYSTEM 02` — QFX Quantitative Execution Pipeline — status `OWNER-PROVIDED`.
  3. `system-03-atommota` — `SYSTEM 03` — AtommotA Bot Infrastructure — status `OWNER-PROVIDED`.
  4. `system-04-applied-ai` — `SYSTEM 04` — Applied AI, Products & Telemetry — status `IN-PROGRESS`.
- Setiap kajian mengandungi:
  - `challenge`: context, problem, contribution.
  - `architecture`: overview, components, diagrams, migrationPath pilihan, subprojects pilihan.
  - `controls`: summary dan items.
  - `outcomeAndEvidence`: outcome, evidenceChecklist, limitations.
- `STATUS_BADGE_VARIANTS` dan label status EN/MS.
- Notis ketelusan halaman menekankan tiada angka tidak disahkan seperti ROI, uptime, atau pengguna.
- Status `OWNER-PROVIDED` dipetakan kepada `warning` di sini, berbeza dengan `projectMeta.ts`.

#### `sandbox-mock-data.ts`

- Banner simulasi EN/MS.
- Konstanta QFX.
- Spesifikasi `XAUUSD` dan `EURUSD`.
- Input lalai dan preset.
- Rekod ledger sintetik dan rekod bersih.
- Konstanta guardrail.
- Preset guardrail.
- `getSandboxCopy(locale)` untuk semua teks simulator.

#### `security-posture.ts`

- `SecurityPostureContent` dua bahasa.
- Bahagian:
  - hero dan 4 lapisan pertahanan,
  - pilar keselamatan,
  - CSP,
  - header HTTP,
  - privasi,
  - keperluan Supabase RLS,
  - matriks pengesahan,
  - CTA.
- Notis kejujuran menegaskan sempadan antara kawalan yang disahkan dalam build dan yang masih perlu provisioning awan sebenar.
- Status `VERIFIED_IN_BUILD` dan `PENDING_LIVE_PROVISIONING`.

---

### 4.15 `src/lib/`

#### `i18n.ts`

- `DEFAULT_LOCALE = "en"`.
- `SUPPORTED_LOCALES = ["en", "ms"]`.
- Segmen terjemahan: `''`, `/projects`, `/sandbox`, `/security`, `/contact`.
- Fungsi:
  - `isSupportedLocale`
  - `normalizePathname`
  - `extractLocaleFromPathname`
  - `resolveLocaleSwitchPath`
  - `buildLocalePath`

#### `metadata.ts`

- `createLocalizedMetadata(locale, page)`.
- Metadata:
  - title dan description mengikut locale,
  - `metadataBase`,
  - ikon `/images/iqwanengine.webp`,
  - canonical,
  - `alternates.languages` untuk `en`, `ms`, `x-default`,
  - Open Graph `locale` `en_US` / `ms_MY`,
  - Twitter card `summary`,
  - robots `noindex` hanya untuk preview.
- Preview dikesan melalui `VERCEL_ENV=preview` atau URL `.vercel.app`.

#### `cn.ts`, `formatters.ts`

- `cn(...inputs)` menggabungkan kelas bukan falsy dengan ruang.
- `formatDecimal(value, fractionDigits = 2)`.
- `formatUtcPlus8Label()` memulangkan `"MY / UTC+8"`.

#### `sandbox-engine.ts`

- Enjin deterministik tanpa rangkaian.
- Modul A:
  - `buildQfxDummyPayload`
  - `evaluateQfxRiskSimulation`
  - semakan skema, risiko, saiz lot, had.
- Modul B:
  - `runLedgerReconciliation`
  - perbandingan baki, varians, status, laporan JSON.
- Modul C:
  - `evaluateGuardrailInput`
  - `simulateGuardrailBurst`
- Ujian dalam `sandbox-engine.test.ts` meliputi:
  - preset XAUUSD 1% diterima,
  - preset risiko 8% ditolak,
  - payload skema rosak ditolak,
  - determinisme,
  - ledger seeded/clean,
  - guardrail bersih, SQL injection, burst, input kosong.

#### `validation.ts`

- Had:
  - `MAX_RESUME_REQUEST_BYTES = 4096`
  - nama 2–120 aksara
  - emel maksimum 254
  - token Turnstile maksimum 2048
  - sebab webhook maksimum 500
- Penolakan kunci berbahaya: `__proto__`, `constructor`, `prototype`.
- Allowlist kunci untuk request, verify, dan webhook.
- Helper:
  - `sanitizeSingleLineText`
  - `normalizeEmailAddress`
  - `isValidEmailAddress`
  - pelbagai validator request/verify/status/webhook.
- Digunakan oleh kedua-dua klien dan server.

#### `lib/server/`

| Fail                  | Peranan                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `runtime-guard.ts`    | Menghalang modul server daripada dijalankan dalam browser                                          |
| `security-headers.ts` | CSP nonce, sanitasi origin, header global/API, semakan same-origin, JSON content type              |
| `cookies.ts`          | Pembina cookie selamat; tiada cookie tracking lalai                                                |
| `data-retention.ts`   | Dasar retention: 30 hari selepas dihantar, 7 hari selepas tamat tempoh, had operasi 90 hari        |
| `email-provider.ts`   | Adapter e-mel transaksional dan admin alert; mod `mock` atau `configured`                          |
| `logger.ts`           | Log keselamatan dibersihkan; redaksi emel, IP, token, OTP                                          |
| `rate-limit.ts`       | Had kadar sliding window; pengecam klien HMAC diminimumkan; Redis jika dikonfigurasi               |
| `resume-requests.ts`  | Mesin keadaan Executive Brief, simpanan memori/outbox, idempotency, retry, SLA, webhook, retention |
| `resume-storage.ts`   | Ambil PDF daripada storan peribadi Supabase; fallback PDF sintetik dalam mock                      |
| `secrets.ts`          | Audit env `NEXT_PUBLIC_*`, allowlist, amaran rahsia lemah                                          |
| `verification.ts`     | OTP 6 digit, ID permintaan, token status, HMAC, TTL, tandatangan webhook, Turnstile                |

Butiran aliran server yang disahkan:

- Status permintaan:
  - `PENDING_VERIFICATION`
  - `VERIFIED`
  - `QUEUED`
  - `SENT`
  - `FAILED_RETRYABLE`
  - `MANUAL_FOLLOW_UP`
  - `EXPIRED`
- Mod kerja:
  - `configured` hanya jika Supabase, e-mel, storan PDF, dan secret pengesahan tersedia.
  - Selain itu `mock`.
- TTL:
  - OTP `15 minit`.
  - Token status `48 jam`.
  - SLA penghantaran `24 jam`.
- Had:
  - maksimum 5 cubaan pengesahan,
  - maksimum 3 hantaran semula,
  - maksimum 3 cubaan penghantaran,
  - tetingkap deduplikasi 24 jam.
- Rate limit:
  - request per klien: 6 / 15 minit,
  - request per emel: 3 / 15 minit,
  - verify per klien: 10 / 15 minit,
  - verify per request ID: 8 / 15 minit,
  - status per klien: 20 / 15 minit,
  - webhook per klien: 30 / 15 minit.
- OTP dan token tidak disimpan sebagai plaintext; hanya hash HMAC.
- Log tidak menyimpan IP mentah, emel, token, OTP, atau kandungan PDF.
- PDF Executive Brief tidak berada dalam `public/`.

---

### 4.16 `src/types/`

- `project.ts`
  - `SupportedLocale`
  - status bukti, `CaseStudy`, `CaseStudyDiagram`, komponen, migrasi, subprojek, label seksyen.
- `resume-request.ts`
  - status aliran, mod penghantaran, outbox, rekod permintaan, payload API, response API, webhook provider.
- `sandbox.ts`
  - jenis modul A/B/C, input, output, event log, laporan, guardrail.

---

## 5. Konteks Design dan UI/UX

### 5.1 Sistem Warna

Disahkan daripada `src/app/globals.css`:

| Token                  | Nilai                   | Kegunaan                              |
| ---------------------- | ----------------------- | ------------------------------------- |
| `--bg-obsidian`        | `#070b14`               | Latar utama                           |
| `--bg-surface`         | `#0b1220`               | Permukaan panel/kad                   |
| `--bg-elevated`        | `#111a2c`               | Permukaan lebih tinggi, header jadual |
| `--border-hairline`    | `#1b2638`               | Border halus                          |
| `--border-active`      | `#2c3b55`               | Border aktif/interaktif               |
| `--text-primary`       | `#f1f5f9`               | Teks utama                            |
| `--text-secondary`     | `#a9b7cc`               | Teks sekunder                         |
| `--text-muted`         | `#7d8da4`               | Label, metadata, teks malap           |
| `--accent-gold`        | `#e5b94c`               | Aksen utama emas                      |
| `--accent-gold-strong` | `#d4af37`               | Emas hover/tegas                      |
| `--accent-gold-dim`    | `rgb(229 185 76 / 14%)` | Latar emas lut cahaya                 |
| `--accent-cyan`        | `#38bdf8`               | Aksen interaktif cyan                 |
| `--accent-cyan-dim`    | `rgb(56 189 248 / 12%)` | Latar cyan lut cahaya                 |
| `--status-operational` | `#10b981`               | Berjaya / operasi                     |
| `--status-warning`     | `#f59e0b`               | Amaran                                |
| `--status-blocked`     | `#f43f5e`               | Disekat / gagal                       |
| `--status-*-dim`       | 12% opasiti             | Latar status                          |
| `--focus-ring`         | `#38bdf8`               | Fokus papan kekunci                   |
| `--overlay`            | `rgb(3 7 18 / 78%)`     | Overlay modal                         |

Warna tambahan yang digunakan secara langsung dalam kelas:

- Cyan Tailwind `sky-400/300`, emerald `emerald-400/500`, amber `amber-400`, rose, blue untuk ikon LinkedIn.
- Border putih lut cahaya (`white/10`, `white/15`), latar slate lut cahaya (`slate-900/55`, `slate-950/60`).
- `glass-panel`: latar `rgb(15 23 42 / 55%)`, `backdrop-filter: blur(12px)`, border putih 10%, bayang `0 8px 32px rgba(0,0,0,0.45)`.

**Nota:** `index.html` menggunakan palet berasingan (`#09090B`, `#111114`, `#D4AF37`, `#F5DE8B`, `#8A6A14`, aksen ungu). Jangan campurkan token ini dengan aplikasi Next.js tanpa keputusan reka bentuk yang jelas.

### 5.2 Tipografi

- Sans: `Inter` dengan pemberat 400, 500, 600, 700.
- Mono: `JetBrains Mono` dengan pemberat 400, 500, 600.
- Mono digunakan secara meluas untuk:
  - eyebrow dan label seksyen,
  - badge status,
  - butang,
  - metrik,
  - jadual,
  - kod dan JSON,
  - label lapisan keselamatan,
  - metadata dan footer.
- Tajuk utama:
  - H1 hero: `text-2xl sm:text-4xl lg:text-5xl`, `tracking-tight`, `leading-[1.08]` pada desktop.
  - Tajuk seksyen: `text-2xl sm:text-3xl`.
  - Tajuk kad: `text-base` hingga `text-lg`.
- Teks badan: `text-sm` atau `text-base`, `leading-relaxed`, warna sekunder.
- Label mikro: `text-[10px]` atau `text-[11px]`, `tracking-[0.12em]` hingga `[0.18em]`, uppercase.
- Nombor dan kewangan menggunakan `tabular-nums`.

### 5.3 Radius dan Jarak

- `--radius-sm: 0.25rem`
- `--radius-md: 0.375rem`
- `--radius-lg: 0.5rem`
- Kad dan panel besar menggunakan `rounded-xl` atau `rounded-2xl`.
- Butang, badge, input, jadual menggunakan `rounded-[var(--radius-sm)]`.
- Elemen pill menggunakan `rounded-full`.
- Seksyen:
  - compact: `py-8 sm:py-12`
  - default: `py-10 sm:py-16`
  - spacious: `py-10 sm:py-16 lg:py-20`
- Container:
  - narrow `max-w-4xl`
  - default `max-w-6xl`
  - wide `max-w-7xl`

### 5.4 Susun Atur dan Hierarki

- Header sticky di atas.
- Main content dengan `relative z-10`.
- Latar neural SVG tetap di `z-0`.
- Footer di bawah dengan garis spesular emas.
- Hampir semua halaman bermula dengan glow radial emas di bahagian atas tengah, kemudian header teks, kemudian panel/kad.
- Struktur visual berulang:
  1. Eyebrow monospace emas.
  2. Tajuk besar.
  3. Deskripsi sekunder.
  4. Panel/kad dengan border hairline.
  5. CTA emas atau pautan teks dengan anak panah.
- Halaman utama:
  - Hero 7/5 split.
  - Showcase 2×2.
  - Portal 3 kolum.
- Halaman projek:
  - Hero 6/6 split bersama topologi SVG.
  - Indeks 2×2.
  - Kajian kes penuh di bawah apabila dipilih.
- Halaman sandbox:
  - Banner visual.
  - Tab 3 kolum.
  - Panduan 2 langkah.
  - Panel simulator.
- Halaman keselamatan:
  - Hero 6/6 split.
  - Pilar 2 kolum.
  - Accordion spesifikasi.
- Halaman hubungan:
  - Dua panel besar 2 kolum.

### 5.5 Corak Komponen Berulang

Disahkan dalam kod:

- **Panel kaca**: `glass-panel rounded-xl`, border white/10, blur 12px.
- **Garis spesular emas**: elemen `absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent`.
- **Bar aksen kiri**: `absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75`.
- **Berlian emas**: `h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]`.
- **Titik status**: bulatan 1.5px/2px dengan warna status.
- **Kad hover**: `hover:-translate-y-0.5` atau `hover:-translate-y-1`, border emas, bayang gelap.
- **Imej kad**: `aspect-video`, `object-cover object-top`, hover scale 1.04, scrim gelap.
- **Badge status**: `TelemetryBadge` dengan indikator bentuk berbeza.
- **Jadual teknikal**: desktop `<table>` dengan header elevated; mobile bertukar kepada senarai kad.
- **Accordion**: `<details>` dengan chevron berputar.
- **Verdict sandbox**: banner success/danger/neutral dengan bar kiri dan ikon.
- **Label bernombor**: `01`, `02`, `03` dalam monospace emas.
- **Pautan anak panah**: `→` atau `↗` yang bergerak pada hover.
- **Input**: latar surface, border active, fokus emas, saiz minimum 44px.

### 5.6 Animasi dan Interaksi

Disahkan:

- CSS:
  - garis isyarat neural bergerak,
  - node bernadi,
  - garis pipeline bergerak,
  - cincin portal berputar,
  - perisai keselamatan berdenyut,
  - titik langkah keselamatan berdenyut,
  - drawer mobile masuk dari kanan,
  - backdrop pudar,
  - keputusan sandbox masuk dengan skala halus,
  - reset sandbox berkelip,
  - sirkuit sandbox beraliran,
  - core sandbox berdenyut.
- Canvas `CosmicNetworkBg`:
  - animasi 3D, bokeh, konstelasi, uplink,
  - dioptimumkan untuk mobile,
  - berhenti apabila tab tersembunyi,
  - melukis bingkai statik apabila reduced motion.
- Interaksi UI:
  - modal focus trap dan Escape,
  - drawer mobile,
  - lightbox gambar (komponen tidak aktif),
  - salin emel,
  - salin laporan JSON,
  - tab simulator,
  - hash deep link projek,
  - smooth scroll ke atas,
  - carian/pilihan bahasa.

### 5.7 Responsif

Disahkan daripada kelas Tailwind:

- Mobile first.
- Navigasi desktop muncul pada `lg` (`1024px`).
- Drawer mobile bawah `lg`.
- Hero berpecah kepada 12 kolum pada `lg`; mobile bertimbun.
- Grid projek:
  - 1 kolum mobile,
  - 2 kolum `md`,
  - 3 kolum `lg` untuk grid bukti (jika digunakan).
- Grid pilar keselamatan: 2 kolum `md`.
- Footer: 1 kolum mobile, 12 kolum `md`.
- Saiz sentuh minimum 44px digunakan pada butang menu, tab, bahasa, input, dan modal.
- `overflow-x-hidden` pada body.
- `index.html` menggunakan media query `max-width: 600px` untuk mengurangkan blur dan menyembunyikan satu blob aurora.

### 5.8 Kebolehcapaian

Disahkan:

- Skip link ke `#main-content`.
- `focus-visible` outline 2px cyan dengan offset.
- `aria-label`, `aria-current`, `aria-expanded`, `aria-controls`, `aria-modal`, `aria-labelledby`, `aria-describedby`.
- Modal: focus trap, Escape, restore focus, kunci scroll.
- Drawer: `role="dialog"`, Escape, fokus butang tutup.
- `aria-live="polite"` pada verdict sandbox dan maklum balas reset.
- `prefers-reduced-motion` mematikan animasi.
- Kontras warna tidak diukur secara automatik; perlu disemak secara visual dan alat audit.

### 5.9 Apa yang Disahkan vs Perlu Disemak

**Disahkan daripada kod:**

- Semua token warna, font, radius, dan kelas CSS.
- Semua varian butang, badge, panel, dan kad.
- Semua laluan halaman dan API.
- Penggunaan komponen pada setiap laluan.
- Animasi dan breakpoint.
- Kehadiran aset dalam `public/`.
- Peraturan CSP, header, rate limit, dan aliran server.
- Ujian yang wujud dan skopnya.

**Perlu disemak / belum dapat disahkan:**

- Paparan sebenar pada peranti dan pelayar sebenar.
- Nisbah kontras WCAG sebenar.
- Kualiti visual dan kandungan setiap tangkapan skrin.
- Prestasi sebenar `CosmicNetworkBg` pada peranti rendah.
- Kandungan `.env.example` kerana akses alat dihadkan.
- Pengesahan deployment Vercel dan GitHub Pages secara langsung.
- Sama ada API Executive Brief benar-benar digunakan dalam persekitaran produksi semasa.
- Kandungan PDF Executive Brief; tiada PDF awam dalam repo.
- Tiada manifest PWA, tiada service worker, tiada `og-image` khusus yang disahkan.
- Tiada ujian visual, ujian komponen, atau ujian E2E.
- Dua peta varian status `OWNER-PROVIDED` tidak konsisten.
- Beberapa komponen wujud tetapi tidak dipasang pada laluan aktif.
- README menerangkan aliran e-mel/API yang tidak sepadan dengan modal WhatsApp semasa.

### 5.10 Benih Prompt Reka Bentuk yang Tepat

Gunakan elemen yang disahkan sahaja:

```text
Portfolio kejuruteraan dark-mode bergaya command-center / telemetry dashboard.
Latar obsidian navy #070b14, permukaan #0b1220, elevated #111a2c.
Aksen utama brushed gold #e5b94c dan gold-strong #d4af37.
Aksen interaktif ice cyan #38bdf8; status emerald #10b981, amber #f59e0b, rose #f43f5e.
Tipografi Inter untuk kandungan dan JetBrains Mono untuk label telemetri, kod, badge, butang.
Panel glassmorphism dengan blur 12px, border hairline #1b2638, garis spesular emas 1px di atas.
Grid blueprint dan grid titik halus; topologi SVG; garis isyarat emas dan cyan yang bergerak perlahan.
Label monospace uppercase dengan letter-spacing luas; penomboran 01 // ...; badge telemetri.
Kad hover naik sedikit, border emas, imej aspect-video dengan scrim gelap.
Navigasi sticky dengan header gelap lut cahaya; drawer kanan untuk mobile.
Animasi halus dan terkawal; hormati prefers-reduced-motion.
Tiada mod cerah; tiada gaya SaaS generik; kekalkan kesan kejuruteraan yang tepat dan profesional.
```

---

## 6. Nota dan Batasan untuk AI Seterusnya

### 6.1 Perkara Paling Penting: Kod vs README

- README menyatakan Executive Brief menggunakan aliran e-mel, pengesahan OTP, dan status melalui API.
- Kod benar-benar menyediakan API tersebut di `src/app/api/resume/*`.
- Tetapi `ResumeRequestModal` semasa **tidak memanggil API**. Ia:
  1. mengumpul nama dan emel,
  2. mengesahkan di klien,
  3. memaparkan langkah persetujuan WhatsApp,
  4. membuka `https://wa.me/60172135172` dengan mesej yang telah diisi.
- Jangan menganggap UI semasa sudah mempunyai skrin OTP, semakan status, atau muat turun PDF.
- Jika mereka bentuk semula modal, jangan memecahkan aliran WhatsApp sedia ada; jika ingin menyambung API, perlu kerja integrasi frontend yang baharu.

### 6.2 Komponen yang Wujud Tetapi Tidak Aktif

Berdasarkan carian import:

- `CapabilitySummary.tsx`
- `SystemTopology.tsx`
- `ContactHubGrid.tsx`
- `ExecutiveBriefPreviewModal.tsx`
- `ProjectCard.tsx` (hanya digunakan oleh `CaseStudySection` mod `featured`, yang tidak dipasang)
- `ProjectEvidenceGrid.tsx`
- `CaseStudySection` mod `featured` dan `full` (hanya `CaseStudyArticle` digunakan)

Jika reka bentuk baharu hendak menggunakan komponen ini, sahkan dahulu sama ada ia sepatutnya dihidupkan pada halaman tertentu. Jangan anggap ia sebahagian daripada paparan semasa.

### 6.3 Peta Status Tidak Konsisten

- `src/data/projects.ts`:
  - `STATUS_BADGE_VARIANTS["OWNER-PROVIDED"] = "warning"`
- `src/components/projects/projectMeta.ts`:
  - `CLEAN_STATUS_VARIANTS["OWNER-PROVIDED"] = "gold"`

`ProjectsExplorer` menggunakan `CLEAN_STATUS_VARIANTS`, jadi status `OWNER-PROVIDED` kelihatan emas dalam paparan semasa. Mana-mana reka bentuk baharu perlu memilih satu konvensyen dan menyelaraskan kedua-dua fail.

### 6.4 Jangan Rosakkan CSP dan Nonce

- Jangan tambah `<script>` inline dalam komponen React.
- Jangan suntik `<style>` secara runtime.
- Kekalkan `await headers()` dalam layout supaya Next.js boleh menyematkan nonce pada skrip hidrasi.
- Jangan longgarkan CSP dengan `unsafe-inline` atau wildcard origin tanpa keputusan keselamatan.
- `src/proxy.ts` ialah lapisan keselamatan penting; perubahan pada `next.config.ts` atau `security-headers.ts` boleh menjejaskan semua halaman.
- `globals.css` menggunakan kelas CSS untuk animasi supaya serasi dengan CSP.
- Imej dan media hendaklah daripada `self`, `data:`, atau `blob:` kecuali origin ditambah secara sedar.

### 6.5 Kekalkan Pariti Dwibahasa

- Semua kunci dalam `types.ts` mesti wujud dalam `en.ts` dan `ms.ts`.
- Ujian `parity.test.ts` akan gagal jika struktur tidak sama atau ada string kosong.
- Label navigasi utama sengaja kekal Bahasa Inggeris; jangan terjemahkan tanpa keputusan pemilik.
- Teks baharu dalam komponen mesti ditambah pada kedua-dua kamus dan jenis.
- Beberapa teks dalam halaman contact dan error ditulis terus dalam kod; jika menambah teks baharu, elakkan menambah lagi campuran hardcoded yang sukar diselenggara.

### 6.6 Kekalkan Kontrak API dan Keselamatan Server

- Jangan pindahkan logik server ke komponen klien.
- Jangan import `src/lib/server/*` dalam komponen klien.
- Jangan letak rahsia dalam pemboleh ubah `NEXT_PUBLIC_*`.
- Kekalkan semakan origin, `Content-Type`, had saiz, rate limit, HMAC, dan validasi skema.
- Nama laluan `/api/resume/*` merujuk “resume” walaupun produk memanggilnya “Executive Brief”; jangan tukar nama tanpa migrasi kontrak.
- `resume-requests.ts` menggunakan simpanan memori dalam mod mock. Ini bukan pangkalan data produksi.
- PDF Executive Brief tidak boleh diletakkan dalam `public/`.

### 6.7 Aset dan Laluan Fail

- Nama fail dalam `public/project/` mengandungi ruang. Kekalkan `encodeURI()` atau gunakan laluan yang di-encode dengan betul.
- Jangan ubah nama fail tanpa mengemas kini:
  - `portfolioEvidence.ts`
  - `projectMeta.ts`
  - `getProfileMedia`
  - sebarang rujukan imej lain.
- `src/components/projects/ProjectEvidenceGrid.tsx` menggunakan `project.images` secara langsung.
- `public/icons/` kosong; jangan andaikan ikon wujud di situ.
- Tiada `next/image` digunakan untuk imej projek; komponen menggunakan `<img>` dengan `eslint-disable`. Jika menukar kepada `next/image`, semak CSP, konfigurasi imej, dan laluan dengan ruang.

### 6.8 Kekalkan Makna Kandungan dan Sempadan Kejujuran

- Halaman projek dan keselamatan menekankan status bukti, had, dan tiada dakwaan tidak disahkan.
- Jangan tambah metrik, jumlah pengguna, ROI, uptime, latensi, atau logo pelanggan tanpa sumber yang disahkan.
- Kekalkan notis `SIMULATION`, `OWNER-PROVIDED`, `IN-PROGRESS`, `NEEDS-VERIFICATION`, dan had privasi.
- Jangan jadikan simulator kelihatan seperti sistem produksi sebenar.
- Jangan ubah status projek atau status keselamatan tanpa bukti.

### 6.9 Kekalkan Kebolehcapaian dan Responsif

- Kekalkan saiz sentuh minimum 44px.
- Kekalkan skip link, focus ring, `aria-*`, focus trap modal, dan pengendalian Escape.
- Kekalkan `prefers-reduced-motion`.
- Jangan buang `overflow-x-hidden` atau `scroll-mt` pada anchor tanpa semakan.
- Mod hover tidak boleh menjadi satu-satunya cara untuk memahami kandungan.

### 6.10 Perkara yang Perlu Disemak Sebelum Reka Bentuk Baharu

1. Tentukan sama ada halaman utama sepatutnya menambah `CapabilitySummary` dan `SystemTopology` atau kekal dengan `SystemsShowcase` + `PortalCards`.
2. Tentukan sama ada `/projects` deberi `ProjectEvidenceGrid` atau kekal dengan 4 kajian kes sahaja.
3. Selaraskan aliran Executive Brief: WhatsApp handoff, API e-mel, atau kedua-duanya.
4. Selaraskan label CTA `Download Executive Brief` dengan tingkah laku sebenar.
5. Selaraskan peta status `OWNER-PROVIDED`.
6. Semak kandungan `.env.example` dan dokumentasi deployment.
7. Jalankan `npm run lint`, `npm run type-check`, `npm run test`, dan `npm run build` dalam persekitaran yang betul sebelum menganggap perubahan selamat.
8. Semak paparan sebenar pada saiz mobile, tablet, dan desktop; ujian visual belum wujud.

---

## Penutup Ringkas untuk AI Seterusnya

Projek ini ialah portfolio Next.js 16 yang matang dari segi struktur, dengan sistem reka bentuk gelap yang konsisten, dwibahasa, berorientasikan telemetri, dan banyak visual SVG/canvas tersuai. Kekuatan utamanya ialah:

- token warna dan tipografi yang jelas,
- komponen UI primitif yang konsisten,
- corak panel kaca dan garis spesular emas yang berulang,
- simulator deterministik yang kaya dengan maklum balas visual,
- lapisan keselamatan server yang serius.

Risiko utama untuk kerja reka bentuk seterusnya ialah:

- percanggahan README vs UI untuk Executive Brief,
- komponen tidak aktif yang boleh disalah anggap sebagai sebahagian paparan,
- peta status yang tidak selaras,
- keperluan ketat CSP/nonce,
- kandungan yang mesti kekal jujur dan tidak dibesar-besarkan.

Gunakan dokumen ini bersama kod sebenar; jangan reka warna, nama fail, fungsi, atau aliran yang tidak disahkan.
