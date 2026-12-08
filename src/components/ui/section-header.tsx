import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  actions?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as: Heading = 'h2',
  actions,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
      {...props}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow ? (
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-gold)] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <Heading className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {title}
        </Heading>
        {description ? (
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}
