'use client';

import React, { useState } from 'react';
import {
  Check,
  Plus,
  ExternalLink,
  Sparkles,
  ShieldAlert,
  GraduationCap,
  Compass,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  FileCheck2,
  AlertTriangle,
  Share2,
  Copy,
  Award,
  Wallet,
  Briefcase,
  Scale,
} from 'lucide-react';
import { getCareerBrief } from '@/data/careerBriefs';
import {
  buildWhatsAppSummary,
  MatchedUGCCourse,
  MatchResults,
  StudentInput,
} from '@/engine/matcher';
import { FundingType, SectionBPathway } from '@/types';
import { useLanguage } from '@/i18n/LanguageContext';
import { getLocalized } from '@/i18n/translations';
import MissedByOneGradeCard from './MissedByOneGradeCard';
import QuotaBreakdownBox from './QuotaBreakdownBox';
import NcoeMatcherCard from './NcoeMatcherCard';
import DtetMatcherCard from './DtetMatcherCard';
import {
  SI_UI,
  trCategory,
  trCourseName,
  trMediums,
  trUniversity,
} from '@/i18n/sinhala';

interface Props {
  studentInput: StudentInput;
  results: MatchResults;
  selectedCourses: MatchedUGCCourse[];
  onToggleCourse: (course: MatchedUGCCourse) => void;
  onOpenCareerBrief?: (briefId: string) => void;
  onOpenUniversity?: (universityName: string) => void;
  compareCodes?: string[];
  onToggleCompare?: (uniCode: string) => void;
}

const FUNDING_STYLES: Record<FundingType, string> = {
  FREE: 'bg-[#E1F7EC] text-[#176B46]',
  FREE_WITH_STIPEND: 'bg-[#DFF5F7] text-[#116470]',
  FREE_WITH_BOND: 'bg-[#FFF1DC] text-[#8E530B]',
  GOVT_INTEREST_FREE_LOAN: 'bg-[#ECEAFE] text-[#534AC9]',
  FEE_PAYING: 'bg-[#F1EEF8] text-[#5A5570]',
};

const OL_RANK: Record<string, number> = { A: 4, B: 3, C: 2, S: 1, F: 0 };

function formatOlReq(ol: Record<string, string>): string {
  const map: Record<string, string> = {
    english: 'Eng',
    maths: 'Maths',
    science: 'Sci',
    sinhala: 'Sin',
    sinhalaOrTamil: 'Sin/Tam',
  };
  return Object.entries(ol)
    .map(([k, v]) => `${map[k] || k} ${v}`)
    .join(' · ');
}

function isOlRequirementMet(
  req: Record<string, string> | null,
  studentOl?: StudentInput['olGrades']
): boolean {
  if (!req || !studentOl) return false;
  if (req.english && (!studentOl.english || OL_RANK[studentOl.english] < OL_RANK[req.english])) {
    return false;
  }
  if (req.maths && (!studentOl.maths || OL_RANK[studentOl.maths] < OL_RANK[req.maths])) {
    return false;
  }
  if (req.science && (!studentOl.science || OL_RANK[studentOl.science] < OL_RANK[req.science])) {
    return false;
  }
  return !req.sinhala && !req.sinhalaOrTamil;
}

