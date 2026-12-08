// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/contact/page.tsx
// Purpose: Contact Page with Executive Brief Launcher & 7-Channel Direct Hub
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactHubGrid } from "@/components/ContactHubGrid";
import { ContactBriefLauncher } from "@/components/resume/ContactBriefLauncher";
import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import { getMessages } from "@/data/messages";
import { buildLocalePath, isSupportedLocale } from "@/lib/i18n";
import { createLocalizedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  return createLocalizedMetadata(locale, "contact");
}

export default async function ContactShellPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const messages = getMessages(locale);
  const copy = messages.shellPages.contact;

  return (
    <div className="relative isolate overflow-hidden">
      {/* Ambient Gold Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Section spacing="spacious">
        <Container size="narrow">
          <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
            <Panel>
              <PanelHeader
                title={copy.eyebrow}
                meta={
                  <TelemetryBadge variant="gold">{copy.badge}</TelemetryBadge>
                }
              />
              <PanelBody className="relative space-y-7 overflow-hidden p-6 sm:p-8">
                {/* Subtle Top Specular Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent"
                />

                {/* Hero Copy */}
                <div className="space-y-3.5">
                  <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl sm:leading-tight">
                    {copy.title}
                  </h1>
                  <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px] sm:leading-relaxed">
                    {copy.description}
                  </p>
                </div>

                {/* Telemetry Notice Callout */}
                <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3.5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-amber-400/75"
                  />
                  <div className="flex items-start gap-3 pl-1">
                    <span
                      aria-hidden="true"
                      className="relative mt-1.5 flex h-2 w-2 shrink-0"
                    >
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/60 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                    </span>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                      {copy.pendingNote}
                    </p>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <ContactBriefLauncher
                    locale={locale}
                    ctaLabel={copy.requestBriefCta}
                    modalMessages={messages.executiveBriefModal}
                  />
                  <LinkButton
                    href={buildLocalePath(locale)}
                    variant="secondary"
                  >
                    {copy.backHomeCta}
                  </LinkButton>
                </div>
              </PanelBody>
            </Panel>
          </div>
        </Container>
      </Section>

      {/* Precision Section Divider */}
      <div
        aria-hidden="true"
        className="mx-auto flex max-w-4xl items-center justify-center px-6"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-hairline)] to-transparent" />
        <div className="mx-3 h-1.5 w-1.5 rotate-45 border border-amber-400/50 bg-[var(--bg-obsidian)]" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-hairline)] to-transparent" />
      </div>

      {/* 7-Channel Direct Hub */}
      <div className="relative pb-10">
        <ContactHubGrid locale={locale} />
      </div>
    </div>
  );
}
