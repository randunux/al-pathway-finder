import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Building2, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  getAllStaticUniversities,
  getStaticUniversityBySlug,
} from '@/lib/seoDirectory';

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

  return {
    title,
    description: description.slice(0, 160),
    alternates: { canonical: `/universities/${uni.slug}` },
    openGraph: {
      type: 'article',
      url: `https://zcore.randunu.com/universities/${uni.slug}`,
      title,
      description: description.slice(0, 160),
      images: ['/og-image.png?v=2'],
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

      <main className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/universities"
            className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B]"
          >
            <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
            All State Universities
          </Link>
          <Link
            href="/"
            className="btn-primary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            Check My Z-Score Match →
          </Link>
        </div>

        <section className="glass-panel rounded-[26px] p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECEAFE] px-3 py-1 font-bold text-[#534AC9]">
              <MapPin className="h-3.5 w-3.5" />
              {uni.location.city} · {uni.location.province} Province
            </span>
            <span className="rounded-full bg-[#E1F7EC] px-3 py-1 font-bold text-[#176B46]">
              {uni.courses.length} UGC Degree Programmes
            </span>
          </div>

          <h1 className="mt-3 flex items-center gap-2.5 text-2xl font-extrabold text-[#1A172B] sm:text-3xl">
            <Building2 className="h-7 w-7 shrink-0 text-[#584ED4]" />
            {uni.name}
          </h1>
          <p className="mt-1.5 text-sm text-[#534D6B]">
            Full list of UGC state university courses offered at {uni.name}. Tap any degree to
            view its 2025 district Z-Score cutoffs, syllabus, and career paths.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {uni.courses.map((c) => (
            <Link
              key={c.uniCode}
              href={`/degrees/${c.courseCode}`}
              className="glass-card group flex flex-col justify-between rounded-[22px] p-5 transition hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {c.uniCode}
                  </span>
                  <span className="text-[11px] font-semibold text-[#584ED4]">
                    {c.category}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                  {c.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] text-[#6E6886]">
                  <span>{c.durationYears} Years</span>
                  <span>· {c.mediums.join(' / ')}</span>
                  {c.requiresAptitudeTest && (
                    <span className="rounded-full bg-[#F3E8FF] px-2 py-0.5 font-bold text-[#6B21A8]">
                      Aptitude Test
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#EFEBF9] pt-3 text-xs font-bold text-[#584ED4]">
                <span>View 2025 Cutoffs &amp; Syllabus</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
