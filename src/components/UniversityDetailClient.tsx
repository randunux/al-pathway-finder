'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react';
import BookmarkButton from '@/components/BookmarkButton';
import {
  UniLinksRow,
  UniLogoAvatar,
} from '@/components/UniversityVisuals';
import { DegreeArtBackdrop } from '@/components/DegreeVisuals';
import { getDegreeVisual } from '@/data/degreeVisuals';
import { UniversityMeta } from '@/data/universitiesMeta';
import { StaticUniversityEntry } from '@/lib/seoDirectory';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  SI_CITIES,
  SI_PROVINCES,
  trCategory,
  trCourseName,
  trMediums,
  trUniversity,
} from '@/i18n/sinhala';
import { TA_CITIES, TA_PROVINCES } from '@/i18n/tamil';

interface Props {
  uni: StaticUniversityEntry;
  meta: UniversityMeta;
}

export default function UniversityDetailClient({ uni, meta }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const uniTitle = trUniversity(uni.name, lang);
  const cityLabel = isSi
    ? SI_CITIES[uni.location.city] || uni.location.city
    : isTa
    ? TA_CITIES[uni.location.city] || uni.location.city
    : uni.location.city;
  const provLabel = isSi
    ? `${SI_PROVINCES[uni.location.province] || uni.location.province} පළාත`
    : isTa
    ? `${TA_PROVINCES[uni.location.province] || uni.location.province} மாகாணம்`
    : `${uni.location.province} Province`;

  return (
    <main className="mx-auto w-full max-w-[1600px] space-y-8 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:pb-10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/universities"
          className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B]"
        >
          <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
          {isSi
            ? 'සියලු රාජ්‍ය විශ්වවිද්‍යාල'
            : isTa
            ? 'அனைத்து அரச பல்கலைக்கழகங்கள்'
            : 'All State Universities'}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <BookmarkButton type="university" id={uni.slug} />
          <Link
            href="/finder"
            className="btn-primary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            {isSi
              ? 'මගේ Z-Score ගැලපීම බලන්න →'
              : isTa
              ? 'எனது Z-Score பொருத்தம் பார் →'
              : 'Check My Z-Score Match →'}
          </Link>
        </div>
      </div>

      {/* Baked-In, Box-Free University Header */}
      <header className="relative border-b border-[#E6E0F5] pb-6 pt-2">
        <div className="flex items-center justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 font-bold text-[#534AC9] shadow-2xs">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {cityLabel} · {provLabel}
                </span>
              </span>
              <span className="rounded-full bg-[#E1F7EC] px-3 py-1 font-bold text-[#176B46]">
                {isSi
                  ? `UGC උපාධි පාඨමාලා ${uni.courses.length}`
                  : isTa
                  ? `${uni.courses.length} UGC பட்டப்படிப்புகள்`
                  : `${uni.courses.length} UGC Degree Programmes`}
              </span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl">
              {uniTitle}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#46405E]">
              {isSi
                ? `${uniTitle} මගින් පිරිනමන සියලුම UGC රාජ්‍ය විශ්වවිද්‍යාල උපාධි පාඨමාලා. 2022–2025 දිස්ත්‍රික් Z-Score කඩඉම් සහ විෂය මාලාව බැලීමට ඕනෑම උපාධියක් තෝරන්න.`
                : isTa
                ? `${uniTitle} வழங்கும் அனைத்து UGC பட்டப்படிப்புகளும். 2022–2025 மாவட்ட Z-Score வெட்டுப்புள்ளிகள் மற்றும் பாடத்திட்டத்தைப் பார்க்க எந்தப் பட்டத்தையும் தட்டவும்.`
                : `Full list of UGC state university courses offered at ${uni.name}. Tap any degree to view its 2022–2025 district Z-Score cutoffs, syllabus, and career paths.`}
            </p>
          </div>

          <UniLogoAvatar meta={meta} lang={lang} size="hero" />
        </div>

        <UniLinksRow meta={meta} lang={lang} />
      </header>

      <section className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {uni.courses.map((c) => {
          const visual = getDegreeVisual(c.courseCode, c.category);
          return (
            <Link
              key={c.uniCode}
              href={`/degrees/${c.courseCode}`}
              className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <DegreeArtBackdrop visual={visual} lang={lang} variant="card" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {c.uniCode}
                  </span>
                  <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#584ED4]">
                    {trCategory(c.category, lang)}
                  </span>
                </div>
                <h2 className="mt-2 max-w-[78%] text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                  {trCourseName(c.name, lang)}
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] text-[#6E6886]">
                  <span>
                    {isSi
                      ? `වසර ${c.durationYears}`
                      : isTa
                      ? `${c.durationYears} ஆண்டுகள்`
                      : `${c.durationYears} Years`}
                  </span>
                  <span>· {trMediums(c.mediums, lang)}</span>
                  {c.requiresAptitudeTest && (
                    <span className="rounded-full bg-[#F3E8FF] px-2 py-0.5 font-bold text-[#6B21A8]">
                      {isSi ? 'අභියෝග්‍යතා' : isTa ? 'உளச்சார்பு' : 'Aptitude Test'}
                    </span>
                  )}
                </div>
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#EFEBF9] pt-3 text-xs font-bold text-[#584ED4]">
                <span>
                  {isSi
                    ? '2025 කඩඉම් සහ විෂය මාලාව බලන්න'
                    : isTa
                    ? '2025 வெட்டுப்புள்ளி & பாடத்திட்டம்'
                    : 'View 2025 Cutoffs & Syllabus'}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
