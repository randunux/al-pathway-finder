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

export default function BlogTopBar({ backHref, backLabel, rightSlot }: Props) {
  const { lang } = useLanguage();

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

        {/* Primary Action: Check Your Results -> /finder */}
        <Link
          href="/finder"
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
