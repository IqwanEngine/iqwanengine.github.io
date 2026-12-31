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
        'glass-panel overflow-hidden rounded-xl',
        elevated ? 'bg-slate-900/70' : 'bg-slate-900/55',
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
        'flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5',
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
    <div className={cn('p-4 sm:p-6', className)} {...props}>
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
        'flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] tabular-nums',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
