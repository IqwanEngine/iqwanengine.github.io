import type { MetadataRoute } from 'next';
import { resolveCanonicalSiteUrl } from '@/data/site-config';
import {
  SUPPORTED_LOCALES,
  TRANSLATED_ROUTE_SEGMENTS,
  buildLocalePath,
} from '@/lib/i18n';

const LAST_MODIFIED = new Date('2026-11-21T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = resolveCanonicalSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const subPath of TRANSLATED_ROUTE_SEGMENTS) {
    const enUrl = `${baseUrl}${buildLocalePath('en', subPath)}`;
    const msUrl = `${baseUrl}${buildLocalePath('ms', subPath)}`;

    for (const locale of SUPPORTED_LOCALES) {
      const path = buildLocalePath(locale, subPath);
      entries.push({
        url: `${baseUrl}${path}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: subPath === '' ? 'weekly' : 'monthly',
        priority: subPath === '' ? (locale === 'en' ? 1.0 : 0.9) : 0.8,
        alternates: {
          languages: {
            en: enUrl,
            ms: msUrl,
            'x-default': enUrl,
          },
        },
      });
    }
  }

  return entries;
}
