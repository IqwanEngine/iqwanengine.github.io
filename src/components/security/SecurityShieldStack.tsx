// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/security/SecurityShieldStack.tsx
// Purpose: Interactive 3D Stacked Glass Shield — 4-layer defense flow.
// ==========================================
"use client";

import { useState } from "react";

export interface ShieldLayer {
  id: string;
  label: string;
  caption: string;
}

export interface SecurityShieldStackProps {
  layers: ShieldLayer[];
}

export function SecurityShieldStack({ layers }: SecurityShieldStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLayer = layers[activeIndex] ?? layers[0];

  if (!activeLayer) return null;

  return (
    <div className="space-y-2.5">
      <div className="shield-stage">
        <div aria-hidden="true" className="security-mesh-bg">
          <div className="security-mesh-grid" />
          <svg
            viewBox="0 0 200 120"
            className="security-mesh-nodes absolute inset-0 h-full w-full"
            fill="none"
          >
            <path
              d="M18 98 L58 62 L98 80 L138 42 L182 72"
              stroke="var(--accent-cyan)"
              strokeOpacity="0.28"
              strokeWidth="0.8"
            />
            <path
              d="M58 62 L72 24 L138 42 M98 80 L120 108 L182 72"
              stroke="var(--accent-gold)"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            {[
              [18, 98],
              [58, 62],
              [98, 80],
              [138, 42],
              [182, 72],
              [72, 24],
              [120, 108],
            ].map(([cx, cy]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="1.6"
                fill="var(--accent-cyan)"
                fillOpacity="0.45"
              />
            ))}
          </svg>
          <div className="security-mesh-scan" />
          <div className="security-mesh-text">
            AI // TRUST MESH // 04 LAYERS
          </div>
        </div>
        <div
          aria-hidden="true"
          className="scanline-overlay pointer-events-none absolute inset-0 opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.18),transparent_66%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 opacity-40"
          fill="none"
        >
          <circle
            cx="100"
            cy="100"
            r="74"
            stroke="var(--accent-gold)"
            strokeOpacity="0.28"
            strokeDasharray="4 8"
            className="orbit-spin-slow"
          />
        </svg>

        <div className="shield-stack">
          {layers.map((layer, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={layer.id}
                type="button"
                data-active={isActive ? "true" : "false"}
                aria-pressed={isActive}
                aria-label={`${layer.label}: ${layer.caption}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={`shield-layer shield-layer-${index} glass-3d aurora-ring group cursor-pointer rounded-xl border px-3 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "border-[var(--accent-gold)]/65"
                    : "border-white/10"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[9px] font-semibold ${
                      isActive
                        ? "border-[var(--accent-gold)]/60 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]"
                        : "border-[var(--border-active)] bg-[var(--bg-obsidian)] text-[var(--text-muted)]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[13px] leading-tight font-semibold tracking-tight text-[var(--text-primary)]">
                      {layer.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-snug text-[var(--text-secondary)]">
                      {layer.caption}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                      isActive
                        ? "bg-[var(--status-operational)] shadow-[0_0_12px_rgba(16,185,129,0.8)]"
                        : "bg-[var(--border-active)]"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div
        aria-live="polite"
        className="glass-3d flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] px-3 py-2.5"
      >
        <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
          {String(activeIndex + 1).padStart(2, "0")}/
          {String(layers.length).padStart(2, "0")}
        </span>
        <span className="h-3 w-px bg-[var(--border-active)]" />
        <p className="min-w-0 flex-1 truncate font-display text-xs font-semibold text-[var(--text-primary)]">
          {activeLayer.label}
        </p>
        <p className="hidden min-w-0 flex-[2] truncate text-[10px] text-[var(--text-secondary)] sm:block">
          {activeLayer.caption}
        </p>
      </div>
    </div>
  );
}
