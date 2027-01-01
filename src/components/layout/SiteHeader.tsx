"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ResumeRequestModal } from "@/components/resume/ResumeRequestModal";
import { Button, Container } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { getPrimaryNavItems, isPrimaryNavItemActive } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/cn";
import { buildLocalePath, normalizePathname } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNavDrawer, type MobileSocialItem } from "./MobileNavDrawer";
import { smoothScrollToTop } from "./ScrollToTopOnRoute";

export interface SiteHeaderProps {
  locale: SupportedLocale;
  messages: Messages;
}

export function SiteHeader({ locale, messages }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [briefModalOpen, setBriefModalOpen] = useState(false);

  const homePath = buildLocalePath(locale);
  const navItems = getPrimaryNavItems(locale);

  const handleBrandClick = () => {
    if (normalizePathname(pathname) === normalizePathname(homePath)) {
      smoothScrollToTop();
    }
  };

  const socialItems: MobileSocialItem[] = [
    siteConfig.linkedinUrl
      ? { label: messages.nav.linkedin, href: siteConfig.linkedinUrl }
      : null,
    siteConfig.githubUrl
      ? { label: messages.nav.github, href: siteConfig.githubUrl }
      : null,
  ].filter((item): item is MobileSocialItem => item !== null);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:border focus:border-[var(--accent-cyan)] focus:bg-slate-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--text-primary)] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        {messages.accessibility.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070B14]/75 shadow-[0_10px_34px_-18px_rgba(229,185,76,0.22),0_8px_24px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
            {/* Brand Lockup */}
            <Link
              href={homePath}
              onClick={handleBrandClick}
              className="group flex min-w-0 shrink-0 items-center gap-3 rounded-xl py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-950 ring-1 ring-amber-400/40 transition-[box-shadow] duration-200 group-hover:ring-2 group-hover:ring-amber-300/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/iqwanengine.webp"
                  alt=""
                  width={40}
                  height={40}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </span>

              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold tracking-[0.055em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-gold)] sm:text-[15px]">
                  {siteConfig.brandLockup}
                </span>

                <span className="mt-0.5 truncate text-[10px] font-medium tracking-[0.11em] text-[var(--text-muted)]">
                  {siteConfig.brandSubtitle}
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label={messages.nav.primaryNavLabel}
              className="hidden items-center gap-6 lg:flex xl:gap-8"
            >
              {navItems.map((item) => {
                const isActive = isPrimaryNavItemActive(
                  item,
                  pathname,
                  normalizePathname,
                );

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-16 items-center whitespace-nowrap text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]",
                      "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:rounded-full after:transition-transform after:duration-200",
                      isActive
                        ? "text-[var(--accent-gold)] after:scale-x-100 after:bg-[var(--accent-cyan)]"
                        : "text-[var(--text-secondary)] after:scale-x-0 after:bg-[var(--accent-cyan)] hover:text-[var(--text-primary)] hover:after:scale-x-100",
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
                <div className="flex items-center gap-3 border-r border-white/10 pr-4">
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
                  "inline-flex h-11 w-11 min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                  mobileMenuOpen
                    ? "border-sky-400/50 bg-sky-400/10 text-sky-300"
                    : "border-white/10 bg-slate-900/60 text-[var(--text-primary)] backdrop-blur-md hover:border-sky-400/40 hover:text-sky-300",
                )}
              >
                {mobileMenuOpen ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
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
                    className="h-5 w-5"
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
      </header>

      <MobileNavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        messages={messages}
        navItems={navItems}
        pathname={pathname}
        socialItems={socialItems}
        onOpenBrief={() => setBriefModalOpen(true)}
      />

      <ResumeRequestModal
        open={briefModalOpen}
        onClose={() => setBriefModalOpen(false)}
        messages={messages.executiveBriefModal}
        locale={locale}
      />
    </>
  );
}
