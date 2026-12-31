// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/contact/page.tsx
// Purpose: Clean 2-Column Contact Page & Executive Brief Request
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
import { CONTACT_CHANNELS } from "@/data/portfolioEvidence";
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
  const isMalay = locale === "ms";

  const channels = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "+6017-213 5172",
      href: CONTACT_CHANNELS.getWhatsAppUrl(isMalay ? "bm" : "en"),
      external: true,
      accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      hover: "hover:border-emerald-500/50",
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.435 5.172L2 22l4.969-1.408A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
        </svg>
      ),
    },
    {
      id: "telegram",
      label: "Telegram",
      handle: "@H1Goldz",
      href: CONTACT_CHANNELS.telegram,
      external: true,
      accent: "text-sky-400 border-sky-500/30 bg-sky-500/10",
      hover: "hover:border-sky-500/50",
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
    {
      id: "email",
      label: isMalay ? "Emel" : "Email",
      handle: CONTACT_CHANNELS.email,
      href: `mailto:${CONTACT_CHANNELS.email}`,
      external: false,
      accent: "text-[var(--accent-gold)] border-[var(--accent-gold)]/30 bg-[var(--accent-gold-dim)]",
      hover: "hover:border-[var(--accent-gold)]/60",
      icon: (
        <svg
          className="h-5 w-5 fill-none stroke-current stroke-2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "/in/iqwanengine-automation",
      href: CONTACT_CHANNELS.linkedin,
      external: true,
      accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
      hover: "hover:border-blue-500/50",
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@IqwanEngine",
      href: CONTACT_CHANNELS.github,
      external: true,
      accent: "text-[var(--text-primary)] border-white/15 bg-white/5",
      hover: "hover:border-[var(--accent-gold)]/50",
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[22rem] w-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.11)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Section spacing="default">
        <Container className="space-y-6">
          <header className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent-gold)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
              />
              {copy.eyebrow}
            </p>
            <h1 className="text-2xl leading-[1.15] font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {copy.title}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {copy.description}
            </p>
          </header>

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
            {/* Direct Channels */}
            <Panel className="relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
              />
              <PanelHeader title={copy.channelsHeading} />
              <PanelBody className="flex flex-col gap-3.5 p-4 sm:p-6">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {copy.channelsDescription}
                </p>

                <ul className="flex flex-col gap-2.5">
                  {channels.map((channel) => (
                    <li key={channel.id}>
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={`group flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-surface)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${channel.hover}`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${channel.accent}`}
                        >
                          {channel.icon}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-[var(--text-primary)]">
                            {channel.label}
                          </span>
                          <span className="block truncate font-mono text-xs text-[var(--text-muted)]">
                            {channel.handle}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className="shrink-0 font-mono text-sm text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent-gold)]"
                        >
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="border-t border-[var(--border-hairline)] pt-3.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {copy.availabilityNote}
                </p>
              </PanelBody>
            </Panel>

            {/* Executive Brief Request */}
            <Panel className="relative flex h-full flex-col overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
              />
              <PanelHeader
                title={copy.briefHeading}
                meta={<TelemetryBadge variant="gold">PDF</TelemetryBadge>}
              />
              <PanelBody className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {copy.briefDescription}
                </p>

                <div className="relative overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3.5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
                  />
                  <p className="pl-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {copy.briefNote}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <ContactBriefLauncher
                    locale={locale}
                    ctaLabel={copy.requestBriefCta}
                    modalMessages={messages.executiveBriefModal}
                  />
                  <LinkButton
                    href={buildLocalePath(locale)}
                    variant="ghost"
                    size="md"
                  >
                    {copy.backHomeCta}
                  </LinkButton>
                </div>
              </PanelBody>
            </Panel>
          </div>
        </Container>
      </Section>
    </div>
  );
}
