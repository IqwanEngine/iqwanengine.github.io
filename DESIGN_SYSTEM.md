# IQStratex Portfolio — Design System & Technical Handoff (`DESIGN_SYSTEM.md`)

**Target Property:** `hairuliqwan.iqstratex.com` — Hairul Iqwan, Founder & Systems Architect @ IQStratex  
**Stack:** React 19 (TypeScript) · Tailwind CSS v4 (`@tailwindcss/vite`) · Framer Motion (`motion/react` v12) · Lucide React · Vite 8

---

## 1. Design Philosophy & Visual Identity

This interface fuses two enterprise design languages into a single coherent system:

1. **SentinelOne-Inspired Enterprise Shell (Visual Authority):**
   - Deep obsidian canvas (`#05050A`) paired with layered translucent dark violet-slate surfaces (`#0B0A16` / `.glass-surface`).
   - Restrained ambient radial bokeh glows in deep violet (`#6D28D9`) and electric cyan (`#06B6D4`) rendered via lightweight CSS `radial-gradient(...)` layers rather than expensive Gaussian blur filters.
   - Authoritative geometric headlines (`Plus Jakarta Sans` ExtraBold with tight `-0.03em` tracking and violet-to-cyan gradient spans on focal terms), floating dark control surfaces, and numbered editorial section markers (`01 //`, `02 //`, `03 //`, `04 //`).

2. **Fingerprint-Inspired Technical Soul (Developer Precision):**
   - Subtle `24px × 24px` coordinate dot-grid backdrop (`.bg-dot-grid`), `JetBrains Mono` data labels, tabular numerals (`tabular-nums`), and terminal syntax cues (`/>`, `//`, `GET`/`POST` endpoints).
   - **Zero Stock Photography Rule:** Every visual slot is a coded dark-UI control surface, interactive sandbox terminal, inline SVG sparkline/topology diagram, or structured telemetry matrix.
   - **Zero-Pill Metadata Discipline:** Static metadata (stack strips, tier tags, timestamps, node specs) is rendered as unboxed inline typography separated by `•` or `/` rather than boxed pill badges. Interactive controls (`<button role="tab">`, role toggles, CTAs) remain crisp segmented or bordered buttons.
   - **Zero-Latency Content Availability:** Below-the-fold sections render immediately at `opacity: 1` without `whileInView` opacity-0 scroll traps, keeping anchor navigation (`#capabilities`, `#systems`, `#ecosystem`, `#stack`) instant and deterministic.

---

## 2. Exact Color Palette & Design Tokens (Hex / RGBA / Tailwind Classes)

### A. Background & Layered Surface Tokens

| Role                                          | Hex / RGBA Value                                                                  | Tailwind / CSS Usage                                                                                                                                    |
| :-------------------------------------------- | :-------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Root Obsidian Canvas**                      | `#05050A`                                                                         | `bg-[#05050A]` (`html`, `body`, `App.tsx`, RBAC segmented track)                                                                                        |
| **Sticky Glass Navbar**                       | `rgba(5, 5, 10, 0.80)`                                                            | `bg-[#05050A]/80 backdrop-blur-xl`                                                                                                                      |
| **Deep Terminal Log Well**                    | `#040409` / `#05050B`                                                             | `bg-[#040409]` (Quant logs), `bg-[#05050B]` (Sparkline/Progress wells), `bg-[#05050B]/95` (Sandbox JSON viewer)                                         |
| **Nested Micro-Diagram Surface**              | `#06050D` / `#06050E`                                                             | `bg-[#06050D]/95` (Quant card), `bg-[#06050E]/90` (Capability micro-diagrams, modal inputs & CV cards)                                                  |
| **Window Chrome & Sub-Headers**               | `#070610` / `#070611` / `#080712` / `#080713`                                     | `bg-[#080712]/90` (Sandbox header), `bg-[#080713]` (Modal headers/footers), `bg-[#070611]/95` (CRM/AI preview frames)                                   |
| **Primary Card Surface**                      | `#0B0A16` / `#0B0A18`                                                             | `bg-[#0B0A16]` (Telemetry strip, filter bars, inactive topology nodes, modals), `bg-[#0B0A18]` (Preview top bars)                                       |
| **Glass Surface Gradient (`.glass-surface`)** | `linear-gradient(180deg, rgba(16, 15, 31, 0.82) 0%, rgba(11, 10, 22, 0.92) 100%)` | Custom class `.glass-surface` in `src/index.css`                                                                                                        |
| **Active / Selected Interactive Surface**     | `#12132A` / `#16132C` / `#17142C` / `#191632`                                     | `bg-[#17142C]` (Active sandbox tab), `bg-[#191632]` (Active section filter tabs), `bg-[#16132C]` (Active Hub node), `bg-[#12132A]` (Active Branch node) |
| **Pipeline Active Stage Surface**             | `#101325` (current) / `#0D0B1D` (completed)                                       | `bg-[#101325]`, `bg-[#0D0B1D]` (`FeaturedSystemsSection.tsx`)                                                                                           |
| **Contact CTA Gradient Surface**              | `#120F26` → `#0B0A16` → `#08131E`                                                 | `bg-gradient-to-br from-[#120F26] via-[#0B0A16] to-[#08131E]`                                                                                           |

