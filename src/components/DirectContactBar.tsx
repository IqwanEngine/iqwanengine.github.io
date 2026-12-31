// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/DirectContactBar.tsx
// Purpose: Compact Single-Line Symbol Contact & Social Bar
// ==========================================
"use client";

import { useState } from "react";
import { CONTACT_CHANNELS } from "@/data/portfolioEvidence";

interface DirectContactBarProps {
  locale?: string;
}

export function DirectContactBar({ locale = "en" }: DirectContactBarProps) {
  const [copied, setCopied] = useState(false);
  const isMalay = locale === "ms" || locale === "bm";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_CHANNELS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const iconBtnBase =
    "group relative flex h-9 w-9 shrink-0 items-center justify-center rounded border border-zinc-800 bg-zinc-900/90 text-zinc-400 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer";

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <span className="mr-1 font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
        {isMalay ? "HUBUNGI:" : "CONNECT:"}
      </span>

      {/* WHATSAPP */}
      <a
        href={CONTACT_CHANNELS.getWhatsAppUrl(isMalay ? "bm" : "en")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isMalay ? "WhatsApp Terus" : "WhatsApp Direct"}
        title={`${isMalay ? "WhatsApp Terus" : "WhatsApp Direct"} (+6017-213 5172)`}
        className={`${iconBtnBase} hover:border-emerald-500/60 hover:bg-emerald-500/10 hover:text-emerald-400`}
      >
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.435 5.172L2 22l4.969-1.408A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
        </svg>
      </a>

      {/* TELEGRAM */}
      <a
        href={CONTACT_CHANNELS.telegram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        title="Telegram (@H1Goldz)"
        className={`${iconBtnBase} hover:border-sky-500/60 hover:bg-sky-500/10 hover:text-sky-400`}
      >
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      </a>

      {/* GITHUB */}
      <a
        href={CONTACT_CHANNELS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub (IqwanEngine)"
        className={`${iconBtnBase} hover:border-[var(--accent-gold)]/70 hover:bg-[var(--accent-gold)]/10 hover:text-[var(--accent-gold)]`}
      >
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      </a>

      {/* LINKEDIN */}
      <a
        href={CONTACT_CHANNELS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn (Hairul Iqwan)"
        className={`${iconBtnBase} hover:border-[var(--accent-gold)]/70 hover:bg-[var(--accent-gold)]/10 hover:text-[var(--accent-gold)]`}
      >
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>

      {/* EMAIL (1-CLICK COPY) */}
      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label={isMalay ? "Salin Alamat Emel" : "Copy Email Address"}
        title={`${isMalay ? "Salin Emel" : "Copy Email"}: ${CONTACT_CHANNELS.email}`}
        className={`${iconBtnBase} ${
          copied
            ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-400"
            : "hover:border-[var(--accent-gold)]/70 hover:bg-[var(--accent-gold)]/10 hover:text-[var(--accent-gold)]"
        }`}
      >
        {copied ? (
          <svg
            className="h-4 w-4 fill-none stroke-current stroke-2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : (
          <svg
            className="h-4 w-4 fill-none stroke-current stroke-2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        )}
      </button>

      {copied && (
        <span className="font-mono text-[11px] text-emerald-400">
          {isMalay ? "✓ Disalin!" : "✓ Copied!"}
        </span>
      )}
    </div>
  );
}
