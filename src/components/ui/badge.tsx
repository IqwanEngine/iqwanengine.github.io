import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'neutral' | 'gold' | 'operational' | 'warning' | 'blocked';

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]',
  gold:
    'border-[rgb(229_185_76_/_40%)] bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]',
  operational:
    'border-[rgb(16_185_129_/_40%)] bg-[var(--status-operational-dim)] text-[var(--status-operational)]',
  warning:
    'border-[rgb(245_158_11_/_40%)] bg-[var(--status-warning-dim)] text-[var(--status-warning)]',
  blocked:
    'border-[rgb(244_63_94_/_40%)] bg-[var(--status-blocked-dim)] text-[var(--status-blocked)]',
};

const indicatorShapes: Record<BadgeVariant, string> = {
  neutral: 'bg-[var(--text-secondary)] rounded-full',
  gold: 'bg-[var(--accent-gold)] rotate-45 rounded-[1px]',
  operational: 'bg-[var(--status-operational)] rounded-full',
  warning: 'bg-[var(--status-warning)] rounded-[1px]',
  blocked: 'bg-[var(--status-blocked)] rounded-none',
};

export interface TelemetryBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  showIndicator?: boolean;
  children: ReactNode;
}

export function TelemetryBadge({
  variant = 'neutral',
  showIndicator = true,
  className,
  children,
  ...props
}: TelemetryBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase tabular-nums',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {showIndicator ? (
        <span
          aria-hidden="true"
          className={cn('inline-block h-1.5 w-1.5 shrink-0', indicatorShapes[variant])}
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}
