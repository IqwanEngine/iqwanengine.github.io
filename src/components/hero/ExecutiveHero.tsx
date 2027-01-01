// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/hero/ExecutiveHero.tsx
// Purpose: Cinema-Grade Executive Hero — 3D particle core, glass profile
//          chamber, live pipeline and direct contact rail.
// ==========================================
"use client";

import { useState } from "react";
import { DirectContactBar } from "@/components/DirectContactBar";
import { ResumeRequestModal } from "@/components/resume/ResumeRequestModal";
import {
  Button,
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
} from "@/components/ui";
import { CosmicNetworkBg } from "@/components/visuals/CosmicNetworkBg";
import { QuantitativeCoreCanvas } from "@/components/visuals/QuantitativeCoreCanvas";
import type { Messages } from "@/data/messages";
import { getProfileMedia } from "@/data/portfolioEvidence";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

export interface ExecutiveHeroProps {
  locale: SupportedLocale;
  messages: Messages;
}

function splitStageLabel(label: string): string[] {
  if (label.length <= 16) return [label];
  const words = label.split(" ");
  let bestIndex = Math.ceil(words.length / 2);
  let bestDiff = Number.POSITIVE_INFINITY;

  for (let index = 1; index < words.length; index += 1) {
    const left = words.slice(0, index).join(" ").length;
    const right = words.slice(index).join(" ").length;
    const diff = Math.abs(left - right);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIndex = index;
    }
  }

  return [
    words.slice(0, bestIndex).join(" "),
    words.slice(bestIndex).join(" "),
  ];
}

const PIPELINE_NODE_X = [0, 132, 264] as const;

