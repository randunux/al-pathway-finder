'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import { getUniversityMeta } from '@/data/universitiesMeta';
import { slugifyUniversity } from '@/lib/seoDirectory';
import { getUniShortName } from '@/lib/universityShortNames';
import { useLanguage } from '@/i18n/LanguageContext';

interface MarqueeUni {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  logoAlt: { en: string; si: string; ta: string };
}

const MARQUEE_UNIS: MarqueeUni[] = (() => {
  const counts = new Map<string, { name: string; count: number }>();
  for (const c of ugcCoursesRaw as any[]) {
    const name = String(c.university.en);
    const slug = slugifyUniversity(name);
    const prev = counts.get(slug);
    if (prev) prev.count += 1;
    else counts.set(slug, { name, count: 1 });
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1].count - a[1].count || a[1].name.localeCompare(b[1].name))
    .map(([slug, info]) => {
      const meta = getUniversityMeta(slug);
      return {
        slug,
        name: info.name,
        shortName: getUniShortName(info.name),
        logo: meta.logo,
        logoAlt: meta.logoAlt,
      };
    });
})();

const EDGE_FADE_MASK: React.CSSProperties = {
  maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
  WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
};

function CrestPill({ uni, lang }: { uni: MarqueeUni; lang: 'en' | 'si' | 'ta' }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link
      href={`/universities/${uni.slug}`}
      title={uni.name}
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3 py-1.5 backdrop-blur-sm transition hover:border-[#584ED4]/35 hover:bg-white/90"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/95 p-0.5 shadow-sm">
        {!failed && uni.logo ? (
          <img
            src={`${uni.logo}?v=3`}
            alt={uni.logoAlt[lang]}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full scale-[1.06] object-contain"
          />
        ) : (
          <span className="text-[10px] font-extrabold text-[#584ED4]">{uni.shortName}</span>
        )}
      </span>
      <span className="whitespace-nowrap text-xs font-extrabold tracking-tight text-[#1E193B]">
        {uni.shortName}
      </span>
    </Link>
  );
}

export default function UniversityMarquee() {
  const { lang } = useLanguage();

  return (
    <div
      className="uni-marquee-wrapper mx-auto w-full max-w-[1600px] overflow-hidden py-2"
      style={EDGE_FADE_MASK}
      aria-label="Sri Lankan State Universities"
    >
      <div className="uni-marquee-track gap-3">
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-3 pr-3">
          {MARQUEE_UNIS.map((uni) => (
            <CrestPill key={`a-${uni.slug}`} uni={uni} lang={lang} />
          ))}
        </div>
        {/* Track 2 (seamless loop) */}
        <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden="true">
          {MARQUEE_UNIS.map((uni) => (
            <CrestPill key={`b-${uni.slug}`} uni={uni} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}
