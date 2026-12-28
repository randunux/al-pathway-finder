'use client';

import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  Printer,
  ClipboardList,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Info,
  Share2,
} from 'lucide-react';
import {
  analyzeUniCodePreferences,
  buildWhatsAppSummary,
  MatchedUGCCourse,
  MatchResults,
  StudentInput,
} from '@/engine/matcher';
import { useLanguage } from '@/i18n/LanguageContext';
import { getLocalized } from '@/i18n/translations';
import { getDegreeVisual } from '@/data/degreeVisuals';
import { DegreeArtBackdrop } from '@/components/DegreeVisuals';
import { getUniShortName } from '@/lib/universityShortNames';

interface Props {
  selectedCourses: MatchedUGCCourse[];
  studentInput?: StudentInput | null;
  results?: MatchResults | null;
  onMove: (index: number, direction: 'up' | 'down') => void;
  onRemove: (uniCode: string) => void;
  onClear: () => void;
  onGoToFinder?: () => void;
}

const STREAM_LABELS: Record<string, string> = {
  PHYSICAL_SCIENCE: 'Physical Science (Maths)',
  BIOLOGICAL_SCIENCE: 'Biological Science (Bio)',
  COMMERCE: 'Commerce',
  ARTS: 'Arts',
  ENGINEERING_TECH: 'Engineering Technology (ET)',
  BIOSYSTEMS_TECH: 'Biosystems Technology (BST)',
  COMMON: 'Common / Mixed Stream',
};

function getPreferenceTier(course: MatchedUGCCourse): {
  label: 'Stretch' | 'Target' | 'Safe' | 'Aptitude';
  className: string;
} {
  if (course.status === 'APTITUDE') {
    return {
      label: 'Aptitude',
      className: 'border-purple-300 bg-purple-50 text-purple-900',
    };
  }
  if (course.status === 'STRETCH') {
    return {
      label: 'Stretch',
      className: 'border-amber-300 bg-amber-50 text-amber-900',
    };
  }
  if (course.zDiff !== null && course.zDiff < 0.15) {
    return {
      label: 'Target',
      className: 'border-indigo-300 bg-indigo-50 text-indigo-900',
    };
  }
  return {
    label: 'Safe',
    className: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  };
}