### B. Brand & Functional Accent Tokens

| Role                                      | Hex / RGBA Value                  | Tailwind / CSS Usage                                                                                                                                                                |
| :---------------------------------------- | :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Primary Deep Violet**                   | `#6D28D9` / `#5B21B6`             | `.btn-glow` start/mid stops, `selection:bg-[#6D28D9]/40`, `bg-[#6D28D9]/40` (Active CRM role), `from-[#6D28D9]/35` (Brand mark)                                                     |
| **Violet Highlight Scale**                | `#8B5CF6` / `#A78BFA` / `#C4B5FD` | SVG stroke `#8B5CF6`, Hero gradient `from-[#A78BFA] via-[#818CF8] to-[#22D3EE]` & `from-[#C4B5FD] to-[#06B6D4]`, `text-violet-300`, `text-violet-400`                               |
| **Secondary Electric Cyan**               | `#06B6D4` / `#0891B2` / `#22D3EE` | `.btn-glow` end stop `#0891B2`, section markers `text-[#06B6D4]`, focus rings `focus-visible:ring-[#06B6D4]`, active SVG dots `#22D3EE`, JSON strings `text-cyan-300`               |
| **Semantic: Nominal / Verified / Online** | Emerald (`#34D399` / `#10B981`)   | `bg-emerald-400` (status dots), `text-emerald-400` (`VERIFIED / 200 OK`, `FILLED`, `4 NODES ONLINE`, JSON booleans), `bg-emerald-500/10 border-emerald-500/30` (Modal confirmation) |
| **Semantic: Running / Numeric / Review**  | Amber (`#FCD34D`)                 | `text-amber-300` (`EXECUTING...`, JSON numbers, CRM `Review` state)                                                                                                                 |
| **Semantic: Validation Error**            | Rose (`#FB7185`)                  | `text-rose-400` (`ConsultationModal` field errors with `role="alert"`)                                                                                                              |

### C. Text Hierarchy Tokens

| Level                          | Hex / Tailwind Class                | Usage                                                         |
| :----------------------------- | :---------------------------------- | :------------------------------------------------------------ |
| **Base Document Ink**          | `#F4F4F8`                           | `text-[#F4F4F8]` (`html`, `body`, `App.tsx`)                  |
| **Primary Headings & Metrics** | `#FFFFFF` (`text-white`)            | H1, H2, H3, KPI numbers, active tab labels, primary CTA text  |
| **Primary Body & List Copy**   | `text-slate-200` / `text-slate-300` | Subheadlines, card descriptions, nav links, terminal metadata |
| **Muted Metadata & Captions**  | `text-slate-400` / `text-slate-500` | Section sub-labels, table headers, stack specs, dividers      |
| **Recessed Code Chrome**       | `text-slate-600`                    | JSON line numbers, log timestamps, subtle slashes             |

### D. Border & Divider Tokens

