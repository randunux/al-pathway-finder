import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, GraduationCap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getAllStaticDegrees } from '@/lib/seoDirectory';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'All Sri Lanka UGC State University Degrees (2025 Cutoffs)',
  description:
    'Browse every UGC Course of Study across 255 Uni-Codes: 2025 district Z-Score cutoffs, job roles, year-by-year syllabi & state universities.',
  alternates: { canonical: '/degrees' },
};

export default function DegreesIndexPage() {
  const degrees = getAllStaticDegrees();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B]"
          >
            <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
            Back to Z-Score Finder
          </Link>
          <Link
            href="/universities"
            className="text-xs font-bold text-[#584ED4] hover:underline"
          >
            Browse by University →
          </Link>
        </div>

        <section className="glass-panel mb-6 rounded-[26px] p-6">
          <h1 className="text-2xl font-extrabold text-[#1A172B] sm:text-3xl">
            Sri Lanka UGC State University Degrees ({degrees.length} Courses)
          </h1>
          <p className="mt-1.5 text-sm text-[#534D6B]">
            Select any UGC Course of Study to view 2025 district Z-Score cutoffs, syllabus
            roadmap, accreditation, and offering universities.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {degrees.map((deg) => (
            <Link
              key={deg.courseCode}
              href={`/degrees/${deg.courseCode}`}
              className="glass-card group flex flex-col justify-between rounded-[22px] p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    Code {deg.courseCode}
                  </span>
                  <span className="text-[11px] font-semibold text-[#584ED4]">
                    {deg.category}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                  {deg.name}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#534D6B]">
                  {deg.brief.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#EFEBF9] pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-[#6E6886]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#6258DC]" />
                  {deg.offerings.length}{' '}
                  {deg.offerings.length === 1 ? 'University' : 'Universities'}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-[#584ED4]">
                  View Cutoffs <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
