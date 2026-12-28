import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import DynamicSeoFaq from '@/components/DynamicSeoFaq';
import Footer from '@/components/Footer';
import DegreeDetailClient from '@/components/DegreeDetailClient';
import { getDegreeVisual } from '@/data/degreeVisuals';
import {
  getAllStaticDegrees,
  getStaticDegreeByCode,
} from '@/lib/seoDirectory';
import { getDegreeFaqs } from '@/lib/dynamicFaqs';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllStaticDegrees().map((d) => ({ code: d.courseCode }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const deg = getStaticDegreeByCode(code);
  if (!deg) return { title: 'Degree Not Found' };

  const title = `${deg.name} (${deg.courseCode}) Z-Score Cutoffs 2022–2025 (All 25 Districts) | A/L Pathway Finder`;
  const quotaPhrase = deg.category.toLowerCase().includes('arts')
    ? '100% All-Island Merit'
    : '40/55/5 Merit & District quota';
  const minReq = deg.offerings.find((o) => o.minGradeSummary)?.minGradeSummary;
  const reqSnippet = minReq ? ` Min requirement: ${minReq}.` : '';
  const description = `${deg.name} (${deg.courseCode}, ${deg.category}) — check 4-year UGC Z-Score cutoffs (2022–2025) across all 25 districts, ${quotaPhrase}, ${deg.offerings.length} state universities & syllabus.${reqSnippet}`;

  const visual = getDegreeVisual(deg.courseCode, deg.category);
  const visualDiskPath = visual.image
    ? path.join(process.cwd(), 'public', visual.image.replace(/^\//, ''))
    : '';
  const hasVisual = Boolean(visual.image && fs.existsSync(visualDiskPath));
  const ogImage = hasVisual ? visual.image : '/og/degrees.png';
  const ogHeight = hasVisual ? 675 : 630;

  return {
    title,
    description: description.slice(0, 160),
    alternates: { canonical: `/degrees/${deg.courseCode}` },
    openGraph: {
      type: 'article',
      siteName: 'A/L Pathway Finder',
      url: `https://zcore.randunu.com/degrees/${deg.courseCode}`,
      title,
      description: description.slice(0, 160),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: ogHeight,
          alt: visual.alt.en,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: description.slice(0, 160),
      images: [ogImage],
    },
  };
}

export default async function DegreeDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const deg = getStaticDegreeByCode(code);
  if (!deg) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'A/L Pathway Finder', item: 'https://zcore.randunu.com/' },
          { '@type': 'ListItem', position: 2, name: 'Degrees', item: 'https://zcore.randunu.com/degrees' },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${deg.name} (${deg.courseCode})`,
            item: `https://zcore.randunu.com/degrees/${deg.courseCode}`,
          },
        ],
      },
      {
        '@type': 'Course',
        name: deg.name,
        courseCode: deg.courseCode,
        description: deg.brief.summary,
        provider: {
          '@type': 'Organization',
          name: 'University Grants Commission — Sri Lanka',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <DegreeDetailClient deg={deg} />
      <DynamicSeoFaq {...getDegreeFaqs(deg)} />
      <Footer />
    </div>
  );
}