| Usage                               | Exact Value / Tailwind Class                                                                                                               |
| :---------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| **Standard Hairline Card Border**   | `1px solid rgba(255, 255, 255, 0.08)` (`.glass-surface`, `border-white/[0.08]`)                                                            |
| **Section & Internal Row Dividers** | `border-white/[0.06]`, `border-white/[0.07]`, `divide-white/[0.08]`, `divide-white/[0.06]`, `divide-white/[0.04]`                          |
| **Secondary Interactive Borders**   | `border-white/[0.09]`, `border-white/[0.12]`, `border-white/[0.14]`, `border-white/[0.16]`                                                 |
| **Glass Card Hover Border**         | `rgba(139, 92, 246, 0.38)` (`.glass-surface-hover:hover`)                                                                                  |
| **Active Tab / Node Borders**       | `border-violet-500/35`, `border-violet-500/40`, `border-violet-400/70`, `border-cyan-400/60`, `border-cyan-400/65`, `border-violet-500/25` |

### E. Ambient Radial Glow & CTA Gradient Formulas

- **Primary Button (`.btn-glow`):**
  ```css
  background: linear-gradient(135deg, #6d28d9 0%, #5b21b6 55%, #0891b2 100%);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.14) inset,
    0 8px 28px -8px rgba(109, 40, 217, 0.65),
    0 4px 18px -6px rgba(6, 182, 212, 0.35);
  ```
- **Global Fixed Ambient Bokeh (`App.tsx`):**
  ```css
  background:
    radial-gradient(
      640px circle at 28% -4%,
      rgba(109, 40, 217, 0.19),
      transparent 70%
    ),
    radial-gradient(
      560px circle at 92% 28%,
      rgba(6, 182, 212, 0.13),
      transparent 70%
    ),
    radial-gradient(
      580px circle at 16% 96%,
      rgba(109, 40, 217, 0.13),
      transparent 72%
    );
  ```
- **Capability Card Hover Corner Glow (`CapabilitiesSection.tsx`):**
  - Violet cards: `radial-gradient(320px circle at 96% 4%, rgba(109, 40, 217, 0.18), transparent 70%)`
  - Cyan card: `radial-gradient(320px circle at 96% 4%, rgba(6, 182, 212, 0.14), transparent 70%)`
- **Contact CTA Container Bokeh (`ContactFooter.tsx`):**
  ```css
  background:
    radial-gradient(
      420px circle at 8% 0%,
      rgba(109, 40, 217, 0.28),
      transparent 68%
    ),
    radial-gradient(
      420px circle at 94% 100%,
      rgba(6, 182, 212, 0.22),
      transparent 68%
    );
  ```

---

## 3. Typography & Spacing System

### A. Font Families & Weights (`index.html` & `src/index.css`)

Configured in Tailwind v4 `@theme`:

