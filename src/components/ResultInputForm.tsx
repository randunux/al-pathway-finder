'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Info, Loader2, Award, AlertTriangle } from 'lucide-react';
import { ALGrade, ALStream, District } from '@/types';
import {
  ALL_AL_SUBJECTS,
  DISTRICTS,
  SUBJECTS_BY_STREAM,
  DEFAULT_SUBJECTS,
  detectStreamForSubjects,
} from '@/data/subjects';
import { StudentInput, StudentSubject } from '@/engine/matcher';
import { useLanguage } from '@/i18n/LanguageContext';
import { SI_STREAMS, trDistrict, trSubject } from '@/i18n/sinhala';
import { TA_STREAMS } from '@/i18n/tamil';
import SoftSelect from './SoftSelect';
import TermTooltip from './TermTooltip';
import { checkZScoreGradeConsistency } from '@/lib/zScoreSanityCheck';

interface Props {
  onSubmit: (input: StudentInput) => void;
  onReset: () => void;
  isSearching?: boolean;
}

const GRADES: ALGrade[] = ['A', 'B', 'C', 'S'];
const STREAMS: ALStream[] = [
  'PHYSICAL_SCIENCE',
  'BIOLOGICAL_SCIENCE',
  'COMMERCE',
  'ARTS',
  'ENGINEERING_TECH',
  'BIOSYSTEMS_TECH',
  'COMMON',
];

