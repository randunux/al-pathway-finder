import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import DynamicSeoFaq from '@/components/DynamicSeoFaq';
import Footer from '@/components/Footer';
import DegreesDirectoryClient, {
  DegreeDirectoryCardItem,
} from '@/components/DegreesDirectoryClient';
import { getAllStaticDegrees } from '@/lib/seoDirectory';
import { getPageFaqs } from '@/lib/dynamicFaqs';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'All Sri Lanka UGC State University Degrees (2025 Cutoffs)',
  description:
    'Browse every UGC Course of Study across 255 Uni-Codes: 2025 district Z-Score cutoffs, job roles, year-by-year syllabi & state universities.',
  alternates: { canonical: '/degrees' },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com/degrees',
    siteName: 'A/L Pathway Finder',
    title: '121 UGC State Degrees — Syllabi, Reality Checks & 25-District Maps',
    description:
      'Browse all 121 Sri Lanka UGC Courses of Study across 255 Uni-Codes with 2022–2025 district Z-Score cutoffs, syllabi & career reality checks.',
    images: [
      {
        url: '/og/degrees.png',
        width: 1200,
        height: 630,
        alt: '121 UGC State Degrees — Syllabi, Reality Checks & 25-District Maps',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '121 UGC State Degrees — Syllabi, Reality Checks & 25-District Maps',
    description:
      'Browse all 121 Sri Lanka UGC Courses of Study across 255 Uni-Codes with 2022–2025 district Z-Score cutoffs, syllabi & career reality checks.',
    images: ['/og/degrees.png'],
  },
};

export default function DegreesIndexPage() {
  const degrees = getAllStaticDegrees();
  const cardItems: DegreeDirectoryCardItem[] = degrees.map((deg) => ({
    courseCode: deg.courseCode,
    name: deg.name,
    category: deg.category,
    summary: deg.brief.summary,
    offeringsCount: deg.offerings.length,
  }));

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
            href="/universities"
            className="text-xs font-bold text-[#584ED4] hover:underline"
          >
            Browse by University →
          </Link>
        </div>

        <header className="mb-5 border-b border-[#E6E0F5] pb-4 pt-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl">
            Sri Lanka UGC State University Degrees ({degrees.length} Courses)
          </h1>
          <p className="mt-1.5 text-sm text-[#534D6B]">
            Select any UGC Course of Study to view 2025 district Z-Score cutoffs, syllabus
            roadmap, accreditation, and offering universities.
          </p>
        </header>

        <DegreesDirectoryClient degrees={cardItems} />
      </main>
      <DynamicSeoFaq {...getPageFaqs('degrees')} />
      <Footer />
    </div>
  );
}