- **Display & UI Sans (`--font-sans`):** `"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif` — loaded weights: `400, 500, 600, 700, 800`.
- **Technical & Telemetry Mono (`--font-mono`):** `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — loaded weights: `400, 500, 600`.
- **Tabular Figures:** Applied via `tabular-nums` on every latency indicator, record counter, table, pipeline stage timer, and proof metric.

### B. Typographic Scale & Hierarchy

| Element                    | Classes                                                                                                               | Notes                                                                  |
| :------------------------- | :-------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **Hero H1**                | `text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white [text-wrap:balance]` | Optical balance prevents single-word orphans                           |
| **Section H2**             | `text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]`                                        | Used across Sections `01`–`04` and Contact CTA                         |
| **Card / System H3**       | `text-xl sm:text-2xl` or `text-2xl sm:text-[26px] font-bold tracking-tight text-white`                                | Case study & capability titles                                         |
| **Hero Subheadline**       | `text-base sm:text-[17px] leading-relaxed text-slate-300 tracking-[0.005em] max-w-xl`                                 | Slight positive tracking for dark-mode legibility                      |
| **Body Copy**              | `text-sm sm:text-[15px] leading-relaxed text-slate-300`                                                               | Standard prose inside cards & modals                                   |
| **Section Index Eyebrow**  | `font-mono text-xs sm:text-[13px] tracking-wider text-[#06B6D4]`                                                      | Format: `01 // CORE ENGINEERING CAPABILITIES`                          |
| **Monospace Micro-Labels** | `font-mono text-[10px]` to `text-[12px]`                                                                              | Terminal headers, KPI labels, JSON output (`leading-6`), table headers |
| **Proof KPI Figures**      | `font-mono text-2xl sm:text-[28px] font-semibold tracking-tight text-white tabular-nums`                              | `4,000+`, `< 50ms`, `3 Pillars`, `100%`                                |

### C. Container, Layout & Spacing Rules

- **Max Content Container:** `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` (`1280px` max width on `1440px` desktop baseline).
- **Sticky Navbar Height:** `h-16` (`64px`), with global `scroll-padding-top: 5.5rem` (`88px`) on `html` so hash links land cleanly below the sticky bar.
- **Section Vertical Rhythm:**
  - Hero: `pt-8 pb-12 lg:pt-12 lg:pb-16`
  - Standard Sections (`01`–`04`): `py-16 lg:py-24 border-t border-white/[0.06]`
  - Footer: `pt-8 pb-12 border-t border-white/[0.06]`
- **Card Padding & Radius Scale:**
  - Outer cards: `rounded-2xl` (`16px`) with `p-6 sm:p-7` or `p-6 sm:p-8` (Contact CTA: `p-8 sm:p-12`).
  - Nested dark wells / preview frames: `rounded-xl` (`12px`) with `p-3.5` to `p-5`.
  - Controls / inputs / buttons: `rounded-lg` (`8px`) with `px-4 py-2` to `px-5 py-3`, `whitespace-nowrap shrink-0`.

---

## 4. Surface Styling, Borders & Visual Effects

### A. Glassmorphism Formula (`src/index.css`)

```css
.glass-surface {
  background: linear-gradient(
    180deg,
    rgba(16, 15, 31, 0.82) 0%,
    rgba(11, 10, 22, 0.92) 100%
  );
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-surface-hover:hover {
  border-color: rgba(139, 92, 246, 0.38);
  box-shadow:
    0 0 36px -12px rgba(109, 40, 217, 0.32),
    0 0 24px -14px rgba(6, 182, 212, 0.25);
}
```

- **Top Luminous Hairline (Sandbox Window):** `h-px bg-gradient-to-r from-transparent via-[#6D28D9]/70 to-[#06B6D4]/70` pinned to `inset-x-0 top-0`.
- **Elevation Discipline:** Single elevation tier per viewport; nested telemetry panels use darker solid/translucent obsidian fills (`#05050B`, `#06050E`) + hairline `border-white/[0.06]` rather than stacked drop shadows.

### B. Coordinate Grid Patterns (`src/index.css`)

```css
.bg-dot-grid {
  background-image: radial-gradient(
    rgba(255, 255, 255, 0.08) 1px,
    transparent 1px
  );
  background-size: 24px 24px;
}

.bg-fine-grid {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
}
```

### C. Custom Terminal Scrollbars (`.terminal-scroll`)

- Width/Height: `6px`
- Track: `rgba(5, 5, 10, 0.5)`
- Thumb: `rgba(255, 255, 255, 0.14)` (`border-radius: 3px`), Hover: `rgba(255, 255, 255, 0.24)`.

### D. Compositor Performance Rule

- Avoid full-screen `blur-[140px]` or `blur-3xl` CSS filter divs layered behind `backdrop-blur-xl` surfaces (they cause severe software-compositor rasterization lag). Always achieve ambient bokeh with multi-stop CSS `radial-gradient(...)` backgrounds.

---

## 5. Component Architecture & Interactive Patterns

### File Map

```text
src/
├── App.tsx                               # Root shell, ambient backdrop, modal state orchestration
├── index.css                             # Tailwind v4 @theme fonts, dot-grid, glassmorphism, .btn-glow
├── data/
│   └── portfolioData.ts                  # Typed content for telemetry, capabilities, systems, ecosystem, stack, CV
├── lib/
│   ├── sandboxEngine.ts                  # Pure simulation engine, JSON tokenizer, CRM RBAC views, form validator
│   └── sandboxEngine.test.ts             # node:test unit suite (run via `npx --yes tsx --test`)
└── components/
    ├── Navbar.tsx                        # Sticky 3-zone glass header + responsive mobile drawer
    ├── HeroSection.tsx                   # 12-col asymmetric hero + LiveSandbox + 4-col Proof Telemetry Strip
    ├── LiveSandbox.tsx                   # Floating `iqstratex_live_sandbox.tsx` interactive terminal
    ├── CapabilitiesSection.tsx           # `01 //` 12-col Bento grid (7 + 5 + 12 span) + coded micro-diagrams
    ├── FeaturedSystemsSection.tsx        # `02 //` Filterable split-view case studies + 3 live interactive previews
    ├── EcosystemSection.tsx              # `03 //` Interactive SVG topology map + synchronized node inspector
    ├── StackSecuritySection.tsx          # `04 //` Filterable 2x2 developer stack & security standards matrix
    ├── ContactFooter.tsx                 # Glowing engagement CTA container + minimalist footer
    └── Modals.tsx                        # Accessible `ConsultationModal` & `ArchitectureCvModal`
```

### Component Breakdown & State Mechanics

1. **Sticky Glass Navbar (`Navbar.tsx`):**
   - **3-Zone Layout:** Left brand lockup (`IQ` badge + `IQSTRATEX / hairuliqwan`), center 4-link `<nav>` (`Capabilities`, `Systems`, `Ecosystem`, `Stack`), right availability indicator (`Available for Projects`) + `.btn-glow` `Book Consultation` trigger.
   - **State:** `mobileMenuOpen` boolean toggles an accessible mobile drawer (`aria-expanded`, auto-closes on link click or CTA click).

2. **Hero & Live System Sandbox (`HeroSection.tsx` + `LiveSandbox.tsx` + `sandboxEngine.ts`):**
   - **Layout:** `grid-cols-1 lg:grid-cols-12` (6-col narrative left, 6-col `LiveSandbox` right) followed by a full-width 4-column Proof & Telemetry Strip (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]`).
   - **Sandbox State:**
     - `activeTab`: `'ai-workflow' | 'quant-engine' | 'crm-core'`
     - `runCounts` & `runs`: per-tab deterministic simulation state seeded via `generateSimulationRun(tabId, runIndex)` (initial runs render `14ms` and `VERIFIED / 200 OK`; each trigger cycles realistic scenarios and increments `requestId` like `iqx_wf_1040` → `iqx_wf_1047`).
     - `isSimulating`: disables button for `340ms`, displays `EXECUTING...` in `text-amber-300` and drops `displayLatency` to `4ms` before settling on the new run's latency.
     - `copied`: copies formatted JSON via `navigator.clipboard.writeText` with `1800ms` confirmation state.
     - **Safe Syntax Highlighting:** `tokenizeJsonLine(line)` splits pretty-printed JSON into typed tokens (`key`, `string`, `number`, `boolean`, `punctuation`) rendered as colored `<span>` nodes—zero `dangerouslySetInnerHTML`.

