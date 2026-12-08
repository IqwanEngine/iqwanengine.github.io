import type { MetadataRoute } from 'next';
import {
  isPreviewDeployment,
  resolveCanonicalSiteUrl,
} from '@/data/site-config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = resolveCanonicalSiteUrl();

  if (isPreviewDeployment()) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
