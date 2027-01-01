// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/sandbox/SandboxCockpitBackdrop.tsx
// Purpose: Reactive 3D cockpit backdrop synced to simulator verdict tone.
// ==========================================
"use client";

import {
  QuantitativeCoreCanvas,
  type CoreShape,
  type CoreTone,
} from "@/components/visuals/QuantitativeCoreCanvas";

export type SandboxVerdictToneState = "neutral" | "success" | "danger";

const TONE_MAP: Record<SandboxVerdictToneState, CoreTone> = {
  neutral: "amber",
  success: "emerald",
  danger: "rose",
};

export function SandboxCockpitBackdrop({
  tone,
  shape = "sphere",
}: {
  tone: SandboxVerdictToneState;
  shape?: CoreShape;
}) {
  return (
    <div
      aria-hidden="true"
      data-tone={tone}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="sandbox-aura absolute inset-0" data-tone={tone} />
      <QuantitativeCoreCanvas
        variant="cockpit"
        tone={TONE_MAP[tone]}
        shape={shape}
        interactive={false}
        className="opacity-45"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,0.55)_0%,rgba(7,11,20,0.2)_40%,rgba(7,11,20,0.82)_100%)]" />
      <div className="scanline-overlay absolute inset-0 opacity-30" />
    </div>
  );
}
