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
};

export default function UgcHandbookPage() {
  return <UgcHandbookClient />;
}
