import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuotaBreakdownBox from '@/components/QuotaBreakdownBox';
import { DISTRICTS } from '@/data/subjects';
import {
  getAllStaticDegrees,
  getStaticDegreeByCode,
} from '@/lib/seoDirectory';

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

  return {
    title,
    description: description.slice(0, 160),
    alternates: { canonical: `/degrees/${deg.courseCode}` },
    openGraph: {
      type: 'article',
      url: `https://zcore.randunu.com/degrees/${deg.courseCode}`,
      title,
      description: description.slice(0, 160),
      images: ['/og-image.png?v=2'],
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
          { '@type': 'ListItem', position: 2, name: 'UGC Degrees', item: 'https://zcore.randunu.com/degrees' },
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

      <main className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/degrees"
            className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B]"
          >
            <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
            All UGC Degrees
          </Link>
          <Link
            href="/"
            className="btn-primary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            Check My Z-Score Match →
          </Link>
        </div>

        {/* Hero */}
        <section className="glass-panel rounded-[26px] p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1A172B] px-3 py-1 font-mono text-xs font-bold text-white">
              UGC Course Code {deg.courseCode}
            </span>
            <span className="rounded-full bg-[#ECEAFE] px-3 py-1 text-xs font-bold text-[#534AC9]">
              {deg.category}
            </span>
            <span className="rounded-full bg-[#E1F7EC] px-3 py-1 text-xs font-bold text-[#176B46]">
              {deg.durationYears} Years · {deg.brief.entryType}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-[#1A172B] sm:text-3xl">
            {deg.name} — Sri Lanka UGC Degree Guide &amp; 2025 Cutoffs
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#3C3656]">
            {deg.brief.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#534D6B]">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/85 px-3 py-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-[#179B63]" />
              {deg.brief.accreditation}
            </span>
            {deg.proposedIntake && (
              <span className="rounded-xl bg-white/85 px-3 py-1.5 font-semibold">
                Proposed National Intake: <strong>{deg.proposedIntake} seats</strong>
              </span>
            )}
          </div>

          <div className="mt-4 max-w-xl">
            <QuotaBreakdownBox
              proposedIntake={deg.proposedIntake}
              courseCode={deg.courseCode}
              category={deg.category}
            />
          </div>
        </section>

        {/* Offering Universities + Uni-Codes */}
        <section className="glass-panel rounded-[26px] p-6">
          <h2 className="text-lg font-extrabold text-[#1A172B]">
            Universities Offering {deg.name} ({deg.offerings.length})
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {deg.offerings.map((o) => (
              <Link
                key={o.uniCode}
                href={`/universities/${o.universitySlug}`}
                className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4 transition hover:shadow-md"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {o.uniCode}
                    </span>
                    <span className="truncate text-sm font-bold text-[#1A172B]">
                      {o.university}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6E6886]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#6258DC]" />
                      {o.city}
                    </span>
                    <span>· {o.mediums.join(' / ')}</span>
                    {o.requiresAptitudeTest && (
                      <span className="rounded-full bg-[#F3E8FF] px-2 py-0.5 text-[10px] font-bold text-[#6B21A8]">
                        Aptitude Test
                      </span>
                    )}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#584ED4]" />
              </Link>
            ))}
          </div>
        </section>

        {/* 2025 District Z-Score Cutoff Table */}
        <section className="glass-panel rounded-[26px] p-6">
          <h2 className="text-lg font-extrabold text-[#1A172B]">
            2025 UGC District Z-Score Cutoffs ({deg.name})
          </h2>
          <p className="mt-1 text-xs text-[#6E6886]">
            Official UGC cutoffs across all 25 Sri Lankan districts. Use the interactive Finder
            for full 2022–2025 4-year trends.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5DDFD] bg-white/75">
                  <th className="p-2.5 font-bold text-[#1A172B]">District</th>
                  {deg.offerings.map((o) => (
                    <th key={o.uniCode} className="p-2.5 font-mono font-bold text-[#534AC9]">
                      {o.uniCode}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEBF9]">
                {DISTRICTS.map((dist) => (
                  <tr key={dist} className="hover:bg-white/60">
                    <td className="p-2.5 font-semibold text-[#1A172B]">{dist}</td>
                    {deg.offerings.map((o) => {
                      const val = o.cutoffs2025[dist];
                      return (
                        <td key={o.uniCode} className="p-2.5 font-mono text-[#3C3656]">
                          {typeof val === 'number' ? val.toFixed(4) : val ?? '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Careers & Year-by-Year Syllabus */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <section className="glass-panel rounded-[26px] p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1A172B]">
              <Briefcase className="h-4 w-4 text-[#584ED4]" />
              Career Roles &amp; Reality Check
            </h2>
            <ul className="mt-3 space-y-1.5 text-xs text-[#2D2842]">
              {deg.brief.jobRoles.map((role) => (
                <li key={role} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#179B63]" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-2xl bg-[#FFF6E6] p-3.5 text-xs leading-relaxed text-[#7E4A0B]">
              <strong>Reality Check:</strong> {deg.brief.realityCheck}
            </p>
          </section>

          <section className="glass-panel rounded-[26px] p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1A172B]">
              <BookOpen className="h-4 w-4 text-[#584ED4]" />
              What You Will Study
            </h2>
            <div className="mt-3 space-y-2">
              {deg.curriculum.yearRoadmap.map((yr) => (
                <div key={yr.year} className="rounded-2xl bg-white/85 p-3 text-xs">
                  <span className="mr-2 rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    {yr.year}
                  </span>
                  <span className="text-[#3C3656]">{yr.focus}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
