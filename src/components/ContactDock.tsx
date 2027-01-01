// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/ContactDock.tsx
// Purpose: 3D Executive Docking Hub — verified channels, copy-to-clipboard
//          feedback and glass monolith cards.
// ==========================================
"use client";

import { useState } from "react";
import { QuantitativeCoreCanvas } from "@/components/visuals/QuantitativeCoreCanvas";
import { CONTACT_CHANNELS } from "@/data/portfolioEvidence";
import type { SupportedLocale } from "@/types/project";

export interface ContactDockProps {
  locale: SupportedLocale;
  heading: string;
  description: string;
  availabilityNote: string;
}

const ICONS = {
  whatsapp: (
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.435 5.172L2 22l4.969-1.408A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
  ),
  telegram: (
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  ),
  linkedin: (
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  ),
  github: (
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  ),
};

export function ContactDock({
  locale,
  heading,
  description,
  availabilityNote,
}: ContactDockProps) {
  const [copied, setCopied] = useState(false);
  const isMalay = locale === "ms";

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(CONTACT_CHANNELS.email);
      }
    } catch {
      // Clipboard access is optional; the address remains visible on screen.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const iconBox =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105";

  return (
    <div className="relative isolate overflow-hidden">
      <QuantitativeCoreCanvas
        variant="ambient"
        tone="gold"
        interactive={false}
        className="-z-10 opacity-25"
      />

      <div className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="section-display text-[var(--text-primary)]">
              {heading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {description}
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--status-operational)]/35 bg-[var(--status-operational-dim)] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--status-operational)] uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--status-operational)]"
            />
            {isMalay ? "RESPON PANTAS" : "FAST RESPONSE"}
          </span>
        </div>

        <div className="scene-3d">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-5">
            {/* WhatsApp */}
            <a
              href={CONTACT_CHANNELS.getWhatsAppUrl(isMalay ? "bm" : "en")}
              target="_blank"
              rel="noopener noreferrer"
              className="group contact-dock-card glass-3d relative flex h-full flex-col gap-2.5 overflow-hidden rounded-2xl p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:gap-3 sm:p-3.5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
              />
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`${iconBox} border-emerald-500/35 bg-emerald-500/10 text-emerald-400`}
                >
                  <svg className="h-4 w-4 fill-current sm:h-5 sm:w-5" viewBox="0 0 24 24">
                    {ICONS.whatsapp}
                  </svg>
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-emerald-400 uppercase sm:text-[9px]">
                  {isMalay ? "TERPANTAS" : "FASTEST"}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  WhatsApp
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                  +6017-213 5172
                </p>
              </div>
              <span className="mt-auto inline-flex items-center justify-between border-t border-white/8 pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-emerald-400 uppercase sm:pt-2.5 sm:text-[10px]">
                {isMalay ? "MESEJ TERUS" : "DIRECT MESSAGE"}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </span>
            </a>

            {/* Telegram */}
            <a
              href={CONTACT_CHANNELS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group contact-dock-card glass-3d relative flex h-full flex-col gap-2.5 overflow-hidden rounded-2xl p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:gap-3 sm:p-3.5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent"
              />
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`${iconBox} border-sky-500/35 bg-sky-500/10 text-sky-400`}
                >
                  <svg className="h-4 w-4 fill-current sm:h-5 sm:w-5" viewBox="0 0 24 24">
                    {ICONS.telegram}
                  </svg>
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-sky-400 uppercase sm:text-[9px]">
                  {isMalay ? "SEMBANG" : "DIRECT CHAT"}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  Telegram
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                  @H1Goldz
                </p>
              </div>
              <span className="mt-auto inline-flex items-center justify-between border-t border-white/8 pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-sky-400 uppercase sm:pt-2.5 sm:text-[10px]">
                {isMalay ? "HANTAR MESEJ" : "SEND MESSAGE"}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={CONTACT_CHANNELS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group contact-dock-card glass-3d relative flex h-full flex-col gap-2.5 overflow-hidden rounded-2xl p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:gap-3 sm:p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`${iconBox} border-blue-500/35 bg-blue-500/10 text-blue-400`}
                >
                  <svg className="h-4 w-4 fill-current sm:h-5 sm:w-5" viewBox="0 0 24 24">
                    {ICONS.linkedin}
                  </svg>
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-blue-400 uppercase sm:text-[9px]">
                  {isMalay ? "PROFESIONAL" : "PROFESSIONAL"}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  LinkedIn
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                  /in/iqwanengine-automation
                </p>
              </div>
              <span className="mt-auto inline-flex items-center justify-between border-t border-white/8 pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-blue-400 uppercase sm:pt-2.5 sm:text-[10px]">
                {isMalay ? "LIHAT PROFIL" : "VIEW PROFILE"}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </span>
            </a>

            {/* GitHub */}
            <a
              href={CONTACT_CHANNELS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group contact-dock-card glass-3d relative flex h-full flex-col gap-2.5 overflow-hidden rounded-2xl p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:gap-3 sm:p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`${iconBox} border-white/15 bg-white/5 text-[var(--text-primary)]`}
                >
                  <svg className="h-4 w-4 fill-current sm:h-5 sm:w-5" viewBox="0 0 24 24">
                    {ICONS.github}
                  </svg>
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-[9px]">
                  {isMalay ? "KOD" : "CODE"}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  GitHub
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                  @IqwanEngine
                </p>
              </div>
              <span className="mt-auto inline-flex items-center justify-between border-t border-white/8 pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-[var(--text-primary)] uppercase sm:pt-2.5 sm:text-[10px]">
                {isMalay ? "LIHAT REPOSITORI" : "VIEW REPOSITORIES"}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </span>
            </a>

            {/* Official Email (bottom full-width on mobile: 2, 2, 1 layout) */}
            <div className="group contact-dock-card glass-3d relative col-span-2 flex h-full flex-col gap-3 overflow-hidden rounded-2xl p-3.5 lg:col-span-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/50 to-transparent"
              />
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`${iconBox} ${
                    copied
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                      : "border-[var(--accent-gold)]/35 bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]"
                  }`}
                >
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
                </span>
                <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--accent-gold)] uppercase">
                  {copied
                    ? isMalay
                      ? "✓ DISALIN"
                      : "✓ COPIED"
                    : isMalay
                      ? "1-KLIK SALIN"
                      : "1-CLICK COPY"}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {isMalay ? "Emel Rasmi" : "Official Email"}
                </p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
                  {CONTACT_CHANNELS.email}
                </p>
              </div>
              <div className="mt-auto flex flex-col gap-2 border-t border-white/8 pt-2.5 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg border px-3 py-2 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                    copied
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-400"
                      : "border-[var(--accent-gold)]/40 bg-[var(--bg-obsidian)] text-[var(--accent-gold)] hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)]/10"
                  }`}
                >
                  {copied
                    ? isMalay
                      ? "✓ Disalin"
                      : "✓ Copied"
                    : isMalay
                      ? "Salin Emel"
                      : "Copy Email"}
                </button>
                <a
                  href={`mailto:${CONTACT_CHANNELS.email}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-2 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)]/50 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {isMalay ? "Buka Emel" : "Open mail"}
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="border-t border-[var(--border-hairline)] pt-3.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
          {availabilityNote}
        </p>
      </div>
    </div>
  );
}
