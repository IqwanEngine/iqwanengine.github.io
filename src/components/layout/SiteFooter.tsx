import Link from 'next/link';
import { Container } from '@/components/ui';
import type { Messages } from '@/data/messages';
import { siteConfig } from '@/data/site-config';
import { buildLocalePath } from '@/lib/i18n';
import type { SupportedLocale } from '@/types/project';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface SiteFooterProps {
  locale: SupportedLocale;
  messages: Messages;
}

export function SiteFooter({ locale, messages }: SiteFooterProps) {
  const homePath = buildLocalePath(locale);
  const navItems = [
    { label: messages.nav.systems, href: `${homePath}#systems` },
    { label: messages.nav.projects, href: buildLocalePath(locale, '/projects') },
    { label: messages.nav.sandbox, href: `${homePath}#sandbox` },
    { label: messages.nav.security, href: buildLocalePath(locale, '/security') },
    { label: messages.nav.contact, href: buildLocalePath(locale, '/contact') },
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
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <Container>
        <div className="grid gap-8 py-10 md:grid-cols-3 md:py-12">
          <div className="space-y-3">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)]">
                {siteConfig.brandLockup}
              </p>
              <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--accent-gold)]">
                {siteConfig.brandSubtitle}
              </p>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
              {messages.footer.positioning}
            </p>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {messages.footer.copyright}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
              {messages.footer.navigationHeading}
            </h2>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
              {messages.footer.governanceHeading}
            </h2>

            <div className="flex flex-wrap items-center gap-3">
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
                  className="font-mono text-xs text-[var(--text-secondary)] underline decoration-[var(--border-active)] underline-offset-4 transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {socialItems.length === 0 ? (
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                {messages.footer.socialPendingNote}
              </p>
            ) : null}

            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              {messages.footer.privacyNote}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
