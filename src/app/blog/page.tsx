import type { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'A/L & UGC Admissions Blog (2025/2026 Guides) | A/L Pathway Finder',
  description:
    'Trilingual Sri Lanka GCE A/L guides on UGC Section 1.7 2nd-Shy rules, 40/55/5 Z-Score district quotas, re-scrutiny, free government diplomas, and Uni-Code ordering.',
  alternates: { canonical: 'https://zcore.randunu.com/blog' },
};

export default function BlogPage() {
  return <BlogIndexClient />;
}
