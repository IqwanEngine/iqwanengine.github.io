"use client";

import type { ReactNode } from "react";

export interface SandboxAccordionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function SandboxAccordion({
  title,
  children,
  className = "",
}: SandboxAccordionProps) {
  return (
    <details
      className={`group relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
      />
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors duration-150 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)] sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
          />
          {title}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-open:rotate-180"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6l5 5 5-5" />
          </svg>
        </span>
      </summary>
      <div className="border-t border-[var(--border-hairline)] p-4 sm:p-5">
        {children}
      </div>
    </details>
  );
}
