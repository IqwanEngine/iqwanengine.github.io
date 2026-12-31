"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui";
import type { Messages } from "@/data/messages";
import {
  isPrimaryNavItemActive,
  type PrimaryNavItem,
} from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/cn";
import { normalizePathname } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface MobileSocialItem {
  label: string;
  href: string;
}

export interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  locale: SupportedLocale;
  messages: Messages;
  navItems: PrimaryNavItem[];
  pathname: string;
  socialItems: MobileSocialItem[];
  onOpenBrief: () => void;
}

export function MobileNavDrawer({
  open,
  onClose,
  locale,
  messages,
  navItems,
  pathname,
  socialItems,
  onOpenBrief,
}: MobileNavDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const alreadyHidden = document.body.classList.contains("overflow-hidden");
    if (!alreadyHidden) {
      document.body.classList.add("overflow-hidden");
    }
    document.addEventListener("keydown", handleKeyDown);

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      if (!alreadyHidden) {
        document.body.classList.remove("overflow-hidden");
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label={messages.nav.mobileNavLabel}
      className="fixed inset-0 z-50 lg:hidden"
    >
      <button
        type="button"
        aria-label={messages.nav.menuClose}
        onClick={onClose}
        className="mobile-backdrop-enter absolute inset-0 h-full w-full cursor-pointer bg-slate-950/70 backdrop-blur-sm"
      />

      <nav className="mobile-drawer-enter absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col border-l border-white/10 bg-[#070B14]/95 shadow-[-24px_0_60px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)]">
              {siteConfig.brandLockup}
            </p>
            <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)]">
              {siteConfig.brandSubtitle}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={messages.nav.menuClose}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-slate-900/60 text-[var(--text-primary)] transition-colors hover:border-sky-400/40 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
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
          </button>
        </div>

        {/* Drawer Scroll Area */}
        <div className="flex-1 overflow-y-auto px-3 py-3">
          <div className="flex flex-col">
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
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]",
                    isActive
                      ? "bg-slate-900/60 text-[var(--accent-gold)]"
                      : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-[2px] rounded-full",
                        isActive
                          ? "bg-[var(--accent-cyan)]"
                          : "bg-transparent",
                      )}
                    />
                    {item.label}
                  </span>

                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="text-xs text-[var(--accent-cyan)]"
                    >
                      ●
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 border-t border-white/10 px-2 pt-4">
            <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {messages.footer.governanceHeading}
            </p>
            <LanguageSwitcher
              locale={locale}
              messages={messages.languageSwitcher}
              onNavigate={onClose}
            />
          </div>

          {socialItems.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 px-2 pt-4">
              {socialItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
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
        </div>

        {/* Drawer Footer CTA */}
        <div className="border-t border-white/10 p-4">
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full min-h-[44px]"
            onClick={() => {
              onClose();
              onOpenBrief();
            }}
          >
            {messages.nav.executiveBrief}
          </Button>
        </div>
      </nav>
    </div>
  );
}
