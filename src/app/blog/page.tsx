import type { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'A/L & UGC Admissions Blog (2025/2026 Guides) | A/L Pathway Finder',
  description:
    'Trilingual Sri Lanka GCE A/L guides on UGC Section 1.7 2nd-Shy rules, 40/55/5 Z-Score district quotas, re-scrutiny, free government diplomas, and Uni-Code ordering.',
  alternates: { canonical: 'https://zcore.randunu.com/blog' },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com/blog',
    siteName: 'A/L Pathway Finder',
    title: 'A/L & UGC Guides Blog (EN / සිං / தமி) | A/L Pathway Finder',
    description:
      'Trilingual Sri Lanka GCE A/L guides on UGC Section 1.7 2nd-Shy rules, 40/55/5 Z-Score quotas, re-scrutiny, free government diplomas & Uni-Code ordering.',
    images: [
      {
        url: '/og/blog.png',
        width: 1200,
        height: 630,
        alt: 'A/L & UGC Guides Blog — EN / සිං / தமி',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A/L & UGC Guides Blog (EN / සිං / தமி) | A/L Pathway Finder',
    description:
      'Trilingual Sri Lanka GCE A/L guides on UGC Section 1.7 2nd-Shy rules, 40/55/5 Z-Score quotas, re-scrutiny, free government diplomas & Uni-Code ordering.',
    images: ['/og/blog.png'],
  },
};

export default function BlogPage() {
  return <BlogIndexClient />;
}
