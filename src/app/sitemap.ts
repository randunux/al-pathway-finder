import type { MetadataRoute } from 'next';
import {
  getAllStaticDegrees,
  getAllStaticUniversities,
} from '@/lib/seoDirectory';

export const dynamic = 'force-static';

const BASE_URL = 'https://zcore.randunu.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-27');

  const degreeUrls: MetadataRoute.Sitemap = getAllStaticDegrees().map((d) => ({
    url: `${BASE_URL}/degrees/${d.courseCode}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const universityUrls: MetadataRoute.Sitemap = getAllStaticUniversities().map((u) => ({
    url: `${BASE_URL}/universities/${u.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    { url: `${BASE_URL}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/how-to`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/degrees`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/universities`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...degreeUrls,
    ...universityUrls,
    { url: `${BASE_URL}/downloads/2025_handbook.pdf`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE_URL}/downloads/2025_zscore.pdf`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE_URL}/downloads/2024_zscore.pdf`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
  ];
}