3. **Capabilities Bento Grid (`CapabilitiesSection.tsx`):**
   - **Asymmetric 12-Column Grid:** Card 1 (`lg:col-span-7` Internal Systems + `RBAC_POLICY_MATRIX` 3-col micro-card), Card 2 (`lg:col-span-5` AI Automation + `AGENT_PIPELINE_TRACE` timing breakdown), Card 3 (`lg:col-span-12` Quantitative R&D + 4-stage `QUANT_EXECUTION_BRIDGE` horizontal flow).

4. **Featured Systems & Coded UI Previews (`FeaturedSystemsSection.tsx`):**
   - **Filter State:** `filter: 'all' | 'crm' | 'automation' | 'quant'` controlled by a `role="tablist"` segmented switcher.
   - **Preview 1 — `CrmDashboardPreview`:** Role state `role: 'Admin' | 'Partner' | 'Staff'` driven by pure `getCrmRoleView(role)`. Dynamically updates `visibleRecords` (`4,128` / `642` / `1,894`), `activePartners`, `conversionRate`, `permissionScope`, normalized inline SVG area+polyline sparkline, and 3-row ledger table.
   - **Preview 2 — `AutomationPipelinePreview`:** `activeStage` (`0..3`), `isRunning`, `eventsProcessed` (starts at `1,428`). Clicking `Test Pipeline` steps across 4 stages (`240ms` interval timers cleared on unmount), animating active card border glow + inline SVG progress connector bar and incrementing `eventsProcessed`.
   - **Preview 3 — `QuantTerminalPreview`:** `cursor` + `logs` array. Clicking `Replay Signal` cycles `QUANT_PRESETS` (`XAUUSD`, `NAS100`, `EURUSD`, `US30`), updating `SIGNAL_STATE`, `EXEC_LATENCY` (`18ms` / `16ms` / `15ms` / `19ms`), and prepending a real-time timestamped execution log entry.