export default function CourseResults({
  studentInput,
  results,
  selectedCourses,
  onToggleCourse,
  onOpenCareerBrief,
  onOpenUniversity,
  compareCodes = [],
  onToggleCompare,
}: Props) {
  const { lang, t } = useLanguage();
  const isSi = lang === 'si';
  const [forceShowExtras, setForceShowExtras] = useState(false);
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>({});
  const [copiedWa, setCopiedWa] = useState(false);

  const selectedUniCodes = selectedCourses.map((c) => c.uniCode);
  const showAlternatives = !results.isHighScoreMode || forceShowExtras;
  const categories = Object.keys(results.ugcByCategory);

  const toggleDetails = (code: string) => {
    setExpandedCodes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const handleCopyWhatsApp = async () => {
    const text = buildWhatsAppSummary(studentInput, results, selectedCourses);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedWa(true);
      setTimeout(() => setCopiedWa(false), 2200);
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    buildWhatsAppSummary(studentInput, results, selectedCourses)
  )}`;

  const renderCourseCard = (course: MatchedUGCCourse) => {
    const isAdded = selectedUniCodes.includes(course.uniCode);
    const isCompared = compareCodes.includes(course.uniCode);
    const compareDisabled = !isCompared && compareCodes.length >= 3;
    const isExpanded = Boolean(expandedCodes[course.uniCode]);
    const showOlBadge =
      Boolean(course.olRequirements) &&
      !isOlRequirementMet(course.olRequirements, studentInput.olGrades);

    const badgeColor =
      course.status === 'SAFE'
        ? 'bg-[#E1F7EC] text-[#176B46]'
        : course.status === 'STRETCH'
        ? 'bg-[#FFF1DC] text-[#8E530B]'
        : 'bg-[#F3E8FF] text-[#6B21A8]';

    const statusLabel =
      course.status === 'SAFE'
        ? t.statusSafe
        : course.status === 'STRETCH'
        ? t.statusStretch
        : t.statusAptitude;

    const consistencyColor =
      course.totalValidYears === 0
        ? 'bg-[#F1EEF8] text-[#6E6886]'
        : course.yearsCleared === course.totalValidYears
        ? 'bg-[#E1F7EC] text-[#176B46]'
        : course.yearsCleared >= 2
        ? 'bg-[#FFF1DC] text-[#8E530B]'
        : 'bg-[#FFE6EC] text-[#B4234B]';

    return (
      <div
        key={course.uniCode}
        className="glass-card flex flex-col justify-between rounded-[22px] p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-5"
      >
        <div>
          {/* Top Row: Uni-Code + Status */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#1A172B] px-3 py-1 font-mono text-xs font-bold text-white">
              {course.uniCode}
            </span>
            <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${badgeColor}`}>
              {statusLabel}
            </span>
          </div>

          <h4 className="text-[15px] font-bold leading-snug text-[#1A172B]">
            {isSi ? trCourseName(course.name.en, lang) : getLocalized(course.name, lang)}
          </h4>
          {onOpenUniversity ? (
            <button
              type="button"
              onClick={() => onOpenUniversity(course.university.en)}
              className="mt-1 inline-flex items-center gap-1 text-left text-xs font-medium text-[#584ED4] hover:underline"
            >
              <span>
                {isSi
                  ? trUniversity(course.university.en, lang)
                  : getLocalized(course.university, lang)}
              </span>
            </button>
          ) : (
            <p className="mt-1 text-xs font-medium text-[#6E6886]">
              {isSi
                ? trUniversity(course.university.en, lang)
                : getLocalized(course.university, lang)}
            </p>
          )}

          {/* Consistency, Trend & Special Intake Chips */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {course.totalValidYears > 0 && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${consistencyColor}`}
              >
                {isSi
                  ? SI_UI.clearedYears(course.yearsCleared, course.totalValidYears)
                  : `Cleared ${course.yearsCleared}/${course.totalValidYears} yrs`}
              </span>
            )}
            {course.trend && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-[#534D6B]">
                {course.trend === 'RISING' && (
                  <>
                    <TrendingUp className="h-3 w-3 text-[#C82850]" />
                    {isSi ? SI_UI.trendRising : 'Rising'}
                  </>
                )}
                {course.trend === 'FALLING' && (
                  <>
                    <TrendingDown className="h-3 w-3 text-[#179B63]" />
                    {isSi ? SI_UI.trendFalling : 'Falling'}
                  </>
                )}
                {course.trend === 'STABLE' && (
                  <>
                    <Minus className="h-3 w-3 text-[#6258DC]" />
                    {isSi ? SI_UI.trendStable : 'Stable'}
                  </>
                )}
              </span>
            )}
            {course.specialIntakeEligible && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FADCE8] px-2.5 py-0.5 text-[10px] font-bold text-[#8E1C49]">
                <Award className="h-3 w-3" />
                {isSi ? SI_UI.specialIntake : 'Sec 6.2 Sports/EC'}
              </span>
            )}
          </div>

          {/* Mistake-Prevention Flags (O/L Cert, Medium Mismatch, Physical Req) */}
          {(showOlBadge || course.mediumMismatch || course.physicalRequirement) && (
            <div className="mt-2.5 space-y-1.5">
              {showOlBadge && course.olRequirements && (
                <div className="flex items-center gap-1.5 rounded-xl bg-[#F4F1FC]/90 px-2.5 py-1.5 text-[11px] font-medium text-[#463D78]">
                  <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-[#6258DC]" />
                  <span>
                    <strong>{isSi ? SI_UI.olCopyReq : 'O/L Copy Req:'}</strong>{' '}
                    {formatOlReq(course.olRequirements)}
                  </span>
                </div>
              )}
              {course.mediumMismatch && (
                <div className="flex items-center gap-1.5 rounded-xl bg-[#FFF1DC] px-2.5 py-1.5 text-[11px] font-medium text-[#8E530B]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#D98218]" />
                  <span>
                    {isSi ? (
                      SI_UI.mediumOnly(trMediums(course.mediums, lang))
                    ) : (
                      <>
                        Medium: <strong>{course.mediums.join(' / ')}</strong> only
                      </>
                    )}
                  </span>
                </div>
              )}
              {course.physicalRequirement && (
                <div className="flex items-center gap-1.5 rounded-xl bg-[#FFE6EC] px-2.5 py-1.5 text-[11px] font-medium text-[#9B1D42]">
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                  <span>{course.physicalRequirement}</span>
                </div>
              )}
            </div>
          )}

          {/* Soft 4-Year Cutoff Strip */}
          <div className="mt-3.5 grid grid-cols-4 gap-1.5 rounded-2xl bg-white/65 p-2.5 text-center text-[11px]">
            {['2025', '2024', '2023', '2022'].map((yr) => {
              const val = course.history[yr];
              return (
                <div key={yr}>
                  <div className="text-[10px] font-medium text-[#857FA0]">{yr}</div>
                  <div className="mt-0.5 font-mono font-bold text-[#2D2842]">
                    {typeof val === 'number' ? val.toFixed(4) : val ?? '—'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expandable "Inside the Degree" Details */}
          <button
            type="button"
            onClick={() => toggleDetails(course.uniCode)}
            className="mt-2.5 flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-[11px] font-semibold text-[#584ED4] transition hover:bg-white/60"
          >
            <span>{isSi ? SI_UI.insideDegree : 'Inside the Degree'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isExpanded && (
            <div className="mt-1 space-y-2 rounded-2xl bg-white/75 p-3 text-[11px] text-[#46405E]">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#F4F1FC] p-1.5">
                  <div className="text-[9px] uppercase text-[#7A7492]">
                    {isSi ? SI_UI.duration : 'Duration'}
                  </div>
                  <div className="font-bold text-[#1A172B]">
                    {isSi ? SI_UI.yearsUnit(course.durationYears) : `${course.durationYears} yrs`}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F1FC] p-1.5">
                  <div className="text-[9px] uppercase text-[#7A7492]">
                    {isSi ? SI_UI.seats : 'Seats'}
                  </div>
                  <div className="font-bold text-[#1A172B]">
                    {course.proposedIntake ?? '—'}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F1FC] p-1.5">
                  <div className="text-[9px] uppercase text-[#7A7492]">
                    {isSi ? SI_UI.medium : 'Medium'}
                  </div>
                  <div className="truncate font-bold text-[#1A172B]">
                    {trMediums(course.mediums, lang)}
                  </div>
                </div>
              </div>

              <QuotaBreakdownBox
                proposedIntake={course.proposedIntake}
                courseCode={course.courseCode}
                category={course.category}
                district={studentInput.district}
              />

              {course.minGradeSummary && (
                <p className="font-semibold text-[#8E530B]">{course.minGradeSummary}</p>
              )}

              {course.specializations.length > 0 && (
                <div>
                  <div className="mb-1 font-bold text-[#1A172B]">
                    {isSi ? SI_UI.specializationsHeading : 'Degree / Specializations:'}
                  </div>
                  <ul className="list-disc space-y-0.5 pl-4 text-[11px] leading-snug">
                    {course.specializations.map((sp) => (
                      <li key={sp}>{sp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {onOpenCareerBrief && (
                <button
                  type="button"
                  onClick={() => {
                    const brief = getCareerBrief(
                      course.courseCode,
                      course.name.en,
                      course.category
                    );
                    onOpenCareerBrief(brief.id);
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#ECEAFE] px-3 py-2 text-[11px] font-bold text-[#534AC9] transition hover:bg-[#DFDCFD]"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  {isSi ? SI_UI.readCareerBrief : 'Read Career Brief & Job Roles →'}
                </button>
              )}

              {course.handbookPage && (
                <div className="text-[10px] text-[#7A7492]">
                  {isSi
                    ? SI_UI.handbookPage(course.handbookPage)
                    : `UGC Handbook 2025/2026 · Page ${course.handbookPage}`}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer: Z-Diff + Add to Table */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/75 pt-3.5">
          <div className="text-xs">
            {course.zDiff !== null && (
              <span
                className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                  course.zDiff >= 0
                    ? 'bg-[#E1F7EC] text-[#176B46]'
                    : 'bg-[#FFF1DC] text-[#8E530B]'
                }`}
              >
                {course.zDiff >= 0 ? `+${course.zDiff.toFixed(4)}` : course.zDiff.toFixed(4)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {onToggleCompare && (
              <button
                type="button"
                disabled={compareDisabled}
                onClick={() => onToggleCompare(course.uniCode)}
                title={
                  compareDisabled
                    ? isSi
                      ? SI_UI.maxCompareTip
                      : 'Max 3 courses in Compare'
                    : isSi
                    ? SI_UI.compareBtn
                    : 'Compare this course'
                }
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition disabled:opacity-40 ${
                  isCompared
                    ? 'bg-[#6258DC] text-white shadow-sm'
                    : 'bg-white/85 text-[#534D6B] hover:bg-white'
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {isSi
                    ? isCompared
                      ? SI_UI.comparingBtn
                      : SI_UI.compareBtn
                    : isCompared
                    ? 'Comparing'
                    : 'Compare'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleCourse(course)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                isAdded
                  ? 'bg-[#179B63] text-white shadow-sm'
                  : 'bg-[#ECEAFE] text-[#534AC9] hover:bg-[#DFDCFD]'
              }`}
            >
              {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {isAdded ? t.addedToTable : t.addToTable}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderSectionBCard = (p: SectionBPathway) => (
    <div
      key={p.id}
      className="glass-card flex flex-col justify-between rounded-[22px] p-4 sm:p-5"
    >
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
              FUNDING_STYLES[p.fundingType]
            }`}
          >
            {t.funding[p.fundingType]}
          </span>
          {p.ageLimit && (
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#6E6886]">
              Max Age: {p.ageLimit}
            </span>
          )}
        </div>

        <h4 className="text-[15px] font-bold leading-snug text-[#1A172B]">
          {getLocalized(p.programName, lang)}
        </h4>
        <p className="mt-1 text-xs font-semibold text-[#584ED4]">
          {getLocalized(p.institution, lang)}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[#534D6B]">
          {getLocalized(p.description, lang)}
        </p>

        {/* Extra Conditions Pills */}
        {Array.isArray(p.extraConditions) && p.extraConditions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.extraConditions.map((cond, i) => (
              <span
                key={i}
                className="rounded-full border border-[#E5DDFD] bg-[#F6F3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#4E44B8]"
              >
                {lang === 'si' ? cond.si : lang === 'ta' ? cond.ta : cond.en}
              </span>
            ))}
          </div>
        )}

        {/* Realistic Cost & Stipend Breakdown */}
        {p.costBreakdown && (
          <div className="mt-3 space-y-1 rounded-2xl bg-white/70 p-3 text-[11px] text-[#3D3756]">
            <div className="mb-1 flex items-center gap-1.5 font-bold text-[#1A172B]">
              <Wallet className="h-3.5 w-3.5 text-[#6258DC]" />
              Cost & Stipend Reality
            </div>
            <div>
              <span className="font-semibold text-[#6E6886]">Tuition:</span>{' '}
              {p.costBreakdown.tuition}
            </div>
            <div>
              <span className="font-semibold text-[#6E6886]">Stipend:</span>{' '}
              {p.costBreakdown.stipend}
            </div>
            <div>
              <span className="font-semibold text-[#6E6886]">Note:</span>{' '}
              {p.costBreakdown.extraCosts}
            </div>
          </div>
        )}

        {p.bondDetails && (
          <div className="mt-2.5 flex items-start gap-2 rounded-2xl bg-[#FFF6E6]/90 p-3 text-[11px] leading-relaxed text-[#7E4A0B]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
            <span>{getLocalized(p.bondDetails, lang)}</span>
          </div>
        )}

        {/* Free Education Once (2nd-Shy Disqualification) Warning */}
        {p.freeEducationWarning && (
          <div className="mt-2.5 flex items-start gap-2 rounded-2xl bg-[#FFE6EC]/90 p-3 text-[11px] leading-relaxed text-[#9B1D42]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C82850]" />
            <span>{p.freeEducationWarning}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/75 pt-3.5">
        <span className="text-[11px] font-medium text-[#7A7492]">
          {p.intakeWindow || 'Annual Intake'}
        </span>
        <a
          href={p.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
        >
          Official Portal
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Guardrail Warning Banners (Common General Test <30, Section 6.2) */}
      {results.guardrailWarnings.length > 0 && (
        <div className="space-y-2.5">
          {results.guardrailWarnings.map((w) => (
            <div
              key={w.title}
              className={`glass-panel flex items-start gap-3 rounded-[22px] p-4 text-xs sm:text-sm ${
                w.type === 'error'
                  ? 'border-[#F5B4C4] bg-[#FFE6EC]/80 text-[#8F183B]'
                  : w.type === 'warning'
                  ? 'border-[#F8D6A4] bg-[#FFF4E2]/80 text-[#7E4A0B]'
                  : 'border-[#D5CEFB] bg-[#F2F0FE]/80 text-[#3C3570]'
              }`}
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <div className="font-bold">{w.title}</div>
                <p className="mt-0.5 leading-relaxed opacity-90">{w.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Top Action Bar: Adaptive Notice + One-Click WhatsApp Export */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-[24px] p-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-2.5 text-sm font-medium text-[#2A2444] sm:items-center">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#6258DC] sm:mt-0" />
          <span>
            {results.isHighScoreMode ? t.highScoreNotice : t.lowScoreNotice}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyWhatsApp}
            className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            {copiedWa ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#179B63]" />
                {isSi ? SI_UI.copied : 'Copied!'}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {isSi ? SI_UI.copySummary : 'Copy Summary'}
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1FAF5B] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#19964D]"
          >
            <Share2 className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* High-Score Toggle for Alternative Pathways */}
      {results.isHighScoreMode && (
        <div className="flex items-center justify-between rounded-2xl bg-white/60 px-4 py-3 backdrop-blur-md">
          <span className="text-xs font-semibold text-[#3C3656]">
            {t.showAlternativesToggle}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={forceShowExtras}
            onClick={() => setForceShowExtras((prev) => !prev)}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors ${
              forceShowExtras
                ? 'bg-gradient-to-r from-[#8C84F5] to-[#6258DC]'
                : 'bg-[#D6D0EA]'
            }`}
          >
            <span
              className={`h-5 w-5 rounded-full bg-white shadow-md transition-transform ${
                forceShowExtras ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      )}

      {/* Missed by 1 Grade — A/L Re-Scrutiny Hint Card */}
      <MissedByOneGradeCard studentInput={studentInput} />

      {/* Section A: Categorized State University Courses */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#584ED4]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-[#1A172B]">{t.tabUgc}</h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#E1F7EC] px-3 py-1 text-xs font-semibold text-[#176B46]">
              {isSi ? SI_UI.safeCount(results.safeCount) : `${results.safeCount} Safe`}
            </span>
            <span className="rounded-full bg-[#FFF1DC] px-3 py-1 text-xs font-semibold text-[#8E530B]">
              {isSi ? SI_UI.stretchCount(results.stretchCount) : `${results.stretchCount} Stretch`}
            </span>
          </div>
        </div>

        {categories.length === 0 ? (
          <div className="glass-panel rounded-[22px] p-7 text-center text-sm font-medium text-[#534D6B]">
            {t.noUgcMatches}
          </div>
        ) : (
          categories.map((cat) => (
            <div key={cat} className="space-y-3.5">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6E6886]">
                  {trCategory(cat, lang)}
                </h4>
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#584ED4]">
                  {results.ugcByCategory[cat].length}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-3">
                {results.ugcByCategory[cat].map(renderCourseCard)}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Aptitude Test Courses */}
      {showAlternatives && results.aptitudeCourses.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <h3 className="text-lg font-bold text-[#4C1D95]">{t.statusAptitude}</h3>
            <span className="rounded-full bg-[#F3E8FF] px-3 py-0.5 text-xs font-bold text-[#6B21A8]">
              {results.aptitudeCourses.length}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-3">
            {results.aptitudeCourses.map(renderCourseCard)}
          </div>
        </section>
      )}

      {/* Section B: Alternative Pathways */}
      {showAlternatives && (
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#DFF5F7] text-[#116470]">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-[#1A172B]">
              {t.tabSectionB} ({results.sectionBMatches.length})
            </h3>
          </div>
          <NcoeMatcherCard studentInput={studentInput} />
          <DtetMatcherCard studentInput={studentInput} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 lg:grid-cols-3">
            {results.sectionBMatches.map(renderSectionBCard)}
          </div>
        </section>
      )}
    </div>
  );
}
