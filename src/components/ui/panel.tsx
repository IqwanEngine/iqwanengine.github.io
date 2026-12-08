import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  children: ReactNode;
}

export function Panel({
  elevated = false,
  className,
  children,
  ...props
}: PanelProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)]',
        elevated ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-surface)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface PanelHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  meta?: ReactNode;
}

export function PanelHeader({
  title,
  meta,
  className,
  ...props
}: PanelHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-2.5',
        className,
      )}
      {...props}
    >
      <span className="font-mono text-xs font-medium tracking-wider text-[var(--text-secondary)] uppercase">
        {title}
      </span>
      {meta ? <div className="flex items-center gap-2">{meta}</div> : null}
    </div>
  );
}

export function PanelBody({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-4 sm:p-5', className)} {...props}>
      {children}
    </div>
  );
}

export function PanelFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] tabular-nums',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
