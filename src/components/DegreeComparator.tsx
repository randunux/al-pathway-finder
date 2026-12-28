'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Scale,
  X,
  Plus,
  Check,
  TrendingUp,
  TrendingDown,
  Minus,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Trophy,
  Briefcase,
  Lock,
  Unlock,
  Info,
} from 'lucide-react';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import zScoreCutoffsRaw from '@/data/zScoreCutoffs.json';
import { DISTRICTS } from '@/data/subjects';
import {
  CareerBrief,
  CampusLocation,
  getCareerBrief,
  getUniversityLocation,
} from '@/data/careerBriefs';
import { CutoffTrend, MatchedUGCCourse, StudentInput } from '@/engine/matcher';
import { District } from '@/types';
import { useLanguage } from '@/i18n/LanguageContext';
import { getDegreeVisual } from '@/data/degreeVisuals';
import { DegreeArtBackdrop } from '@/components/DegreeVisuals';
import { getUniShortName } from '@/lib/universityShortNames';
import {
  SI_CITIES,
  SI_DEMAND,
  SI_INTERNSHIP,
  SI_PROVINCES,
  SI_SECTORS,
  SI_STREAMS,
  SI_UI,
  trCourseName,
  trDistrict,
  trMediums,
  trUniversity,
} from '@/i18n/sinhala';
import {
  TA_CITIES,
  TA_DEMAND,
  TA_INTERNSHIP,
  TA_PROVINCES,
  TA_SECTORS,
  TA_STREAMS,
} from '@/i18n/tamil';
import { localizeCareerBrief } from '@/i18n/briefsI18n';
import SoftSelect from './SoftSelect';

interface Props {
  compareCodes: string[];
  onAddCompare: (uniCode: string) => void;
  onRemoveCompare: (uniCode: string) => void;
  onClearCompare: () => void;
  studentInput: StudentInput | null;
  selectedUniCodes: string[];
  onToggleCourse: (course: MatchedUGCCourse) => void;
  onOpenCareerBrief?: (briefId: string) => void;
  onOpenUniversity?: (universityName: string) => void;
}

type NormalizedStream = 'MATHS' | 'BIO' | 'COMMERCE' | 'ARTS' | 'ET' | 'BST';

interface EnrichedCompareItem {
  course: MatchedUGCCourse;
  brief: CareerBrief;
  location: CampusLocation;
  eligibleStreams: NormalizedStream[];
}

const ALL_STREAMS: NormalizedStream[] = ['MATHS', 'BIO', 'COMMERCE', 'ARTS', 'ET', 'BST'];

const STREAM_LABELS: Record<NormalizedStream, string> = {
  MATHS: 'Physical Science (Maths)',
  BIO: 'Biological Science (Bio)',
  COMMERCE: 'Commerce',
  ARTS: 'Arts',
  ET: 'Engineering Tech (ET)',
  BST: 'Biosystems Tech (BST)',
};

const YEARS_DESC = ['2025', '2024', '2023', '2022'];
const YEARS_ASC = ['2022', '2023', '2024', '2025'];

const SLOT_ACCENTS = [
  {
    border: 'border-l-[#6258DC]',
    pill: 'bg-[#ECEAFE] text-[#534AC9]',
    label: 'Option A',
  },
  {
    border: 'border-l-[#0E8A96]',
    pill: 'bg-[#DFF5F7] text-[#116470]',
    label: 'Option B',
  },
  {
    border: 'border-l-[#D97706]',
    pill: 'bg-[#FFF1DC] text-[#8E530B]',
    label: 'Option C',
  },
];

const zScoreByUniCode = new Map<string, any>();
for (const rec of zScoreCutoffsRaw as any[]) {
  if (rec.uniCode) zScoreByUniCode.set(rec.uniCode, rec);
}

const rawCourseByUniCode = new Map<string, any>();
for (const c of ugcCoursesRaw as any[]) {
  rawCourseByUniCode.set(c.uniCode, c);
}

function normalizeStreamToken(val: string): NormalizedStream[] {
  const s = val.toUpperCase().trim();
  if (!s) return [];
  if (s === 'ALL' || s === 'COMMON' || s === 'ANY' || s.includes('ALL STREAM')) {
    return [...ALL_STREAMS];
  }
  if (s.includes('ENGINEERING_TECH') || s.includes('ENGINEERING TECH') || s === 'ET') {
    return ['ET'];
  }
  if (s.includes('BIOSYSTEMS') || s === 'BST') {
    return ['BST'];
  }
  if (s === 'TECHNOLOGY' || s === 'TECH') {
    return ['ET', 'BST'];
  }
  if (s.includes('PHYSICAL') || s.includes('MATH')) {
    return ['MATHS'];
  }
  if (s.includes('BIO')) {
    return ['BIO'];
  }
  if (s.includes('COMMERCE')) {
    return ['COMMERCE'];
  }
  if (s.includes('ARTS')) {
    return ['ARTS'];
  }
  return [];
}

/**
 * Resolves the eligible A/L streams for any of the 255 UGC Uni-Codes
 * using ugcCourses.json data first, with strict UGC handbook fallbacks.
 */
