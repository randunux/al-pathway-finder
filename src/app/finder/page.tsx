import type { Metadata } from 'next';
import FinderWorkspaceClient from '@/components/FinderWorkspaceClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Z-Score Matcher & Uni-Code Builder (2022–2025 UGC Cutoffs) | A/L Pathway Finder',
  description:
    'Enter your GCE A/L stream, district, Z-Score & 3 subject grades to match 255 UGC Uni-Codes, check Re-Scrutiny hints, compare degrees & print your A4 Uni-Code sheet.',
  alternates: { canonical: '/finder' },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com/finder',
    siteName: 'A/L Pathway Finder',
    title: 'Z-Score Matcher & Uni-Code Builder (2022–2025 Cutoffs)',
    description:
      'Match your A/L stream, district, Z-Score & 3 grades against 255 UGC Uni-Codes, check Re-Scrutiny hints & print your A4 Uni-Code sheet.',
    images: [
      {
        url: '/og/finder.png',
        width: 1200,
        height: 630,
        alt: 'Z-Score Matcher & Uni-Code Builder — 2022–2025 UGC Cutoffs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Z-Score Matcher & Uni-Code Builder (2022–2025 Cutoffs)',
    description:
      'Match your A/L stream, district, Z-Score & 3 grades against 255 UGC Uni-Codes, check Re-Scrutiny hints & print your A4 Uni-Code sheet.',
    images: ['/og/finder.png'],
  },
};

export default function FinderPage() {
  return <FinderWorkspaceClient />;
}
