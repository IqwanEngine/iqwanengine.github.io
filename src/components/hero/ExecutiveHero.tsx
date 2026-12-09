// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/hero/ExecutiveHero.tsx
// Purpose: Premium Executive Portfolio Hero
// UI Direction: Refined, Human-Centred & Recruiter-Friendly
// ==========================================
"use client";

import Link from "next/link";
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
import type { Messages } from "@/data/messages";
import { getProfileMedia } from "@/data/portfolioEvidence";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

export interface ExecutiveHeroProps {
  locale: SupportedLocale;
  messages: Messages;
}

export function ExecutiveHero({ locale, messages }: ExecutiveHeroProps) {
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const hero = messages.homePage.hero;
  const profile = getProfileMedia(locale);

  const summaryPoints =
    hero.profileSummaryPoints ??
    (hero.profileSummary ? [hero.profileSummary] : []);

  return (
    <>
      <Section
        spacing="spacious"
        className="relative isolate overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
      >
        {/* Refined Background - Soft Editorial Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_85%_5%,rgba(212,175,55,0.10),transparent_42%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 bg-gradient-to-t from-[var(--bg-surface)]/20 to-transparent"
        />

        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* ==================================
                LEFT COLUMN - INTRODUCTION
            ================================== */}
            <div className="flex flex-col gap-8 lg:col-span-7">
              {/* Professional Introduction */}
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[var(--accent-gold)]"
                  />
                  <p className="text-[11px] font-semibold tracking-[0.20em] text-[var(--accent-gold)] uppercase">
                    {hero.eyebrow}
                  </p>
                </div>

                <p className="text-sm font-medium tracking-wide text-[var(--text-muted)] sm:text-base">
                  {hero.identityLine}
                </p>
              </div>

              {/* Main Headline */}
              <div className="flex max-w-3xl flex-col gap-5">
                <h1 className="text-4xl leading-[1.12] font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]">
                  {hero.headline}
                </h1>

                <p className="max-w-2xl text-base leading-[1.85] text-[var(--text-secondary)] sm:text-lg sm:leading-[1.85]">
                  {hero.supportingCopy}
                </p>
              </div>

              {/* Primary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LinkButton href="#evidence" variant="primary" size="lg">
                  {hero.primaryCta}
                </LinkButton>

                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => setBriefModalOpen(true)}
                >
                  {hero.secondaryCta}
                </Button>
              </div>

              {/* Secondary Navigation */}
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--border-hairline)] pt-6">
                <Link
                  href={buildLocalePath(locale, "/projects")}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span>{hero.projectsLink}</span>
                  <span
                    aria-hidden="true"
                    className="text-[var(--accent-gold)] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>

                <Link
                  href={buildLocalePath(locale, "/security")}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span>{hero.securityLink}</span>
                  <span
                    aria-hidden="true"
                    className="text-[var(--accent-gold)] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>

                <span className="text-xs text-[var(--text-muted)]">
                  {hero.linksPendingNote}
                </span>
              </div>

              {/* Direct Contact */}
              <div className="pt-1">
                <DirectContactBar locale={locale} />
              </div>
            </div>

            {/* ==================================
                RIGHT COLUMN - PROFILE
            ================================== */}
            <div className="relative lg:col-span-5 lg:pl-2">
              <div className="relative">
                {/* Decorative Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[var(--accent-gold)]/10"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -left-5 h-24 w-24 rounded-full border border-[var(--accent-gold)]/10"
                />

                {/* Main Profile Card */}
                <Panel className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_24px_70px_-32px_rgba(0,0,0,0.75)]">
                  <PanelHeader
                    title={hero.snapshotHeader}
                    meta={
                      <span className="inline-flex items-center rounded-full border border-[var(--accent-gold)]/25 bg-[var(--accent-gold-dim)] px-3 py-1 text-[10px] font-semibold tracking-wide text-[var(--accent-gold)]">
                        {hero.snapshotBadge}
                      </span>
                    }
                  />

                  <PanelBody className="relative flex flex-col gap-7 overflow-hidden p-5 sm:p-7">
                    {/* Subtle Top Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
                    />

                    {/* Profile Identity */}
                    <div className="flex items-center gap-5 border-b border-[var(--border-hairline)] pb-6">
                      <div className="relative shrink-0">
                        <img
                          src={encodeURI(profile.avatarUrl)}
                          alt={profile.name}
                          className="h-20 w-20 rounded-xl border border-[var(--accent-gold)]/35 bg-zinc-900 object-cover object-top shadow-[0_8px_24px_rgba(0,0,0,0.25)] sm:h-24 sm:w-24"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                          {profile.name}
                        </p>

                        <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--accent-gold)]">
                          {profile.role}
                        </p>

                        <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-3.5 w-3.5 shrink-0"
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
                        </div>
                      </div>
                    </div>

                    {/* Professional Summary */}
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <h2 className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                          {hero.profileSummaryLabel}
                        </h2>

                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-[var(--border-hairline)]"
                        />
                      </div>

                      <ul className="flex flex-col gap-3">
                        {summaryPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-[1.75] text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Areas of Expertise */}
                    <div className="flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-6">
                      <div className="flex items-center gap-3">
                        <h2 className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                          {hero.focusAreasLabel}
                        </h2>

                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-[var(--border-hairline)]"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {hero.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--accent-gold)]/40 hover:text-[var(--accent-gold)]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Additional Profile Information */}
                    <div className="relative rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/70 px-4 py-4">
                      <div className="flex flex-col gap-2">
                        <p className="text-[10px] font-semibold tracking-[0.15em] text-[var(--accent-gold)] uppercase">
                          {hero.interfaceMetaLabel}
                        </p>

                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          {hero.interfaceMetaValue}
                        </p>
                      </div>
                    </div>
                  </PanelBody>
                </Panel>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Resume Request Modal - Original Behaviour Preserved */}
      <ResumeRequestModal
        open={briefModalOpen}
        onClose={() => setBriefModalOpen(false)}
        messages={messages.executiveBriefModal}
        locale={locale}
      />
    </>
  );
}
