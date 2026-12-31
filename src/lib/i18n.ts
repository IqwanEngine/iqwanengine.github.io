import type { SupportedLocale } from '@/types/project';

export const DEFAULT_LOCALE: SupportedLocale = 'en';
export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['en', 'ms'] as const;

/**
 * Route subpaths (relative to `/${locale}`) that have complete translations
 * in both English and Bahasa Melayu.
 */
export const TRANSLATED_ROUTE_SEGMENTS = [
  '',
  '/projects',
  '/sandbox',
  '/security',
  '/contact',
] as const;

export function isSupportedLocale(value: string): value is SupportedLocale {
  return value === 'en' || value === 'ms';
}

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const withoutQuery = pathname.split('?')[0]?.split('#')[0] ?? '/';
  if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || '/';
}

export function extractLocaleFromPathname(pathname: string): {
  locale: SupportedLocale | null;
  restPath: string;
} {
  const normalized = normalizePathname(pathname);
  const segments = normalized.split('/').filter(Boolean);
  const first = segments[0];

  if (first && isSupportedLocale(first)) {
    const rest = segments.slice(1).join('/');
    return {
      locale: first,
      restPath: rest ? `/${rest}` : '',
    };
  }

  return {
    locale: null,
    restPath: normalized === '/' ? '' : normalized,
  };
}

export function isTranslatedRouteSegment(restPath: string): boolean {
  return (TRANSLATED_ROUTE_SEGMENTS as readonly string[]).includes(restPath);
}

/**
 * Resolves the target URL when switching to `targetLocale`.
 * Switches to the equivalent translated page when it exists; otherwise
 * routes to the matching locale home page (`/${targetLocale}`).
 */
export function resolveLocaleSwitchPath(
  currentPathname: string,
  targetLocale: SupportedLocale,
): string {
  const { restPath } = extractLocaleFromPathname(currentPathname);
  if (isTranslatedRouteSegment(restPath)) {
    return `/${targetLocale}${restPath}`;
  }
  return `/${targetLocale}`;
}

export function buildLocalePath(locale: SupportedLocale, subPath = ''): string {
  const cleanSubPath = subPath.startsWith('/') ? subPath : subPath ? `/${subPath}` : '';
  return `/${locale}${cleanSubPath}`;
}