function SystemPipelineSvg({ stages }: { stages: string[] }) {
  const labels = stages.map(splitStageLabel);
  const ariaLabel = stages.join(" → ");

  return (
    <svg
      viewBox="0 0 360 86"
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full drop-shadow-[0_0_18px_rgba(229,185,76,0.12)]"
    >
      <title>{ariaLabel}</title>

      <path d="M96 43 H132" className="pipeline-base" />
      <path d="M228 43 H264" className="pipeline-base" />

      <path d="M96 43 H132" className="pipeline-flow" />
      <path d="M96 43 H132" className="pipeline-flow pipeline-delay-1" />
      <path d="M228 43 H264" className="pipeline-flow pipeline-delay-1" />
      <path d="M228 43 H264" className="pipeline-flow pipeline-delay-2" />

      {PIPELINE_NODE_X.map((x, index) => {
        const lines = labels[index] ?? [];
        const isCenter = index === 1;

        return (
          <g key={`${x}-${index}`}>
            <rect
              x={x}
              y={13}
              width={96}
              height={60}
              rx={8}
              className={`pipeline-node ${isCenter ? "pipeline-node-accent" : ""}`}
            />

            <circle
              cx={x + 11}
              cy={24}
              r={2}
              fill="var(--accent-gold)"
              className="pipeline-pulse"
            />

            <text
              x={x + 48}
              y={lines.length > 1 ? 42 : 47}
              textAnchor="middle"
              fontSize={8.5}
              fontFamily="var(--font-mono)"
              fontWeight={600}
              fill="var(--text-primary)"
            >
              {lines.map((line, lineIndex) => (
                <tspan key={line} x={x + 48} dy={lineIndex === 0 ? 0 : 11}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ExecutiveHero({ locale, messages }: ExecutiveHeroProps) {
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const hero = messages.homePage.hero;
  const profile = getProfileMedia(locale);
  const sandboxPath = buildLocalePath(locale, "/sandbox");
  const projectsPath = buildLocalePath(locale, "/projects");

  return (
    <>
      <Section
        spacing="default"
        className="relative isolate overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
      >
        <CosmicNetworkBg className="z-0" />
        <QuantitativeCoreCanvas
          variant="hero"
          tone="gold"
          interactive
          className="z-0 opacity-75"
        />
        <div aria-hidden="true" className="cosmic-hero-scrim z-[1]" />
        <div
          aria-hidden="true"
          className="grid-floor-3d pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 opacity-50"
        />
        <div
          aria-hidden="true"
          className="scanline-overlay pointer-events-none absolute inset-0 z-[1] opacity-40"
        />

        <Container className="relative z-10 py-2 sm:py-5 lg:py-7">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* LEFT — HOOK & ACTIONS */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="flex flex-col items-start gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-gradient-to-r from-[var(--accent-gold)] to-transparent"
                  />
                  <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase sm:text-[11px]">
                    {hero.eyebrow}
                  </p>
                </div>

                <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase sm:text-xs">
                  {hero.identityLine}
                </p>
              </div>

              <div className="flex max-w-3xl flex-col gap-3.5">
                <h1 className="hero-display text-[var(--text-primary)]">
                  {hero.headline}
                </h1>

                <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                  {hero.supportingCopy}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <LinkButton
                  href={projectsPath}
                  variant="primary"
                  size="lg"
                  className="min-h-[48px] px-6 shadow-[0_18px_44px_-18px_rgba(229,185,76,0.55)]"
                >
                  {hero.primaryCta}
                </LinkButton>

                <LinkButton
                  href={sandboxPath}
                  variant="secondary"
                  size="lg"
                  className="min-h-[48px] px-6"
                >
                  {hero.secondaryCta}
                </LinkButton>

                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  className="min-h-[48px] px-5"
                  onClick={() => setBriefModalOpen(true)}
                >
                  {hero.briefCta}
                </Button>
              </div>

              <DirectContactBar locale={locale} />

              {/* Core capability proof rail */}
              <div
                className="grid max-w-3xl grid-cols-2 gap-2"
                aria-label={hero.focusAreasLabel}
              >
                {hero.focusAreas.slice(0, 4).map((area, index) => (
                  <div
                    key={area}
                    className="group flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/60 px-2.5 py-2 backdrop-blur-md transition-colors duration-200 hover:border-[var(--accent-gold)]/45 sm:gap-3 sm:px-3.5 sm:py-2.5"
                  >
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent-cyan)]"
                    />
                    <span className="text-[10.5px] leading-snug font-medium text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)] sm:text-xs">
                      {area}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — 3D GLASS PROFILE CHAMBER */}
            <div className="scene-3d lg:col-span-5">
              <div className="preserve-3d relative">
                <div
                  aria-hidden="true"
                  className="pulse-ring pointer-events-none absolute -top-6 -right-6 -z-10 h-40 w-40 rounded-full border border-[var(--accent-gold)]/25"
                />
                <Panel className="glass-3d monolith-card monolith-card-deep relative overflow-hidden rounded-2xl">
                  <PanelHeader
                    title={hero.snapshotHeader}
                    meta={
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/30 bg-[var(--accent-gold-dim)] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[var(--accent-gold)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                        />
                        {hero.snapshotBadge}
                      </span>
                    }
                  />

                  <PanelBody className="relative flex flex-col gap-4 overflow-hidden p-4 sm:p-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
                    />

                    <div className="depth-chip flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={encodeURI(profile.avatarUrl)}
                        alt={profile.name}
                        className="h-16 w-16 shrink-0 rounded-2xl border border-[var(--accent-gold)]/45 bg-zinc-900 object-cover object-top shadow-[0_12px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/10"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                          {profile.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-[var(--accent-gold)] sm:text-[13px]">
                          {profile.role}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-3 w-3 shrink-0"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          >
                            <path
                              d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          <span className="truncate">
                            Selangor, Malaysia • UTC+8
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 p-3 sm:p-4">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.10),transparent_60%)]"
                      />
                      <div className="relative mb-2 flex items-center justify-between gap-2">
                        <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                          {hero.pipelineLabel}
                        </p>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                        />
                        <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--accent-cyan)] uppercase">
                          {locale === "ms" ? "LANGSUNG" : "LIVE"}
                        </span>
                      </div>

                      <SystemPipelineSvg stages={hero.pipelineStages} />
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {hero.focusAreas.slice(0, 4).map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/80 px-2 py-1.5 text-[10px] leading-snug font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-gold)]/40 hover:text-[var(--accent-gold)] sm:px-2.5 sm:text-[11px]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]"
                          />
                          <span>{area}</span>
                        </span>
                      ))}
                    </div>
                  </PanelBody>
                </Panel>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ResumeRequestModal
        open={briefModalOpen}
        onClose={() => setBriefModalOpen(false)}
        messages={messages.executiveBriefModal}
        locale={locale}
      />
    </>
  );
}
