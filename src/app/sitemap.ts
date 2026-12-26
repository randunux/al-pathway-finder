import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE_URL = 'https://zcore.randunu.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-26');

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/how-to`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/downloads/2025_handbook.pdf`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/downloads/2025_zscore.pdf`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/downloads/2024_zscore.pdf`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}
