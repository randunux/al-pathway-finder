'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface Props {
  backHref: string;
  backLabel: string;
  rightSlot?: React.ReactNode;
}

const LANGS: { code: 'en' | 'si' | 'ta'; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'si', label: 'සිං' },
  { code: 'ta', label: 'தமி' },
];

export default function BlogTopBar({ backHref, backLabel, rightSlot }: Props) {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E6886] transition hover:text-[#584ED4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{backLabel}</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        {rightSlot}

        {/* Language Switcher */}
        <div className="inline-flex items-center rounded-full border border-[#E2DCF2] bg-white/85 p-0.5 shadow-2xs">
          {LANGS.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                lang === item.code
                  ? 'btn-primary-pill'
                  : 'text-[#534D6B] hover:text-[#1A172B]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Swapped Button: Check Your Results -> Home */}
        <Link
          href="/"
          className="btn-primary-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === 'si'
              ? 'ප්‍රතිඵල බලන්න'
              : lang === 'ta'
              ? 'முடிவுகளைப் பார்'
              : 'Check Your Results'}
          </span>
        </Link>
      </div>
    </div>
  );
}
