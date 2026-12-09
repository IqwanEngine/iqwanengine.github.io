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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:border focus:border-[var(--accent-gold)] focus:bg-[var(--bg-elevated)] focus:px-3.5 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--text-primary)] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        {messages.accessibility.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/90 shadow-[0_12px_36px_-22px_rgba(0,0,0,0.85)] backdrop-blur-md">
        {/* Top Specular Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
        />

        <Container>
          <div className="flex h-[4.25rem] items-center justify-between gap-4">
            {/* Brand Lockup */}
            <Link
              href={homePath}
              className="group relative flex items-center gap-3 rounded-[var(--radius-sm)] py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-1 shrink-0 rounded-full bg-gradient-to-b from-[var(--accent-gold)] via-[var(--accent-gold)]/60 to-transparent transition-all duration-200 group-hover:from-[var(--accent-gold)] group-hover:to-[var(--accent-gold)]/40"
              />
              <span className="flex flex-col">
                <span className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent-gold)] sm:text-sm">
                  {siteConfig.brandLockup}
                </span>
                <span className="font-mono text-[10px] tracking-[0.13em] text-[var(--text-muted)] transition-colors duration-150 group-hover:text-[var(--text-secondary)]">
                  {siteConfig.brandSubtitle}
                </span>
              </span>
            </Link>

            {/* Desktop Primary Navigation */}
            <nav
              aria-label={messages.nav.primaryNavLabel}
              className="hidden items-center gap-2 lg:flex"
            >
              <div className="flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                {navItems.map((item) => {
                  const isActive =
                    item.matchPath !== null && pathname === item.matchPath;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-1.5 font-mono text-xs tracking-wide transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                        isActive
                          ? "border-[var(--accent-gold)]/55 bg-[var(--bg-elevated)] font-semibold text-[var(--accent-gold)] shadow-[0_0_16px_-8px_rgba(212,175,55,0.5)]"
                          : "border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-obsidian)]/70 hover:text-[var(--text-primary)]",
                      )}
                    >
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                        />
                      ) : null}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              {socialItems.length > 0 ? (
                <>
                  <span
                    aria-hidden="true"
                    className="mx-1 h-4 w-px bg-[var(--border-hairline)]"
                  />
                  <div className="flex items-center gap-1">
                    {socialItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-transparent px-2.5 py-1.5 font-mono text-[11px] tracking-wide text-[var(--text-muted)] transition-all duration-150 hover:border-[var(--border-hairline)] hover:bg-[var(--bg-surface)]/80 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="text-[10px] text-[var(--accent-gold)]/75"
                        >
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </>
              ) : null}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden items-center gap-3 lg:flex">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setBriefModalOpen(true)}
              >
                {messages.nav.executiveBrief}
              </Button>
              <span
                aria-hidden="true"
                className="h-5 w-px bg-[var(--border-hairline)]"
              />
              <LanguageSwitcher
                locale={locale}
                messages={messages.languageSwitcher}
              />
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2.5 lg:hidden">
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
                  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                  mobileMenuOpen
                    ? "border-[var(--accent-gold)]/70 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]"
                    : "border-[var(--border-active)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]/60 hover:text-[var(--accent-gold)]",
                )}
              >
                {mobileMenuOpen ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4"
                    fill="none"
                  >
                    <path
                      d="M4 4L12 12M12 4L4 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4"
                    fill="none"
                  >
                    <path
                      d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen ? (
          <div
            id="mobile-navigation-drawer"
            className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
            />
            <Container>
              <nav
                aria-label={messages.nav.mobileNavLabel}
                className="flex flex-col gap-2 py-4"
              >
                <div className="flex flex-col gap-1">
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
                          "relative flex items-center justify-between overflow-hidden rounded-[var(--radius-sm)] border px-3.5 py-2.5 font-mono text-xs tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                          isActive
                            ? "border-[var(--accent-gold)]/45 bg-[var(--bg-elevated)] font-semibold text-[var(--accent-gold)]"
                            : "border-transparent bg-[var(--bg-obsidian)]/40 text-[var(--text-secondary)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                        )}
                      >
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
                          />
                        ) : null}
                        <span className="flex items-center gap-2.5 pl-0.5">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isActive
                                ? "bg-[var(--accent-gold)]"
                                : "bg-[var(--border-active)]",
                            )}
                          />
                          <span>{item.label}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "text-[10px]",
                            isActive
                              ? "text-[var(--accent-gold)]"
                              : "text-[var(--text-muted)]",
                          )}
                        >
                          ▸
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {socialItems.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-3">
                    {socialItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-2 font-mono text-xs tracking-wide text-[var(--text-muted)] transition-colors hover:border-[var(--accent-gold)]/45 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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
                ) : null}

                <div className="border-t border-[var(--border-hairline)] pt-3">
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
