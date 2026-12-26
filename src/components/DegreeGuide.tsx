'use client';

import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Search,
  ShieldCheck,
  AlertCircle,
  GraduationCap,
  MapPin,
  X,
  GitBranch,
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Compass,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CareerBrief,
  CareerSector,
  getCareerBrief,
  getUniversityLocation,
} from '@/data/careerBriefs';
import { DegreeCurriculum, getDegreeCurriculum } from '@/data/curriculumDetails';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  SI_CITIES,
  SI_DEMAND,
  SI_INTERNSHIP,
  SI_SECTORS,
  SI_UI,
  trCategory,
  trCourseName,
  trUniversity,
} from '@/i18n/sinhala';
import {
  TA_CITIES,
  TA_DEMAND,
  TA_INTERNSHIP,
  TA_SECTORS,
} from '@/i18n/tamil';
import { localizeCareerBrief } from '@/i18n/briefsI18n';
import { localizeCurriculum } from '@/i18n/curriculumI18n';

interface Props {
  focusedBriefId?: string | null;
  onClearFocus?: () => void;
  onSelectCourse?: (courseCode: string) => void;
  onOpenUniversity?: (universityName: string) => void;
}

type DetailTab = 'overview' | 'learn' | 'fit';

interface CourseRef {
  uniCode: string;
  university: string;
  city: string;
  province: string;
  durationYears: number;
}

interface DegreeProgramEntry {
  courseCode: string;
  name: string;
  category: string;
  durationYears: number;
  brief: CareerBrief;
  curriculum: DegreeCurriculum;
  universities: CourseRef[];
}

const SECTOR_FILTERS: ('ALL' | 'HIGH_DEMAND' | CareerSector)[] = [
  'ALL',
  'HIGH_DEMAND',
  'Tech & Remote',
  'Migration-Friendly',
  'Private Sector',
  'Government',
  'Self-Employment',
  'Research & Academia',
];

const DEMAND_BADGE: Record<CareerBrief['demand'], string> = {
  High: 'bg-[#E1F7EC] text-[#176B46]',
  Steady: 'bg-[#ECEAFE] text-[#534AC9]',
  Niche: 'bg-[#FFF1DC] text-[#8E530B]',
};