function getCourseEligibleStreams(raw: any): NormalizedStream[] {
  const rawList: string[] = Array.isArray(raw.eligibleStreams)
    ? raw.eligibleStreams
    : Array.isArray(raw.streams)
    ? raw.streams
    : typeof raw.stream === 'string'
    ? [raw.stream]
    : [];

  if (rawList.length > 0) {
    const set = new Set<NormalizedStream>();
    for (const token of rawList) {
      for (const norm of normalizeStreamToken(String(token))) {
        set.add(norm);
      }
    }
    if (set.size > 0) return Array.from(set);
  }

  // Fallback inference based on UGC course codes & titles
  const code = String(raw.courseCode || '');
  const name = String(raw.name?.en || '').toUpperCase();
  const cat = String(raw.category || '').toUpperCase();

  // Multi-stream / All-stream degrees
  if (
    code === '025' ||
    name.includes('LAW') ||
    name.includes('PEACE') ||
    name.includes('SPORTS') ||
    name.includes('PHYSICAL EDUCATION') ||
    name.includes('MASS MEDIA') ||
    name.includes('PERFORMING') ||
    name.includes('VISUAL ARTS') ||
    name.includes('MUSIC') ||
    name.includes('DANCE') ||
    name.includes('DRAMA') ||
    name.includes('FILM') ||
    name.includes('TOURISM') ||
    name.includes('HOSPITALITY') ||
    name.includes('FASHION') ||
    name.includes('DESIGN') ||
    name.includes('TRANSLATION')
  ) {
    return [...ALL_STREAMS];
  }
  if (code === '023' || code === '033' || name.includes('ARCHITECTURE') || name.includes('TOWN')) {
    return ['MATHS', 'BIO', 'COMMERCE', 'ARTS', 'ET', 'BST'];
  }
  if (name.includes('INFORMATION SYSTEMS') || name.includes('MANAGEMENT AND INFORMATION')) {
    return ['MATHS', 'BIO', 'COMMERCE', 'ARTS', 'ET', 'BST'];
  }
  if (code === '026' || name.includes('INFORMATION TECHNOLOGY') || name.includes('ICT')) {
    if (name.includes('PHYSICAL SCIENCE')) return ['MATHS'];
    if (name.includes('COMMUNICATION TECHNOLOGY') || name.includes('(ICT)')) {
      return ['ET', 'BST', 'MATHS', 'BIO', 'COMMERCE'];
    }
    return ['MATHS', 'BIO', 'COMMERCE', 'ET', 'BST'];
  }
  if (code === '034' || name.includes('FACILITIES MANAGEMENT')) {
    return ['MATHS', 'COMMERCE', 'ET'];
  }

  // Strict Biological Science degrees
  if (
    ['001', '002', '003', '004', '005', '006', '032', '036', '037', '051', '052', '053', '054', '055', '059', '114', '137'].includes(code) ||
    name.includes('MEDICINE') ||
    name.includes('DENTAL') ||
    name.includes('VETERINARY') ||
    name.includes('NURSING') ||
    name.includes('PHARMACY') ||
    name.includes('PHYSIOTHERAPY') ||
    name.includes('RADIOGRAPHY') ||
    name.includes('MEDICAL LABORATORY') ||
    name.includes('OPTOMETRY') ||
    name.includes('SPEECH') ||
    name.includes('OCCUPATIONAL THERAPY') ||
    name.includes('AYURVEDA') ||
    name.includes('UNANI') ||
    name.includes('SIDDHA') ||
    name.includes('BIOLOGICAL') ||
    name.includes('AGRICULTUR') ||
    name.includes('FOOD') ||
    name.includes('ANIMAL') ||
    name.includes('FISHERIES') ||
    name.includes('MOLECULAR') ||
    name.includes('MICROBIOLOGY')
  ) {
    return ['BIO'];
  }

  // Strict Technology stream degrees
  if (code === '102' || name.includes('ENGINEERING TECHNOLOGY')) return ['ET'];
  if (code === '103' || name.includes('BIOSYSTEMS TECHNOLOGY')) return ['BST'];

  // Strict Physical Science (Maths) degrees
  if (
    ['008', '009', '010', '012', '013', '024', '030', '031', '094'].includes(code) ||
    name.includes('ENGINEERING') ||
    name.includes('PHYSICAL SCIENCE') ||
    name.includes('COMPUTER SCIENCE') ||
    name.includes('SOFTWARE ENGINEERING') ||
    name.includes('QUANTITY SURVEYING') ||
    name.includes('SURVEYING') ||
    name.includes('STATISTICS') ||
    name.includes('FINANCIAL MATHEMATICS') ||
    name.includes('TRANSPORT')
  ) {
    return ['MATHS'];
  }

  // Commerce / Management
  if (
    code === '016' ||
    code === '017' ||
    name.includes('COMMERCE') ||
    name.includes('MANAGEMENT') ||
    name.includes('ACCOUNTING') ||
    name.includes('FINANCE') ||
    name.includes('BUSINESS') ||
    cat.includes('MANAGEMENT')
  ) {
    return ['COMMERCE', 'MATHS', 'BIO', 'ARTS'];
  }

  // Arts
  if (code === '019' || name.includes('ARTS') || cat.includes('ARTS')) {
    return ['ARTS'];
  }

  return [...ALL_STREAMS];
}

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
    .join(', ');
}

