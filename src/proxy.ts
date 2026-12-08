import { type NextRequest, NextResponse } from 'next/server';
import {
  COMMON_SECURITY_HEADERS,
  buildContentSecurityPolicy,
  generateCspNonce,
  getCspHeaderName,
} from '@/lib/server/security-headers';

/**
 * Next.js 16 Proxy (`src/proxy.ts`) — Nonce-based Content Security Policy & Security Headers
 * (Portfolio v4 Section 8.2).
 *
 * Architectural Note on Rendering & Caching:
 * Generating a fresh, unpredictable cryptographic nonce per HTML request requires
 * dynamic server-side rendering (`headers()` in App Router layouts) so Next.js injects
 * the per-request `nonce` attribute onto framework hydration scripts. Dynamic HTML pages
 * are therefore not cached publicly at shared CDN edges, while `/_next/static/*` assets
 * remain immutable and edge-cached.
 */
export function proxy(request: NextRequest): NextResponse {
  const nonce = generateCspNonce();
  const isDev = process.env.NODE_ENV === 'development';
  const turnstileConfigured = Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );

  const cspValue = buildContentSecurityPolicy({
    nonce,
    isDev,
    extraScriptOrigins: turnstileConfigured
      ? ['https://challenges.cloudflare.com']
      : undefined,
    extraFrameOrigins: turnstileConfigured
      ? ['https://challenges.cloudflare.com']
      : undefined,
  });

  const cspHeaderName = getCspHeaderName();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set(cspHeaderName, cspValue);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set(cspHeaderName, cspValue);
  for (const header of COMMON_SECURITY_HEADERS) {
    response.headers.set(header.key, header.value);
  }

  return response;
}

export const config = {
  matcher: [
    {
      source:
        '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
