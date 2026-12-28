'use client';

import React from 'react';
import Link from 'next/link';
import { Bookmark, BookOpen, HelpCircle, Search } from 'lucide-react';
import { OPEN_COMMAND_SEARCH_EVENT } from '@/components/CommandSearchModal';
import { OPEN_SAVED_DRAWER_EVENT } from '@/components/SavedDrawer';
import { useBookmarks } from '@/hooks/useBookmarks';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/types';

const LANGS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'si', label: 'සිං' },
  { code: 'ta', label: 'தமி' },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { totalSaved } = useBookmarks();

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-[#eef0fb] via-[#eef0fb]/95 to-transparent px-4 pb-2 pt-3 sm:px-6 lg:px-8 print:hidden">
      <div className="glass-floating mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-5 sm:py-2.5">
        {/* Left: Z Logo Mark + Site Name ONLY */}
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            aria-hidden="true"
            className="h-8 w-8 shrink-0 rounded-xl shadow-xs sm:h-9 sm:w-9"
          >
            <defs>
              <linearGradient id="nav-z-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#958CF7" />
                <stop offset="100%" stopColor="#584ED4" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#nav-z-bg)" />
            <text
              x="50%"
              y="53%"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#FFFFFF"
              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
              fontSize="40"
              fontWeight="800"
            >
              Z
            </text>
          </svg>
          <span className="truncate whitespace-nowrap text-xs font-extrabold tracking-tight text-[#1E1B2E] sm:text-base">
            {t.appTitle}
          </span>
        </Link>

        {/* Right: Search + Saved + Help + Blog + Trilingual Pill Switcher (Unchanged) */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent(OPEN_COMMAND_SEARCH_EVENT))}
            title="Quick Search (Cmd+K or /)"
            aria-label="Quick Search"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E2DCF2] bg-white/85 text-[#584ED4] shadow-2xs transition hover:border-[#584ED4] hover:bg-white sm:h-9 sm:w-auto sm:px-3"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden text-[11px] font-bold text-[#6E6886] md:inline">
              ⌘K
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SAVED_DRAWER_EVENT))}
            title="Saved Shortlist"
            aria-label={`Saved Shortlist (${totalSaved})`}
            className="relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full border border-[#E2DCF2] bg-white/85 text-[#584ED4] shadow-2xs transition hover:border-[#584ED4] hover:bg-white sm:h-9 sm:w-auto sm:px-3"
          >
            <Bookmark className={`h-3.5 w-3.5 ${totalSaved > 0 ? 'fill-[#584ED4]' : ''}`} />
            <span className="hidden text-[11px] font-bold text-[#1A172B] md:inline">
              {lang === 'si' ? 'සුරකින' : lang === 'ta' ? 'சேமித்த' : 'Saved'}
            </span>
            {totalSaved > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#584ED4] px-1 text-[9px] font-extrabold text-white shadow-xs sm:static sm:ml-0.5">
                {totalSaved}
              </span>
            )}
          </button>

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
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1 rounded-full border border-[#E2DCF2] bg-white/85 text-[11px] font-bold text-[#1A172B] shadow-2xs transition hover:border-[#584ED4] hover:text-[#584ED4] sm:h-9 sm:w-auto sm:px-3.5 sm:text-xs"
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
                className={`min-h-[28px] rounded-full px-1.5 py-0.5 text-[11px] font-semibold transition sm:min-h-[34px] sm:px-3.5 sm:py-1 sm:text-xs ${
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
