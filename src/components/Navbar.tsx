'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, GraduationCap, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/types';

const LANGS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'si', label: 'සිං' },
  { code: 'ta', label: 'தமி' },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-[#eef0fb] via-[#eef0fb]/95 to-transparent px-4 pb-2 pt-3 sm:px-6 lg:px-8 print:hidden">
      <div className="glass-floating mx-auto flex w-full max-w-[1600px] items-center justify-between rounded-full px-3.5 py-2.5 sm:px-5">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="btn-primary-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl sm:h-10 sm:w-10">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-2">
              <span className="truncate whitespace-nowrap text-xs font-bold tracking-tight text-[#1E1B2E] sm:text-lg">
                {t.appTitle}
              </span>
              <span className="hidden rounded-full bg-[#ECEAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#5F57D6] md:inline-block">
                2022–2025 UGC
              </span>
            </div>
            <p className="hidden text-xs text-[#6E6886] sm:block">
              {t.badgeDataYear}
            </p>
          </div>
        </Link>

        {/* Help Link + Blog + Trilingual Pill Switcher */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="/how-to"
            target="_blank"
            rel="noopener noreferrer"
            title="How to Use"
            aria-label="How to Use Guide"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFEBF9]/90 text-[#584ED4] transition hover:bg-[#E4DFFA] sm:h-9 sm:w-9"
          >
            <HelpCircle className="h-4 w-4" />
          </a>

          <Link
            href="/blog"
            aria-label="Blog"
            title="Blog"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[#E2DCF2] bg-white/85 px-2.5 text-[11px] font-bold text-[#1A172B] shadow-2xs transition hover:border-[#584ED4] hover:text-[#584ED4] sm:h-9 sm:px-3.5 sm:text-xs"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#584ED4]" />
            <span className="hidden sm:inline">
              {lang === 'si' ? 'බ්ලොග්' : lang === 'ta' ? 'வலைப்பதிவு' : 'Blog'}
            </span>
          </Link>

          <div className="flex shrink-0 items-center rounded-full bg-[#EFEBF9]/90 p-0.5 shadow-inner sm:p-1">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`min-h-[30px] rounded-full px-2 py-0.5 text-[11px] font-semibold transition sm:min-h-[34px] sm:px-3.5 sm:py-1 sm:text-xs ${
                  lang === l.code
                    ? 'btn-primary-pill'
                    : 'text-[#6E6886] hover:text-[#1E1B2E]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