function buildSnapshot(
  uniCode: string,
  district: District,
  studentZ: number | null
): EnrichedCompareItem | null {
  const raw = rawCourseByUniCode.get(uniCode);
  if (!raw) return null;

  const zRec = zScoreByUniCode.get(uniCode);
  const history: Record<string, number | 'NQC' | null> = {};
  let latestCutoff: number | null = null;
  let latestYear: string | null = null;

  if (zRec?.cutoffs) {
    for (const yr of YEARS_DESC) {
      const val = zRec.cutoffs[yr]?.[district] ?? null;
      history[yr] = val;
      if (latestCutoff === null && typeof val === 'number') {
        latestCutoff = val;
        latestYear = yr;
      }
    }
  }

  const numericPoints: number[] = [];
  let yearsCleared = 0;
  for (const yr of YEARS_ASC) {
    const val = history[yr];
    if (typeof val === 'number') {
      numericPoints.push(val);
      if (studentZ !== null && studentZ >= val) yearsCleared++;
    }
  }

  let trend: CutoffTrend = null;
  if (numericPoints.length >= 2) {
    const diff = numericPoints[numericPoints.length - 1] - numericPoints[0];
    if (diff > 0.03) trend = 'RISING';
    else if (diff < -0.03) trend = 'FALLING';
    else trend = 'STABLE';
  }

  const zDiff =
    studentZ !== null && latestCutoff !== null
      ? Number((studentZ - latestCutoff).toFixed(4))
      : null;

  const status = raw.requiresAptitudeTest
    ? 'APTITUDE'
    : zDiff !== null && zDiff < 0
    ? 'STRETCH'
    : 'SAFE';

  const course: MatchedUGCCourse = {
    uniCode: raw.uniCode,
    courseCode: raw.courseCode,
    name: raw.name,
    university: raw.university,
    category: raw.category,
    requiresAptitudeTest: Boolean(raw.requiresAptitudeTest),
    handbookPage: raw.handbookPage,
    status,
    latestCutoff,
    latestYear,
    history,
    zDiff,
    yearsCleared,
    totalValidYears: numericPoints.length,
    trend,
    specialIntakeEligible: false,
    durationYears: raw.durationYears || 4,
    proposedIntake: raw.proposedIntake ?? null,
    mediums: raw.mediums || ['English'],
    mediumMismatch: false,
    specializations: raw.specializations || [],
    olRequirements: raw.olRequirements ?? null,
    physicalRequirement: raw.physicalRequirement ?? null,
    minGradeSummary: raw.minGradeSummary ?? null,
  };

  return {
    course,
    brief: getCareerBrief(raw.courseCode, raw.name.en, raw.category),
    location: getUniversityLocation(raw.university.en),
    eligibleStreams: getCourseEligibleStreams(raw),
  };
}

