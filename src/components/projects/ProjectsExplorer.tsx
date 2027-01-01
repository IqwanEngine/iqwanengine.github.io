// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/projects/ProjectsExplorer.tsx
// Purpose: 3D Spatial Projects Header, 2x2 System Deck, Case Studies & Evidence Vault
// ==========================================
"use client";

import { useEffect, useState } from "react";
import { SpatialTopology } from "@/components/architecture/SpatialTopology";
import { Container, Section, TelemetryBadge } from "@/components/ui";
import { getCaseStudies, getCaseStudiesSectionLabels } from "@/data/projects";
import type { SupportedLocale } from "@/types/project";
import { CaseStudyArticle } from "./CaseStudySection";
import { ProjectEvidenceGrid } from "./ProjectEvidenceGrid";
import {
  CLEAN_STATUS_VARIANTS,
  getSystemAudienceTag,
  getSystemThumbnail,
} from "./projectMeta";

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
    <>
      <Section
        spacing="default"
        className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
        >
          <div className="h-[28rem] w-[58rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.11)_0%,transparent_70%)] blur-3xl" />
        </div>
        <div
          aria-hidden="true"
          className="grid-floor-3d pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 opacity-40"
        />

        <Container className="space-y-10">
          {/* HERO + 3D TOPOLOGY */}
          <header className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[var(--accent-gold)] uppercase">
                {labels.pageEyebrow}
              </p>
              <h1 className="page-display text-[var(--text-primary)]">
                {labels.pageTitle}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {labels.pageDescription}
              </p>

              <div className="relative overflow-hidden rounded-lg border border-[var(--status-warning)]/35 bg-[var(--status-warning-dim)] px-4 py-3">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
                />
                <p className="pl-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
                  {labels.pageNotice}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SpatialTopology
                locale={locale}
                studies={studies}
                labels={labels}
                activeId={activeId}
                onSelect={handleSelect}
              />
            </div>
          </header>

          {/* SYSTEM INDEX — STRICT 2x2 3D DECK */}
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

            <div className="scene-3d">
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
                      className={`group glass-3d monolith-card monolith-card-deep relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                        isActive
                          ? "border-[var(--accent-gold)]/65 shadow-[0_24px_54px_-26px_rgba(212,175,55,0.55)]"
                          : "border-white/10"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                      />

                      {/* Thumbnail */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/8 bg-[var(--bg-obsidian)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail}
                          alt={study.shortTitle}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14] via-black/10 to-black/30"
                        />

                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/70 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase backdrop-blur-md">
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
                        <span className="inline-flex w-fit items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/80 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
                          {audienceTag}
                        </span>

                        <h3 className="font-display text-base leading-snug font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                          {study.shortTitle}
                        </h3>

                        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {study.summary}
                        </p>

                        <span
                          className={`mt-auto inline-flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors duration-150 ${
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
                  {labels.caseStudyViewLabel}
                  {" // "}
                  {activeStudy.code}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent-gold)]/50 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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

      {/* VISUAL EVIDENCE VAULT — 22 real screenshots, filterable + lightbox */}
      <ProjectEvidenceGrid locale={locale} />
    </>
  );
}
