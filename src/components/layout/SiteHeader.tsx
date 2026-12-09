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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:border focus:border-[var(--accent-gold)] focus:bg-[var(--bg-elevated)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--text-primary)] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        {messages.accessibility.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/95 shadow-[0_4px_16px_-12px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <Container>
          <div className="flex h-16 items-center justify-between gap-5 lg:h-[4.5rem]">
            {/* Brand */}
            <Link
              href={homePath}
              className="group flex shrink-0 items-center gap-3 rounded-sm py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              <span
                aria-hidden="true"
                className="h-8 w-[3px] shrink-0 rounded-full bg-[var(--accent-gold)]/80 transition-all duration-200 group-hover:h-9 group-hover:bg-[var(--accent-gold)]"
              />

              <span className="flex flex-col">
                <span className="text-sm font-semibold tracking-[0.055em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-gold)] sm:text-[15px]">
                  {siteConfig.brandLockup}
                </span>

                <span className="mt-0.5 text-[10px] font-medium tracking-[0.11em] text-[var(--text-muted)]">
                  {siteConfig.brandSubtitle}
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label={messages.nav.primaryNavLabel}
              className="hidden items-center gap-5 xl:gap-7 lg:flex"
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
                      "relative inline-flex h-16 items-center whitespace-nowrap text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]",
                      "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:rounded-full after:transition-transform after:duration-200",
                      isActive
                        ? "text-[var(--accent-gold)] after:scale-x-100 after:bg-[var(--accent-gold)]"
                        : "text-[var(--text-secondary)] after:scale-x-0 after:bg-[var(--accent-gold)] hover:text-[var(--text-primary)] hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              {socialItems.length > 0 ? (
                <div className="flex items-center gap-3 border-r border-[var(--border-hairline)] pr-4">
                  {socialItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="text-[11px] text-[var(--accent-gold)]/80"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              ) : null}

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

            {/* Mobile Controls */}
            <div className="flex shrink-0 items-center gap-3 lg:hidden">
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
                className={cn(
                  "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                  mobileMenuOpen
                    ? "border-[var(--accent-gold)]/60 bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]/50 hover:text-[var(--accent-gold)]",
                )}
              >
                {mobileMenuOpen ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-[18px] w-[18px]"
                    fill="none"
                  >
                    <path
                      d="M5 5L15 15M15 5L5 15"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-[18px] w-[18px]"
                    fill="none"
                  >
                    <path
                      d="M3 5.5H17M3 10H17M3 14.5H17"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Navigation */}
        {mobileMenuOpen ? (
          <div
            id="mobile-navigation-drawer"
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)] shadow-[0_16px_28px_-16px_rgba(0,0,0,0.7)] lg:hidden"
          >
            <Container>
              <nav
                aria-label={messages.nav.mobileNavLabel}
                className="flex flex-col py-3"
              >
                {/* Navigation Links */}
                <div className="flex flex-col">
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
                          "flex min-h-12 items-center justify-between border-b border-[var(--border-hairline)]/70 px-3 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]",
                          isActive
                            ? "text-[var(--accent-gold)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/60 hover:text-[var(--text-primary)]",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="h-4 w-[2px] rounded-full bg-[var(--accent-gold)]"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="h-4 w-[2px] rounded-full bg-transparent"
                            />
                          )}

                          {item.label}
                        </span>

                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="text-xs text-[var(--accent-gold)]"
                          >
                            ✓
                          </span>
                        ) : null}
                      </Link>
                    );
                  })}
                </div>

                {/* Social Links */}
                {socialItems.length > 0 ? (
                  <div className="flex gap-5 border-b border-[var(--border-hairline)] py-4 px-3">
                    {socialItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                      >
                        {item.label}

                        <span
                          aria-hidden="true"
                          className="text-[11px] text-[var(--accent-gold)]"
                        >
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                ) : null}

                {/* Mobile CTA */}
                <div className="pt-4 pb-2">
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
