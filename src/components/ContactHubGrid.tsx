// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/ContactHubGrid.tsx
// Purpose: Large Tactile Contact & Social Media Action Cards
// ==========================================
"use client";

import { useState } from "react";
import { Container, Section, TelemetryBadge } from "@/components/ui";
import { CONTACT_CHANNELS } from "@/data/portfolioEvidence";

interface ContactHubGridProps {
  locale?: string;
}

export function ContactHubGrid({ locale = "en" }: ContactHubGridProps) {
  const [copied, setCopied] = useState(false);
  const isMalay = locale === "ms" || locale === "bm";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_CHANNELS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Section
      spacing="default"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      <Container>
        {/* SECTION HEADER */}
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[var(--accent-gold)] uppercase">
              {isMalay
                ? "SALURAN TERUS // RESPON PANTAS"
                : "DIRECT CHANNELS // INSTANT ACCESS"}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              {isMalay
                ? "Hubungi & Ikuti Perkembangan Saya"
                : "Connect & Follow My Engineering Work"}
            </h2>
          </div>
          <TelemetryBadge variant="gold">
            {isMalay ? "SEDIA UNTUK PROJEK & KONSULTASI" : "OPEN FOR INQUIRIES"}
          </TelemetryBadge>
        </div>

        {/* TIER 1: 3 LARGE PRIMARY CONTACT BUTTONS */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* 1. WHATSAPP */}
          <a
            href={CONTACT_CHANNELS.getWhatsAppUrl(isMalay ? "bm" : "en")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-emerald-950/20"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition group-hover:scale-105">
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.435 5.172L2 22l4.969-1.408A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-emerald-400 uppercase">
                  {isMalay ? "MESEJ TERUS" : "FASTEST RESPONSE"}
                </p>
                <p className="text-base font-semibold text-[var(--text-primary)]">
                  {isMalay ? "WhatsApp Terus" : "WhatsApp Direct"}
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  +6017-213 5172
                </p>
              </div>
            </div>
            <span className="font-mono text-sm text-zinc-500 transition group-hover:translate-x-1 group-hover:text-emerald-400">
              ↗
            </span>
          </a>

          {/* 2. TELEGRAM */}
          <a
            href={CONTACT_CHANNELS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/60 hover:bg-sky-950/20"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400 transition group-hover:scale-105">
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-sky-400 uppercase">
                  {isMalay ? "SEMBANG PANTAS" : "DIRECT CHAT"}
                </p>
                <p className="text-base font-semibold text-[var(--text-primary)]">
                  Telegram
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  @H1Goldz
                </p>
              </div>
            </div>
            <span className="font-mono text-sm text-zinc-500 transition group-hover:translate-x-1 group-hover:text-sky-400">
              ↗
            </span>
          </a>

          {/* 3. EMAIL (1-CLICK COPY) */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`group flex cursor-pointer items-center justify-between rounded-lg border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
              copied
                ? "border-emerald-500/70 bg-emerald-950/25"
                : "border-zinc-800 bg-zinc-900/70 hover:border-[var(--accent-gold)]/70 hover:bg-amber-950/15"
            }`}
          >
            <div className="flex min-w-0 items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition group-hover:scale-105 ${
                  copied
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                    : "border-[var(--accent-gold)]/30 bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]"
                }`}
              >
                <svg
                  className="h-6 w-6 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                >
                  {copied ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  )}
                </svg>
              </div>
              <div className="min-w-0">
                <p
                  className={`font-mono text-[11px] tracking-wider uppercase ${
                    copied ? "text-emerald-400" : "text-[var(--accent-gold)]"
                  }`}
                >
                  {copied
                    ? isMalay
                      ? "✓ BERJAYA DISALIN!"
                      : "✓ COPIED TO CLIPBOARD"
                    : isMalay
                      ? "KLIK UNTUK SALIN"
                      : "1-CLICK COPY EMAIL"}
                </p>
                <p className="text-base font-semibold text-[var(--text-primary)]">
                  {isMalay ? "Emel Rasmi" : "Official Email"}
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                  {CONTACT_CHANNELS.email}
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* TIER 2: 4 LARGE SOCIAL & PORTFOLIO PROFILE BUTTONS */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* 4. GITHUB */}
          <a
            href={CONTACT_CHANNELS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]/70 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-950 text-zinc-200 group-hover:border-[var(--accent-gold)]/50 group-hover:text-[var(--accent-gold)]">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  GitHub
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  @IqwanEngine
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-zinc-500 group-hover:text-[var(--accent-gold)]">
              ↗
            </span>
          </a>

          {/* 5. LINKEDIN */}
          <a
            href={CONTACT_CHANNELS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-950 text-blue-400 group-hover:border-blue-500/50">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  LinkedIn
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  /iqwanengine
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-zinc-500 group-hover:text-blue-400">
              ↗
            </span>
          </a>

          {/* 6. TIKTOK */}
          <a
            href={CONTACT_CHANNELS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-950 text-cyan-300 group-hover:border-cyan-400/50">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  TikTok
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  @iqwan.owlfx
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-zinc-500 group-hover:text-cyan-300">
              ↗
            </span>
          </a>

          {/* 7. INSTAGRAM */}
          <a
            href={CONTACT_CHANNELS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-500/60 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-950 text-pink-400 group-hover:border-pink-500/50">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Instagram
                </p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  @iqwan.owlfx
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-zinc-500 group-hover:text-pink-400">
              ↗
            </span>
          </a>
        </div>
      </Container>
    </Section>
  );
}
