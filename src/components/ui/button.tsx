import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-mono text-xs font-medium tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#070b14] hover:border-[var(--accent-gold-strong)] hover:bg-[var(--accent-gold-strong)]',
  secondary:
    'border border-white/10 bg-slate-900/55 text-[var(--text-primary)] backdrop-blur-md hover:border-sky-400/40 hover:text-sky-300',
  ghost:
    'border border-transparent bg-transparent text-[var(--text-secondary)] hover:border-white/10 hover:bg-slate-900/50 hover:text-[var(--text-primary)]',
  danger:
    'border border-[var(--status-blocked)] bg-[var(--status-blocked-dim)] text-[var(--status-blocked)] hover:bg-[var(--status-blocked)] hover:text-[var(--bg-obsidian)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[11px]',
  md: 'h-9 px-4 text-xs',
  lg: 'h-11 px-5 text-xs',
};

export function buttonVariants({
  variant = 'secondary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}

export interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}