export default function UniCodeBuilder({
  selectedCourses,
  studentInput,
  results,
  onMove,
  onRemove,
  onClear,
  onGoToFinder,
}: Props) {
  const { lang, t } = useLanguage();
  const [selectedRowKey, setSelectedRowKey] = useState<string | null>(null);
  const sanityTips = analyzeUniCodePreferences(selectedCourses);

  const handleExportCsv = () => {
    const headers = [
      'Order',
      'Uni-Code',
      'Course of Study',
      'University',
      'Status',
      'Latest Cutoff',
      'Aptitude Test',
      'O/L Copy Required',
    ];
    const rows = selectedCourses.map((c, idx) => [
      idx + 1,
      c.uniCode,
      `"${getLocalized(c.name, lang).replace(/"/g, '""')}"`,
      `"${getLocalized(c.university, lang).replace(/"/g, '""')}"`,
      c.status,
      c.latestCutoff !== null ? c.latestCutoff.toFixed(4) : 'N/A',
      c.requiresAptitudeTest ? 'Yes' : 'No',
      c.olRequirements ? 'Yes' : 'No',
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my-ugc-unicode-preferences.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const whatsappText =
    studentInput && results
      ? buildWhatsAppSummary(studentInput, results, selectedCourses)
      : [
          `📋 *My UGC Uni-Code Preference List (${selectedCourses.length}):*`,
          ...selectedCourses.map(
            (c, idx) => `${idx + 1}. *${c.uniCode}* — ${c.name.en} (${c.university.en})`
          ),
        ].join('\n');

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="space-y-5">
      {/* Uni-Code Preference "Sanity Checker" (Boat / Vacancy Strategy) */}
      {sanityTips.length > 0 && (
        <div className="glass-panel rounded-[26px] p-5 sm:p-6 print:hidden">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#1A172B]">
            <Sparkles className="h-4 w-4 text-[#6258DC]" />
            Uni-Code Preference Sanity Checker &amp; Boat Strategy
          </div>
          <div className="space-y-2.5">
            {sanityTips.map((tip) => (
              <div
                key={tip.title}
                className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-xs ${
                  tip.level === 'warning'
                    ? 'bg-[#FFF3DF]/90 text-[#7E4A0B]'
                    : tip.level === 'success'
                    ? 'bg-[#E3F8ED]/90 text-[#156240]'
                    : 'bg-white/70 text-[#3C3570]'
                }`}
              >
                {tip.level === 'warning' && (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
                )}
                {tip.level === 'success' && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#179B63]" />
                )}
                {tip.level === 'info' && (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6258DC]" />
                )}
                <div>
                  <div className="font-bold">{tip.title}</div>
                  <p className="mt-0.5 leading-relaxed opacity-90">{tip.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Preference Table Section (Screen View) */}
      <div className="space-y-5 print:hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0F5] pb-5 pt-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#584ED4]">
              <ClipboardList className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-extrabold tracking-tight text-[#1A172B] sm:text-xl">
              {t.builderTitle} ({selectedCourses.length} / 125)
            </h2>
          </div>

          {selectedCourses.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 print:hidden">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1FAF5B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#19964D]"
              >
                <Share2 className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#179B63] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#138252]"
              >
                <Download className="h-3.5 w-3.5" />
                {t.exportCsv}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-primary-pill inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Printer className="h-3.5 w-3.5" />
                {lang === 'si'
                  ? 'A4 පත්‍රිකාව මුද්‍රණය / PDF'
                  : lang === 'ta'
                  ? 'A4 தாள் அச்சிடு / PDF'
                  : 'Export / Print A4 Sheet'}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="btn-secondary-pill inline-flex min-h-[40px] items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold"
              >
                {t.resetBtn}
              </button>
            </div>
          )}
        </header>

        {selectedCourses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[22px] bg-white/65 px-6 py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#ECEAFE] via-[#FADCE8] to-[#FFF0DC] shadow-sm">
              <Sparkles className="h-7 w-7 text-[#6258DC]" />
            </div>
            <h3 className="text-base font-bold text-[#1A172B]">
              No Uni-Codes added yet
            </h3>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#6E6886]">
              {t.builderEmpty}
            </p>
            {onGoToFinder && (
              <button
                type="button"
                onClick={onGoToFinder}
                className="btn-primary-pill mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold"
              >
                <span>Browse Eligible Courses</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards */}
            <div className="space-y-3 md:hidden">
              {selectedCourses.map((course, idx) => (
                <div
                  key={course.uniCode}
                  className="glass-card group relative overflow-hidden rounded-2xl p-4"
                >
                  <DegreeArtBackdrop
                    visual={getDegreeVisual(course.courseCode, course.category)}
                    lang={lang}
                    variant="card"
                  />
                  <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-2"
                      title={`${course.university.en} (${course.uniCode})`}
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ECEAFE] text-xs font-bold text-[#584ED4]">
                        {idx + 1}
                      </span>
                      <span className="rounded-full bg-[#1A172B] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                        {course.uniCode}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#534D6B]">
                      {course.latestCutoff !== null ? course.latestCutoff.toFixed(4) : '—'}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <div className="text-sm font-bold text-[#1A172B]">
                      {getLocalized(course.name, lang)}
                    </div>
                    <div
                      className="text-xs text-[#6E6886]"
                      title={`${course.university.en} (${course.uniCode})`}
                    >
                      <span className="font-semibold sm:hidden">
                        {getUniShortName(course.university.en)}
                      </span>
                      <span className="hidden sm:inline">
                        {getLocalized(course.university, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-end gap-2 border-t border-white/70 pt-3 print:hidden">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onMove(idx, 'up')}
                      className="btn-secondary-pill flex h-10 w-10 items-center justify-center rounded-full disabled:opacity-35"
                      aria-label={t.moveUp}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === selectedCourses.length - 1}
                      onClick={() => onMove(idx, 'down')}
                      className="btn-secondary-pill flex h-10 w-10 items-center justify-center rounded-full disabled:opacity-35"
                      aria-label={t.moveDown}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(course.uniCode)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE6EC] text-[#C82850]"
                      aria-label={t.remove}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Glass Table */}
            <div className="hidden overflow-x-auto rounded-2xl bg-white/70 md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ECE8FA] bg-[#F5F2FC] text-xs uppercase text-[#7A7492]">
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Uni-Code</th>
                    <th className="px-4 py-3">Course of Study</th>
                    <th className="px-4 py-3">University</th>
                    <th className="px-4 py-3">Latest Cutoff</th>
                    <th className="px-4 py-3 text-right print:hidden">Order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECF9]">
                  {selectedCourses.map((course, idx) => {
                    const isSelected = selectedRowKey === course.uniCode;
                    return (
                      <tr
                        key={course.uniCode}
                        onClick={() =>
                          setSelectedRowKey((prev) =>
                            prev === course.uniCode ? null : course.uniCode
                          )
                        }
                        className={`group/row cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#584ED4]/[0.14] font-semibold text-[#1E193B]'
                            : 'even:bg-[#F8F7FF]/70 hover:bg-[#584ED4]/[0.09]'
                        }`}
                      >
                        <td
                          className={`border-l-2 px-4 py-3.5 font-bold text-[#6258DC] transition-colors ${
                            isSelected
                              ? 'border-l-[#584ED4]'
                              : 'border-l-transparent group-hover/row:border-l-[#584ED4]/50'
                          }`}
                        >
                          {idx + 1}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-[#1A172B] px-2.5 py-1 font-mono text-xs font-bold text-white">
                            {course.uniCode}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#1A172B]">
                          {getLocalized(course.name, lang)}
                          {course.requiresAptitudeTest && (
                            <span className="ml-2 rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#6B21A8]">
                              Aptitude
                            </span>
                          )}
                          {course.olRequirements && (
                            <span className="ml-1.5 rounded-full bg-[#ECEAFE] px-2 py-0.5 text-[10px] font-semibold text-[#584ED4]">
                              O/L Copy
                            </span>
                          )}
                        </td>
                        <td
                          className={`px-4 py-3.5 text-xs ${
                            isSelected ? 'text-[#1E193B]' : 'text-[#6E6886]'
                          }`}
                        >
                          {getLocalized(course.university, lang)}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#2D2842]">
                          {course.latestCutoff !== null ? course.latestCutoff.toFixed(4) : '—'}
                        </td>
                        <td
                          className="px-4 py-3.5 text-right print:hidden"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => onMove(idx, 'up')}
                              title={t.moveUp}
                              className="btn-secondary-pill rounded-full p-2 disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === selectedCourses.length - 1}
                              onClick={() => onMove(idx, 'down')}
                              title={t.moveDown}
                              className="btn-secondary-pill rounded-full p-2 disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemove(course.uniCode)}
                              title={t.remove}
                              className="rounded-full bg-[#FFE6EC] p-2 text-[#C82850] transition hover:bg-[#FFD4DF]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Dedicated Ink-Friendly A4 Print Layout */}
      <section className="hidden bg-white text-black print:block">
        <div className="border-b-2 border-black pb-3">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="text-xl font-extrabold tracking-tight text-black">
              {lang === 'si'
                ? 'UGC Uni-Code කැමැත්තේ පිළිවෙළ පත්‍රිකාව'
                : lang === 'ta'
                ? 'UGC Uni-Code விருப்ப வரிசைப் பட்டியல்'
                : 'UGC Uni-Code Preference Sheet'}
            </h1>
            <span className="text-xs font-semibold text-neutral-600">
              {selectedCourses.length}{' '}
              {lang === 'si'
                ? 'තේරීම් · A4 සාරාංශය'
                : lang === 'ta'
                ? 'விருப்பங்கள் · A4 சுருக்கம்'
                : `Preference${selectedCourses.length === 1 ? '' : 's'} · A4 Summary`}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-neutral-600">
            {lang === 'si'
              ? 'ශ්‍රී ලංකා UGC මාර්ගගත විශ්වවිද්‍යාල ප්‍රවේශය සඳහා Stretch → Target → Safe පිළිවෙළ'
              : lang === 'ta'
              ? 'இலங்கை UGC இணையப் பல்கலைக்கழக அனுமதிக்கான Stretch → Target → Safe வரிசை'
              : 'Ordered Stretch → Target → Safe list for Sri Lanka UGC Online University Admission'}
          </p>
        </div>

        {/* Student A/L Profile Summary */}
        {studentInput && (
          <div className="mt-4 grid grid-cols-4 gap-3 rounded-lg border border-neutral-300 bg-neutral-50 p-3 text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                A/L Stream
              </div>
              <div className="mt-0.5 font-bold text-black">
                {STREAM_LABELS[studentInput.stream] ?? studentInput.stream}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                District
              </div>
              <div className="mt-0.5 font-bold text-black">{studentInput.district}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                Z-Score
              </div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-black">
                {studentInput.zScore.toFixed(4)}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                3 A/L Grades
              </div>
              <div className="mt-0.5 font-semibold text-black">
                {studentInput.subjects
                  .filter((s) => s.subject)
                  .map((s) => `${s.subject}: ${s.grade}`)
                  .join(' · ') || '—'}
              </div>
            </div>
          </div>
        )}

        {/* Ordered Preference Table */}
        <table className="mt-4 w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b-2 border-black bg-neutral-100 text-[10px] font-bold uppercase tracking-wider text-neutral-700">
              <th className="w-10 px-2 py-2">#</th>
              <th className="w-20 px-2 py-2">Uni-Code</th>
              <th className="px-2 py-2">Degree / Course of Study</th>
              <th className="px-2 py-2">University</th>
              <th className="w-20 px-2 py-2 text-right">Cutoff</th>
              <th className="w-20 px-2 py-2 text-center">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {selectedCourses.map((course, idx) => {
              const tier = getPreferenceTier(course);
              return (
                <tr key={course.uniCode} className="break-inside-avoid">
                  <td className="px-2 py-2 font-bold text-black">{idx + 1}</td>
                  <td className="px-2 py-2 font-mono font-extrabold text-black">
                    {course.uniCode}
                  </td>
                  <td className="px-2 py-2 font-semibold text-black">
                    {course.name.en}
                    {course.requiresAptitudeTest && (
                      <span className="ml-1.5 text-[10px] font-normal text-neutral-600">
                        (Aptitude Test)
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-neutral-700">{course.university.en}</td>
                  <td className="px-2 py-2 text-right font-mono font-semibold text-black">
                    {course.latestCutoff !== null ? course.latestCutoff.toFixed(4) : '—'}
                  </td>
                  <td className="px-2 py-2 text-center">
                    <span
                      className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-bold ${tier.className}`}
                    >
                      {tier.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="mt-6 border-t border-neutral-300 pt-2.5 text-center text-[10px] text-neutral-600">
          Generated via zcore.randunu.com — verify final Uni-Codes on ugc.ac.lk
        </p>
      </section>
    </div>
  );
}
