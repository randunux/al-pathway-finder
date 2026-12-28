'use client';

import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  MapPin,
  Search,
  Wrench,
} from 'lucide-react';
import { StudentInput } from '@/engine/matcher';
import { DtetField, matchDtetCourses } from '@/data/dtetCourses';
import { useLanguage } from '@/i18n/LanguageContext';
import { trDistrict } from '@/i18n/sinhala';
import { getBalancedGridCols } from '@/lib/balancedGrid';

interface Props {
  studentInput: StudentInput;
}

const FIELDS: ('ALL' | DtetField)[] = [
  'ALL',
  'IT & Computing',
  'Construction & QS',
  'Electrical & Electronics',
  'Mechanical & Automobile',
  'Business & Accounting',
  'Hospitality & Design',
];

export default function DtetMatcherCard({ studentInput }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const [expanded, setExpanded] = useState(false);
  const [fieldFilter, setFieldFilter] = useState<'ALL' | DtetField>('ALL');
  const [query, setQuery] = useState('');

  const { courses, hasThreePasses, nearestColleges } = useMemo(
    () => matchDtetCourses(studentInput),
    [studentInput]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (fieldFilter !== 'ALL' && c.field !== fieldFilter) return false;
      if (!q) return true;
      return `${c.name} ${c.field} ${c.nvqLevel} ${c.careerPath}`
        .toLowerCase()
        .includes(q);
    });
  }, [courses, fieldFilter, query]);

  if (courses.length === 0) return null;

  return (
    <section className="glass-panel overflow-hidden rounded-[22px] border border-[#BEE8EE] bg-[#F2FBFC]/95">
      {/* Compact Clickable Header */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/60 sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DFF5F7] text-[#116470]">
            <Wrench className="h-4 w-4" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-extrabold text-[#1A172B] sm:text-[15px]">
                {isSi
                  ? 'රජයේ කාර්මික විද්‍යාල (DTET / NVQ 4–6) — 100% නොමිලේ'
                  : isTa
                  ? 'அரச தொழில்நுட்பக் கல்லூரிகள் (DTET / NVQ 4–6) — 100% இலவசம்'
                  : 'Free Government Technical Colleges (DTET / NVQ 4–6)'}
              </h3>
              <span className="rounded-full bg-[#0E8A96] px-2.5 py-0.5 text-[10px] font-bold text-white">
                {isSi
                  ? `පාඨමාලා ${courses.length} · විද්‍යාල 39`
                  : isTa
                  ? `${courses.length} பாடநெறிகள் · 39 கல்லூரிகள்`
                  : `${courses.length} Pathways · 39 Colleges`}
              </span>
            </div>

            <p className="mt-0.5 truncate text-[11px] text-[#46636B] sm:text-xs">
              {isSi
                ? `ඔබට ආසන්නතම: ${nearestColleges[0]} · NVQ 5/6 හරහා නොමිලේ UNIVOTEC B.Tech උපාධියටද යා හැක`
                : isTa
                ? `அருகிலுள்ள கல்லூரி: ${nearestColleges[0]} · NVQ 5/6 மூலம் UNIVOTEC B.Tech பட்டம் பெறலாம்`
                : `Nearest: ${nearestColleges[0]} · NVQ 5/6 leads to free UNIVOTEC B.Tech degrees`}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#DFF5F7] px-3 py-1.5 text-[11px] font-bold text-[#116470]">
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

      {/* Expanded Details */}
      {expanded && (
        <div className="border-t border-[#CBEBF0] px-4 pb-5 pt-4 sm:px-5">
          {/* Nearest Technical Colleges for Student's District */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2.5 text-xs text-[#2D2842]">
            <span className="inline-flex items-center gap-1 font-bold text-[#116470]">
              <MapPin className="h-3.5 w-3.5" />
              {trDistrict(studentInput.district, lang)}:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {nearestColleges.map((col) => (
                <span
                  key={col}
                  className="rounded-full bg-[#E6F6F9] px-2.5 py-0.5 text-[11px] font-semibold text-[#116470]"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>

          {!hasThreePasses && (
            <div className="mt-3 rounded-2xl border border-[#CBEBF0] bg-[#E6F6F9] px-3.5 py-2.5 text-xs text-[#116470]">
              <strong>
                {isSi
                  ? 'A/L "S" 3ක් නැතත් ගැටලුවක් නැත:'
                  : isTa
                  ? '3 A/L "S" இல்லாவிட்டாலும் வாய்ப்புண்டு:'
                  : 'No 3 A/L passes? Still 100% Free:'}
              </strong>{' '}
              {isSi
                ? 'O/L සුදුසුකම් මත NVQ 3/4 පාඨමාලාවකින් ආරම්භ කර NVQ 5/6 ඩිප්ලෝමා හා රජයේ UNIVOTEC B.Tech උපාධිය දක්වා නොමිලේ ගමන් කළ හැකිය.'
                : isTa
                ? 'O/L தகுதியுடன் NVQ 3/4 இல் தொடங்கி NVQ 5/6 மற்றும் இலவச UNIVOTEC B.Tech பட்டம் வரை முன்னேறலாம்.'
                : 'Start at NVQ Level 3/4 using your O/L results, then progress free into NVQ 5/6 National Diplomas and UNIVOTEC state B.Tech degrees.'}
            </div>
          )}

          {/* Field Filter Pills + Search */}
          <div className="mt-3.5 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {FIELDS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFieldFilter(f)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    fieldFilter === f
                      ? 'btn-primary-pill'
                      : 'bg-white/85 text-[#534D6B] hover:bg-white'
                  }`}
                >
                  {f === 'ALL'
                    ? isSi
                      ? 'සියලු ක්ෂේත්‍ර'
                      : isTa
                      ? 'அனைத்தும்'
                      : 'All Fields'
                    : f}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-60">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#857FA0]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isSi ? 'පාඨමාලාව සොයන්න...' : 'Search NVQ course...'}
                className="input-soft min-h-[36px] w-full rounded-xl py-1.5 pl-9 pr-3 text-xs"
              />
            </div>
          </div>

          {/* Courses Grid */}
          <div className={`mt-4 grid gap-2.5 ${getBalancedGridCols(filtered.length, 2)}`}>
            {filtered.map((course, idx) => {
              const isOddLast =
                filtered.length > 1 &&
                filtered.length % 2 === 1 &&
                idx === filtered.length - 1;
              return (
              <div
                key={course.id}
                className={`rounded-2xl border border-[#D4EEF2] bg-white/95 p-3.5 shadow-2xs ${
                  isOddLast ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#116470] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    {course.nvqLevel}
                  </span>
                  <span className="rounded-full bg-[#F4F1FC] px-2 py-0.5 text-[10px] font-semibold text-[#534D6B]">
                    {course.duration}
                  </span>
                </div>

                <h4 className="mt-2 text-sm font-bold text-[#1A172B]">{course.name}</h4>
                <p className="mt-1 text-[11px] text-[#534D6B]">{course.entryNote}</p>
                <div className="mt-1.5 text-[11px] text-[#116470]">
                  <strong>Careers:</strong> {course.careerPath}
                </div>
              </div>
              );
            })}
          </div>

          {/* Official DTET Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#CBEBF0] pt-3 text-[11px] text-[#534D6B]">
            <span>
              {isSi
                ? '100% නොමිලේ රජයේ දිවා පාඨමාලා · වාර්ෂික ගැසට් නිවේදනය හරහා අයදුම් කරන්න.'
                : '100% Free full-time government courses (Mahapola / bursary eligible) · Apply via annual DTET Gazette / online portal.'}
            </span>
            <a
              href="https://www.dtet.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0E8A96] px-3.5 py-1.5 text-[11px] font-bold text-white hover:opacity-90"
            >
              <span>dtet.gov.lk</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
