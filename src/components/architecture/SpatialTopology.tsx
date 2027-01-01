// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/architecture/SpatialTopology.tsx
// Purpose: Interactive 3D Spatial Architecture Topology — clickable system nodes
//          with highlighted data pipelines for the Projects route.
// ==========================================
"use client";

import { useState } from "react";
import { TelemetryBadge } from "@/components/ui";
import type {
  CaseStudiesSectionLabels,
  CaseStudy,
  SupportedLocale,
} from "@/types/project";
import {
  CLEAN_STATUS_VARIANTS,
  getSystemAudienceTag,
  getSystemShortLabel,
} from "@/components/projects/projectMeta";

export interface SpatialTopologyProps {
  locale: SupportedLocale;
  studies: CaseStudy[];
  labels: CaseStudiesSectionLabels;
  activeId: string | null;
  onSelect: (id: string) => void;
}

const NODE_POSITIONS = [
  "left-[3%] top-[7%]",
  "right-[3%] top-[7%]",
  "left-[3%] bottom-[7%]",
  "right-[3%] bottom-[7%]",
] as const;

const LINK_PATHS = [
  "M300 230 C250 196 204 148 152 104",
  "M300 230 C350 196 396 148 448 104",
  "M300 230 C250 264 204 312 152 356",
  "M300 230 C350 264 396 312 448 356",
] as const;

function NodeButton({
  locale,
  study,
  labels,
  active,
  compact = false,
  onSelect,
  onHover,
}: {
  locale: SupportedLocale;
  study: CaseStudy;
  labels: CaseStudiesSectionLabels;
  active: boolean;
  compact?: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const shortLabel = getSystemShortLabel(study.id, study.code);
  const audience = getSystemAudienceTag(study.id, locale);

  return (
    <button
      type="button"
      data-active={active ? "true" : "false"}
      aria-pressed={active}
      aria-controls={study.id}
      onClick={() => onSelect(study.id)}
      onMouseEnter={() => onHover(study.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(study.id)}
      onBlur={() => onHover(null)}
      className={`topology-node glass-3d group w-full cursor-pointer rounded-xl border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
        active
          ? "border-[var(--accent-gold)]/65"
          : "border-[var(--border-hairline)]"
      } ${compact ? "" : "absolute z-20 max-w-[220px]"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-gold)]">
          {study.code}
        </span>
        <TelemetryBadge variant={CLEAN_STATUS_VARIANTS[study.status]}>
          {labels.statusCleanLabels[study.status]}
        </TelemetryBadge>
      </div>

      <p className="mt-2 font-display text-sm leading-tight font-semibold tracking-tight text-[var(--text-primary)]">
        {shortLabel}
      </p>
      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
        {study.shortTitle}
      </p>

      {!compact ? (
        <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-[var(--accent-cyan)]"
          />
          {audience}
        </span>
      ) : null}
    </button>
  );
}

export function SpatialTopology({
  locale,
  studies,
  labels,
  activeId,
  onSelect,
}: SpatialTopologyProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const highlightedId = hoverId ?? activeId;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-gold)] uppercase">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
          />
          {locale === "ms"
            ? "IQWANENGINE // TOPOLOGI RUANG"
            : "IQWANENGINE // SPATIAL TOPOLOGY"}
        </p>
        <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
          {labels.quickJumpLabel}
        </span>
      </div>

      {/* Desktop / large tablet 3D stage */}
      <div className="topology-stage scene-3d hidden min-h-[480px] lg:block">
        <div
          aria-hidden="true"
          className="scanline-overlay pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="topology-plane absolute inset-0">
          <svg
            viewBox="0 0 600 460"
            role="img"
            aria-label="IQWANENGINE spatial architecture topology connecting four systems"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <pattern
                id="topology-dots"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="0.8"
                  fill="var(--border-active)"
                  fillOpacity="0.55"
                />
              </pattern>
            </defs>
            <rect
              x="0"
              y="0"
              width="600"
              height="460"
              fill="url(#topology-dots)"
              opacity="0.6"
            />

            {studies.slice(0, 4).map((study, index) => {
              const active = highlightedId === study.id;
              return (
                <g key={study.id}>
                  <path
                    d={LINK_PATHS[index]}
                    className="topology-link"
                    data-active={active ? "true" : "false"}
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={LINK_PATHS[index]}
                    className="topology-link-flow"
                    data-active={active ? "true" : "false"}
                    pathLength={100}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}

            <circle
              cx="300"
              cy="230"
              r="70"
              stroke="var(--accent-gold)"
              strokeOpacity="0.22"
              strokeDasharray="4 7"
              className="orbit-spin-slow"
            />
            <circle
              cx="300"
              cy="230"
              r="96"
              stroke="var(--accent-cyan)"
              strokeOpacity="0.13"
            />
          </svg>

          {/* Central core node */}
          <div className="topology-core absolute top-1/2 left-1/2 z-10 w-44 -translate-x-1/2 -translate-y-1/2">
            <div className="glass-3d rounded-2xl border border-[var(--accent-gold)]/45 px-4 py-4 text-center shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9),0_0_40px_-18px_rgba(229,185,76,0.6)]">
              <span
                aria-hidden="true"
                className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-dim)]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent-gold)] shadow-[0_0_14px_rgba(229,185,76,0.9)]" />
              </span>
              <p className="font-display text-sm font-semibold tracking-[0.08em] text-[var(--text-primary)]">
                IQWANENGINE
              </p>
              <p className="mt-1 font-mono text-[9px] tracking-[0.16em] text-[var(--accent-cyan)] uppercase">
                {locale === "ms" ? "TERAS RUNTIME" : "CORE RUNTIME"}
              </p>
            </div>
          </div>

          {studies.slice(0, 4).map((study, index) => (
            <div
              key={study.id}
              className={`absolute z-20 w-[36%] max-w-[220px] ${NODE_POSITIONS[index]}`}
            >
              <NodeButton
                locale={locale}
                study={study}
                labels={labels}
                active={highlightedId === study.id}
                onSelect={onSelect}
                onHover={setHoverId}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile / tablet layout */}
      <div className="topology-stage space-y-3 p-3 sm:p-4 lg:hidden">
        <div className="topology-core relative mx-auto w-full max-w-xs">
          <div className="glass-3d rounded-xl border border-[var(--accent-gold)]/45 px-4 py-3 text-center">
            <p className="font-display text-sm font-semibold tracking-[0.08em] text-[var(--text-primary)]">
              IQWANENGINE
            </p>
            <p className="mt-1 font-mono text-[9px] tracking-[0.16em] text-[var(--accent-cyan)] uppercase">
              {locale === "ms"
                ? "TERAS RUNTIME → 4 SISTEM"
                : "CORE RUNTIME → 4 SYSTEMS"}
            </p>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="mx-auto h-5 w-px bg-gradient-to-b from-[var(--accent-gold)]/60 to-transparent"
        />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {studies.slice(0, 4).map((study) => (
            <NodeButton
              key={study.id}
              locale={locale}
              study={study}
              labels={labels}
              active={highlightedId === study.id}
              compact
              onSelect={onSelect}
              onHover={setHoverId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
