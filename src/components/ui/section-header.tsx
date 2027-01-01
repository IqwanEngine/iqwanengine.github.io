import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  actions?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  actions,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
      {...props}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow ? (
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent-gold)] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <Heading className="section-display text-[var(--text-primary)]">
          {title}
        </Heading>
        {description ? (
          <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}
