// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/projects/ProjectEvidenceGrid.tsx
// Purpose: Visual Proof Showcase Grid with Bilingual Support & Image Lightbox
// ==========================================
"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Panel,
  PanelBody,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import {
  getPortfolioProjects,
  type ProjectItem,
} from "@/data/portfolioEvidence";
import type { SupportedLocale } from "@/types/project";

const CATEGORIES = [
  "ALL",
  "FINTECH & WEB",
  "ALGO & QUANT",
  "AI & AUTOMATION",
  "DESKTOP & HUD",
] as const;

const CATEGORY_LABELS: Record<
  SupportedLocale,
  Record<(typeof CATEGORIES)[number], string>
> = {
  en: {
    ALL: "ALL",
    "FINTECH & WEB": "FINTECH & WEB",
    "ALGO & QUANT": "ALGO & QUANT",
    "AI & AUTOMATION": "AI & AUTOMATION",
    "DESKTOP & HUD": "DESKTOP & HUD",
  },
  ms: {
    ALL: "SEMUA",
    "FINTECH & WEB": "FINTECH & WEB",
    "ALGO & QUANT": "ALGO & KUANT",
    "AI & AUTOMATION": "AI & AUTOMASI",
    "DESKTOP & HUD": "DESKTOP & HUD",
  },
};

export function ProjectEvidenceGrid({ locale }: { locale: SupportedLocale }) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("ALL");
  const [activeImageIdx, setActiveImageIdx] = useState<Record<string, number>>(
    {},
  );
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const isMalay = locale === "ms";
  const projects = getPortfolioProjects(locale);

  const filteredProjects =
    selectedCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!lightboxImage) return;

    document.body.classList.add("overflow-hidden");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [lightboxImage]);

  const handleNextImage = (project: ProjectItem) => {
    setActiveImageIdx((prev) => {
      const current = prev[project.id] ?? 0;
      return {
        ...prev,
        [project.id]: (current + 1) % project.images.length,
      };
    });
  };

  return (
    <Section
      id="evidence"
      spacing="spacious"
      className="relative isolate overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="space-y-10">
        {/* SECTION HEADER & FILTER BAR */}
        <div className="flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[var(--accent-gold)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
              />
              {isMalay
                ? "BUKTI SISTEM SEBENAR // PRODUCTION & R&D"
                : "DEPLOYED SYSTEMS // VISUAL EVIDENCE"}
            </p>
            <h2 className="section-display text-[var(--text-primary)]">
              {isMalay
                ? "Sistem & Infrastruktur Yang Telah Dibina"
                : "Production Systems & Live Architecture"}
            </h2>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-[0_12px_28px_-20px_rgba(0,0,0,0.75)]">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = CATEGORY_LABELS[locale][cat];

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-[var(--radius-sm)] border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                    active
                      ? "border-[var(--accent-gold)]/70 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] shadow-[0_0_16px_-6px_rgba(212,175,55,0.45)]"
                      : "border-transparent bg-transparent text-[var(--text-muted)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-obsidian)]/70 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PROJECT CARDS GRID */}
        <div className="scene-3d">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const currentIdx = activeImageIdx[project.id] ?? 0;
              const currentImg =
                project.images[currentIdx] ?? project.images[0] ?? "";
              const encodedImg = currentImg ? encodeURI(currentImg) : "";

              return (
                <Panel
                  key={project.id}
                  className="glass-3d monolith-card monolith-card-deep group relative flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  {/* Top Specular Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  {/* SCREENSHOT PREVIEW */}
                  <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
                    {encodedImg && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: encodedImg,
                            title: project.title,
                          })
                        }
                        aria-label={
                          isMalay
                            ? `Buka tangkapan skrin ${project.title}`
                            : `Open screenshot for ${project.title}`
                        }
                        className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={encodedImg}
                          alt={project.title}
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </button>
                    )}

                    {/* Subtle Contrast Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25"
                    />

                    {/* TOP BADGE */}
                    <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-1.5">
                      <TelemetryBadge variant="gold">
                        {project.status}
                      </TelemetryBadge>
                    </div>

                    {/* SUBTLE ZOOM INDICATOR ON HOVER */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-white/15 bg-black/65 text-zinc-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5"
                        fill="none"
                      >
                        <path
                          d="M10 2.5H13.5V6M6 13.5H2.5V10M13.5 2.5L9.25 6.75M2.5 13.5L6.75 9.25"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    {/* MULTI-SCREENSHOT SWITCHER */}
                    {project.images.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleNextImage(project)}
                        className="absolute right-3 bottom-3 z-10 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-white/15 bg-black/75 px-3 py-2 font-mono text-[10px] font-medium tracking-wider text-zinc-200 backdrop-blur-md transition-all duration-150 hover:border-[var(--accent-gold)]/80 hover:bg-black/90 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <span>
                          {isMalay ? "GAMBAR" : "IMG"} {currentIdx + 1}/
                          {project.images.length}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[var(--accent-gold)]"
                        >
                          ▸
                        </span>
                      </button>
                    )}
                  </div>

                  {/* PROJECT DETAILS */}
                  <PanelBody className="flex flex-1 flex-col gap-4 p-5">
                    {/* Category & Title */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                        />
                        <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                          {CATEGORY_LABELS[locale][project.category]}
                        </p>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                        />
                      </div>
                      <h3 className="text-base leading-snug font-semibold tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                    </div>

                    {/* Telemetry Metrics Callout */}
                    <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-2.5">
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75 transition-colors duration-200 group-hover:bg-[var(--accent-gold)]"
                      />
                      <p className="pl-1 font-mono text-xs leading-relaxed text-[var(--accent-gold)]">
                        {project.metrics}
                      </p>
                    </div>

                    {/* Summary */}
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {project.summary}
                    </p>

                    {/* Tech Stack & Live Action */}
                    <div className="mt-auto flex flex-col gap-3.5 border-t border-[var(--border-hairline)] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] transition-colors duration-150 group-hover:border-[var(--border-active)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-between rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--bg-obsidian)] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-gold)] transition-all duration-150 hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          <span>
                            {isMalay
                              ? "BUKA SISTEM LIVE"
                              : "LAUNCH LIVE SYSTEM"}
                          </span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </PanelBody>
                </Panel>
              );
            })}
          </div>
        </div>
      </Container>

      {/* IMAGE ZOOM LIGHTBOX MODAL */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-3d relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border-[var(--accent-gold)]/45 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            {/* Top Specular Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/60 to-transparent"
            />

            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-gold)]"
                />
                <p className="truncate font-mono text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                  {lightboxImage.title}
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setLightboxImage(null)}
                className="min-h-[44px] shrink-0 cursor-pointer rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)]/60 hover:text-[var(--accent-gold)]"
              >
                {isMalay ? "ESC / TUTUP ✕" : "ESC / CLOSE ✕"}
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px] p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[76vh] w-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] object-contain shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
