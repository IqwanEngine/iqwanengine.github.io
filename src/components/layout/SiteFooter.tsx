import Link from "next/link";
import { Container } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { getPrimaryNavItems } from "@/data/navigation";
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
  const navItems = getPrimaryNavItems(locale);

  const socialItems = [
    siteConfig.linkedinUrl
      ? { label: messages.nav.linkedin, href: siteConfig.linkedinUrl }
      : null,
    siteConfig.githubUrl
      ? { label: messages.nav.github, href: siteConfig.githubUrl }
      : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <footer className="relative isolate z-10 overflow-hidden border-t border-white/10 bg-[#070B14]/88 backdrop-blur-xl">
      {/* Top Specular Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
      />

      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-14">
          {/* Column 1: Brand Lockup & Positioning */}
          <div className="flex flex-col gap-5 md:col-span-5">
            <Link
              href={homePath}
              className="group inline-flex w-fit items-center gap-3 rounded-xl py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-950 ring-1 ring-amber-400/40 transition-[box-shadow] duration-200 group-hover:ring-2 group-hover:ring-amber-300/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/iqwanengine.webp"
                  alt=""
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-gold)] sm:text-sm">
                  {siteConfig.brandLockup}
                </span>
                <span className="font-mono text-[10px] tracking-[0.13em] text-[var(--accent-gold)]">
                  {siteConfig.brandSubtitle}
                </span>
              </span>
            </Link>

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
                className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"
              />
            </div>

            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 md:flex-col md:gap-1.5">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[10px] text-[var(--border-active)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]"
                    >
                      ▸
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={buildLocalePath(locale, "/services")}
                  className="group inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[var(--border-active)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]"
                  >
                    ▸
                  </span>
                  <span>{locale === "ms" ? "Servis" : "Services"}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={buildLocalePath(locale, "/privacy")}
                  className="group inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[var(--border-active)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]"
                  >
                    ▸
                  </span>
                  <span>{locale === "ms" ? "Polisi Privasi" : "Privacy"}</span>
                </Link>
              </li>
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
                className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/55 px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] backdrop-blur-md transition-all duration-150 hover:border-sky-400/35 hover:bg-slate-900/75 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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

            <div className="glass-panel relative overflow-hidden rounded-lg px-3.5 py-3">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-cyan)]/70"
              />
              <p className="pl-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                {messages.footer.privacyNote}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
            />
            <p className="font-mono text-[11px] tracking-wide text-[var(--text-muted)]">
              {messages.footer.copyright}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="hidden h-px w-24 bg-gradient-to-r from-transparent via-[var(--accent-cyan)]/35 to-transparent sm:block"
          />
        </div>
      </Container>
    </footer>
  );
}
