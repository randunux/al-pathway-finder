import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import DynamicSeoFaq from '@/components/DynamicSeoFaq';
import Footer from '@/components/Footer';
import BookmarkButton from '@/components/BookmarkButton';
import {
  UniCampusBackdrop,
  UniLogoAvatar,
} from '@/components/UniversityVisuals';
import { getUniversityHighlight, getUniversityMeta } from '@/data/universitiesMeta';
import { getBalancedCardSpan } from '@/lib/balancedGrid';
import { getAllStaticUniversities } from '@/lib/seoDirectory';
import { getPageFaqs } from '@/lib/dynamicFaqs';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Sri Lankan State Universities Directory — All 255 UGC Degrees',
  description:
    'Explore all UGC Sri Lankan state universities and institutes, campus cities, provinces, and every offered undergraduate degree & Uni-Code.',
  alternates: { canonical: '/universities' },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com/universities',
    siteName: 'A/L Pathway Finder',
    title: 'Sri Lankan State Universities — 17+ Campuses & All UGC Courses',
    description:
      'Explore all UGC Sri Lankan state universities and campuses with official portals, locations, and every offered degree & Uni-Code.',
    images: [
      {
        url: '/og/universities.png',
        width: 1200,
        height: 630,
        alt: 'Sri Lankan State Universities — 17+ Campuses & Courses',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sri Lankan State Universities — 17+ Campuses & All UGC Courses',
    description:
      'Explore all UGC Sri Lankan state universities and campuses with official portals, locations, and every offered degree & Uni-Code.',
    images: ['/og/universities.png'],
  },
};

export default function UniversitiesIndexPage() {
  const universities = getAllStaticUniversities();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto w-full max-w-[1600px] px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:pb-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/finder"
            className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B]"
          >
            <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
            Z-Score Finder
          </Link>
          <Link
            href="/degrees"
            className="text-xs font-bold text-[#584ED4] hover:underline"
          >
            Browse by Degree →
          </Link>
        </div>

        <header className="mb-5 border-b border-[#E6E0F5] pb-4 pt-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl">
            Sri Lankan State Universities ({universities.length} Campuses)
          </h1>
          <p className="mt-1.5 text-sm text-[#534D6B]">
            Select any state university or institute to inspect all its UGC degree programmes,
            Uni-Codes, and teaching mediums.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {universities.map((u) => {
            const meta = getUniversityMeta(u.slug);
            const highlight = getUniversityHighlight(u.name);
            const categories = Array.from(new Set(u.courses.map((c) => c.category)));

            return (
              <div
                key={u.slug}
                className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <UniCampusBackdrop meta={meta} variant="card" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F1FC]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#534AC9]">
                        <MapPin className="h-3 w-3" />
                        {u.location.city} · {u.location.province}
                      </span>
                      <span className="rounded-full bg-[#E1F7EC]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#176B46]">
                        {u.courses.length} Degrees
                      </span>
                    </div>

                    <div className="relative z-20 flex items-center gap-1.5">
                      <BookmarkButton type="university" id={u.slug} compact />
                      <UniLogoAvatar meta={meta} size="card" />
                    </div>
                  </div>
                  <h2 className="mt-2.5 pr-4 text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                    <Link
                      href={`/universities/${u.slug}`}
                      className="after:absolute after:inset-0 after:z-10"
                    >
                      {u.name}
                    </Link>
                  </h2>

                  <p className="mt-1.5 max-w-[85%] text-xs leading-relaxed text-[#46405E]">
                    {highlight}
                  </p>

                  {/* Category Preview Pills */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {categories.slice(0, 4).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-lg bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-[#534D6B]"
                      >
                        {cat}
                      </span>
                    ))}
                    {categories.length > 4 && (
                      <span className="rounded-lg bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-[#7A7492]">
                        +{categories.length - 4}
                      </span>
                    )}
                  </div>
                </div>
                <div className="relative z-10 mt-4 flex items-center justify-end gap-1 border-t border-[#EFEBF9] pt-3 text-xs font-bold text-[#584ED4]">
                  View Offered Degrees <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <DynamicSeoFaq {...getPageFaqs('universities')} />
      <Footer />
    </div>
  );
}
