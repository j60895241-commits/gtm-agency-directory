import type { MetadataRoute } from 'next';
import { SITE_CONFIG, STACK_CATALOG } from '@/lib/config';
import { getAllAgencies } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
  const now = new Date();
  const agencies = getAllAgencies();

  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/geo-audit/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/submit/`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    ...STACK_CATALOG.map((s) => ({
      url: `${baseUrl}/stack/${s.slug}/`,
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    })),
    ...agencies.map((a) => ({
      url: `${baseUrl}/agencies/${a.slug}/`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
