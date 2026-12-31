// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/projects/ProjectsExplorer.tsx
// Purpose: Visual Projects Header, 2x2 System Index & Expandable Case Studies
// ==========================================
"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import {
  getCaseStudies,
  getCaseStudiesSectionLabels,
} from "@/data/projects";
import type {
  CaseStudiesSectionLabels,
  CaseStudy,
  SupportedLocale,
} from "@/types/project";
import { CaseStudyArticle } from "./CaseStudySection";
import {
  CLEAN_STATUS_VARIANTS,
  getSystemAudienceTag,
  getSystemShortLabel,
  getSystemThumbnail,
} from "./projectMeta";

const NODE_POSITIONS = [
  { x: 10, y: 94 },
  { x: 210, y: 94 },
  { x: 10, y: 168 },
  { x: 210, y: 168 },
] as const;

function SystemTopologySvg({
  studies,
  labels,
}: {
  studies: CaseStudy[];
  labels: CaseStudiesSectionLabels;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-3 sm:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
      />
      <svg
        viewBox="0 0 400 236"
        role="img"
        aria-labelledby="projects-topology-title projects-topology-desc"
        className="h-auto w-full"
      >
        <title id="projects-topology-title">{labels.pageTitle}</title>
        <desc id="projects-topology-desc">{labels.pageDescription}</desc>

        <defs>
          <pattern
            id="projects-topology-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="10"
              cy="10"
              r="0.7"
              fill="var(--border-active)"
              fillOpacity="0.45"
            />
          </pattern>
        </defs>

        <rect
          x="0"
          y="0"
          width="400"
          height="236"
          rx="10"
          fill="url(#projects-topology-grid)"
        />

        {/* Connections */}
        <g>
          <path d="M200 46 V70" className="pipeline-base" />
          <path d="M100 70 H300" className="pipeline-base" />
          <path d="M100 70 V94" className="pipeline-base" />
          <path d="M300 70 V94" className="pipeline-base" />
          <path d="M100 138 V168" className="pipeline-base" />
          <path d="M300 138 V168" className="pipeline-base" />

          <path d="M200 46 V70" className="pipeline-flow" />
          <path d="M100 70 H300" className="pipeline-flow pipeline-delay-1" />
          <path d="M100 70 V94" className="pipeline-flow pipeline-delay-1" />
          <path d="M300 70 V94" className="pipeline-flow pipeline-delay-2" />
          <path d="M100 138 V168" className="pipeline-flow pipeline-delay-2" />
          <path d="M300 138 V168" className="pipeline-flow pipeline-delay-3" />
        </g>

        {/* Core node */}
        <g>
          <rect
            x="140"
            y="8"
            width="120"
            height="38"
            rx="9"
            className="pipeline-node pipeline-node-accent"
          />
          <circle
            cx="155"
            cy="27"
            r="2.2"
            fill="var(--accent-gold)"
            className="pipeline-pulse"
          />
          <text
            x="200"
            y="31"
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight={600}
            fill="var(--text-primary)"
            letterSpacing="0.08em"
          >
            IQWANENGINE
          </text>
        </g>

        {/* System nodes */}
        {NODE_POSITIONS.map((pos, index) => {
          const study = studies[index];
          if (!study) return null;
          const shortLabel = getSystemShortLabel(study.id, study.code);

          return (
            <g key={study.id}>
              <rect
                x={pos.x}
                y={pos.y}
                width={180}
                height={44}
                rx={9}
                className="pipeline-node"
              />
              <circle
                cx={pos.x + 14}
                cy={pos.y + 22}
                r="2"
                fill="var(--accent-gold)"
                className="pipeline-pulse"
              />
              <text
                x={pos.x + 26}
                y={pos.y + 18}
                fontSize="8"
                fontFamily="var(--font-mono)"
                fontWeight={600}
                fill="var(--accent-gold)"
                letterSpacing="0.08em"
              >
                {study.code}
              </text>
              <text
                x={pos.x + 26}
                y={pos.y + 33}
                fontSize="10.5"
                fontFamily="var(--font-mono)"
                fontWeight={600}
                fill="var(--text-primary)"
                letterSpacing="0.04em"
              >
                {shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export interface ProjectsExplorerProps {
  locale: SupportedLocale;
}

export function ProjectsExplorer({ locale }: ProjectsExplorerProps) {
  const studies = getCaseStudies(locale);
  const labels = getCaseStudiesSectionLabels(locale);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash || !studies.some((study) => study.id === hash)) return;

    const timer = window.setTimeout(() => setActiveId(hash), 0);
    return () => window.clearTimeout(timer);
  }, [studies]);

  useEffect(() => {
    if (!activeId) return;
    const targetId = activeId;
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeId]);

  const handleSelect = (id: string) => {
    setActiveId(id);
  };

  const activeStudy = studies.find((study) => study.id === activeId) ?? null;

  return (
    <Section
      spacing="default"
      className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="space-y-8">
        {/* HERO */}
        <header className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="flex flex-col gap-3 lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-gold)] uppercase">
              {labels.pageEyebrow}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {labels.pageTitle}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {labels.pageDescription}
            </p>
          </div>

          <div className="lg:col-span-6">
            <SystemTopologySvg studies={studies} labels={labels} />
          </div>
        </header>

        {/* SYSTEM INDEX — STRICT 2x2 */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
            />
            <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {labels.quickJumpLabel}
            </h2>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {studies.map((study) => {
              const isActive = activeId === study.id;
              const thumbnail = encodeURI(getSystemThumbnail(study.id));
              const audienceTag = getSystemAudienceTag(study.id, locale);

              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => handleSelect(study.id)}
                  aria-expanded={isActive}
                  aria-controls={study.id}
                  className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-[var(--bg-surface)]/70 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-gold)]/55 hover:shadow-[0_22px_48px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                    isActive
                      ? "border-[var(--accent-gold)]/60 shadow-[0_22px_48px_-26px_rgba(212,175,55,0.45)]"
                      : "border-[var(--border-hairline)]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/50 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  {/* Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbnail}
                      alt={study.shortTitle}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25"
                    />

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase backdrop-blur-md">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                      />
                      {study.code}
                    </span>

                    <span className="absolute top-3 right-3">
                      <TelemetryBadge
                        variant={CLEAN_STATUS_VARIANTS[study.status]}
                      >
                        {labels.statusCleanLabels[study.status]}
                      </TelemetryBadge>
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
                    <span className="inline-flex w-fit items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
                      {audienceTag}
                    </span>

                    <h3 className="text-base leading-snug font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                      {study.shortTitle}
                    </h3>

                    <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {study.summary}
                    </p>

                    <span
                      className={`mt-auto inline-flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] border px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors duration-150 ${
                        isActive
                          ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#070b14]"
                          : "border-[var(--accent-gold)]/35 bg-[var(--bg-obsidian)] text-[var(--accent-gold)] group-hover:border-[var(--accent-gold)] group-hover:bg-[var(--accent-gold)]/10"
                      }`}
                    >
                      <span>{labels.inspectArchitectureCta}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CASE STUDY VIEW */}
        {activeStudy ? (
          <div id="case-study-view" className="scroll-mt-24 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                />
                {labels.caseStudyViewLabel}{" // "}{activeStudy.code}
              </p>

              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent-gold)]/50 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>{labels.closeCaseStudyCta}</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <CaseStudyArticle study={activeStudy} labels={labels} />
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
