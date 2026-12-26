import { ALGrade, ALStream, District, SectionBPathway, StudyMedium } from '@/types';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import zScoreCutoffsRaw from '@/data/zScoreCutoffs.json';
import sectionBRaw from '@/data/sectionB.json';

export interface StudentSubject {
  subject: string;
  grade: ALGrade;
}

export interface StudentInput {
  stream: ALStream;
  district: District;
  zScore: number;
  districtRank?: number;
  islandRank?: number;
  subjects: StudentSubject[];
  olGrades?: {
    english?: ALGrade;
    maths?: ALGrade;
    science?: ALGrade;
  };
  // New Decision & Guardrail Fields
  preferredMedium?: StudyMedium;
  commonGeneralTest?: number;
  attemptNumber?: 1 | 2 | 3 | 4; // 4 = 4th+ attempt (ineligible for UGC)
  hasExtracurricular?: boolean; // Section 6.2 (-0.2000 window)
}

export type MatchStatus = 'SAFE' | 'STRETCH' | 'APTITUDE';
export type CutoffTrend = 'RISING' | 'FALLING' | 'STABLE' | null;

export interface GuardrailWarning {
  type: 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

export interface MatchedUGCCourse {
  uniCode: string;
  courseCode: string;
  name: { en: string; si?: string; ta?: string };
  university: { en: string; si?: string; ta?: string };
  category: string;
  requiresAptitudeTest: boolean;
  handbookPage?: number;
  status: MatchStatus;
  latestCutoff: number | null;
  latestYear: string | null;
  history: Record<string, number | 'NQC' | null>;
  zDiff: number | null;
  // 4-Year Consistency & Trend
  yearsCleared: number;
  totalValidYears: number;
  trend: CutoffTrend;
  // Special Intake (Section 6.2)
  specialIntakeEligible: boolean;
  // Inside the Degree & Requirements
  durationYears: number;
  proposedIntake: number | null;
  mediums: string[];
  mediumMismatch: boolean;
  specializations: string[];
  olRequirements: Record<string, string> | null;
  physicalRequirement: string | null;
  minGradeSummary: string | null;
}

export interface MatchResults {
  isHighScoreMode: boolean;
  isIneligibleForUgc: boolean;
  guardrailWarnings: GuardrailWarning[];
  safeCount: number;
  stretchCount: number;
  aptitudeCount: number;
  ugcByCategory: Record<string, MatchedUGCCourse[]>;
  aptitudeCourses: MatchedUGCCourse[];
  sectionBMatches: SectionBPathway[];
  passedCount: number;
}

const GRADE_RANK: Record<ALGrade, number> = {
  A: 4,
  B: 3,
  C: 2,
  S: 1,
  F: 0,
};

function meetsGrade(actual: ALGrade | undefined, required: ALGrade): boolean {
  if (!actual) return false;
  return GRADE_RANK[actual] >= GRADE_RANK[required];
}

function checkRule(
  rule: any,
  passedMap: Map<string, ALGrade>,
  olGrades?: StudentInput['olGrades']
): boolean {
  if (Array.isArray(rule.requiredAll)) {
    for (const reqSubj of rule.requiredAll) {
      if (!passedMap.has(reqSubj)) return false;
    }
  }

  if (rule.requiredAny) {
    const anyList = Array.isArray(rule.requiredAny) ? rule.requiredAny : [rule.requiredAny];
    for (const group of anyList) {
      if (group.count === 0 || group.subjects?.includes('Any')) continue;
      const matched = (group.subjects || []).filter((s: string) => passedMap.has(s)).length;
      if (matched < group.count) return false;
    }
  }

  if (rule.minGrades) {
    for (const [subj, minG] of Object.entries(rule.minGrades)) {
      if (!meetsGrade(passedMap.get(subj), minG as ALGrade)) return false;
    }
  }

  if (rule.olRequirements && olGrades) {
    if (rule.olRequirements.english && olGrades.english) {
      if (!meetsGrade(olGrades.english, rule.olRequirements.english)) return false;
    }
    if (rule.olRequirements.maths && olGrades.maths) {
      if (!meetsGrade(olGrades.maths, rule.olRequirements.maths)) return false;
    }
    if (rule.olRequirements.science && olGrades.science) {
      if (!meetsGrade(olGrades.science, rule.olRequirements.science)) return false;
    }
  }

  return true;
}

function matchesAnyRule(
  rules: any[] | undefined,
  passedMap: Map<string, ALGrade>,
  olGrades?: StudentInput['olGrades']
): boolean {
  if (!rules || rules.length === 0) return true;
  return rules.some((rule) => checkRule(rule, passedMap, olGrades));
}

const zScoreByUniCode = new Map<string, any>();
for (const rec of zScoreCutoffsRaw as any[]) {
  if (rec.uniCode) {
    zScoreByUniCode.set(rec.uniCode, rec);
  }
}

const YEARS_DESC = ['2025', '2024', '2023', '2022'];
const YEARS_ASC = ['2022', '2023', '2024', '2025'];

const CATEGORY_DEMAND_ORDER: Record<string, number> = {
  'Medicine & Healthcare': 1,
  'Engineering': 2,
  'IT & Computing': 3,
  'Architecture & Design': 4,
  'Physical & Applied Sciences': 5,
  'Biological & Agricultural Sciences': 6,
  'Technology (ET / BST)': 7,
  'Management & Commerce': 8,
  'Law & Humanities': 9,
  'Design, Arts & Sports': 10,
  'Arts & Humanities': 11,
  'Interdisciplinary & Other': 12,
};

function computeConsistencyAndTrend(
  history: Record<string, number | 'NQC' | null>,
  studentZ: number
): { yearsCleared: number; totalValidYears: number; trend: CutoffTrend } {
  const numericPoints: number[] = [];
  let yearsCleared = 0;

  for (const yr of YEARS_ASC) {
    const val = history[yr];
    if (typeof val === 'number') {
      numericPoints.push(val);
      if (studentZ >= val) yearsCleared++;
    }
  }

  let trend: CutoffTrend = null;
  if (numericPoints.length >= 2) {
    const diff = numericPoints[numericPoints.length - 1] - numericPoints[0];
    if (diff > 0.03) trend = 'RISING';
    else if (diff < -0.03) trend = 'FALLING';
    else trend = 'STABLE';
  }

  return {
    yearsCleared,
    totalValidYears: numericPoints.length,
    trend,
  };
}

export function findPathways(input: StudentInput): MatchResults {
  const passedMap = new Map<string, ALGrade>();
  let cOrAboveCount = 0;

  for (const s of input.subjects) {
    if (s.subject && GRADE_RANK[s.grade] >= GRADE_RANK.S) {
      passedMap.set(s.subject, s.grade);
      if (GRADE_RANK[s.grade] >= GRADE_RANK.C) cOrAboveCount++;
    }
  }

  const passedCount = passedMap.size;
  const guardrailWarnings: GuardrailWarning[] = [];

  // 1. 3-Attempt Guardrail (UGC Section 1.7)
  const isIneligibleForUgc = (input.attemptNumber ?? 1) >= 4;
  if (isIneligibleForUgc) {
    guardrailWarnings.push({
      type: 'error',
      title: 'Ineligible for UGC State Universities (Over 3 Attempts)',
      message:
        'UGC allows a maximum of 3 A/L attempts for State University admission (Section 1.7). Focus on Section B pathways below (OUSL, External BIT, Law College, KDU Day Scholar, SLIATE, UNIVOTEC).',
    });
  }

  // 2. Common General Test (<30) Guardrail (UGC Section 1.2)
  if (input.commonGeneralTest !== undefined && input.commonGeneralTest < 30) {
    guardrailWarnings.push({
      type: 'warning',
      title: `Common General Test Below 30% (${input.commonGeneralTest}%)`,
      message:
        'You need at least 30% in the Common General Paper to register for UGC State Universities, KDU Cadet, or IFSLS Govt Loans. You can still apply on your Z-score, but you must re-sit and pass the Common General Paper within your 3 allowed attempts.',
    });
  }

  // 3. Extra-Curricular / Sports Special Intake Notice (Section 6.2)
  const stretchMargin = input.hasExtracurricular ? 0.2 : 0.15;
  if (input.hasExtracurricular && !isIneligibleForUgc) {
    guardrailWarnings.push({
      type: 'info',
      title: 'Extra-Curricular & Sports Special Intake Active (±0.2000)',
      message:
        'Courses within 0.2000 Z-score of the district cutoff are flagged for the 0.5% UGC Special Provision (Section 6.2). Submit Annex-II with certified national/international certificates.',
    });
  }

  const standardMatches: MatchedUGCCourse[] = [];
  const aptitudeCourses: MatchedUGCCourse[] = [];

  if (passedCount >= 3 && !isIneligibleForUgc) {
    for (const course of ugcCoursesRaw as any[]) {
      // Stream check (COMMON matches any course whose exact subjectRules are satisfied)
      const hasSpecificRules = (course.subjectRules || []).some(
        (r: any) =>
          (Array.isArray(r.requiredAll) && r.requiredAll.length > 0) ||
          (r.requiredAny && r.requiredAny.count > 0)
      );
      const streamOk =
        course.streams.includes(input.stream) ||
        course.streams.includes('COMMON') ||
        (input.stream === 'COMMON' && hasSpecificRules);
      if (!streamOk) continue;

      // Exact subject combination check
      if (!matchesAnyRule(course.subjectRules, passedMap, input.olGrades)) {
        continue;
      }

      // Enforce Medicine (001) & Law (025) 2 'C' + 1 'S' rule
      if ((course.courseCode === '001' || course.courseCode === '025') && cOrAboveCount < 2) {
        continue;
      }

      // 4-year district cutoff history
      const zRec = zScoreByUniCode.get(course.uniCode);
      const history: Record<string, number | 'NQC' | null> = {};
      let latestCutoff: number | null = null;
      let latestYear: string | null = null;

      if (zRec?.cutoffs) {
        for (const yr of YEARS_DESC) {
          const val = zRec.cutoffs[yr]?.[input.district] ?? null;
          history[yr] = val;
          if (latestCutoff === null && typeof val === 'number') {
            latestCutoff = val;
            latestYear = yr;
          }
        }
      }

      const zDiff =
        latestCutoff !== null
          ? Number((input.zScore - latestCutoff).toFixed(4))
          : null;

      const { yearsCleared, totalValidYears, trend } = computeConsistencyAndTrend(
        history,
        input.zScore
      );

      const mediums: string[] = course.mediums || ['English'];
      const mediumMismatch =
        Boolean(input.preferredMedium && input.preferredMedium !== 'ANY') &&
        !mediums.includes(input.preferredMedium as string);

      const specialIntakeEligible =
        Boolean(input.hasExtracurricular) &&
        zDiff !== null &&
        zDiff < 0 &&
        zDiff >= -0.2;

      const baseCourse = {
        uniCode: course.uniCode,
        courseCode: course.courseCode,
        name: course.name,
        university: course.university,
        category: course.category,
        requiresAptitudeTest: Boolean(course.requiresAptitudeTest),
        handbookPage: course.handbookPage,
        latestCutoff,
        latestYear,
        history,
        zDiff,
        yearsCleared,
        totalValidYears,
        trend,
        specialIntakeEligible,
        durationYears: course.durationYears || 4,
        proposedIntake: course.proposedIntake ?? null,
        mediums,
        mediumMismatch,
        specializations: course.specializations || [],
        olRequirements: course.olRequirements ?? null,
        physicalRequirement: course.physicalRequirement ?? null,
        minGradeSummary: course.minGradeSummary ?? null,
      };

      if (course.requiresAptitudeTest) {
        aptitudeCourses.push({ ...baseCourse, status: 'APTITUDE' });
        continue;
      }

      if (latestCutoff !== null) {
        if (input.zScore >= latestCutoff) {
          standardMatches.push({ ...baseCourse, status: 'SAFE' });
        } else if (input.zScore >= latestCutoff - stretchMargin) {
          standardMatches.push({ ...baseCourse, status: 'STRETCH' });
        }
      }
    }
  }

  // Group standard UGC matches by category
  const grouped: Record<string, MatchedUGCCourse[]> = {};
  for (const m of standardMatches) {
    if (!grouped[m.category]) grouped[m.category] = [];
    grouped[m.category].push(m);
  }

  // Sort categories by demand
  const sortedCategories = Object.keys(grouped).sort((a, b) => {
    const rankA = CATEGORY_DEMAND_ORDER[a] ?? 99;
    const rankB = CATEGORY_DEMAND_ORDER[b] ?? 99;
    if (rankA !== rankB) return rankA - rankB;
    const maxA = Math.max(...grouped[a].map((c) => c.latestCutoff ?? -99));
    const maxB = Math.max(...grouped[b].map((c) => c.latestCutoff ?? -99));
    return maxB - maxA;
  });

  const ugcByCategory: Record<string, MatchedUGCCourse[]> = {};
  for (const cat of sortedCategories) {
    ugcByCategory[cat] = grouped[cat].sort((a, b) => {
      if (a.status !== b.status) return a.status === 'SAFE' ? -1 : 1;
      return (b.latestCutoff ?? -99) - (a.latestCutoff ?? -99);
    });
  }

const SECTION_B_GRADE_RANK: Record<string, number> = {
  A: 4,
  B: 3,
  C: 2,
  S: 1,
  W: 0,
  F: 0,
};

function matchesSectionBEligibility(program: SectionBPathway, input: StudentInput): boolean {
  // 1. Stream check
  if (
    Array.isArray(program.eligibleStreams) &&
    program.eligibleStreams.length > 0 &&
    !program.eligibleStreams.includes(input.stream)
  ) {
    return false;
  }

  // 2. Minimum A/L passes check (S or above)
  const subjectRanks = input.subjects.map((s) => ({
    name: s.subject.trim().toLowerCase(),
    rank: SECTION_B_GRADE_RANK[String(s.grade).toUpperCase()] ?? 0,
  }));
  const passCount = subjectRanks.filter((s) => s.rank >= SECTION_B_GRADE_RANK.S).length;
  if (passCount < (program.minALPasses ?? 3)) {
    return false;
  }

  // 3. Grade-pattern check (e.g. Sri Lanka Law College requires 2 'C' + 1 'S')
  if (program.minGradePattern === '2C_1S') {
    const cOrAbove = subjectRanks.filter((s) => s.rank >= SECTION_B_GRADE_RANK.C).length;
    if (cOrAbove < 2 || passCount < 3) return false;
  } else if (program.minGradePattern === '3C') {
    const cOrAbove = subjectRanks.filter((s) => s.rank >= SECTION_B_GRADE_RANK.C).length;
    if (cOrAbove < 3) return false;
  }

  // 4. Common General Test (CGT) check — only filter if student entered a score
  const cgt = input.commonGeneralTest;
  if (
    typeof program.minCgtMarks === 'number' &&
    typeof cgt === 'number' &&
    !Number.isNaN(cgt) &&
    cgt < program.minCgtMarks
  ) {
    return false;
  }

  // 5. Subject-specific rules (requiredAll, minGrades like Biology 'C' / Chemistry 'C', and O/L grades)
  if (Array.isArray(program.subjectRules) && program.subjectRules.length > 0) {
    const satisfiesAnyRule = program.subjectRules.some((rule: any) => {
      if (Array.isArray(rule.requiredAll)) {
        const hasAll = rule.requiredAll.every((reqSubj: string) =>
          subjectRanks.some(
            (s) => s.name === reqSubj.trim().toLowerCase() && s.rank >= SECTION_B_GRADE_RANK.S
          )
        );
        if (!hasAll) return false;
      }

      if (rule.minGrades && typeof rule.minGrades === 'object') {
        const meetsGrades = Object.entries(rule.minGrades).every(([reqSubj, reqGrade]) => {
          const minRank = SECTION_B_GRADE_RANK[String(reqGrade).toUpperCase()] ?? 1;
          return subjectRanks.some(
            (s) => s.name === reqSubj.trim().toLowerCase() && s.rank >= minRank
          );
        });
        if (!meetsGrades) return false;
      }

      // Check O/L requirements only if the student turned ON O/L grades
      const ol = input.olGrades as Record<string, string | undefined> | undefined;
      if (rule.olRequirements && ol) {
        const meetsOl = Object.entries(rule.olRequirements).every(([key, reqGrade]) => {
          const studentOlGrade = ol[key];
          if (!studentOlGrade) return true;
          const studentRank = SECTION_B_GRADE_RANK[String(studentOlGrade).toUpperCase()] ?? 0;
          const minRank = SECTION_B_GRADE_RANK[String(reqGrade).toUpperCase()] ?? 1;
          return studentRank >= minRank;
        });
        if (!meetsOl) return false;
      }

      return true;
    });

    if (!satisfiesAnyRule) return false;
  }

  return true;
}

  // Filter Section B pathways
  const sectionBMatches = (sectionBRaw as SectionBPathway[]).filter((prog) =>
    matchesSectionBEligibility(prog, input)
  );

  const safeCount = standardMatches.filter((m) => m.status === 'SAFE').length;
  const stretchCount = standardMatches.filter((m) => m.status === 'STRETCH').length;
  const isHighScoreMode = !isIneligibleForUgc && safeCount >= 4;

  return {
    isHighScoreMode,
    isIneligibleForUgc,
    guardrailWarnings,
    safeCount,
    stretchCount,
    aptitudeCount: aptitudeCourses.length,
    ugcByCategory,
    aptitudeCourses,
    sectionBMatches,
    passedCount,
  };
}

/**
 * Uni-Code Preference "Sanity Checker" (UGC Boat / Vacancy Strategy)
 */
export interface SanityTip {
  level: 'warning' | 'info' | 'success';
  title: string;
  message: string;
}

export function analyzeUniCodePreferences(
  selected: MatchedUGCCourse[]
): SanityTip[] {
  const tips: SanityTip[] = [];
  if (selected.length === 0) return tips;

  // 1. Too few choices warning
  if (selected.length < 8) {
    tips.push({
      level: 'info',
      title: `Only ${selected.length} Uni-Codes listed (Max 125 allowed)`,
      message:
        'UGC strongly advises listing as many eligible Uni-Codes as possible. You will NEVER be selected for a course you did not list, even if your Z-score clears its cutoff.',
    });
  }

  // 2. Order Inversion Check (Lower-cutoff choice placed ABOVE a higher-cutoff choice in the same field)
  for (let i = 0; i < selected.length - 1; i++) {
    const higherPref = selected[i];
    const lowerPref = selected[i + 1];
    if (
      higherPref.category === lowerPref.category &&
      higherPref.latestCutoff !== null &&
      lowerPref.latestCutoff !== null &&
      lowerPref.latestCutoff - higherPref.latestCutoff > 0.12
    ) {
      tips.push({
        level: 'warning',
        title: `Preference Order Check (#${i + 1} vs #${i + 2})`,
        message: `You placed ${higherPref.uniCode} (${higherPref.name.en}, cutoff ${higherPref.latestCutoff.toFixed(4)}) ABOVE ${lowerPref.uniCode} (${lowerPref.name.en}, cutoff ${lowerPref.latestCutoff.toFixed(4)}). If you qualify for #${i + 1}, UGC will stop there and never consider #${i + 2}. Make sure #${i + 1} is genuinely your higher choice.`,
      });
      break; // Show the most prominent inversion to keep UI clean
    }
  }

  // 3. Mandatory O/L Certificate Check
  const olCourses = selected.filter((c) => c.olRequirements);
  if (olCourses.length > 0) {
    tips.push({
      level: 'warning',
      title: `Certified O/L Copy Required (${olCourses.length} course${olCourses.length > 1 ? 's' : ''})`,
      message: `Include a Principal/JP-certified copy of your O/L certificate with your printed UGC application for: ${olCourses.map((c) => c.uniCode).join(', ')}. Missing it causes automatic rejection.`,
    });
  }

  // 4. Aptitude Test Reminder
  const aptCourses = selected.filter((c) => c.requiresAptitudeTest);
  if (aptCourses.length > 0) {
    tips.push({
      level: 'info',
      title: `Separate Aptitude Test Application Needed (${aptCourses.length})`,
      message: `Watch university press notices and apply directly for the aptitude/practical test for: ${aptCourses.map((c) => c.uniCode).join(', ')}.`,
    });
  }

  // 5. Boat / Vacancy Registration Rule
  tips.push({
    level: 'success',
    title: 'Vacancy ("Boat") Strategy Reminder',
    message:
      'If you get selected for a lower preference and want to get upgraded to a higher preference during vacancy filling, you MUST register online for the first offer (Rs. 50) first.',
  });

  return tips;
}

/**
 * Generates a clean WhatsApp-ready summary for parents, siblings, or teachers
 */
export function buildWhatsAppSummary(
  input: StudentInput,
  results: MatchResults,
  selectedCourses: MatchedUGCCourse[]
): string {
  const subjText = input.subjects
    .map((s) => `${s.subject} (${s.grade})`)
    .join(', ');

  const lines: string[] = [
    `🎓 *A/L Pathway Finder Summary*`,
    `📍 District: *${input.district}* | Z-Score: *${input.zScore.toFixed(4)}*`,
    `📚 Subjects: ${subjText}`,
    ``,
    `✅ *UGC Matches:* ${results.safeCount} Safe · ${results.stretchCount} Stretch · ${results.aptitudeCount} Aptitude`,
  ];

  if (selectedCourses.length > 0) {
    lines.push(``, `📋 *My Saved Uni-Code Preference List (${selectedCourses.length}):*`);
    selectedCourses.forEach((c, idx) => {
      lines.push(
        `${idx + 1}. *${c.uniCode}* — ${c.name.en} (${c.university.en})`
      );
    });
  } else {
    const topCategories = Object.entries(results.ugcByCategory).slice(0, 3);
    if (topCategories.length > 0) {
      lines.push(``, `🏛️ *Top Eligible UGC Options:*`);
      for (const [cat, courses] of topCategories) {
        const top2 = courses
          .slice(0, 2)
          .map((c) => `${c.uniCode} ${c.name.en} (${c.university.en})`)
          .join(' | ');
        lines.push(`• *${cat}:* ${top2}`);
      }
    }
  }

  if (results.sectionBMatches.length > 0 && !results.isHighScoreMode) {
    lines.push(``, `🧭 *Top Alternative Pathways:*`);
    results.sectionBMatches.slice(0, 4).forEach((p) => {
      lines.push(`• ${p.programName.en} — ${p.institution.en}`);
    });
  }

  lines.push(``, `_Generated with A/L Pathway Finder (2022–2025 UGC Data)_`);
  return lines.join('\n');
}
