import ugcCoursesRaw from '@/data/ugcCourses.json';
import zScoreCutoffsRaw from '@/data/zScoreCutoffs.json';
import sectionBRaw from '@/data/sectionB.json';
import { StudentInput } from '@/engine/matcher';

export interface MissedByOneItem {
  id: string;
  source: 'UGC' | 'SECTION_B';
  code?: string;
  title: string;
  institution: string;
  subjectToRecheck: string;
  currentGrade: string;
  requiredGrade: string;
  ruleQuote: string;
  latestCutoff?: number | null;
}

export interface ReScrutinyReport {
  items: MissedByOneItem[];
  recommendedSubjects: string[];
  failedOneSubject: { subject: string; grade: string } | null;
  cgtBelowMin: number | null;
  estimatedFeeRs: number;
}

const GRADE_ORDER = ['W', 'F', 'S', 'C', 'B', 'A'] as const;
const GRADE_RANK: Record<string, number> = {
  W: 0,
  F: 0,
  S: 1,
  C: 2,
  B: 3,
  A: 4,
};

const FEE_PER_SUBJECT_RS = 250; // Last published DoE tariff (Rs. 250/subject)

const zScoreByUniCode = new Map<string, any>();
for (const rec of zScoreCutoffsRaw as any[]) {
  if (rec.uniCode) zScoreByUniCode.set(rec.uniCode, rec);
}

function getLatestCutoff(uniCode: string, district: string): number | null {
  const rec = zScoreByUniCode.get(uniCode);
  if (!rec?.cutoffs) return null;
  for (const yr of ['2025', '2024', '2023', '2022']) {
    const val = rec.cutoffs[yr]?.[district];
    if (typeof val === 'number') return val;
  }
  return null;
}

function normalizeSubjects(input: StudentInput): { name: string; grade: string; rank: number }[] {
  return (input.subjects || []).map((s: any) => {
    const name = String(s.subject ?? s.name ?? '').trim();
    const grade = String(s.grade ?? 'S').trim().toUpperCase();
    return { name, grade, rank: GRADE_RANK[grade] ?? 0 };
  });
}

