import type { MetadataRoute } from 'next';

import { siteUrl } from './data';
import { servicePages } from './service-pages';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...servicePages.map((p) => ({
      url: `${siteUrl}/${p.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
