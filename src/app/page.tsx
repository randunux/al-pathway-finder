import type { Metadata } from 'next';
import HomeLandingClient from '@/components/HomeLandingClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Z-Score Course Finder & Calculator Sri Lanka (2022–2025 UGC Cutoffs) | A/L Pathway Finder',
  description:
    'Free trilingual Sri Lanka GCE A/L Z-Score finder. Match your grades against 4 years of official UGC cutoffs (2022–2025), 40/55/5 district quotas, Re-Scrutiny hints, NCoE & DTET NVQ pathways.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com/',
    siteName: 'A/L Pathway Finder',
    title: 'A/L Pathway Finder — Sri Lanka Z-Score & UGC University Guide',
    description:
      'Match your GCE A/L Z-Score against 2022–2025 UGC cutoffs across 121 degrees, 17+ state universities & 25 districts free in EN, සිංහල & தமிழ்.',
    images: [
      {
        url: '/og/home.png',
        width: 1200,
        height: 630,
        alt: 'A/L Pathway Finder — Sri Lanka Z-Score & UGC Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A/L Pathway Finder — Sri Lanka Z-Score & UGC University Guide',
    description:
      'Match your GCE A/L Z-Score against 2022–2025 UGC cutoffs across 121 degrees, 17+ state universities & 25 districts free in EN, සිංහල & தமிழ்.',
    images: ['/og/home.png'],
  },
};

export default function HomePage() {
  return <HomeLandingClient />;
}