export default function DegreeGuide({
  focusedBriefId,
  onClearFocus,
  onSelectCourse,
  onOpenUniversity,
}: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'HIGH_DEMAND' | CareerSector>('ALL');
  const [showFilters, setShowFilters] = useState(false);
  const [internalFocusCode, setInternalFocusCode] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<DetailTab>('overview');

  const effectiveFocusCode = focusedBriefId ?? internalFocusCode ?? null;

  // Build strictly separated entries: 1 per UGC Course Code
  const { allPrograms, categories } = useMemo(() => {
    const map = new Map<string, DegreeProgramEntry>();
    const catSet = new Set<string>();

    for (const c of ugcCoursesRaw as any[]) {
      const code = String(c.courseCode);
      const loc = getUniversityLocation(c.university.en);
      const dur = c.durationYears || 4;
      catSet.add(c.category);

      if (!map.has(code)) {
        map.set(code, {
          courseCode: code,
          name: c.name.en,
          category: c.category,
          durationYears: dur,
          brief: getCareerBrief(code, c.name.en, c.category),
          curriculum: getDegreeCurriculum(code, c.name.en, c.category, dur),
          universities: [],
        });
      }

      map.get(code)!.universities.push({
        uniCode: c.uniCode,
        university: c.university.en,
        city: loc.city,
        province: loc.province,
        durationYears: dur,
      });
    }

    const list = Array.from(map.values()).sort((a, b) =>
      a.courseCode.localeCompare(b.courseCode, undefined, { numeric: true })
    );

    return {
      allPrograms: list,
      categories: ['ALL', ...Array.from(catSet).sort()],
    };
  }, []);

  const focusedProgram = useMemo(
    () =>
      effectiveFocusCode
        ? allPrograms.find((p) => p.courseCode === effectiveFocusCode) ?? null
        : null,
    [allPrograms, effectiveFocusCode]
  );

  const filteredPrograms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPrograms.filter((prog) => {
      if (activeCategory !== 'ALL' && prog.category !== activeCategory) return false;
      if (activeFilter === 'HIGH_DEMAND' && prog.brief.demand !== 'High') return false;
      if (
        activeFilter !== 'ALL' &&
        activeFilter !== 'HIGH_DEMAND' &&
        !prog.brief.sectors.includes(activeFilter)
      ) {
        return false;
      }

      if (!q) return true;

      const searchableText = [
        prog.courseCode,
        prog.name,
        trCourseName(prog.name, 'si'),
        trCourseName(prog.name, 'ta'),
        prog.category,
        prog.brief.summary,
        ...prog.brief.jobRoles,
        ...(prog.brief.year2Specializations || []),
        ...prog.curriculum.coreSubjects,
        ...prog.universities.map((u) => `${u.uniCode} ${u.university} ${u.city}`),
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(q);
    });
  }, [allPrograms, query, activeCategory, activeFilter]);

  const openCourse = (courseCode: string) => {
    setDetailTab('overview');
    if (onSelectCourse) {
      onSelectCourse(courseCode);
    } else {
      setInternalFocusCode(courseCode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeCourse = () => {
    setInternalFocusCode(null);
    setDetailTab('overview');
    if (onClearFocus) onClearFocus();
  };

  const trDemandLabel = (d: CareerBrief['demand']) =>
    isSi ? SI_DEMAND[d] : isTa ? TA_DEMAND[d] : `${d} Demand`;

  const trInternshipLabel = (i: CareerBrief['internship']) =>
    isSi ? SI_INTERNSHIP[i] || i : isTa ? TA_INTERNSHIP[i] || i : i;

  const trCityLabel = (city: string) =>
    isSi ? SI_CITIES[city] || city : isTa ? TA_CITIES[city] || city : city;

  const activeFilterCount =
    (activeCategory !== 'ALL' ? 1 : 0) + (activeFilter !== 'ALL' ? 1 : 0);

  // =========================================================================
  // LAYER 2: SPACIOUS FULL-DETAIL VIEW FOR A SINGLE DEGREE
  // =========================================================================
  if (focusedProgram) {
    const brief = localizeCareerBrief(
      focusedProgram.brief,
      focusedProgram.courseCode,
      focusedProgram.name,
      focusedProgram.category,
      lang
    );
    const curriculum = localizeCurriculum(
      focusedProgram.curriculum,
      focusedProgram.courseCode,
      focusedProgram.name,
      focusedProgram.category,
      focusedProgram.durationYears,
      lang
    );

    return (
      <div className="space-y-5">
        {/* Clean Hero Header */}
        <section className="glass-panel rounded-[26px] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1A172B] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                  {isSi
                    ? SI_UI.codeLabel(focusedProgram.courseCode)
                    : `Code ${focusedProgram.courseCode}`}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    brief.entryType === 'Direct Entry'
                      ? 'bg-[#E6F6F9] text-[#116470]'
                      : 'bg-[#F3E8FF] text-[#6B21A8]'
                  }`}
                >
                  {isSi
                    ? brief.entryType === 'Direct Entry'
                      ? SI_UI.directEntry
                      : SI_UI.broadEntry
                    : brief.entryType}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    DEMAND_BADGE[brief.demand]
                  }`}
                >
                  {trDemandLabel(brief.demand)}
                </span>
              </div>

              <h2 className="text-xl font-bold text-[#1A172B] sm:text-2xl">
                {trCourseName(focusedProgram.name, lang)}
              </h2>
              <p className="text-xs font-semibold text-[#584ED4]">
                {trCategory(focusedProgram.category, lang)} ·{' '}
                {isSi ? SI_UI.internshipLabel : 'Internship:'}{' '}
                {trInternshipLabel(brief.internship)} ·{' '}
                {isSi
                  ? SI_UI.yearsUnit(focusedProgram.durationYears)
                  : `${focusedProgram.durationYears} Years`}
              </p>
            </div>

            <button
              type="button"
              onClick={closeCourse}
              className="btn-secondary-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" />
              {isSi
                ? SI_UI.showAllDegrees(allPrograms.length)
                : isTa
                ? 'அனைத்து பட்டங்கள்'
                : 'All Degrees'}
            </button>
          </div>

          {/* 3-Tab Switcher */}
          <div className="mt-5 grid max-w-xl grid-cols-3 gap-1.5 rounded-2xl bg-[#F2EFFB] p-1.5">
            <button
              type="button"
              onClick={() => setDetailTab('overview')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                detailTab === 'overview'
                  ? 'bg-white text-[#584ED4] shadow-sm'
                  : 'text-[#6E6886] hover:text-[#1A172B]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>{isSi ? 'සාරාංශය' : isTa ? 'சுருக்கம்' : 'Overview'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDetailTab('learn')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                detailTab === 'learn'
                  ? 'bg-white text-[#584ED4] shadow-sm'
                  : 'text-[#6E6886] hover:text-[#1A172B]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{isSi ? 'ඉගෙනගන්නා දේ' : isTa ? 'பாடங்கள்' : "What You'll Learn"}</span>
            </button>
            <button
              type="button"
              onClick={() => setDetailTab('fit')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                detailTab === 'fit'
                  ? 'bg-white text-[#584ED4] shadow-sm'
                  : 'text-[#6E6886] hover:text-[#1A172B]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{isSi ? 'ගැලපීම' : isTa ? 'பொருத்தம்' : 'Study Style'}</span>
            </button>
          </div>
        </section>

        {/* Spacious 2-Column Body (Content Left, Universities Right on Desktop) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Main Tab Content */}
          <div className="glass-panel rounded-[26px] p-5 sm:p-7 lg:col-span-8">
            {detailTab === 'overview' && (
              <div className="space-y-5">
                <p className="text-sm leading-relaxed text-[#3C3656]">
                  {brief.summary}
                </p>

                {brief.year2Specializations && brief.year2Specializations.length > 0 && (
                  <div className="rounded-2xl border border-[#E5DDFD] bg-[#F7F4FF] p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#534AC9]">
                      <GitBranch className="h-4 w-4" />
                      {isSi
                        ? SI_UI.year2SpecsHeading
                        : 'Year-2 Specialization Tracks (Via Year-1 GPA)'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {brief.year2Specializations.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-xl bg-white px-3 py-1 text-xs font-semibold text-[#2D2842] shadow-xs"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {brief.alsoReachableVia && brief.alsoReachableVia.length > 0 && (
                  <div className="rounded-2xl border border-[#CBEBF0] bg-[#EFFBFC] p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#116470]">
                      <GitBranch className="h-4 w-4" />
                      {isSi
                        ? SI_UI.alsoReachableHeading
                        : 'Also Reachable Via Broad-Entry Degrees'}
                    </div>
                    <div className="space-y-2">
                      {brief.alsoReachableVia.map((link) => (
                        <div
                          key={link.courseCode}
                          className="flex items-start justify-between gap-3 rounded-xl bg-white/90 p-3 text-xs"
                        >
                          <div className="text-[#3C3656]">
                            <span className="font-bold text-[#1A172B]">{link.title}:</span>{' '}
                            {link.note}
                          </div>
                          <button
                            type="button"
                            onClick={() => openCourse(link.courseCode)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ECEAFE] px-3 py-1 text-[11px] font-bold text-[#534AC9] hover:bg-[#DFDCFD]"
                          >
                            {isSi ? SI_UI.viewBtn : 'View'}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#7A7492]">
                    {isSi ? SI_UI.coreJobRoles : isTa ? 'முக்கிய தொழில் வாய்ப்புகள்' : 'Core Job Roles'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {brief.jobRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded-xl bg-[#F4F1FC] px-3 py-1.5 text-xs font-semibold text-[#2D2842]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/85 p-4 text-xs leading-relaxed text-[#3C3656]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#179B63]" />
                    <div>
                      <div className="font-bold text-[#1A172B]">
                        {isSi ? SI_UI.accreditationLabel : isTa ? 'அங்கீகாரம்:' : 'Accreditation'}
                      </div>
                      <div className="mt-0.5">{brief.accreditation}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-2xl bg-[#FFF6E6] p-4 text-xs leading-relaxed text-[#7E4A0B]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
                    <div>
                      <div className="font-bold">
                        {isSi ? SI_UI.realityCheckLabel : isTa ? 'உண்மை நிலை:' : 'Reality Check'}
                      </div>
                      <div className="mt-0.5">{brief.realityCheck}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {detailTab === 'learn' && (
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#7A7492]">
                    {isSi
                      ? 'ප්‍රධාන විෂයයන්'
                      : isTa
                      ? 'முக்கிய பாடங்கள்'
                      : 'Core Subjects & Modules'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {curriculum.coreSubjects.map((subj) => (
                      <span
                        key={subj}
                        className="rounded-xl bg-[#ECEAFE] px-3 py-1.5 text-xs font-semibold text-[#3C3570]"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#7A7492]">
                    {isSi
                      ? 'වසරින් වසර අධ්‍යයන සැලැස්ම'
                      : isTa
                      ? 'ஆண்டு வாரியான பாடத்திட்டம்'
                      : 'Year-by-Year Study Roadmap'}
                  </h3>
                  <div className="space-y-2.5">
                    {curriculum.yearRoadmap.map((step) => (
                      <div
                        key={step.year}
                        className="flex items-start gap-3 rounded-2xl bg-white/85 p-3.5 text-xs sm:text-sm"
                      >
                        <span className="shrink-0 rounded-lg bg-[#1A172B] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                          {step.year}
                        </span>
                        <p className="leading-relaxed text-[#3C3656]">{step.focus}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {detailTab === 'fit' && (
              <div className="space-y-5">
                <div>
                  <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#7A7492]">
                    {isSi
                      ? 'දෛනික අධ්‍යයන ස්වභාවය'
                      : isTa
                      ? 'கற்றல் முறை'
                      : 'Day-to-Day Study Mix'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {curriculum.studyMix.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#E6F6F9] px-3.5 py-1.5 text-xs font-bold text-[#116470]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#EAFBF2] p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#176B46]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {isSi
                        ? 'වඩාත් ගැලපෙන්නේ'
                        : isTa
                        ? 'யாருக்கு மிகவும் பொருந்தும்'
                        : 'Best Fit For You If...'}
                    </div>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#1B5138]">
                      {curriculum.bestFitFor.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#FFF6E6] p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#8E530B]">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      {isSi
                        ? 'දෙවරක් සිතන්න'
                        : isTa
                        ? 'இருமுறை சிந்திக்கவும்'
                        : 'Think Twice If...'}
                    </div>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#7E4A0B]">
                      {curriculum.thinkTwiceIf.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Universities Offering This Exact Degree */}
          <aside className="glass-panel rounded-[26px] p-5 sm:p-6 lg:col-span-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#584ED4]">
              <GraduationCap className="h-4 w-4" />
              {isSi
                ? SI_UI.offeredAt(focusedProgram.universities.length)
                : `Offered at ${focusedProgram.universities.length} ${
                    focusedProgram.universities.length === 1 ? 'University' : 'Universities'
                  }`}
            </div>

            <div className="space-y-2">
              {focusedProgram.universities.map((u) => {
                const content = (
                  <>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="shrink-0 rounded-md bg-[#1A172B] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          {u.uniCode}
                        </span>
                        <span className="truncate text-xs font-bold text-[#1A172B]">
                          {trUniversity(u.university, lang)}
                        </span>
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6E6886]">
                        <MapPin className="h-3 w-3 text-[#6258DC]" />
                        {trCityLabel(u.city)}
                      </div>
                    </div>
                    {onOpenUniversity && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#584ED4]" />
                    )}
                  </>
                );

                return onOpenUniversity ? (
                  <button
                    key={u.uniCode}
                    type="button"
                    onClick={() => onOpenUniversity(u.university)}
                    className="flex w-full items-center justify-between gap-2 rounded-2xl bg-white/85 p-3 text-left transition hover:bg-[#ECEAFE]/70"
                  >
                    {content}
                  </button>
                ) : (
                  <div
                    key={u.uniCode}
                    className="flex items-center justify-between gap-2 rounded-2xl bg-white/85 p-3"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAYER 1: CLEAN 3-SECOND PREVIEW CARDS GRID
  // =========================================================================
  return (
    <div className="space-y-5">
      {/* Compact Search & Collapsible Filters */}
      <section className="glass-panel rounded-[26px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#584ED4]">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1A172B]">
                {isSi
                  ? SI_UI.guideTitle
                  : isTa
                  ? 'பட்டப்படிப்பு & தொழில் வழிகாட்டி'
                  : 'Degree & Career Guide'}
              </h2>
              <p className="text-xs text-[#6E6886]">
                {isSi
                  ? 'ඕනෑම උපාධියක් මත ක්ලික් කර සම්පූර්ණ විෂය මාලාව සහ රැකියා අවස්ථා බලන්න'
                  : isTa
                  ? 'முழு பாடத்திட்டம் மற்றும் தொழில் வாய்ப்புகளைப் பார்க்க எந்தப் பட்டத்தையும் தட்டவும்'
                  : 'Tap any degree to view its full syllabus, job roles, study style & universities'}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#584ED4] shadow-sm">
            {isSi
              ? SI_UI.guideCountBadge(allPrograms.length)
              : `${allPrograms.length} Degrees · 255 Uni-Codes`}
          </span>
        </div>

        {/* Search + Filter Toggle */}
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#857FA0]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isSi
                  ? SI_UI.searchDegreesPlaceholder
                  : 'Search by degree, subject (e.g. Software, Anatomy, Finance), or Uni-Code...'
              }
              className="input-soft min-h-[44px] w-full rounded-2xl py-2 pl-11 pr-4"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-2xl px-4 text-xs font-bold transition ${
              showFilters || activeFilterCount > 0
                ? 'btn-primary-pill'
                : 'bg-white/80 text-[#534D6B] hover:bg-white'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>{isSi ? 'පෙරහන්' : isTa ? 'வடிகட்டி' : 'Filters'}</span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[10px]">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Collapsible Category & Sector Filters */}
        {showFilters && (
          <div className="mt-4 space-y-3 border-t border-white/70 pt-4">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      isActive
                        ? 'bg-[#1A172B] text-white shadow-sm'
                        : 'bg-white/80 text-[#534D6B] hover:bg-white'
                    }`}
                  >
                    {cat === 'ALL'
                      ? isSi
                        ? SI_UI.allCategories
                        : 'All Categories'
                      : trCategory(cat, lang)}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SECTOR_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                const label =
                  filter === 'ALL'
                    ? isSi
                      ? SI_UI.allSectors
                      : 'All Sectors'
                    : filter === 'HIGH_DEMAND'
                    ? isSi
                      ? SI_UI.highDemandFilter
                      : isTa
                      ? TA_DEMAND.High
                      : 'High Demand'
                    : isSi
                    ? SI_SECTORS[filter] || filter
                    : isTa
                    ? TA_SECTORS[filter] || filter
                    : filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      isActive
                        ? 'btn-primary-pill'
                        : 'bg-white/70 text-[#6E6886] hover:bg-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Clean Results Count */}
      <div className="px-1 text-xs font-semibold text-[#6E6886]">
        {isSi ? (
          SI_UI.showingPrograms(filteredPrograms.length, allPrograms.length)
        ) : (
          <>
            Showing <span className="text-[#1A172B]">{filteredPrograms.length}</span> of{' '}
            {allPrograms.length} degrees
          </>
        )}
      </div>

      {/* 3-Column Clean Preview Grid */}
      {filteredPrograms.length === 0 ? (
        <div className="glass-panel rounded-[22px] p-8 text-center text-sm font-medium text-[#534D6B]">
          {isSi
            ? SI_UI.noDegreesFound(query)
            : `No degrees match "${query}". Try another keyword or reset the filters.`}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredPrograms.map((prog) => {
            const brief = localizeCareerBrief(
              prog.brief,
              prog.courseCode,
              prog.name,
              prog.category,
              lang
            );

            return (
              <button
                key={prog.courseCode}
                type="button"
                onClick={() => openCourse(prog.courseCode)}
                className="glass-card group flex flex-col justify-between rounded-[22px] p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  {/* Top Row: Code + Single Demand Pill */}
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {prog.courseCode}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        DEMAND_BADGE[brief.demand]
                      }`}
                    >
                      {trDemandLabel(brief.demand)}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <h3 className="text-base font-bold leading-snug text-[#1A172B] group-hover:text-[#584ED4]">
                    {trCourseName(prog.name, lang)}
                  </h3>
                  <div className="mt-0.5 text-[11px] font-semibold text-[#584ED4]">
                    {trCategory(prog.category, lang)}
                  </div>

                  {/* Tight 2-Line Summary */}
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#534D6B]">
                    {brief.summary}
                  </p>
                </div>

                {/* Clean Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-[#EFEBF9] pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#6E6886]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#6258DC]" />
                    {isSi
                      ? SI_UI.offeredAt(prog.universities.length)
                      : `${prog.universities.length} ${
                          prog.universities.length === 1 ? 'University' : 'Universities'
                        }`}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#584ED4]">
                    <span>{isSi ? 'විස්තර' : isTa ? 'விவரம்' : 'View Guide'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