export function analyzeMissedByOneGrade(input: StudentInput): ReScrutinyReport {
  const subjects = normalizeSubjects(input);
  const items: MissedByOneItem[] = [];
  const recommendedSet = new Set<string>();

  // 1. Check Common General Test < 30%
  const rawCgt = (input as any).commonGeneralTest ?? (input as any).cgtScore;
  const cgtBelowMin =
    typeof rawCgt === 'number' && !Number.isNaN(rawCgt) && rawCgt > 0 && rawCgt < 30
      ? rawCgt
      : null;
  if (cgtBelowMin !== null) {
    recommendedSet.add('Common General Test (Subject 12)');
  }

  // 2. Check if student passed 2 subjects and failed exactly 1 (W/F -> S)
  const failed = subjects.filter((s) => s.rank === 0);
  const passed = subjects.filter((s) => s.rank >= 1);
  let failedOneSubject: { subject: string; grade: string } | null = null;
  if (failed.length === 1 && passed.length === 2) {
    failedOneSubject = { subject: failed[0].name, grade: failed[0].grade };
    recommendedSet.add(failed[0].name);
  }

  // Only check degree-level 1-grade gaps if the student passed all 3 A/L subjects
  if (passed.length >= 3) {
    const cOrAboveCount = subjects.filter((s) => s.rank >= GRADE_RANK.C).length;
    const sOnlySubjects = subjects.filter((s) => s.rank === GRADE_RANK.S);

    // 3. Scan UGC Courses (deduplicated by courseCode so Medicine doesn't repeat 12 times)
    const seenCourseCodes = new Set<string>();

    for (const c of ugcCoursesRaw as any[]) {
      if (seenCourseCodes.has(c.courseCode)) continue;

      // Stream check
      if (
        Array.isArray(c.streams) &&
        c.streams.length > 0 &&
        !c.streams.includes(input.stream) &&
        !c.streams.includes('COMMON')
      ) {
        continue;
      }

      // Check Z-score proximity (only show if within 0.25 of cutoff or no numeric cutoff)
      const cutoff = getLatestCutoff(c.uniCode, input.district);
      if (cutoff !== null && input.zScore < cutoff - 0.25) {
        continue;
      }

      // 3a. 2C + 1S rule (Medicine 001, Law 025)
      if (c.minGradeSummary && cOrAboveCount === 1 && sOnlySubjects.length >= 1) {
        const hasRequiredSubjects =
          !Array.isArray(c.subjectRules) ||
          c.subjectRules.some((r: any) => {
            if (!Array.isArray(r.requiredAll)) return true;
            return r.requiredAll.every((req: string) =>
              subjects.some((s) => s.name.toLowerCase() === req.toLowerCase())
            );
          });

        if (hasRequiredSubjects) {
          seenCourseCodes.add(c.courseCode);
          const pickSubj = sOnlySubjects[0].name;
          recommendedSet.add(pickSubj);
          items.push({
            id: `ugc-2c1s-${c.courseCode}`,
            source: 'UGC',
            code: c.courseCode,
            title: c.name?.en ?? c.courseCode,
            institution: 'UGC State Universities',
            subjectToRecheck: sOnlySubjects.map((s) => s.name).join(' or '),
            currentGrade: 'S',
            requiredGrade: 'C',
            ruleQuote: c.minGradeSummary,
            latestCutoff: cutoff,
          });
          continue;
        }
      }

      // 3b. Subject-specific minGrades rule (e.g. Pharmacy requires Chemistry 'C')
      if (Array.isArray(c.subjectRules)) {
        for (const rule of c.subjectRules) {
          if (!rule.minGrades || typeof rule.minGrades !== 'object') continue;

          // Ensure requiredAll subjects are present
          if (Array.isArray(rule.requiredAll)) {
            const hasAll = rule.requiredAll.every((req: string) =>
              subjects.some((s) => s.name.toLowerCase() === req.toLowerCase())
            );
            if (!hasAll) continue;
          }

          const gaps: { subj: string; cur: string; req: string }[] = [];
          let unfixable = false;

          for (const [reqSubj, reqGradeRaw] of Object.entries(rule.minGrades)) {
            const reqGrade = String(reqGradeRaw).toUpperCase();
            const reqRank = GRADE_RANK[reqGrade] ?? 1;
            const match = subjects.find(
              (s) => s.name.toLowerCase() === reqSubj.toLowerCase()
            );
            if (!match) {
              unfixable = true;
              break;
            }
            if (match.rank < reqRank) {
              if (reqRank - match.rank === 1) {
                gaps.push({ subj: match.name, cur: match.grade, req: reqGrade });
              } else {
                unfixable = true;
                break;
              }
            }
          }

          if (!unfixable && gaps.length === 1) {
            seenCourseCodes.add(c.courseCode);
            recommendedSet.add(gaps[0].subj);
            items.push({
              id: `ugc-min-${c.courseCode}`,
              source: 'UGC',
              code: c.courseCode,
              title: c.name?.en ?? c.courseCode,
              institution: 'UGC State Universities',
              subjectToRecheck: gaps[0].subj,
              currentGrade: gaps[0].cur,
              requiredGrade: gaps[0].req,
              ruleQuote: `Requires at least a '${gaps[0].req}' pass in A/L ${gaps[0].subj}.`,
              latestCutoff: cutoff,
            });
            break;
          }
        }
      }
    }

    // 4. Scan Section B Pathways (MOH Dental Tech, EEG, PHI, Sri Lanka Law College)
    for (const prog of sectionBRaw as any[]) {
      if (
        Array.isArray(prog.eligibleStreams) &&
        prog.eligibleStreams.length > 0 &&
        !prog.eligibleStreams.includes(input.stream)
      ) {
        continue;
      }

      // 4a. 2C + 1S pattern (Sri Lanka Law College)
      if (prog.minGradePattern === '2C_1S' && cOrAboveCount === 1 && sOnlySubjects.length >= 1) {
        recommendedSet.add(sOnlySubjects[0].name);
        items.push({
          id: `secb-2c1s-${prog.id}`,
          source: 'SECTION_B',
          title: prog.programName?.en ?? prog.id,
          institution: prog.institution?.en ?? 'Alternative Pathway',
          subjectToRecheck: sOnlySubjects.map((s) => s.name).join(' or '),
          currentGrade: 'S',
          requiredGrade: 'C',
          ruleQuote: 'Requires at least 2 "C" grades and 1 "S" grade at G.C.E. A/L.',
        });
        continue;
      }

      // 4b. Subject-specific minGrades (Biology 'C' / Chemistry 'C')
      if (Array.isArray(prog.subjectRules)) {
        for (const rule of prog.subjectRules) {
          if (!rule.minGrades) continue;
          const gaps: { subj: string; cur: string; req: string }[] = [];
          let unfixable = false;

          for (const [reqSubj, reqGradeRaw] of Object.entries(rule.minGrades)) {
            const reqGrade = String(reqGradeRaw).toUpperCase();
            const reqRank = GRADE_RANK[reqGrade] ?? 1;
            const match = subjects.find(
              (s) => s.name.toLowerCase() === reqSubj.toLowerCase()
            );
            if (!match) {
              unfixable = true;
              break;
            }
            if (match.rank < reqRank) {
              if (reqRank - match.rank === 1) {
                gaps.push({ subj: match.name, cur: match.grade, req: reqGrade });
              } else {
                unfixable = true;
                break;
              }
            }
          }

          if (!unfixable && gaps.length === 1) {
            recommendedSet.add(gaps[0].subj);
            items.push({
              id: `secb-min-${prog.id}`,
              source: 'SECTION_B',
              title: prog.programName?.en ?? prog.id,
              institution: prog.institution?.en ?? 'Ministry of Health',
              subjectToRecheck: gaps[0].subj,
              currentGrade: gaps[0].cur,
              requiredGrade: gaps[0].req,
              ruleQuote: `Gazette rule: requires a Credit ('${gaps[0].req}') pass in A/L ${gaps[0].subj}.`,
            });
            break;
          }
        }
      }
    }
  }

  const recommendedSubjects = Array.from(recommendedSet);
  const estimatedFeeRs = recommendedSubjects.length * FEE_PER_SUBJECT_RS;

  return {
    items,
    recommendedSubjects,
    failedOneSubject,
    cgtBelowMin,
    estimatedFeeRs,
  };
}
