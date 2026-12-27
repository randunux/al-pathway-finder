import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getAllStaticUniversities } from '@/lib/seoDirectory';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Sri Lankan State Universities Directory — All 255 UGC Degrees',
  description:
    'Explore all UGC Sri Lankan state universities and institutes, campus cities, provinces, and every offered undergraduate degree & Uni-Code.',
  alternates: { canonical: '/universities' },
};

export default function UniversitiesIndexPage() {
  const universities = getAllStaticUniversities();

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
            href="/degrees"
            className="text-xs font-bold text-[#584ED4] hover:underline"
          >
            Browse by Degree →
          </Link>
        </div>

        <section className="glass-panel mb-6 rounded-[26px] p-6">
          <h1 className="text-2xl font-extrabold text-[#1A172B] sm:text-3xl">
            Sri Lankan State Universities ({universities.length} Campuses)
          </h1>
          <p className="mt-1.5 text-sm text-[#534D6B]">
            Select any state university or institute to inspect all its UGC degree programmes,
            Uni-Codes, and teaching mediums.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {universities.map((u) => (
            <Link
              key={u.slug}
              href={`/universities/${u.slug}`}
              className="glass-card group flex flex-col justify-between rounded-[22px] p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F1FC] px-2.5 py-0.5 text-[11px] font-bold text-[#534AC9]">
                    <MapPin className="h-3 w-3" />
                    {u.location.city} · {u.location.province}
                  </span>
                  <span className="rounded-full bg-[#E1F7EC] px-2.5 py-0.5 text-[11px] font-bold text-[#176B46]">
                    {u.courses.length} Degrees
                  </span>
                </div>
                <h2 className="mt-2.5 flex items-center gap-2 text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                  <Building2 className="h-4 w-4 shrink-0 text-[#6258DC]" />
                  {u.name}
                </h2>
              </div>
              <div className="mt-4 flex items-center justify-end gap-1 border-t border-[#EFEBF9] pt-3 text-xs font-bold text-[#584ED4]">
                View Offered Degrees <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
