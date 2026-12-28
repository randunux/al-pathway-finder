'use client';

import React from 'react';
import { Bookmark } from 'lucide-react';
import { useBookmarks } from '@/hooks/useBookmarks';
import { useLanguage } from '@/i18n/LanguageContext';

interface Props {
  type: 'degree' | 'university' | 'post';
  id: string;
  compact?: boolean;
  label?: string;
  savedLabel?: string;
  className?: string;
}

export default function BookmarkButton({
  type,
  id,
  compact = false,
  label,
  savedLabel,
  className = '',
}: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const resolvedLabel =
    label ?? (isSi ? 'සුරකින්න' : isTa ? 'சேமி' : 'Save');
  const resolvedSavedLabel =
    savedLabel ?? (isSi ? 'සුරැකුණා' : isTa ? 'சேமிக்கப்பட்டது' : 'Saved');
  const {
    isDegreeSaved,
    toggleDegree,
    isUniversitySaved,
    toggleUniversity,
    isPostSaved,
    togglePost,
  } = useBookmarks();

  const saved =
    type === 'degree'
      ? isDegreeSaved(id)
      : type === 'university'
      ? isUniversitySaved(id)
      : isPostSaved(id);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (type === 'degree') {
      toggleDegree(id);
    } else if (type === 'university') {
      toggleUniversity(id);
    } else {
      togglePost(id);
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${type} from saved` : `Save ${type}`}
        title={saved ? resolvedSavedLabel : resolvedLabel}
        className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
          saved
            ? 'border-[#C9C1F6] bg-[#ECEAFE] text-[#584ED4]'
            : 'border-[#E6E0F5] bg-white/85 text-[#7A7492] hover:border-[#C9C1F6] hover:text-[#584ED4]'
        } ${className}`}
      >
        <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-[#584ED4]' : ''}`} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
        saved
          ? 'border-[#C9C1F6] bg-[#ECEAFE] text-[#584ED4]'
          : 'border-[#E2DCF2] bg-white/85 text-[#534D6B] hover:border-[#C9C1F6] hover:text-[#584ED4]'
      } ${className}`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-[#584ED4]' : ''}`} />
      <span>{saved ? resolvedSavedLabel : resolvedLabel}</span>
    </button>
  );
}
