import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type SectionSpacing = 'compact' | 'default' | 'spacious';

const spacingClasses: Record<SectionSpacing, string> = {
  compact: 'py-8 sm:py-12',
  default: 'py-12 sm:py-16 lg:py-20',
  spacious: 'py-16 sm:py-20 lg:py-24',
};

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  bordered?: boolean;
  children: ReactNode;
}

export function Section({
  spacing = 'default',
  bordered = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        spacingClasses[spacing],
        bordered && 'border-t border-[var(--border-hairline)]',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
