"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ResumeRequestModal } from "@/components/resume/ResumeRequestModal";
import { Button, Container } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/cn";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface SiteHeaderProps {
  locale: SupportedLocale;
  messages: Messages;
}

export function SiteHeader({ locale, messages }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [briefModalOpen, setBriefModalOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const homePath = buildLocalePath(locale);
  const navItems = [
    {
      label: messages.nav.systems,
      href: `${homePath}#systems`,
      matchPath: null,
    },
    {
      label: messages.nav.projects,
      href: buildLocalePath(locale, "/projects"),
      matchPath: buildLocalePath(locale, "/projects"),
    },
    {
      label: messages.nav.sandbox,
      href: `${homePath}#sandbox`,
      matchPath: null,
    },
    {
      label: messages.nav.security,
      href: buildLocalePath(locale, "/security"),
      matchPath: buildLocalePath(locale, "/security"),
    },
    {
      label: messages.nav.contact,
      href: buildLocalePath(locale, "/contact"),
      matchPath: buildLocalePath(locale, "/contact"),
    },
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
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:border focus:border-[var(--accent-gold)] focus:bg-[var(--bg-elevated)] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--text-primary)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        {messages.accessibility.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/95 backdrop-blur-sm">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              href={homePath}
              className="group flex flex-col rounded-[var(--radius-sm)] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)] sm:text-sm">
                {siteConfig.brandLockup}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)]">
                {siteConfig.brandSubtitle}
              </span>
            </Link>

            <nav
              aria-label={messages.nav.primaryNavLabel}
              className="hidden items-center gap-1 lg:flex"
            >
              {navItems.map((item) => {
                const isActive =
                  item.matchPath !== null && pathname === item.matchPath;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-[var(--radius-sm)] px-3 py-1.5 font-mono text-xs tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                      isActive
                        ? "bg-[var(--bg-elevated)] text-[var(--accent-gold)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {socialItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[var(--radius-sm)] px-2.5 py-1.5 font-mono text-xs tracking-wide text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setBriefModalOpen(true)}
              >
                {messages.nav.executiveBrief}
              </Button>
              <LanguageSwitcher
                locale={locale}
                messages={messages.languageSwitcher}
              />
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <LanguageSwitcher
                locale={locale}
                messages={messages.languageSwitcher}
              />
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={
                  mobileMenuOpen
                    ? messages.nav.menuClose
                    : messages.nav.menuOpen
                }
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {mobileMenuOpen ? "✕" : "≡"}
              </button>
            </div>
          </div>
        </Container>

        {mobileMenuOpen ? (
          <div
            id="mobile-navigation-drawer"
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:hidden"
          >
            <Container>
              <nav
                aria-label={messages.nav.mobileNavLabel}
                className="flex flex-col gap-1 py-4"
              >
                {navItems.map((item) => {
                  const isActive =
                    item.matchPath !== null && pathname === item.matchPath;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "rounded-[var(--radius-sm)] px-3 py-2.5 font-mono text-xs tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                        isActive
                          ? "bg-[var(--bg-elevated)] text-[var(--accent-gold)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                {socialItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-[var(--radius-sm)] px-3 py-2.5 font-mono text-xs tracking-wide text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="mt-2 border-t border-[var(--border-hairline)] pt-3">
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setBriefModalOpen(true);
                    }}
                  >
                    {messages.nav.executiveBrief}
                  </Button>
                </div>
              </nav>
            </Container>
          </div>
        ) : null}
      </header>

      <ResumeRequestModal
        open={briefModalOpen}
        onClose={() => setBriefModalOpen(false)}
        messages={messages.executiveBriefModal}
        locale={locale}
      />
    </>
  );
}
