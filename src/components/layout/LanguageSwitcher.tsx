'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Messages } from '@/data/messages';
import { cn } from '@/lib/cn';
import { resolveLocaleSwitchPath } from '@/lib/i18n';
import type { SupportedLocale } from '@/types/project';

export interface LanguageSwitcherProps {
  locale: SupportedLocale;
  messages: Messages['languageSwitcher'];
  onNavigate?: () => void;
  className?: string;
}

export function LanguageSwitcher({
  locale,
  messages,
  onNavigate,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;

  const options: Array<{
    code: SupportedLocale;
    shortLabel: string;
    fullLabel: string;
  }> = [
    { code: 'en', shortLabel: messages.enShort, fullLabel: messages.enFull },
    { code: 'ms', shortLabel: messages.msShort, fullLabel: messages.msFull },
  ];

  return (
    <div
      role="group"
      aria-label={messages.groupLabel}
      className={cn(
        'inline-flex items-center rounded-lg border border-white/10 bg-slate-900/55 p-0.5 backdrop-blur-md',
        className,
      )}
    >
      {options.map((option) => {
        const isActive = locale === option.code;
        const targetHref = resolveLocaleSwitchPath(pathname, option.code);

        return (
          <Link
            key={option.code}
            href={targetHref}
            hrefLang={option.code}
            lang={option.code}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`${option.shortLabel} — ${option.fullLabel}`}
            className={cn(
              'inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-md px-2.5 font-mono text-[11px] font-medium tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] max-lg:h-11 max-lg:min-w-[44px] max-lg:px-4',
              isActive
                ? 'border border-[var(--accent-gold)]/70 bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]'
                : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
          >
            {option.shortLabel}
          </Link>
        );
      })}
    </div>
  );
}
