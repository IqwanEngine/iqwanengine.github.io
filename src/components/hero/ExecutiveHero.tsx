// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/hero/ExecutiveHero.tsx
// Purpose: Executive Hero with Localized Profile Avatar, Bullet Capabilities & Direct Contact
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
  TelemetryBadge,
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
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* LEFT COLUMN: HOOK, CTA & DIRECT CONTACT */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-2.5">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[var(--accent-gold)] uppercase">
                  {hero.eyebrow}
                </p>
                <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
                  {hero.identityLine}
                </p>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {hero.headline}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {hero.supportingCopy}
              </p>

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

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-5 font-mono text-xs">
                <Link
                  href={buildLocalePath(locale, "/projects")}
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {hero.projectsLink} →
                </Link>
                <Link
                  href={buildLocalePath(locale, "/security")}
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {hero.securityLink} →
                </Link>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {hero.linksPendingNote}
                </span>
              </div>

              {/* 1-CLICK SOCIAL & DIRECT CONTACT BAR */}
              <DirectContactBar locale={locale} />
            </div>

            {/* RIGHT COLUMN: PROFILE CARD & BULLET SNAPSHOT */}
            <div className="lg:col-span-5">
              <Panel>
                <PanelHeader
                  title={hero.snapshotHeader}
                  meta={
                    <TelemetryBadge variant="gold">
                      {hero.snapshotBadge}
                    </TelemetryBadge>
                  }
                />
                <PanelBody className="space-y-5">
                  {/* EXECUTIVE AVATAR & IDENTITY */}
                  <div className="flex items-center gap-4 border-b border-[var(--border-hairline)] pb-4">
                    <img
                      src={encodeURI(profile.avatarUrl)}
                      alt={profile.name}
                      className="h-16 w-16 shrink-0 rounded-md border border-[var(--accent-gold)]/60 bg-zinc-900 object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-[var(--text-primary)]">
                        {profile.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--accent-gold)]">
                        {profile.role}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                        Selangor, Malaysia • UTC+8
                      </p>
                    </div>
                  </div>

                  {/* BULLET CAPABILITIES */}
                  <div className="space-y-2.5">
                    <h2 className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {hero.profileSummaryLabel}
                    </h2>
                    <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {summaryPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-mono text-xs text-[var(--accent-gold)]">
                            ▸
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CORE TECH BADGES */}
                  <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                    <h2 className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {hero.focusAreasLabel}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {hero.focusAreas.map((area) => (
                        <TelemetryBadge key={area} variant="neutral">
                          {area}
                        </TelemetryBadge>
                      ))}
                    </div>
                  </div>

                  {/* SYSTEM STATUS META */}
                  <div className="border-t border-[var(--border-hairline)] pt-4 font-mono text-xs">
                    <p className="text-[11px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      {hero.interfaceMetaLabel}
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      {hero.interfaceMetaValue}
                    </p>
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