5. **Ecosystem Architecture Node Map (`EcosystemSection.tsx`):**
   - **State:** `selectedId: 'hub' | 'portfolio' | 'trading' | 'app'` (defaults to `'portfolio'`). Both `onClick` and `onMouseEnter` on any node button update the synchronized right-hand Inspector Panel (`lg:col-span-5`).
   - **Topology SVG:** `viewBox="0 0 600 72"` draws three smooth cubic Bezier/vertical branches from the Root Hub (`iqstratex.com`) to the 3 subdomain cards, dynamically switching stroke from `rgba(255,255,255,0.14)` (`1.5px`) to `#8B5CF6 → #06B6D4` gradient (`2.5px`) for the selected path.
   - **Domain Formatting:** Splits `node.domain` at the first `.` (`cyan-300` subdomain prefix + `violet-300/80` `.iqstratex.com` root) inside `p-3.5` cards so long domains (`hairuliqwan.iqstratex.com`) never orphan-wrap single characters.

6. **Technical Stack Matrix (`StackSecuritySection.tsx`):**
   - **State:** `selectedCategory` (`'all'` or category `id`) filters the 2x2 grid (`Frontend & Edge`, `Backend & AI Automation`, `Quantitative Systems`, `Security & Reliability`) into either a 2-column matrix or a focused `max-w-3xl` single-column view.

7. **Contact CTA, Footer & Accessible Modals (`ContactFooter.tsx` + `Modals.tsx`):**
   - **`ConsultationModal`:** Controlled form state validated via pure `validateConsultationForm(form)` (name ≥ 2 chars, valid email regex, brief ≥ 16 chars). Displays inline `role="alert"` errors on invalid submit and transitions to a confirmation receipt (`IQX-XXXXXX`) with a pre-filled `mailto:` fallback link.
   - **`ArchitectureCvModal`:** Displays Hairul Iqwan's experience and engineering principles and exports a downloadable `.txt` dossier via `Blob` + `URL.createObjectURL`. Both modals support `Escape` key dismissal and backdrop click dismissal.

---

## 6. Motion & Micro-Interactions