export default function DegreeComparator({
  compareCodes,
  onAddCompare,
  onRemoveCompare,
  onClearCompare,
  studentInput,
  selectedUniCodes,
  onToggleCourse,
  onOpenCareerBrief,
  onOpenUniversity,
}: Props) {
  const { lang, t } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [selectedRowKey, setSelectedRowKey] = useState<string | null>(null);
  const trStream = (s: NormalizedStream) =>
    isSi ? SI_STREAMS[s] || STREAM_LABELS[s] : isTa ? TA_STREAMS[s] || STREAM_LABELS[s] : STREAM_LABELS[s];

  const [fallbackDistrict, setFallbackDistrict] = useState<District>('COLOMBO');
  const [manualStream, setManualStream] = useState<'AUTO' | NormalizedStream>('AUTO');
  const [crossStreamMode, setCrossStreamMode] = useState(false);
  const [pickerValue, setPickerValue] = useState<string>('');

  const activeDistrict: District = studentInput?.district ?? fallbackDistrict;
  const studentZ: number | null = studentInput ? studentInput.zScore : null;

  const studentStream: NormalizedStream | null = useMemo(() => {
    if (!studentInput?.stream) return null;
    const norm = normalizeStreamToken(String(studentInput.stream));
    return norm[0] ?? null;
  }, [studentInput]);

  const items = useMemo(() => {
    return compareCodes
      .map((code) => buildSnapshot(code, activeDistrict, studentZ))
      .filter((x): x is EnrichedCompareItem => x !== null)
      .map((item) => ({
        ...item,
        brief: localizeCareerBrief(
          item.brief,
          item.course.courseCode,
          item.course.name.en,
          item.course.category,
          lang
        ),
      }));
  }, [compareCodes, activeDistrict, studentZ, lang]);

  // Compute the shared A/L stream pool across currently selected items
  const sharedStreams = useMemo(() => {
    if (items.length === 0) return [...ALL_STREAMS];
    return ALL_STREAMS.filter((s) =>
      items.every((item) => item.eligibleStreams.includes(s))
    );
  }, [items]);

  const isCrossStreamComparison = items.length >= 2 && sharedStreams.length === 0;

  // Determine which streams are allowed in the course picker dropdown
  const allowedPickerStreams: NormalizedStream[] = useMemo(() => {
    if (crossStreamMode) return [...ALL_STREAMS];

    if (studentStream) {
      return [studentStream];
    }

    if (manualStream !== 'AUTO') {
      return [manualStream];
    }

    // Auto First-Pick Locking: narrow to streams shared by already-picked courses
    if (items.length > 0 && sharedStreams.length > 0) {
      return sharedStreams;
    }

    return [...ALL_STREAMS];
  }, [crossStreamMode, studentStream, manualStream, items.length, sharedStreams]);

  const pickerOptions = useMemo(() => {
    const selectedSet = new Set(compareCodes);
    return (ugcCoursesRaw as any[])
      .filter((c) => {
        if (selectedSet.has(c.uniCode)) return false;
        if (crossStreamMode) return true;
        const courseStreams = getCourseEligibleStreams(c);
        return courseStreams.some((s) => allowedPickerStreams.includes(s));
      })
      .map((c) => ({
        value: c.uniCode,
        label: `${c.uniCode} — ${trCourseName(c.name.en, lang)} (${trUniversity(c.university.en, lang)})`,
      }));
  }, [compareCodes, crossStreamMode, allowedPickerStreams, lang]);

  const districtOptions = useMemo(
    () => DISTRICTS.map((d) => ({ value: d, label: trDistrict(d, lang) })),
    [lang]
  );

  const streamOptions = useMemo(
    () => [
      { value: 'AUTO', label: isSi ? SI_UI.autoLockOption : 'Auto (Lock to 1st Pick)' },
      ...ALL_STREAMS.map((s) => ({
        value: s,
        label: isSi ? SI_STREAMS[s] || STREAM_LABELS[s] : isTa ? TA_STREAMS[s] || STREAM_LABELS[s] : STREAM_LABELS[s],
      })),
    ],
    [isSi, isTa]
  );

  // Auto-Winner Calculations (suppress Safest Entry if comparing incompatible A/L streams!)
  const winners = useMemo(() => {
    if (items.length < 2) {
      return { safestCode: null as string | null, fastestCode: null as string | null };
    }

    let safestCode: string | null = null;
    if (!isCrossStreamComparison) {
      const withCutoff = items.filter((i) => i.course.latestCutoff !== null);
      if (withCutoff.length >= 2) {
        const sortedByCutoff = [...withCutoff].sort(
          (a, b) => (a.course.latestCutoff as number) - (b.course.latestCutoff as number)
        );
        if (
          sortedByCutoff[0].course.latestCutoff !== sortedByCutoff[1].course.latestCutoff
        ) {
          safestCode = sortedByCutoff[0].course.uniCode;
        }
      }
    }

    const minDur = Math.min(...items.map((i) => i.course.durationYears));
    const fastestMatches = items.filter((i) => i.course.durationYears === minDur);
    const fastestCode =
      fastestMatches.length === 1 ? fastestMatches[0].course.uniCode : null;

    return { safestCode, fastestCode };
  }, [items, isCrossStreamComparison]);

  const handlePickCourse = (code: string) => {
    if (!code || compareCodes.length >= 3) return;
    onAddCompare(code);
    setPickerValue('');
  };

  const handleToggleCrossStream = () => {
    const next = !crossStreamMode;
    setCrossStreamMode(next);

    // When turning O/L Cross-Stream Mode OFF, clean out items incompatible with Option A / studentStream
    if (!next && items.length >= 2) {
      const anchorStreams = studentStream
        ? [studentStream]
        : items[0].eligibleStreams;

      for (let i = 1; i < items.length; i++) {
        const compatible = items[i].eligibleStreams.some((s) =>
          anchorStreams.includes(s)
        );
        if (!compatible) {
          onRemoveCompare(items[i].course.uniCode);
        }
      }
    }
  };

  const lockBannerText = useMemo(() => {
    if (crossStreamMode) {
      return 'O/L Cross-Stream Mode ON — all 255 Uni-Codes unlocked across streams.';
    }
    if (studentStream) {
      return `Stream-Locked to ${STREAM_LABELS[studentStream]} (based on your A/L results).`;
    }
    if (manualStream !== 'AUTO') {
      return `Filtered to ${STREAM_LABELS[manualStream]} + compatible multi-stream degrees.`;
    }
    if (items.length > 0 && sharedStreams.length < ALL_STREAMS.length && sharedStreams.length > 0) {
      const names = sharedStreams.map((s) => STREAM_LABELS[s]).join(' / ');
      return `Smart-Locked to ${names} based on your 1st pick (prevents impossible comparisons).`;
    }
    return 'Smart Stream Lock active — incompatible A/L streams automatically hide after your 1st pick.';
  }, [crossStreamMode, studentStream, manualStream, items.length, sharedStreams]);

  // Row Definitions for both Desktop Table & Mobile Stacked Cards
  const renderOddsCell = (item: EnrichedCompareItem) => {
    const { course } = item;
    const isSafest = winners.safestCode === course.uniCode;
    const isCompatibleWithStudent =
      !studentStream || item.eligibleStreams.includes(studentStream);

    return (
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-sm font-bold text-[#1A172B]">
            {course.latestCutoff !== null ? course.latestCutoff.toFixed(4) : 'N/A'}
          </span>
          {course.latestYear && (
            <span className="text-[10px] font-medium text-[#7A7492]">
              ({course.latestYear})
            </span>
          )}
          {isSafest && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E1F7EC] px-2 py-0.5 text-[10px] font-bold text-[#176B46]">
              <Trophy className="h-3 w-3" />
              Safest Entry
            </span>
          )}
        </div>

        {isCrossStreamComparison ? (
          <div className="text-[10px] font-medium text-[#8E530B]">
            Separate A/L cohort — Z-score shown for reference only
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {course.zDiff !== null && isCompatibleWithStudent && (
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                  course.zDiff >= 0
                    ? 'bg-[#E1F7EC] text-[#176B46]'
                    : 'bg-[#FFF1DC] text-[#8E530B]'
                }`}
              >
                {course.zDiff >= 0 ? `+${course.zDiff.toFixed(4)}` : course.zDiff.toFixed(4)}
              </span>
            )}
            {studentZ !== null && isCompatibleWithStudent && course.totalValidYears > 0 && (
              <span className="rounded-full bg-[#F4F1FC] px-2 py-0.5 text-[10px] font-bold text-[#534D6B]">
                Cleared {course.yearsCleared}/{course.totalValidYears} yrs
              </span>
            )}
            {course.trend && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#534D6B]">
                {course.trend === 'RISING' && (
                  <>
                    <TrendingUp className="h-3 w-3 text-[#C82850]" />
                    Rising
                  </>
                )}
                {course.trend === 'FALLING' && (
                  <>
                    <TrendingDown className="h-3 w-3 text-[#179B63]" />
                    Falling
                  </>
                )}
                {course.trend === 'STABLE' && (
                  <>
                    <Minus className="h-3 w-3 text-[#6258DC]" />
                    Stable
                  </>
                )}
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderStreamsCell = (item: EnrichedCompareItem) => {
    const isAll = item.eligibleStreams.length === ALL_STREAMS.length;
    if (isAll) {
      return (
        <span className="inline-block rounded-full bg-[#E6F6F9] px-2.5 py-1 text-[10px] font-bold text-[#116470]">
          {isSi ? SI_UI.openAllStreams : isTa ? 'அனைத்து A/L பிரிவுகளுக்கும்' : 'Open to All A/L Streams'}
        </span>
      );
    }
    return (
      <div className="flex flex-wrap gap-1">
        {item.eligibleStreams.map((s) => (
          <span
            key={s}
            className="rounded-full bg-[#F4F1FC] px-2 py-0.5 text-[10px] font-semibold text-[#463D78]"
          >
            {trStream(s)}
          </span>
        ))}
      </div>
    );
  };

  const renderStructureCell = (item: EnrichedCompareItem) => {
    const isFastest = winners.fastestCode === item.course.uniCode;
    return (
      <div className="space-y-1.5 text-xs text-[#2D2842]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold">
            {isSi ? SI_UI.yearsUnit(item.course.durationYears) : `${item.course.durationYears} Years`}
          </span>
          {isFastest && (
            <span className="rounded-full bg-[#ECEAFE] px-2 py-0.5 text-[10px] font-bold text-[#534AC9]">
              {isSi ? SI_UI.fastestBadge : 'Fastest'}
            </span>
          )}
        </div>
        <div className="text-[11px] text-[#6E6886]">
          {isSi ? SI_UI.medium : 'Medium'}:{' '}
          <strong className="text-[#2D2842]">{trMediums(item.course.mediums, lang)}</strong>
        </div>
      </div>
    );
  };

  const renderIntakeCell = (item: EnrichedCompareItem) => (
    <div className="text-xs text-[#2D2842]">
      <span className="font-bold">
        {item.course.proposedIntake ? `${item.course.proposedIntake} seats / yr` : 'Varies'}
      </span>
      <div className="mt-0.5 text-[11px] text-[#6E6886]">
        {item.course.proposedIntake
          ? item.course.proposedIntake <= 120
            ? 'Small specialized batch'
            : item.course.proposedIntake <= 400
            ? 'Medium faculty intake'
            : 'Large national intake'
          : 'Check UGC handbook'}
      </div>
    </div>
  );

  const renderHurdlesCell = (item: EnrichedCompareItem) => {
    const { course } = item;
    const hasAny =
      course.requiresAptitudeTest ||
      course.olRequirements ||
      course.physicalRequirement ||
      course.minGradeSummary;

    if (!hasAny) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E1F7EC] px-2.5 py-1 text-[11px] font-semibold text-[#176B46]">
          <Check className="h-3 w-3" />
          No extra hurdles
        </span>
      );
    }

    return (
      <div className="space-y-1 text-[11px]">
        {course.requiresAptitudeTest && (
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#F3E8FF] px-2 py-1 font-semibold text-[#6B21A8]">
            <AlertTriangle className="h-3 w-3 shrink-0" />
            Aptitude Test Required
          </div>
        )}
        {course.olRequirements && (
          <div className="rounded-lg bg-[#F4F1FC] px-2 py-1 font-medium text-[#463D78]">
            <strong>O/L Copy:</strong> {formatOlReq(course.olRequirements)}
          </div>
        )}
        {course.physicalRequirement && (
          <div className="rounded-lg bg-[#FFE6EC] px-2 py-1 font-medium text-[#9B1D42]">
            {course.physicalRequirement}
          </div>
        )}
        {course.minGradeSummary && (
          <div className="rounded-lg bg-[#FFF1DC] px-2 py-1 font-medium text-[#8E530B]">
            {course.minGradeSummary}
          </div>
        )}
      </div>
    );
  };

  const renderCareerCell = (item: EnrichedCompareItem) => (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
            item.brief.demand === 'High'
              ? 'bg-[#E1F7EC] text-[#176B46]'
              : item.brief.demand === 'Steady'
              ? 'bg-[#ECEAFE] text-[#534AC9]'
              : 'bg-[#FFF1DC] text-[#8E530B]'
          }`}
        >
          {isSi
            ? SI_DEMAND[item.brief.demand]
            : isTa
            ? TA_DEMAND[item.brief.demand]
            : `${item.brief.demand} Demand`}
        </span>
        {item.brief.sectors.slice(0, 2).map((sec) => (
          <span
            key={sec}
            className="rounded-full bg-[#E6F6F9] px-2 py-0.5 text-[10px] font-semibold text-[#116470]"
          >
            {isSi ? SI_SECTORS[sec] || sec : isTa ? TA_SECTORS[sec] || sec : sec}
          </span>
        ))}
      </div>
      <ul className="list-disc space-y-0.5 pl-4 text-[11px] text-[#2D2842]">
        {item.brief.jobRoles.slice(0, 3).map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
    </div>
  );

  const renderAccreditationCell = (item: EnrichedCompareItem) => {
    const hasBuiltIn =
      item.brief.internship === 'Mandatory' ||
      item.brief.internship === 'Clinical / Practicum';
    const internshipLabel = isSi
      ? SI_INTERNSHIP[item.brief.internship] || item.brief.internship
      : isTa
      ? TA_INTERNSHIP[item.brief.internship] || item.brief.internship
      : item.brief.internship;

    return (
      <div className="space-y-1.5 text-[11px] text-[#2D2842]">
        <div className="flex items-start gap-1.5">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#179B63]" />
          <span className="font-medium">{item.brief.accreditation}</span>
        </div>
        <div>
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
              hasBuiltIn
                ? 'bg-[#E1F7EC] text-[#176B46]'
                : 'bg-[#F4F1FC] text-[#534D6B]'
            }`}
          >
            {hasBuiltIn
              ? isSi
                ? SI_UI.builtInInternship(internshipLabel)
                : `Built-in: ${internshipLabel}`
              : `${isSi ? SI_UI.internshipLabel : 'Internship:'} ${internshipLabel}`}
          </span>
        </div>
      </div>
    );
  };

  const renderLocationCell = (item: EnrichedCompareItem) => (
    <div className="flex items-start gap-1.5 text-xs text-[#2D2842]">
      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6258DC]" />
      <div>
        <div className="font-bold">
          {isSi
            ? SI_CITIES[item.location.city] || item.location.city
            : isTa
            ? TA_CITIES[item.location.city] || item.location.city
            : item.location.city}
        </div>
        <div className="text-[11px] text-[#6E6886]">
          {isSi
            ? SI_PROVINCES[item.location.province] || item.location.province
            : isTa
            ? TA_PROVINCES[item.location.province] || item.location.province
            : `${item.location.province} Province`}
        </div>
      </div>
    </div>
  );

  const renderRealityCell = (item: EnrichedCompareItem) => (
    <div className="space-y-2 text-[11px] leading-relaxed text-[#534D6B]">
      <p>{item.brief.realityCheck}</p>
      <Link
        href={`/degrees/${String(item.course.courseCode).padStart(3, '0')}`}
        className="inline-flex items-center gap-1 font-bold text-[#584ED4] hover:underline"
      >
        <Briefcase className="h-3 w-3" />
        {isSi ? SI_UI.fullCareerBrief : 'Full Degree Guide & 25-District Map →'}
      </Link>
    </div>
  );

  const comparisonRows = [
    {
      id: 'odds',
      title: isSi
        ? SI_UI.rowOdds(trDistrict(activeDistrict, lang))
        : `Admission Odds (${trDistrict(activeDistrict, lang)})`,
      render: renderOddsCell,
    },
    {
      id: 'streams',
      title: isSi ? SI_UI.rowStreams : isTa ? 'தகுதியான A/L பிரிவுகள்' : 'Eligible A/L Streams',
      render: renderStreamsCell,
    },
    {
      id: 'structure',
      title: isSi ? SI_UI.rowStructure : isTa ? 'பட்டப்படிப்பு அமைப்பு' : 'Degree Structure',
      render: renderStructureCell,
    },
    {
      id: 'intake',
      title: isSi ? SI_UI.rowIntake : isTa ? 'ஆண்டு சேர்க்கை' : 'Batch Size & Seats',
      render: renderIntakeCell,
    },
    {
      id: 'hurdles',
      title: isSi ? SI_UI.rowHurdles : isTa ? 'சிறப்பு நிபந்தனைகள்' : 'Hidden Hurdles & Rules',
      render: renderHurdlesCell,
    },
    {
      id: 'career',
      title: isSi ? SI_UI.rowCareer : isTa ? 'தொழில் வாய்ப்புகள்' : 'Career & Job Market',
      render: renderCareerCell,
    },
    {
      id: 'accred',
      title: isSi ? SI_UI.rowAccred : isTa ? 'அங்கீகாரம் & பயிற்சி' : 'Accreditation & Internship',
      render: renderAccreditationCell,
    },
    {
      id: 'location',
      title: isSi ? SI_UI.rowLocation : isTa ? 'பல்கலைக்கழக இடம்' : 'Campus & Location',
      render: renderLocationCell,
    },
    {
      id: 'reality',
      title: isSi ? SI_UI.rowReality : isTa ? 'உண்மை நிலை' : 'Honest Reality Check',
      render: renderRealityCell,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Course Picker */}
      <header className="border-b border-[#E6E0F5] pb-6 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#584ED4]">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1A172B]">
                {isSi ? SI_UI.compTitle : isTa ? 'பட்டப்படிப்பு ஒப்பீடு' : 'Degree vs. Degree Comparator'}
              </h2>
              <p className="text-xs text-[#6E6886]">
                {isSi
                  ? SI_UI.compSubtitle
                  : 'Compare up to 3 compatible UGC Uni-Codes side-by-side on cutoffs, careers & rules'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-[#584ED4] shadow-sm">
              {isSi ? SI_UI.selectedCount(items.length) : `${items.length} / 3 Selected`}
            </span>
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="btn-secondary-pill rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                {isSi ? SI_UI.clearAll : isTa ? 'அனைத்தையும் அழி' : 'Clear All'}
              </button>
            )}
          </div>
        </div>

        {/* Stream-Lock Status & O/L Cross-Stream Toggle */}
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl bg-white/75 px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs font-medium text-[#3C3656]">
            {crossStreamMode ? (
              <Unlock className="h-4 w-4 shrink-0 text-[#D98218]" />
            ) : (
              <Lock className="h-4 w-4 shrink-0 text-[#584ED4]" />
            )}
            <span>{lockBannerText}</span>
          </div>

          <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-xs font-semibold text-[#46405E]">
            <span>
              {isSi ? SI_UI.olCrossStreamLabel : isTa ? 'O/L குறுக்குப் பிரிவு' : 'O/L Cross-Stream Mode'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={crossStreamMode}
              onClick={handleToggleCrossStream}
              className={`relative inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                crossStreamMode
                  ? 'bg-[#D98218]'
                  : 'bg-[#D6D0EA]'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  crossStreamMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </label>
        </div>

        {/* Picker Controls */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className={studentInput ? 'sm:col-span-12' : 'sm:col-span-6'}>
            <label className="mb-1.5 block text-xs font-semibold text-[#534D6B]">
              {items.length >= 3
                ? 'Maximum 3 courses selected (remove one to swap)'
                : `Add a compatible UGC Uni-Code (${3 - items.length} slot${3 - items.length === 1 ? '' : 's'} left)`}
            </label>
            <div className={items.length >= 3 ? 'pointer-events-none opacity-55' : ''}>
              <SoftSelect
                value={pickerValue}
                onChange={handlePickCourse}
                options={pickerOptions}
                searchable
                placeholder="Search by Uni-Code, course name, or university..."
                ariaLabel="Add Uni-Code to compare"
              />
            </div>
          </div>

          {!studentInput && (
            <>
              <div className="sm:col-span-3">
                <label className="mb-1.5 block text-xs font-semibold text-[#534D6B]">
                  A/L Stream Filter
                </label>
                <div className={crossStreamMode ? 'pointer-events-none opacity-50' : ''}>
                  <SoftSelect
                    value={manualStream}
                    onChange={(val) => setManualStream(val as 'AUTO' | NormalizedStream)}
                    options={streamOptions}
                    ariaLabel="A/L Stream Filter"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label className="mb-1.5 block text-xs font-semibold text-[#534D6B]">
                  District for Cutoffs
                </label>
                <SoftSelect
                  value={fallbackDistrict}
                  onChange={(val) => setFallbackDistrict(val as District)}
                  options={districtOptions}
                  searchable
                  ariaLabel="District for cutoffs"
                />
              </div>
            </>
          )}
        </div>

        {/* Cross-Stream Z-Score Notice (when O/L mode compares different streams like Medicine vs Engineering) */}
        {isCrossStreamComparison && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#F8D6A4] bg-[#FFF4E2] px-4 py-3 text-xs leading-relaxed text-[#7E4A0B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
            <div>
              <strong>Different A/L Streams Detected:</strong> These degrees belong to separate A/L
              streams, so Z-score cutoffs cannot be directly compared (and{' '}
              <strong>Safest Entry</strong> is hidden). Use this view to compare career paths,
              duration, accreditation, and campus location.
            </div>
          </div>
        )}

        {/* Active Selected Chips */}
        {items.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {items.map((item, idx) => {
              const shortName = getUniShortName(item.course.university.en);
              return (
                <div
                  key={item.course.uniCode}
                  title={`${item.course.university.en} (${item.course.uniCode})`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 py-1.5 pl-3 pr-2 text-xs shadow-sm"
                >
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${SLOT_ACCENTS[idx].pill}`}>
                    {shortName} · <span className="font-mono opacity-85">{item.course.uniCode}</span>
                  </span>
                  <span className="max-w-[180px] truncate font-semibold text-[#1A172B]">
                    {trCourseName(item.course.name.en, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveCompare(item.course.uniCode)}
                    aria-label={`Remove ${item.course.uniCode}`}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFE6EC] text-[#C82850] transition hover:bg-[#FFD4DF]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </header>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center rounded-[26px] px-6 py-14 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#ECEAFE] via-[#FADCE8] to-[#FFF0DC] shadow-sm">
            <Sparkles className="h-7 w-7 text-[#6258DC]" />
          </div>
          <h3 className="text-base font-bold text-[#1A172B]">
            Pick 2 or 3 courses to compare
          </h3>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#6E6886]">
            Select your first UGC Uni-Code above and the comparator will automatically filter to
            compatible degrees in your A/L stream—or tap <strong>Compare</strong> on your matched
            course cards in the Finder tab.
          </p>
        </div>
      ) : (
        <>
          {/* DESKTOP: 3-Column Comparison Matrix */}
          <div className="glass-panel hidden overflow-hidden rounded-[26px] md:block">
            <div className="overflow-x-auto">
              <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E8E3F8] bg-white/75 align-top">
                    <th className="w-[200px] p-5 text-xs font-bold uppercase tracking-wider text-[#7A7492]">
                      Decision Factor
                    </th>
                    {items.map((item, idx) => {
                      const isAdded = selectedUniCodes.includes(item.course.uniCode);
                      return (
                        <th key={item.course.uniCode} className="group relative overflow-hidden p-5">
                          <DegreeArtBackdrop
                            visual={getDegreeVisual(item.course.courseCode, item.course.category)}
                            lang={lang}
                            variant="card"
                          />
                          <div className="relative z-10">
                          <div className="flex items-center justify-between gap-2">
                            <div
                              title={`${item.course.university.en} (${item.course.uniCode})`}
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${SLOT_ACCENTS[idx].pill}`}
                            >
                              <span>{getUniShortName(item.course.university.en)}</span>
                              <span className="font-mono text-[10px] opacity-80">
                                {item.course.uniCode}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveCompare(item.course.uniCode)}
                              className="rounded-full p-1 text-[#8E89A3] hover:bg-[#FFE6EC] hover:text-[#C82850]"
                              aria-label={`Remove ${item.course.uniCode}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-2 text-sm font-bold leading-snug text-[#1A172B]">
                            {trCourseName(item.course.name.en, lang)}
                          </div>
                          {onOpenUniversity ? (
                            <button
                              type="button"
                              onClick={() => onOpenUniversity(item.course.university.en)}
                              className="mt-0.5 text-left text-xs font-medium text-[#584ED4] hover:underline"
                            >
                              {trUniversity(item.course.university.en, lang)}
                            </button>
                          ) : (
                            <div className="mt-0.5 text-xs font-medium text-[#6E6886]">
                              {trUniversity(item.course.university.en, lang)}
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => onToggleCourse(item.course)}
                            className={`mt-3 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold transition ${
                              isAdded
                                ? 'bg-[#179B63] text-white shadow-sm'
                                : 'bg-[#ECEAFE] text-[#534AC9] hover:bg-[#DFDCFD]'
                            }`}
                          >
                            {isAdded ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" />
                            )}
                            {isAdded ? t.addedToTable : t.addToTable}
                          </button>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEBF9]">
                  {comparisonRows.map((row) => {
                    const isSelected = selectedRowKey === row.id;
                    return (
                      <tr
                        key={row.id}
                        onClick={() =>
                          setSelectedRowKey((prev) => (prev === row.id ? null : row.id))
                        }
                        className={`group/row cursor-pointer align-top transition-colors ${
                          isSelected
                            ? 'bg-[#584ED4]/[0.14]'
                            : 'even:bg-[#F8F7FF]/70 hover:bg-[#584ED4]/[0.09]'
                        }`}
                      >
                        <td
                          className={`border-l-2 p-5 text-xs font-bold transition-colors ${
                            isSelected
                              ? 'border-l-[#584ED4] bg-[#E3E0FD]/80 text-[#1E193B]'
                              : 'border-l-transparent bg-white/40 text-[#46405E] group-hover/row:border-l-[#584ED4]/50 group-hover/row:bg-[#ECEAFE]/60'
                          }`}
                        >
                          {row.title}
                        </td>
                        {items.map((item) => (
                          <td key={item.course.uniCode} className="p-5">
                            {row.render(item)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* MOBILE: Stacked Comparison Cards (Zero Horizontal Scroll) */}
          <div className="space-y-4 md:hidden">
            <div className="space-y-2.5">
              {items.map((item, idx) => {
                const isAdded = selectedUniCodes.includes(item.course.uniCode);
                return (
                  <div
                    key={item.course.uniCode}
                    className={`glass-card rounded-2xl border-l-4 p-4 ${SLOT_ACCENTS[idx].border}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${SLOT_ACCENTS[idx].pill}`}
                        >
                          {SLOT_ACCENTS[idx].label} · {item.course.uniCode}
                        </span>
                        <h3 className="mt-1.5 text-sm font-bold text-[#1A172B]">
                          {trCourseName(item.course.name.en, lang)}
                        </h3>
                        {onOpenUniversity ? (
                          <button
                            type="button"
                            onClick={() => onOpenUniversity(item.course.university.en)}
                            className="mt-0.5 text-left text-xs font-medium text-[#584ED4] hover:underline"
                          >
                            {trUniversity(item.course.university.en, lang)}
                          </button>
                        ) : (
                          <p className="text-xs text-[#6E6886]">
                            {trUniversity(item.course.university.en, lang)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveCompare(item.course.uniCode)}
                        className="rounded-full bg-[#FFE6EC] p-1.5 text-[#C82850]"
                        aria-label={`Remove ${item.course.uniCode}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleCourse(item.course)}
                      className={`mt-3 inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        isAdded
                          ? 'bg-[#179B63] text-white'
                          : 'bg-[#ECEAFE] text-[#534AC9]'
                      }`}
                    >
                      {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      {isAdded ? t.addedToTable : t.addToTable}
                    </button>
                  </div>
                );
              })}
            </div>

            {comparisonRows.map((row) => (
              <div key={row.id} className="glass-panel rounded-[22px] p-4">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#584ED4]">
                  {row.title}
                </h4>
                <div className="space-y-2.5">
                  {items.map((item, idx) => (
                    <div
                      key={item.course.uniCode}
                      className={`rounded-2xl border-l-4 bg-white/85 p-3 ${SLOT_ACCENTS[idx].border}`}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${SLOT_ACCENTS[idx].pill}`}
                        >
                          {item.course.uniCode}
                        </span>
                        <span className="truncate text-[11px] font-bold text-[#1A172B]">
                          {trCourseName(item.course.name.en, lang)}
                        </span>
                      </div>
                      {row.render(item)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
