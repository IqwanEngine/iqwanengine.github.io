import Link from "next/link";
import { Container } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { siteConfig } from "@/data/site-config";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface SiteFooterProps {
  locale: SupportedLocale;
  messages: Messages;
}

export function SiteFooter({ locale, messages }: SiteFooterProps) {
  const homePath = buildLocalePath(locale);
  const navItems = [
    { label: messages.nav.systems, href: `${homePath}#systems` },
    {
      label: messages.nav.projects,
      href: buildLocalePath(locale, "/projects"),
    },
    { label: messages.nav.sandbox, href: `${homePath}#sandbox` },
    {
      label: messages.nav.security,
      href: buildLocalePath(locale, "/security"),
    },
    { label: messages.nav.contact, href: buildLocalePath(locale, "/contact") },
  ];

  const socialItems = [
    siteConfig.linkedinUrl
      ? { label: messages.nav.linkedin, href: siteConfig.linkedinUrl }
      : null,
    siteConfig.githubUrl
      ? { label: messages.nav.github, href: siteConfig.githubUrl }
      : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <footer className="relative isolate overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Top Specular Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
      />

      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[18rem] w-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-14">
          {/* Column 1: Brand Lockup & Positioning */}
          <div className="flex flex-col gap-5 md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-[var(--accent-gold)] via-[var(--accent-gold)]/60 to-transparent"
              />
              <div className="flex flex-col gap-0.5">
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--text-primary)] sm:text-sm">
                  {siteConfig.brandLockup}
                </p>
                <p className="font-mono text-[10px] tracking-[0.13em] text-[var(--accent-gold)]">
                  {siteConfig.brandSubtitle}
                </p>
              </div>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
              {messages.footer.positioning}
            </p>
          </div>

          {/* Column 2: Primary Navigation */}
          <div className="flex flex-col gap-4 md:col-span-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
              />
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                {messages.footer.navigationHeading}
              </h2>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
              />
            </div>

            <ul className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 rounded-[var(--radius-sm)] py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[10px] text-[var(--border-active)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-gold)]"
                    >
                      ▸
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Governance, Locale & Channels */}
          <div className="flex flex-col gap-4 md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
              />
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                {messages.footer.governanceHeading}
              </h2>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <LanguageSwitcher
                locale={locale}
                messages={messages.languageSwitcher}
              />
              {socialItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-all duration-150 hover:border-[var(--accent-gold)]/55 hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[var(--accent-gold)]/80"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>

            {socialItems.length === 0 ? (
              <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                {messages.footer.socialPendingNote}
              </p>
            ) : null}

            <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-3">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/70"
              />
              <p className="pl-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                {messages.footer.privacyNote}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Copyright Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] py-5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
            />
            <p className="font-mono text-[11px] tracking-wide text-[var(--text-muted)]">
              {messages.footer.copyright}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="hidden h-px w-24 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent sm:block"
          />
        </div>
      </Container>
    </footer>
  );
}
