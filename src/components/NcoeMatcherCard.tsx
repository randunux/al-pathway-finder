'use client';

import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Search,
} from 'lucide-react';
import { StudentInput } from '@/engine/matcher';
import { matchNcoeCourses, NcoeMedium } from '@/data/ncoeCourses';
import { useLanguage } from '@/i18n/LanguageContext';
import { getBalancedGridCols } from '@/lib/balancedGrid';

interface Props {
  studentInput: StudentInput;
}

export default function NcoeMatcherCard({ studentInput }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const [expanded, setExpanded] = useState(false);
  const [mediumFilter, setMediumFilter] = useState<'ALL' | NcoeMedium>('ALL');
  const [query, setQuery] = useState('');

  const matched = useMemo(() => matchNcoeCourses(studentInput), [studentInput]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return matched.filter((c) => {
      if (mediumFilter !== 'ALL' && c.medium !== mediumFilter) return false;
      if (!q) return true;
      return `${c.no} ${c.name} ${c.colleges} ${c.note}`.toLowerCase().includes(q);
    });
  }, [matched, mediumFilter, query]);

  if (matched.length === 0) return null;

  return (
    <section className="glass-panel overflow-hidden rounded-[22px] border border-[#CBEBD4] bg-[#F4FCF7]/95">
      {/* Compact Clickable Header */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/60 sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E1F7EC] text-[#176B46]">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-extrabold text-[#1A172B] sm:text-[15px]">
                {isSi
                  ? 'විද්‍යාපීඨ (NCoE) පාඨමාලා 49 ගැලපුම්කරු'
                  : isTa
                  ? 'கல்வியியற் கல்லூரி (NCoE) 49 பாடநெறிப் பொருத்தி'
                  : 'Vidyapeeta (NCoE) 49-Course Matcher'}
              </h3>
              <span className="rounded-full bg-[#179B63] px-2.5 py-0.5 text-[10px] font-bold text-white">
                {isSi
                  ? `පාඨමාලා ${matched.length} / 49 ගැලපේ`
                  : isTa
                  ? `${matched.length} / 49 பொருந்தும்`
                  : `${matched.length} / 49 Eligible`}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-[#534D6B] sm:text-xs">
              {isSi
                ? 'ඔබේ A/L විෂයන් 3ට ගැලපෙන ජාතික ශික්ෂණ විද්‍යා ඩිප්ලෝමා පාඨමාලා බලන්න (වයස ≤ 25)'
                : isTa
                ? 'உங்கள் 3 A/L பாடங்களுக்குப் பொருந்தும் தேசிய கற்பித்தல் டிப்ளோமாக்களைப் பார்க்கவும்'
                : 'See which National Diploma in Teaching courses match your exact A/L subjects (Age ≤ 25)'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#E1F7EC] px-3 py-1.5 text-[11px] font-bold text-[#176B46]">
          <span className="hidden sm:inline">
            {expanded
              ? isSi
                ? 'හකුළන්න'
                : isTa
                ? 'மறை'
                : 'Hide'
              : isSi
              ? 'බලන්න'
              : isTa
              ? 'பார்க்க'
              : 'Explore'}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </div>
      </button>

      {/* Expanded Matcher Grid */}
      {expanded && (
        <div className="border-t border-[#D3F0DE] px-4 pb-5 pt-4 sm:px-5">
          {/* Medium Filter Pills + Search */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'Sinhala', 'Tamil', 'English'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMediumFilter(m)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    mediumFilter === m
                      ? 'btn-primary-pill'
                      : 'bg-white/85 text-[#534D6B] hover:bg-white'
                  }`}
                >
                  {m === 'ALL'
                    ? isSi
                      ? 'සියලු මාධ්‍ය'
                      : isTa
                      ? 'அனைத்தும்'
                      : 'All Mediums'
                    : m}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#857FA0]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isSi ? 'පාඨමාලාව හෝ විද්‍යාපීඨය සොයන්න...' : 'Filter course or NCoE...'}
                className="input-soft min-h-[36px] w-full rounded-xl py-1.5 pl-9 pr-3 text-xs"
              />
            </div>
          </div>

          {/* Matched Courses Grid */}
          <div className={`mt-4 grid gap-2.5 ${getBalancedGridCols(filtered.length, 2)}`}>
            {filtered.map((course, idx) => {
              const isOddLast =
                filtered.length > 1 &&
                filtered.length % 2 === 1 &&
                idx === filtered.length - 1;
              return (
              <div
                key={course.no}
                className={`rounded-2xl border border-[#DCEFE2] bg-white/90 p-3.5 shadow-2xs ${
                  isOddLast ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    Course #{course.no}
                  </span>
                  <span className="rounded-full bg-[#ECEAFE] px-2 py-0.5 text-[10px] font-bold text-[#534AC9]">
                    {course.medium} Medium
                  </span>
                </div>

                <h4 className="mt-2 text-sm font-bold text-[#1A172B]">{course.name}</h4>
                <p className="mt-0.5 text-[11px] text-[#534D6B]">{course.note}</p>
                <div className="mt-2 text-[10px] font-medium text-[#6E6886]">
                  <strong>NCoEs:</strong> {course.colleges}
                </div>
              </div>
              );
            })}
          </div>

          {/* Official Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D3F0DE] pt-3 text-[11px] text-[#534D6B]">
            <span>
              {isSi
                ? 'සටහන: විද්‍යාපීඨ ලියාපදිංචියෙන් පසු නැවත UGC අයදුම් කළ නොහැක (UGC 1.7). නිල ගැසට් කොන්දේසි පරීක්ෂා කරන්න.'
                : 'Note: Registering at an NCoE disqualifies future UGC admission (UGC Sec 1.7). Confirm O/L & age rules in the annual MoE Gazette.'}
            </span>
            <a
              href="https://ncoe.moe.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#179B63] px-3.5 py-1.5 text-[11px] font-bold text-white hover:opacity-90"
            >
              <span>ncoe.moe.gov.lk</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
