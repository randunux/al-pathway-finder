import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import DynamicSeoFaq from '@/components/DynamicSeoFaq';
import Footer from '@/components/Footer';
import UniversityDetailClient from '@/components/UniversityDetailClient';
import { getUniversityMeta } from '@/data/universitiesMeta';
import {
  getAllStaticUniversities,
  getStaticUniversityBySlug,
} from '@/lib/seoDirectory';
import { getUniversityFaqs } from '@/lib/dynamicFaqs';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllStaticUniversities().map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const uni = getStaticUniversityBySlug(slug);
  if (!uni) return { title: 'University Not Found' };

  const title = `${uni.name} UGC Courses & Z-Score Cutoffs (2022–2025) | A/L Pathway Finder`;
  const description = `Browse all ${uni.courses.length} UGC state university degrees at ${uni.name} (${uni.location.city}, Sri Lanka) with Uni-Codes, duration & 2022–2025 district Z-Score cutoffs.`;
  const meta = getUniversityMeta(uni.slug);
  const photoDiskPath = meta.photo
    ? path.join(process.cwd(), 'public', meta.photo.replace(/^\//, ''))
    : '';
  const hasPhoto = Boolean(meta.photo && fs.existsSync(photoDiskPath));
  const ogImage = hasPhoto ? meta.photo! : '/og/universities.png';
  const shortDesc = description.slice(0, 160);

  return {
    title,
    description: shortDesc,
    alternates: { canonical: `/universities/${uni.slug}` },
    openGraph: {
      type: 'article',
      siteName: 'A/L Pathway Finder',
      url: `https://zcore.randunu.com/universities/${uni.slug}`,
      title,
      description: shortDesc,
      images: [
        {
          url: ogImage,
          alt: `${uni.name} campus and UGC state university degrees`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: shortDesc,
      images: [ogImage],
    },
  };
}

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const uni = getStaticUniversityBySlug(slug);
  if (!uni) notFound();
  const meta = getUniversityMeta(uni.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'A/L Pathway Finder', item: 'https://zcore.randunu.com/' },
          { '@type': 'ListItem', position: 2, name: 'Universities', item: 'https://zcore.randunu.com/universities' },
          {
            '@type': 'ListItem',
            position: 3,
            name: uni.name,
            item: `https://zcore.randunu.com/universities/${uni.slug}`,
          },
        ],
      },
      {
        '@type': 'CollegeOrUniversity',
        name: uni.name,
        url: meta.website,
        address: {
          '@type': 'PostalAddress',
          addressLocality: uni.location.city,
          addressRegion: uni.location.province,
          addressCountry: 'LK',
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
      <UniversityDetailClient uni={uni} meta={meta} />
      <DynamicSeoFaq {...getUniversityFaqs(uni)} />
      <Footer />
    </div>
  );
}
