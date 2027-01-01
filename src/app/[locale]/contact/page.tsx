// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/contact/page.tsx
// Purpose: 3D Executive Contact Dock & Executive Brief Request
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactDock } from "@/components/ContactDock";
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

export default async function ContactPage({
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
    <div className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[48rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,transparent_70%)] blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="grid-floor-3d pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 opacity-35"
      />

      <Section spacing="default">
        <Container className="space-y-10">
          <header className="max-w-3xl space-y-4">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--accent-gold)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
              />
              {copy.eyebrow}
            </p>
            <h1 className="page-display text-[var(--text-primary)]">
              {copy.title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-lg">
              {copy.description}
            </p>
          </header>

          <ContactDock
            locale={locale}
            heading={copy.channelsHeading}
            description={copy.channelsDescription}
            availabilityNote={copy.availabilityNote}
          />

          {/* Executive Brief Request */}
          <Panel className="glass-3d relative overflow-hidden rounded-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.14),transparent_68%)]"
            />
            <PanelHeader
              title={copy.briefHeading}
              meta={<TelemetryBadge variant="gold">PDF</TelemetryBadge>}
            />
            <PanelBody className="relative flex flex-col gap-4 p-4 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
                <div className="space-y-3 lg:col-span-8">
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {copy.briefDescription}
                  </p>
                  <div className="relative overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-4 py-3.5">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
                    />
                    <p className="pl-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {copy.briefNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4 lg:col-span-4 lg:flex-col lg:items-stretch lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <ContactBriefLauncher
                    locale={locale}
                    ctaLabel={copy.requestBriefCta}
                    modalMessages={messages.executiveBriefModal}
                  />
                  <a
                    href="/IqwanEngine-Executive-Brief.pdf"
                    download
                    className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/10 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase transition-colors hover:bg-[var(--accent-gold)]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {locale === "ms"
                      ? "Muat Turun PDF Brief"
                      : "Download Brief PDF"}
                  </a>
                  <LinkButton
                    href={buildLocalePath(locale, "/services")}
                    variant="ghost"
                    size="md"
                  >
                    {locale === "ms" ? "Lihat Servis" : "View Services"}
                  </LinkButton>
                </div>
              </div>
            </PanelBody>
          </Panel>
        </Container>
      </Section>
    </div>
  );
}
