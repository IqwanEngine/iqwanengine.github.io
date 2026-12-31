// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/hero/ExecutiveHero.tsx
// Purpose: Compact Executive Hero with Glass Profile & Animated Pipeline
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

  return [words.slice(0, bestIndex).join(" "), words.slice(bestIndex).join(" ")];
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
      className="h-auto w-full"
    >
      <title>{ariaLabel}</title>

      {/* Base connectors */}
      <path d="M96 43 H132" className="pipeline-base" />
      <path d="M228 43 H264" className="pipeline-base" />

      {/* Animated signal flows */}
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
                <tspan
                  key={line}
                  x={x + 48}
                  dy={lineIndex === 0 ? 0 : 11}
                >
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
        className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
      >
        <CosmicNetworkBg />
        <div aria-hidden="true" className="cosmic-hero-scrim" />

        <Container className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* LEFT — HOOK & ACTIONS */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="flex flex-col items-start gap-2.5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[var(--accent-gold)]"
                  />
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-gold)] uppercase sm:text-[11px]">
                    {hero.eyebrow}
                  </p>
                </div>

                <p className="text-xs font-medium tracking-wide text-[var(--text-muted)] sm:text-sm">
                  {hero.identityLine}
                </p>
              </div>

              <div className="flex max-w-3xl flex-col gap-4">
                <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                  {hero.headline}
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {hero.supportingCopy}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <LinkButton href={projectsPath} variant="primary" size="lg">
                  {hero.primaryCta}
                </LinkButton>

                <LinkButton href={sandboxPath} variant="secondary" size="lg">
                  {hero.secondaryCta}
                </LinkButton>

                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={() => setBriefModalOpen(true)}
                >
                  {hero.briefCta}
                </Button>
              </div>

              <DirectContactBar locale={locale} />
            </div>

            {/* RIGHT — GLASS PROFILE + LIVE PIPELINE */}
            <div className="lg:col-span-5">
              <Panel className="hero-glass-card relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_70px_-32px_rgba(0,0,0,0.75)] backdrop-blur-md">
                <PanelHeader
                  title={hero.snapshotHeader}
                  meta={
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/25 bg-[var(--accent-gold-dim)] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[var(--accent-gold)]">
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
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
                  />

                  {/* Identity */}
                  <div className="flex items-center gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={encodeURI(profile.avatarUrl)}
                      alt={profile.name}
                      className="h-14 w-14 shrink-0 rounded-xl border border-[var(--accent-gold)]/35 bg-zinc-900 object-cover object-top shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-semibold tracking-tight text-[var(--text-primary)]">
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

                  {/* Live Pipeline */}
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/80 p-3 sm:p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                        {hero.pipelineLabel}
                      </p>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                      />
                    </div>

                    <SystemPipelineSvg stages={hero.pipelineStages} />
                  </div>

                  {/* Capability Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {hero.focusAreas.slice(0, 4).map((area) => (
                      <span
                        key={area}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-gold)]/40 hover:text-[var(--accent-gold)] sm:text-xs"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[var(--accent-gold)]"
                        />
                        {area}
                      </span>
                    ))}
                  </div>
                </PanelBody>
              </Panel>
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
