import type { Metadata } from 'next';
import UgcHandbookClient from '@/components/UgcHandbookClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'UGC Handbook 2025/2026 PDF & Z-Score Cutoffs Sri Lanka | A/L Pathway Finder',
  description:
    'Download the official Sri Lanka UGC Admissions Handbook (2025/2026), view 2022–2025 district Z-Score cutoffs, and check eligible Uni-Codes in English, Sinhala, and Tamil.',
  keywords: [
    'UGC handbook 2025/2026 PDF',
    'UGC handbook Sri Lanka',
    'විශ්වවිද්‍යාල ප්‍රවේශ අත්පොත 2025',
    'UGC Z-Score cutoffs PDF',
  ],
  alternates: { canonical: 'https://zcore.randunu.com/ugc-handbook' },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com/ugc-handbook',
    siteName: 'A/L Pathway Finder',
    title: '2025/2026 UGC Handbook, 40/55/5 Quotas & Readiness Checklist',
    description:
      'Download the official Sri Lanka UGC Admissions Handbook (2025/2026), check 40/55/5 district quotas & complete your application readiness checklist.',
    images: [
      {
        url: '/og/handbook.png',
        width: 1200,
        height: 630,
        alt: '2025/2026 UGC Handbook, 40/55/5 Quotas & Checklist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '2025/2026 UGC Handbook, 40/55/5 Quotas & Readiness Checklist',
    description:
      'Download the official Sri Lanka UGC Admissions Handbook (2025/2026), check 40/55/5 district quotas & complete your application readiness checklist.',
    images: ['/og/handbook.png'],
  },
};

export default function UgcHandbookPage() {
  return <UgcHandbookClient />;
}