export default function ResultInputForm({
  onSubmit,
  onReset,
  isSearching = false,
}: Props) {
  const { lang, t } = useLanguage();

  const [stream, setStream] = useState<ALStream>('PHYSICAL_SCIENCE');
  const [autoSwitchedToCommon, setAutoSwitchedToCommon] = useState(false);
  const [district, setDistrict] = useState<District>('COLOMBO');
  const [zScore, setZScore] = useState<string>('');
  const [commonGeneralTest, setCommonGeneralTest] = useState<string>('');
  const [hasExtracurricular, setHasExtracurricular] = useState(false);
  const [showSportsInfo, setShowSportsInfo] = useState(false);

  const [subjects, setSubjects] = useState<StudentSubject[]>([
    { subject: DEFAULT_SUBJECTS.PHYSICAL_SCIENCE[0], grade: 'C' },
    { subject: DEFAULT_SUBJECTS.PHYSICAL_SCIENCE[1], grade: 'C' },
    { subject: DEFAULT_SUBJECTS.PHYSICAL_SCIENCE[2], grade: 'S' },
  ]);

  const [includeOL, setIncludeOL] = useState(false);
  const [olEnglish, setOlEnglish] = useState<ALGrade>('C');
  const [olMaths, setOlMaths] = useState<ALGrade>('C');
  const [olScience, setOlScience] = useState<ALGrade>('C');

  const sanityWarning = useMemo(() => {
    const trimmed = zScore.trim();
    if (!trimmed) return null;
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) return null;
    return checkZScoreGradeConsistency(
      parsed,
      subjects.map((s) => s.grade)
    );
  }, [zScore, subjects]);

  const handleStreamChange = (newStream: ALStream) => {
    setStream(newStream);
    setAutoSwitchedToCommon(false);
    const defs = DEFAULT_SUBJECTS[newStream];
    setSubjects([
      { subject: defs[0], grade: subjects[0].grade },
      { subject: defs[1], grade: subjects[1].grade },
      { subject: defs[2], grade: subjects[2].grade },
    ]);
  };

  const updateSubject = (index: number, field: 'subject' | 'grade', value: string) => {
    const nextSubjects = subjects.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    setSubjects(nextSubjects);

    if (field === 'subject' && stream !== 'COMMON') {
      const detected = detectStreamForSubjects(
        stream,
        nextSubjects.map((s) => s.subject)
      );
      if (detected === 'COMMON') {
        setStream('COMMON');
        setAutoSwitchedToCommon(true);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedZ = parseFloat(zScore);
    if (isNaN(parsedZ)) return;

    const parsedCgt =
      commonGeneralTest.trim() !== '' ? parseInt(commonGeneralTest, 10) : undefined;

    onSubmit({
      stream,
      district,
      zScore: parsedZ,
      subjects,
      commonGeneralTest: parsedCgt !== undefined && !isNaN(parsedCgt) ? parsedCgt : undefined,
      hasExtracurricular,
      olGrades: includeOL
        ? { english: olEnglish, maths: olMaths, science: olScience }
        : undefined,
    });
  };

  const handleReset = () => {
    setZScore('');
    setCommonGeneralTest('');
    setHasExtracurricular(false);
    setAutoSwitchedToCommon(false);
    onReset();
  };

  const primarySubjects = SUBJECTS_BY_STREAM[stream];
  const primarySet = new Set(primarySubjects);
  const otherSubjects = ALL_AL_SUBJECTS.filter((s) => !primarySet.has(s));

  const streamOptions = STREAMS.map((s) => ({
    value: s,
    label:
      lang === 'si'
        ? SI_STREAMS[s] || t.streams[s]
        : lang === 'ta'
        ? TA_STREAMS[s] || t.streams[s]
        : t.streams[s],
  }));
  const districtOptions = DISTRICTS.map((d) => ({ value: d, label: trDistrict(d, lang) }));
  const gradeOptions = GRADES.map((g) => ({ value: g, label: g }));
  const subjectGroups = [
    {
      label:
        lang === 'si'
          ? SI_STREAMS[stream] || t.streams[stream]
          : lang === 'ta'
          ? TA_STREAMS[stream] || t.streams[stream]
          : t.streams[stream],
      options: primarySubjects.map((s) => ({ value: s, label: trSubject(s, lang) })),
    },
    ...(otherSubjects.length > 0
      ? [
          {
            label:
              lang === 'si'
                ? 'අනෙකුත් සියලුම උසස් පෙළ විෂයයන්'
                : lang === 'ta'
                ? 'மற்ற அனைத்து உ/த பாடங்கள்'
                : 'All Other Official A/L Subjects',
            options: otherSubjects.map((s) => ({ value: s, label: trSubject(s, lang) })),
          },
        ]
      : []),
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel rounded-[26px] p-5 sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold tracking-tight text-[#1A172B]">
          {t.formTitle}
        </h2>
        <span className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-[#584ED4] shadow-sm">
          255 Uni-Codes · 25 Districts
        </span>
      </div>

      {/* Row 1: Stream, District, Z-Score */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#534D6B]">
            {t.streamLabel}
          </label>
          <SoftSelect
            value={stream}
            onChange={(val) => handleStreamChange(val as ALStream)}
            options={streamOptions}
            ariaLabel={t.streamLabel}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#534D6B]">
            {t.districtLabel}
          </label>
          <SoftSelect
            value={district}
            onChange={(val) => setDistrict(val as District)}
            options={districtOptions}
            searchable
            ariaLabel={t.districtLabel}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#534D6B]">
            {t.zScoreLabel} *
          </label>
          <input
            type="number"
            inputMode="decimal"
            step="0.0001"
            min="-3"
            max="4"
            required
            placeholder={t.zScorePlaceholder}
            value={zScore}
            onChange={(e) => setZScore(e.target.value)}
            className="input-soft min-h-[46px] w-full rounded-2xl px-3.5 py-2.5 font-mono"
          />
        </div>
      </div>

      {/* Soft Info Banner when auto-switched to Common / Mixed */}
      {autoSwitchedToCommon && (
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/80 bg-white/55 px-4 py-3 text-xs text-[#3C3570] backdrop-blur-md">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6258DC]" />
          <span>
            Mixed-stream combination detected — switched to{' '}
            <strong>{t.streams.COMMON}</strong>. We will match courses using your exact 3 subjects.
          </span>
        </div>
      )}

      {/* Row 2: Exact 3 A/L Subjects & Grades */}
      <div className="mt-5">
        <label className="mb-2 block text-xs font-semibold text-[#534D6B]">
          {t.subjectsLabel}
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {subjects.map((item, idx) => (
            <div key={idx} className="flex gap-2">
              <SoftSelect
                value={item.subject}
                onChange={(val) => updateSubject(idx, 'subject', val)}
                groups={subjectGroups}
                searchable
                className="min-w-0 flex-1"
                ariaLabel={`Subject ${idx + 1}`}
              />
              <SoftSelect
                value={item.grade}
                onChange={(val) => updateSubject(idx, 'grade', val)}
                options={gradeOptions}
                compact
                className="w-[74px] shrink-0"
                ariaLabel={`Subject ${idx + 1} grade`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 3: Common General Test (Optional) */}
      <div className="mt-5 border-t border-white/70 pt-5">
        <div className="max-w-sm">
          <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#534D6B]">
            <span>Common General Test (CGT · Optional)</span>
            <TermTooltip term="cgt" />
          </label>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            max="100"
            value={commonGeneralTest}
            onChange={(e) => setCommonGeneralTest(e.target.value)}
            placeholder="e.g. 62 (Min 30% for UGC)"
            className="input-soft min-h-[46px] w-full rounded-2xl px-3.5 py-2.5"
          />
        </div>
      </div>

      {/* Row 4: Tactile Switches — O/L Grades & Extra-Curricular Special Intake */}
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {/* O/L Toggle */}
        <div className="rounded-2xl border border-white/80 bg-white/50 p-3.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#3C3656]">{t.olToggle}</span>
            <button
              type="button"
              role="switch"
              aria-checked={includeOL}
              onClick={() => setIncludeOL((prev) => !prev)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors ${
                includeOL
                  ? 'bg-gradient-to-r from-[#8C84F5] to-[#6258DC]'
                  : 'bg-[#D6D0EA]'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow-md transition-transform ${
                  includeOL ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {includeOL && (
            /* Clean 1-Tap O/L Grade Pills */
            <div className="mt-3 space-y-2.5 border-t border-white/70 pt-3">
              {[
                {
                  key: 'english',
                  label:
                    lang === 'si'
                      ? 'O/L ඉංග්‍රීසි'
                      : lang === 'ta'
                      ? 'O/L ஆங்கிலம்'
                      : 'O/L English',
                  value: olEnglish,
                  setter: setOlEnglish,
                },
                {
                  key: 'maths',
                  label:
                    lang === 'si'
                      ? 'O/L ගණිතය'
                      : lang === 'ta'
                      ? 'O/L கணிதம்'
                      : 'O/L Mathematics',
                  value: olMaths,
                  setter: setOlMaths,
                },
                {
                  key: 'science',
                  label:
                    lang === 'si'
                      ? 'O/L විද්‍යාව'
                      : lang === 'ta'
                      ? 'O/L விஞ்ஞானம்'
                      : 'O/L Science',
                  value: olScience,
                  setter: setOlScience,
                },
              ].map((row) => (
                <div
                  key={row.key}
                  className="flex flex-col gap-1.5 rounded-2xl bg-white/75 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-xs font-semibold text-[#3C3656]">
                    {row.label}
                  </span>
                  <div className="grid grid-cols-5 gap-1.5 sm:flex">
                    {(['A', 'B', 'C', 'S', 'W'] as const).map((grade) => {
                      const active = row.value === (grade as any);
                      return (
                        <button
                          key={grade}
                          type="button"
                          onClick={() => row.setter(grade as any)}
                          className={`min-h-[34px] min-w-[38px] rounded-xl text-xs font-bold transition ${
                            active
                              ? 'bg-[#6258DC] text-white shadow-sm'
                              : 'bg-[#F3F0FD] text-[#534D6B] hover:bg-[#E7E2FB]'
                          }`}
                        >
                          {grade}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Extra-Curricular / Sports Special Intake Toggle (Section 6.2) */}
        <div className="flex flex-col justify-center rounded-2xl border border-white/80 bg-white/50 p-3.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-2">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#6258DC]" />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3C3656]">
                  <span>
                    {lang === 'si'
                      ? 'ජාතික / ජාත්‍යන්තර ක්‍රීඩා හෝ බාහිර ක්‍රියාකාරකම්'
                      : lang === 'ta'
                      ? 'தேசிய / சர்வதேச விளையாட்டு சாதனைகள்'
                      : 'National / International Sports Achievements'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSportsInfo((prev) => !prev)}
                    aria-label="What is this?"
                    className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ECEAFE] text-[#584ED4] transition hover:bg-[#DDD8FC]"
                  >
                    <Info className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-[11px] text-[#6E6886]">
                  {lang === 'si'
                    ? 'විශේෂ ක්‍රීඩා කෝටාව (නොදන්නේ නම් OFF කර තබන්න)'
                    : lang === 'ta'
                    ? 'விளையாட்டு சிறப்பு ஒதுக்கீடு (தெரியாவிட்டால் OFF வைக்கவும்)'
                    : 'Special sports quota (leave OFF if unsure)'}
                </div>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={hasExtracurricular}
              onClick={() => setHasExtracurricular((prev) => !prev)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors ${
                hasExtracurricular ? 'bg-[#6258DC]' : 'bg-[#D6D0EA]'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow-md transition-transform ${
                  hasExtracurricular ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {showSportsInfo && (
            <div className="mt-2.5 rounded-xl border border-[#DFD9F6] bg-white/95 p-3 text-[11px] leading-relaxed text-[#3C3656] shadow-xs">
              {lang === 'si'
                ? 'සිසුවාට ජාතික හෝ ජාත්‍යන්තර මට්ටමේ ක්‍රීඩා / බාහිර ක්‍රියාකාරකම් සහතික ඇත්නම්, UGC විශේෂ ප්‍රවේශය (Section 6.2) යටතේ කඩඉම් Z-Score එකට වඩා 0.2000ක් අඩු වුවද සමහර උපාධි සඳහා අයදුම් කළ හැකිය. විශ්වාස නැත්නම් මෙය OFF කර තබන්න.'
                : lang === 'ta'
                ? 'மாணவருக்கு தேசிய அல்லது சர்வதேச விளையாட்டுச் சான்றிதழ்கள் இருந்தால், UGC சிறப்பு சேர்க்கை (Section 6.2) கீழ் வெட்டுப்புள்ளியை விட 0.2000 குறைவாக இருந்தாலும் சில பட்டங்களுக்கு விண்ணப்பிக்கலாம். உறுதியாகத் தெரியாவிட்டால் OFF-இல் வைக்கவும்.'
                : 'If the student has national or international sports or extra-curricular colors, UGC allows a special intake concession (Handbook Section 6.2) for certain degrees even if their Z-Score is up to 0.2000 below the cutoff. Leave this OFF if unsure.'}
            </div>
          )}
        </div>
      </div>

      {/* Live Non-Blocking Z-Score vs. Grades Sanity Warning */}
      {sanityWarning && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-[#F5D08A] bg-[#FFFBF2] p-3.5 text-[#7E4A0B]"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
          <div className="text-xs leading-relaxed sm:text-[13px]">
            <div className="font-bold">{sanityWarning.title[lang]}</div>
            <p className="mt-0.5 opacity-95">{sanityWarning.message[lang]}</p>
          </div>
        </div>
      )}

      {/* Primary & Secondary Pill Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSearching}
          className="btn-primary-pill inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold disabled:opacity-70 sm:w-auto"
        >
          {isSearching ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <span>{t.findBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary-pill inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" />
          {t.resetBtn}
        </button>
      </div>
    </form>
  );
}
