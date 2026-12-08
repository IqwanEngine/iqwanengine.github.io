import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import nextConfig from '@/../next.config';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import {
  isPreviewDeployment,
  resolveCanonicalSiteUrl,
} from '@/data/site-config';
import { createLocalizedMetadata } from '@/lib/metadata';

const ROOT_DIR = path.resolve(__dirname, '..');

describe('Step 10 — Vercel Preview & Release Readiness', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('resolves canonical URL accurately across local, preview, and production environments', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_ENV', '');
    vi.stubEnv('VERCEL_URL', '');
    expect(resolveCanonicalSiteUrl()).toBe('https://hairuliqwan.my');
    expect(isPreviewDeployment()).toBe(false);

    vi.stubEnv('VERCEL_ENV', 'preview');
    vi.stubEnv('VERCEL_URL', 'portfolio-git-step10-iqwanengine.vercel.app');
    expect(resolveCanonicalSiteUrl()).toBe(
      'https://portfolio-git-step10-iqwanengine.vercel.app',
    );
    expect(isPreviewDeployment()).toBe(true);

    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://hairuliqwan.my/');
    vi.stubEnv('VERCEL_ENV', 'production');
    expect(resolveCanonicalSiteUrl()).toBe('https://hairuliqwan.my');
    expect(isPreviewDeployment()).toBe(false);
  });

  it('generates complete EN/BM sitemap entries with hreflang alternates', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://hairuliqwan.my');
    vi.stubEnv('VERCEL_ENV', 'production');

    const entries = sitemap();
    expect(entries).toHaveLength(8);

    const urls = entries.map((entry) => entry.url);
    expect(urls).toEqual([
      'https://hairuliqwan.my/en',
      'https://hairuliqwan.my/ms',
      'https://hairuliqwan.my/en/projects',
      'https://hairuliqwan.my/ms/projects',
      'https://hairuliqwan.my/en/security',
      'https://hairuliqwan.my/ms/security',
      'https://hairuliqwan.my/en/contact',
      'https://hairuliqwan.my/ms/contact',
    ]);

    for (const entry of entries) {
      expect(entry.alternates?.languages?.en).toBeDefined();
      expect(entry.alternates?.languages?.ms).toBeDefined();
      expect(entry.alternates?.languages?.['x-default']).toBeDefined();
    }
  });

  it('disallows crawling on Vercel Preview deployments and allows production crawling except /api/', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_ENV', 'preview');
    vi.stubEnv('VERCEL_URL', 'portfolio-preview.vercel.app');

    const previewRobots = robots();
    expect(previewRobots.rules).toEqual([{ userAgent: '*', disallow: '/' }]);
    expect(previewRobots.sitemap).toBeUndefined();

    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://hairuliqwan.my');
    vi.stubEnv('VERCEL_ENV', 'production');
    const prodRobots = robots();
    expect(prodRobots.rules).toEqual([
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
    ]);
    expect(prodRobots.sitemap).toBe('https://hairuliqwan.my/sitemap.xml');
  });

  it('produces localized EN/BM metadata with canonical, hreflang, Open Graph, Twitter, and preview noindex', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://hairuliqwan.my');
    vi.stubEnv('VERCEL_ENV', 'production');

    const enHome = createLocalizedMetadata('en', 'home');
    const msHome = createLocalizedMetadata('ms', 'home');

    expect(enHome.alternates?.canonical).toBe('/en');
    expect(msHome.alternates?.canonical).toBe('/ms');
    expect(enHome.openGraph?.locale).toBe('en_US');
    expect(msHome.openGraph?.locale).toBe('ms_MY');
    expect(enHome.robots).toEqual({ index: true, follow: true });
    expect(enHome.twitter).toMatchObject({ card: 'summary' });

    vi.stubEnv('VERCEL_ENV', 'preview');
    const previewMeta = createLocalizedMetadata('en', 'projects');
    expect(previewMeta.robots).toEqual({ index: false, follow: false });
  });

  it('configures unprefixed route redirects in next.config.ts and valid Vercel settings in vercel.json', async () => {
    expect(typeof nextConfig.redirects).toBe('function');
    const redirects = await nextConfig.redirects!();
    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: '/projects',
          destination: '/en/projects',
        }),
        expect.objectContaining({
          source: '/security',
          destination: '/en/security',
        }),
        expect.objectContaining({
          source: '/contact',
          destination: '/en/contact',
        }),
      ]),
    );

    const vercelJsonPath = path.join(ROOT_DIR, 'vercel.json');
    expect(fs.existsSync(vercelJsonPath)).toBe(true);
    const vercelConfig = JSON.parse(fs.readFileSync(vercelJsonPath, 'utf8'));
    expect(vercelConfig.framework).toBe('nextjs');
    expect(vercelConfig.buildCommand).toBe('npm run build');
    expect(vercelConfig.functions['src/app/api/resume/**/*.ts'].maxDuration).toBe(
      15,
    );
  });

  it('provides .env.example with all required variable names and zero real secrets', () => {
    const envExamplePath = path.join(ROOT_DIR, '.env.example');
    expect(fs.existsSync(envExamplePath)).toBe(true);
    const content = fs.readFileSync(envExamplePath, 'utf8');

    const requiredKeys = [
      'NEXT_PUBLIC_SITE_URL',
      'NEXT_PUBLIC_LINKEDIN_URL',
      'NEXT_PUBLIC_GITHUB_URL',
      'NEXT_PUBLIC_CONTACT_EMAIL',
      'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
      'SUPABASE_URL',
      'SUPABASE_SERVICE_ROLE_KEY',
      'RESUME_EMAIL_PROVIDER_API_KEY',
      'RESUME_EMAIL_FROM',
      'RESUME_STORAGE_BUCKET',
      'RESUME_STORAGE_OBJECT_KEY',
      'RESUME_VERIFICATION_SECRET',
      'RATE_LIMIT_REDIS_URL',
      'RATE_LIMIT_REDIS_TOKEN',
      'TURNSTILE_SECRET_KEY',
      'EMAIL_WEBHOOK_SIGNING_SECRET',
      'CSP_REPORT_ONLY',
      'SECURITY_LOG_STDOUT',
    ];

    for (const key of requiredKeys) {
      expect(content).toContain(`${key}=`);
    }

    // Ensure no real secret tokens or private keys are present
    expect(content).not.toMatch(/re_[A-Za-z0-9]{10,}/);
    expect(content).not.toMatch(/eyJ[A-Za-z0-9_-]{15,}/);
    expect(content).not.toMatch(/sk_live|pk_live|ghp_|vercel_/i);
  });
});
