import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'A/L Pathway Finder — Sri Lanka UGC Z-Score & Degree Guide',
    short_name: 'A/L Pathway Finder',
    description:
      'Match your Sri Lanka GCE A/L Z-Score to 255 UGC state university degrees (2022–2025 cutoffs), compare courses & build your Uni-Code preference list.',
    start_url: '/',
    display: 'standalone',
    background_color: '#eef0fb',
    theme_color: '#6258DC',
    lang: 'en-LK',
    categories: ['education', 'productivity'],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
