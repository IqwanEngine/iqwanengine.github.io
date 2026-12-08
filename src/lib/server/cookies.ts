import { assertServerOnlyRuntime } from './runtime-guard';

assertServerOnlyRuntime('cookies');

export type SameSitePolicy = 'strict' | 'lax' | 'none';

export interface SecureCookieOptions {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: SameSitePolicy;
  path?: string;
  domain?: string;
  maxAgeSeconds?: number;
  isProduction?: boolean;
}

export interface NormalizedSecureCookieAttributes {
  httpOnly: boolean;
  secure: boolean;
  sameSite: SameSitePolicy;
  path: string;
  domain?: string;
  maxAgeSeconds?: number;
}

export const MAX_COOKIE_LIFETIME_SECONDS = 30 * 24 * 60 * 60; // 30 days max

const COOKIE_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;

/**
 * Enforces secure cookie attributes (Portfolio v4 Step 8).
 * Note: Portfolio V4 sets zero tracking, analytics, or session cookies by default.
 * Any operational cookie set by a server route MUST pass through this builder.
 */
export function buildSecureCookieOptions(
  name: string,
  options: SecureCookieOptions = {},
): NormalizedSecureCookieAttributes {
  const trimmedName = name.trim();
  if (!trimmedName || !COOKIE_NAME_PATTERN.test(trimmedName)) {
    throw new Error(`Invalid cookie name "${name}".`);
  }

  const isProd =
    options.isProduction ?? process.env.NODE_ENV === 'production';
  const isHostPrefix = trimmedName.startsWith('__Host-');
  const isSecurePrefix = trimmedName.startsWith('__Secure-');
  const sameSite: SameSitePolicy = options.sameSite ?? 'lax';

  const secure =
    options.secure ?? (isProd || isHostPrefix || isSecurePrefix || sameSite === 'none');

  if ((isHostPrefix || isSecurePrefix) && !secure) {
    throw new Error(
      `Cookie "${trimmedName}" uses a secure prefix and MUST set Secure=true.`,
    );
  }

  if (sameSite === 'none' && !secure) {
    throw new Error(
      `Cookie "${trimmedName}" with SameSite=None MUST set Secure=true.`,
    );
  }

  const path = options.path ?? '/';
  if (isHostPrefix) {
    if (options.domain) {
      throw new Error(
        `Cookie "${trimmedName}" with __Host- prefix MUST NOT specify a Domain attribute.`,
      );
    }
    if (path !== '/') {
      throw new Error(
        `Cookie "${trimmedName}" with __Host- prefix MUST use Path=/.`,
      );
    }
  }

  let maxAgeSeconds = options.maxAgeSeconds;
  if (typeof maxAgeSeconds === 'number') {
    if (!Number.isFinite(maxAgeSeconds) || maxAgeSeconds < 0) {
      throw new Error('Cookie maxAgeSeconds must be a non-negative finite number.');
    }
    maxAgeSeconds = Math.min(
      Math.floor(maxAgeSeconds),
      MAX_COOKIE_LIFETIME_SECONDS,
    );
  }

  return {
    httpOnly: options.httpOnly ?? true,
    secure,
    sameSite,
    path,
    domain: options.domain,
    maxAgeSeconds,
  };
}

export function serializeSecureCookie(
  name: string,
  value: string,
  options: SecureCookieOptions = {},
): string {
  if (/[\r\n;]/.test(value)) {
    throw new Error('Cookie value contains invalid control characters or semicolons.');
  }

  const attrs = buildSecureCookieOptions(name, options);
  const parts = [`${name.trim()}=${encodeURIComponent(value)}`];

  parts.push(`Path=${attrs.path}`);

  if (attrs.domain) {
    parts.push(`Domain=${attrs.domain}`);
  }

  if (typeof attrs.maxAgeSeconds === 'number') {
    parts.push(`Max-Age=${attrs.maxAgeSeconds}`);
  }

  const capitalizedSameSite =
    attrs.sameSite.charAt(0).toUpperCase() + attrs.sameSite.slice(1);
  parts.push(`SameSite=${capitalizedSameSite}`);

  if (attrs.secure) {
    parts.push('Secure');
  }

  if (attrs.httpOnly) {
    parts.push('HttpOnly');
  }

  return parts.join('; ');
}
