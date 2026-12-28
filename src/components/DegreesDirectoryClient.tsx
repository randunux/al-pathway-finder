'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, GraduationCap, Search } from 'lucide-react';
import { getCategoryAccentClass } from '@/lib/streamBadge';
import { getDegreeVisual } from '@/data/degreeVisuals';
import { getBalancedCardSpan } from '@/lib/balancedGrid';
import { DegreeArtBackdrop } from '@/components/DegreeVisuals';
import { useBookmarks } from '@/hooks/useBookmarks';
import BookmarkButton from '@/components/BookmarkButton';
import { useLanguage } from '@/i18n/LanguageContext';
import { trCategory, trCourseName } from '@/i18n/sinhala';

export interface DegreeDirectoryCardItem {
  courseCode: string;
  name: string;
  category: string;
  summary: string;
  offeringsCount: number;
}

interface Props {
  degrees: DegreeDirectoryCardItem[];
}

export default function DegreesDirectoryClient({ degrees }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const { degrees: savedDegreeCodes, hydrated } = useBookmarks();
  const [filterMode, setFilterMode] = useState<'ALL' | 'SAVED'>('ALL');
  const [query, setQuery] = useState('');

  const savedSet = useMemo(() => new Set(savedDegreeCodes), [savedDegreeCodes]);
  const savedCount = hydrated ? savedDegreeCodes.length : 0;

  const visibleDegrees = useMemo(() => {
    const q = query.trim().toLowerCase();
    return degrees.filter((deg) => {
      if (filterMode === 'SAVED' && !savedSet.has(deg.courseCode)) return false;
      if (!q) return true;
      return (
        deg.name.toLowerCase().includes(q) ||
        deg.courseCode.toLowerCase().includes(q) ||
        deg.category.toLowerCase().includes(q)
      );
    });
  }, [degrees, filterMode, query, savedSet]);

  return (
    <div className="space-y-6">
      {/* Filter Bar: All / Saved + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterMode('ALL')}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filterMode === 'ALL'
                ? 'btn-primary-pill'
                : 'border border-[#E2DCF2] bg-white/80 text-[#534D6B] hover:bg-white'
            }`}
          >
            {isSi
              ? `සියලු උපාධි (${degrees.length})`
              : isTa
              ? `அனைத்து பட்டங்கள் (${degrees.length})`
              : `All Degrees (${degrees.length})`}
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('SAVED')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filterMode === 'SAVED'
                ? 'btn-primary-pill'
                : 'border border-[#E2DCF2] bg-white/80 text-[#534D6B] hover:bg-white'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${
                filterMode === 'SAVED' ? 'fill-white text-white' : 'text-[#584ED4]'
              }`}
            />
            <span>
              {isSi
                ? `සුරකින ලද (${savedCount})`
                : isTa
                ? `சேமித்தவை (${savedCount})`
                : `Saved (${savedCount})`}
            </span>
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#857FA0]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isSi
                ? 'උපාධි නාමය හෝ කේතය සොයන්න...'
                : isTa
                ? 'பட்டப் பெயர் அல்லது குறியீடு...'
                : 'Search degree name or code...'
            }
            className="w-full rounded-full border border-[#E2DCF2] bg-white/85 py-2 pl-9 pr-4 text-xs text-[#1A172B] outline-none transition focus:border-[#584ED4] focus:bg-white"
          />
        </div>
      </div>

      {visibleDegrees.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center rounded-[22px] px-6 py-12 text-center">
          <Bookmark className="h-7 w-7 text-[#857FA0]" />
          <p className="mt-3 text-sm font-bold text-[#1A172B]">
            {filterMode === 'SAVED'
              ? 'No saved degrees yet'
              : 'No degrees match your search'}
          </p>
          <p className="mt-1 max-w-sm text-xs text-[#534D6B]">
            {filterMode === 'SAVED'
              ? 'Tap the bookmark icon on any degree card to build your personal shortlist.'
              : 'Try searching by course name, stream, or 3-digit UGC course code.'}
          </p>
          {filterMode === 'SAVED' && (
            <button
              type="button"
              onClick={() => setFilterMode('ALL')}
              className="btn-primary-pill mt-4 cursor-pointer rounded-full px-5 py-2 text-xs font-bold"
            >
              Browse All Degrees
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleDegrees.map((deg) => {
            const visual = getDegreeVisual(deg.courseCode, deg.category);
            return (
              <div
                key={deg.courseCode}
                className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <DegreeArtBackdrop visual={visual} lang={lang} variant="card" />

                <div className="relative z-10">
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        {isSi ? `කේතය ${deg.courseCode}` : isTa ? `குறியீடு ${deg.courseCode}` : `Code ${deg.courseCode}`}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${getCategoryAccentClass(
                          deg.category
                        )}`}
                      >
                        {trCategory(deg.category, lang)}
                      </span>
                    </div>
                    <div className="relative z-20">
                      <BookmarkButton type="degree" id={deg.courseCode} compact />
                    </div>
                  </div>
                  <h2 className="max-w-[78%] text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                    <Link
                      href={`/degrees/${deg.courseCode}`}
                      className="after:absolute after:inset-0 after:z-10"
                    >
                      {trCourseName(deg.name, lang)}
                    </Link>
                  </h2>
                  <p className="mt-1.5 line-clamp-2 max-w-[80%] text-xs text-[#534D6B]">
                    {deg.summary}
                  </p>
                </div>

                <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#EFEBF9] pt-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#6E6886]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#6258DC]" />
                    {isSi
                      ? `විශ්වවිද්‍යාල ${deg.offeringsCount}`
                      : isTa
                      ? `${deg.offeringsCount} பல்கலை.`
                      : `${deg.offeringsCount} ${deg.offeringsCount === 1 ? 'University' : 'Universities'}`}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#584ED4]">
                    {isSi ? 'කඩඉම් බලන්න' : isTa ? 'வெட்டுப்புள்ளி பார்' : 'View Cutoffs'}{' '}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
