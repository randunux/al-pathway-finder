'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, HelpCircle } from 'lucide-react';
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
        <Link href="/" className="flex items-center gap-3">
          <div className="btn-primary-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[#1E1B2E] sm:text-lg">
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

        {/* Help Link + Trilingual Pill Switcher */}
        <div className="flex items-center gap-2">
          <a
            href="/how-to"
            target="_blank"
            rel="noopener noreferrer"
            title="How to Use"
            aria-label="How to Use Guide"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFEBF9]/90 text-[#584ED4] transition hover:bg-[#E4DFFA]"
          >
            <HelpCircle className="h-4 w-4" />
          </a>

          <div className="flex items-center rounded-full bg-[#EFEBF9]/90 p-1 shadow-inner">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition sm:px-3.5 ${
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
