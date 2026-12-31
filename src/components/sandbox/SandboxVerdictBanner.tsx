"use client";

import type { ReactNode } from "react";

export type SandboxVerdictTone = "success" | "danger" | "neutral";

export interface SandboxVerdictBannerProps {
  tone: SandboxVerdictTone;
  label: string;
  verdict: string;
  headline: string;
  children?: ReactNode;
}

const toneStyles: Record<
  SandboxVerdictTone,
  {
    shell: string;
    bar: string;
    dot: string;
    label: string;
    verdict: string;
    headline: string;
  }
> = {
  success: {
    shell:
      "border-[var(--status-operational)]/60 bg-[var(--status-operational-dim)] shadow-[0_22px_60px_-30px_rgba(16,185,129,0.65)]",
    bar: "bg-[var(--status-operational)]",
    dot: "bg-[var(--status-operational)]",
    label: "text-[var(--status-operational)]",
    verdict: "text-[var(--status-operational)]",
    headline: "text-[var(--text-primary)]",
  },
  danger: {
    shell:
      "border-[var(--status-blocked)]/65 bg-[var(--status-blocked-dim)] shadow-[0_22px_60px_-30px_rgba(244,63,94,0.7)]",
    bar: "bg-[var(--status-blocked)]",
    dot: "bg-[var(--status-blocked)]",
    label: "text-[var(--status-blocked)]",
    verdict: "text-[var(--status-blocked)]",
    headline: "text-[var(--text-primary)]",
  },
  neutral: {
    shell:
      "border-[var(--border-active)] bg-[var(--bg-surface)]/80 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.7)]",
    bar: "bg-[var(--border-active)]",
    dot: "bg-[var(--accent-gold)]",
    label: "text-[var(--text-muted)]",
    verdict: "text-[var(--text-primary)]",
    headline: "text-[var(--text-secondary)]",
  },
};

export function SandboxVerdictBanner({
  tone,
  label,
  verdict,
  headline,
  children,
}: SandboxVerdictBannerProps) {
  const styles = toneStyles[tone];

  return (
    <div
      className={`sandbox-result-enter relative overflow-hidden rounded-[var(--radius-md)] border px-4 py-4 sm:px-5 sm:py-5 ${styles.shell}`}
      role="status"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 ${styles.bar}`}
      />
      <div className="flex flex-col gap-3 pl-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${styles.label}`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
            />
            {label}
          </span>
          {tone === "success" ? (
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--status-operational)]/50 bg-[var(--status-operational)]/15 text-[var(--status-operational)]"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 10.5l3.2 3.2L15 6.8" />
              </svg>
            </span>
          ) : tone === "danger" ? (
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--status-blocked)]/50 bg-[var(--status-blocked)]/15 text-[var(--status-blocked)]"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M6 6l8 8M14 6l-8 8" />
              </svg>
            </span>
          ) : null}
        </div>

        <p
          className={`text-2xl leading-none font-bold tracking-tight uppercase sm:text-3xl ${styles.verdict}`}
        >
          {verdict}
        </p>
        <p className={`text-xs leading-relaxed sm:text-sm ${styles.headline}`}>
          {headline}
        </p>

        {children ? <div className="pt-1">{children}</div> : null}
      </div>
    </div>
  );
}