- **Animation Library:** `motion/react` (`motion` v12). Vite 8 config (`vite.config.ts`) explicitly sets `resolve.dedupe: ['react', 'react-dom']` and `optimizeDeps.include: ['react', 'react-dom', 'react-dom/client', 'motion/react', 'lucide-react']` to prevent duplicate React instances during dev pre-bundling.
- **Easing Curve:** All Framer Motion transitions and CSS hover curves use `[0.16, 1, 0.3, 1]` / `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Active Framer Motion Transitions:**
  - **Hero Entrance (`HeroSection.tsx`):** Left column `initial={{ opacity: 0, y: 12 }}` → `animate={{ opacity: 1, y: 0 }}` (`0.45s`); Right sandbox `initial={{ opacity: 0, y: 16 }}` → `animate={{ opacity: 1, y: 0 }}` (`0.5s`, `delay: 0.08s`).
  - **Sandbox JSON Payload Swap (`LiveSandbox.tsx`):** `<AnimatePresence mode="wait">` on `<motion.pre key={...}>` with `initial={{ opacity: 0.35, y: 4 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0.25, y: -3 }}` (`0.16s`).
  - **Filterable Card Reflow (`FeaturedSystemsSection.tsx` & `StackSecuritySection.tsx`):** `layout` prop on `<motion.article>` (`0.28s`) and `<motion.div>` (`0.25s`) with NO `initial={{ opacity: 0 }}` scroll gating.
  - **Ecosystem Inspector Crossfade (`EcosystemSection.tsx`):** `<motion.div key={activeNode.id}>` with `initial={{ opacity: 0.4, y: 6 }}` → `animate={{ opacity: 1, y: 0 }}` (`0.2s`).
- **CSS Micro-Interactions & Indicators:**
  - **Nav Link Underlines:** `after:bg-gradient-to-r after:from-[#6D28D9] after:to-[#06B6D4] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left`.
  - **Primary CTA Hover/Press (`.btn-glow`):** `160ms` brightness boost (`1.08`), deeper dual-hue shadow glow, and `translateY(1px)` active press.
  - **Card Hover Illumination (`.glass-surface-hover`):** `180ms` border brightening to `rgba(139, 92, 246, 0.38)` + ambient violet/cyan outer shadow.
  - **Live Status Indicators:**
    - Navbar availability dot: dual-layer `h-2 w-2 rounded-full bg-emerald-400` with outer `animate-ping opacity-60`.
    - Hero terminal cursor: `h-3.5 w-1.5 bg-[#06B6D4]/80 animate-pulse`.
    - Footer operational dot: static `h-2 w-2 rounded-full bg-emerald-400` paired with `All systems operational`.
    - Active simulation button icon: `RefreshCw` with `animate-spin`.
- **Reduced Motion Compliance (`src/index.css`):** Global `@media (prefers-reduced-motion: reduce)` collapses all animation/transition durations to `0.01ms` and disables smooth scroll.

---

## 7. AI Replication & Migration Prompt (Ready-to-Use)

```markdown
You are a Principal Frontend Architect refactoring an existing portfolio repository into the IQStratex Design System documented in DESIGN_SYSTEM.md.

Strictly enforce these visual, architectural, and technical rules:

1. VISUAL PALETTE & SURFACES:
   - Use `#05050A` obsidian base canvas, `#0B0A16` structural surfaces, and `.glass-surface` cards (`linear-gradient(180deg, rgba(16,15,31,0.82), rgba(11,10,22,0.92))`, `backdrop-filter: blur(20px)`, `1px solid rgba(255,255,255,0.08)`).
   - Restrict brand accents to Deep Violet (`#6D28D9` / `#8B5CF6` / `#A78BFA`) and Electric Cyan (`#06B6D4` / `#22D3EE`), with Emerald (`emerald-400`) strictly for live/verified telemetry states.
   - Render ambient bokeh exclusively with lightweight CSS `radial-gradient(...)` layers plus a `24px × 24px` `.bg-dot-grid` overlay—NEVER use giant `blur-[140px]` or `blur-3xl` fixed filter divs.
   - Do NOT use stock photos; replace all visual showcases with coded dark-UI dashboards, SVG topology/sparkline diagrams, or interactive JSON telemetry panels.

2. TYPOGRAPHY & METADATA DISCIPLINE:
   - Pair `Plus Jakarta Sans` (weights 400–800) for display/body with `JetBrains Mono` (weights 400–600) + `tabular-nums` for all metrics, badges, timestamps, and code blocks.
   - Use `01 //`, `02 //`, `03 //`, `04 //` monospace cyan section markers (`text-[#06B6D4]`) above balanced bold white H2s (`[text-wrap:balance]`).
   - Zero-pill metadata discipline: render static tags, tech stacks, and specs as unboxed inline typography separated by `•` or `/`, reserving bordered segmented controls strictly for clickable tabs and role toggles.

3. INTERACTIVE ARCHITECTURE & MOTION:
   - Preserve the 3-zone sticky glass navbar (`h-16`, `bg-[#05050A]/80 backdrop-blur-xl`), asymmetric 12-col hero with interactive right-column sandbox (`iqstratex_live_sandbox.tsx`), 4-column hairline-divided telemetry strip, 7/5/12 Bento capabilities grid, filterable coded dashboard case studies, interactive SVG ecosystem topology map with synchronized inspector, 2x2 filterable stack matrix, glowing Contact CTA, minimalist footer, and accessible Escape-closable modals.
   - Decouple simulation payloads, JSON syntax tokenization (no `dangerouslySetInnerHTML`), RBAC role calculations, and form validation into a pure TypeScript engine module (`src/lib/sandboxEngine.ts`) with `node:test` unit tests.
   - Use Framer Motion (`motion/react`) with easing `[0.16, 1, 0.3, 1]` for mount, tab crossfades, and `layout` filter reflows—NEVER gate below-the-fold sections behind `initial={{ opacity: 0 }}` `whileInView` reveals. Respect `prefers-reduced-motion`.

Refactor my existing portfolio content and routes below to match this exact design system, component structure, and accessibility standard without introducing console errors or horizontal overflow on mobile (`390px`) or desktop (`1440px`).
```
