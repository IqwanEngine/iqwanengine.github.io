// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/projects/ProjectEvidenceGrid.tsx
// Purpose: Visual Proof Showcase Grid with Category Filters & Image Lightbox
// ==========================================
"use client";

import { useState } from "react";
import {
  Container,
  Panel,
  PanelBody,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import { PORTFOLIO_PROJECTS, type ProjectItem } from "@/data/portfolioEvidence";
import type { SupportedLocale } from "@/types/project";

const CATEGORIES = [
  "ALL",
  "FINTECH & WEB",
  "ALGO & QUANT",
  "AI & AUTOMATION",
  "DESKTOP & HUD",
] as const;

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

  const filteredProjects =
    selectedCategory === "ALL"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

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
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      <Container>
        {/* SECTION HEADER */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.16em] text-[var(--accent-gold)] uppercase">
              {isMalay
                ? "BUKTI SISTEM SEBENAR // PRODUCTION & R&D"
                : "DEPLOYED SYSTEMS // VISUAL EVIDENCE"}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {isMalay
                ? "Sistem & Infrastruktur Yang Telah Dibina"
                : "Production Systems & Live Architecture"}
            </h2>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded border px-3 py-1.5 font-mono text-[11px] tracking-wider transition ${
                    active
                      ? "border-[var(--accent-gold)] bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]"
                      : "border-[var(--border-hairline)] bg-zinc-900/60 text-[var(--text-muted)] hover:border-zinc-600 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* PROJECT CARDS GRID */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const currentIdx = activeImageIdx[project.id] ?? 0;
            const currentImg =
              project.images[currentIdx] ?? project.images[0] ?? "";
            const encodedImg = currentImg ? encodeURI(currentImg) : "";

            return (
              <Panel key={project.id} className="flex flex-col overflow-hidden">
                {/* SCREENSHOT PREVIEW */}
                <div className="group relative aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-zinc-950">
                  {encodedImg && (
                    <img
                      src={encodedImg}
                      alt={project.title}
                      onClick={() =>
                        setLightboxImage({
                          src: encodedImg,
                          title: project.title,
                        })
                      }
                      className="h-full w-full cursor-zoom-in object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  )}

                  {/* TOP BADGES */}
                  <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <TelemetryBadge variant="gold">
                      {project.status}
                    </TelemetryBadge>
                  </div>

                  {/* MULTI-SCREENSHOT SWITCHER */}
                  {project.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleNextImage(project)}
                      className="absolute right-2.5 bottom-2.5 cursor-pointer rounded border border-zinc-700 bg-black/80 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-sm transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      IMG {currentIdx + 1}/{project.images.length} ▸
                    </button>
                  )}
                </div>

                {/* PROJECT DETAILS */}
                <PanelBody className="flex flex-1 flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {project.category}
                    </p>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[var(--accent-gold)]">
                      {project.metrics}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[var(--border-hairline)] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--border-hairline)] bg-zinc-900/70 px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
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
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-gold)] transition hover:underline"
                      >
                        {isMalay ? "BUKA SISTEM LIVE" : "LAUNCH LIVE SYSTEM"} ↗
                      </a>
                    )}
                  </div>
                </PanelBody>
              </Panel>
            );
          })}
        </div>
      </Container>

      {/* IMAGE ZOOM LIGHTBOX MODAL */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-5xl overflow-hidden rounded-lg border border-[var(--accent-gold)]/50 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5">
              <p className="font-mono text-xs text-[var(--accent-gold)]">
                {lightboxImage.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="cursor-pointer font-mono text-xs text-zinc-400 hover:text-white"
              >
                [ ESC / CLOSE ✕ ]
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="max-h-[80vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </Section>
  );
}
