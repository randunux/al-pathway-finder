import type { Metadata } from 'next';
import FinderWorkspaceClient from '@/components/FinderWorkspaceClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Z-Score Matcher & Uni-Code Builder (2022–2025 UGC Cutoffs) | A/L Pathway Finder',
  description:
    'Enter your GCE A/L stream, district, Z-Score & 3 subject grades to match 255 UGC Uni-Codes, check Re-Scrutiny hints, compare degrees & print your A4 Uni-Code sheet.',
  alternates: { canonical: '/finder' },
};

export default function FinderPage() {
  return <FinderWorkspaceClient />;
}
