// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/sandbox/SandboxCoreStage.tsx
// Purpose: Video-style 3D particle stage — CORE SPHERE / NEURAL KNOT /
//          DEPTH LATTICE morphs when Sandbox modules are selected.
// ==========================================
"use client";

import {
  QuantitativeCoreCanvas,
  type CoreShape,
} from "@/components/visuals/QuantitativeCoreCanvas";
import type { SandboxVerdictToneState } from "./SandboxCockpitBackdrop";
import type { SupportedLocale } from "@/types/project";

const TONE_MAP = {
  neutral: "amber",
  success: "emerald",
  danger: "rose",
} as const;

const SHAPE_LABELS: Record<
  SupportedLocale,
  Array<{ id: CoreShape; label: string }>
> = {
  en: [
    { id: "sphere", label: "01 CORE SPHERE" },
    { id: "knot", label: "02 NEURAL KNOT" },
    { id: "lattice", label: "03 DEPTH LATTICE" },
  ],
  ms: [
    { id: "sphere", label: "01 SFERA TERAS" },
    { id: "knot", label: "02 SIMPUL NEURAL" },
    { id: "lattice", label: "03 KEKISI KEDALAMAN" },
  ],
};

export function SandboxCoreStage({
  shape,
  tone,
  locale,
}: {
  shape: CoreShape;
  tone: SandboxVerdictToneState;
  locale: SupportedLocale;
}) {
  const labels = SHAPE_LABELS[locale];

  return (
    <div
      data-shape={shape}
      className="relative aspect-[4/3] w-full max-w-xs overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/80 shadow-[0_22px_54px_-32px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      <div
        aria-hidden="true"
        className="grid-floor-3d pointer-events-none absolute inset-x-0 top-0 h-24 opacity-30"
      />
      <QuantitativeCoreCanvas
        variant="cockpit"
        tone={TONE_MAP[tone]}
        shape={shape}
        interactive
        opacity={0.96}
        className="z-0"
      />
      <div
        aria-hidden="true"
        className="scanline-overlay pointer-events-none absolute inset-0 z-[1] opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_45%,transparent_35%,rgba(7,11,20,0.72)_100%)]"
      />

      <div
        role="group"
        aria-label={locale === "ms" ? "Mod visual 3D" : "3D visual mode"}
        className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-center gap-1 border-t border-white/8 bg-[#070b14]/70 px-1.5 py-1.5 backdrop-blur-md"
      >
        {labels.map((item) => {
          const isActive = item.id === shape;
          return (
            <span
              key={item.id}
              aria-current={isActive ? "true" : undefined}
              className={`inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono text-[7px] font-semibold tracking-[0.04em] uppercase transition-colors duration-300 sm:text-[8px] ${
                isActive
                  ? "border-[var(--accent-gold)]/60 bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]"
                  : "border-transparent text-[var(--text-muted)]"
              }`}
            >
              {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
