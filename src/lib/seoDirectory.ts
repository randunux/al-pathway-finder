import ugcCoursesRaw from '@/data/ugcCourses.json';
import zScoreCutoffsRaw from '@/data/zScoreCutoffs.json';
import {
  CareerBrief,
  CampusLocation,
  getCareerBrief,
  getUniversityLocation,
} from '@/data/careerBriefs';
import { DegreeCurriculum, getDegreeCurriculum } from '@/data/curriculumDetails';
import { DISTRICTS } from '@/data/subjects';

export interface StaticUniOffering {
  uniCode: string;
  university: string;
  universitySlug: string;
  city: string;
  province: string;
  durationYears: number;
  proposedIntake: number | null;
  mediums: string[];
  requiresAptitudeTest: boolean;
  olRequirements: Record<string, string> | null;
  physicalRequirement: string | null;
  minGradeSummary: string | null;
  cutoffs2025: Record<string, number | 'NQC' | null>;
  colomboHistory: Record<string, number | 'NQC' | null>;
  historyByDistrict: Record<string, Record<string, number | 'NQC' | null>>;
}

export interface StaticDegreeEntry {
  courseCode: string;
  name: string;
  category: string;
  durationYears: number;
  proposedIntake: number | null;
  brief: CareerBrief;
  curriculum: DegreeCurriculum;
  offerings: StaticUniOffering[];
}

export interface StaticUniversityEntry {
  slug: string;
  name: string;
  location: CampusLocation;
  courses: {
    uniCode: string;
    courseCode: string;
    name: string;
    category: string;
    durationYears: number;
    proposedIntake: number | null;
    mediums: string[];
    requiresAptitudeTest: boolean;
  }[];
}

export function slugifyUniversity(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const zScoreByUniCode = new Map<string, any>();
for (const rec of zScoreCutoffsRaw as any[]) {
  if (rec.uniCode) zScoreByUniCode.set(rec.uniCode, rec);
}

function get2025Cutoffs(uniCode: string): Record<string, number | 'NQC' | null> {
  const rec = zScoreByUniCode.get(uniCode);
  const out: Record<string, number | 'NQC' | null> = {};
  for (const d of DISTRICTS) {
    out[d] = rec?.cutoffs?.['2025']?.[d] ?? rec?.cutoffs?.['2024']?.[d] ?? null;
  }
  return out;
}

function getDistrictHistory(
  uniCode: string,
  district = 'COLOMBO'
): Record<string, number | 'NQC' | null> {
  const rec = zScoreByUniCode.get(uniCode);
  const out: Record<string, number | 'NQC' | null> = {};
  for (const yr of ['2022', '2023', '2024', '2025']) {
    out[yr] = rec?.cutoffs?.[yr]?.[district] ?? null;
  }
  return out;
}

function getAllDistrictHistories(
  uniCode: string
): Record<string, Record<string, number | 'NQC' | null>> {
  const rec = zScoreByUniCode.get(uniCode);
  const out: Record<string, Record<string, number | 'NQC' | null>> = {};
  for (const d of DISTRICTS) {
    out[d] = {
      '2022': rec?.cutoffs?.['2022']?.[d] ?? null,
      '2023': rec?.cutoffs?.['2023']?.[d] ?? null,
      '2024': rec?.cutoffs?.['2024']?.[d] ?? null,
      '2025': rec?.cutoffs?.['2025']?.[d] ?? null,
    };
  }
  return out;
}

export function getAllStaticDegrees(): StaticDegreeEntry[] {
  const map = new Map<string, StaticDegreeEntry>();

  for (const c of ugcCoursesRaw as any[]) {
    const code = String(c.courseCode);
    const dur = c.durationYears || 4;
    const loc = getUniversityLocation(c.university.en);

    if (!map.has(code)) {
      map.set(code, {
        courseCode: code,
        name: c.name.en,
        category: c.category,
        durationYears: dur,
        proposedIntake: c.proposedIntake ?? null,
        brief: getCareerBrief(code, c.name.en, c.category),
        curriculum: getDegreeCurriculum(code, c.name.en, c.category, dur),
        offerings: [],
      });
    }

    map.get(code)!.offerings.push({
      uniCode: c.uniCode,
      university: c.university.en,
      universitySlug: slugifyUniversity(c.university.en),
      city: loc.city,
      province: loc.province,
      durationYears: dur,
      proposedIntake: c.proposedIntake ?? null,
      mediums: c.mediums || ['English'],
      requiresAptitudeTest: Boolean(c.requiresAptitudeTest),
      olRequirements: c.olRequirements ?? null,
      physicalRequirement: c.physicalRequirement ?? null,
      minGradeSummary: c.minGradeSummary ?? null,
      cutoffs2025: get2025Cutoffs(c.uniCode),
      colomboHistory: getDistrictHistory(c.uniCode, 'COLOMBO'),
      historyByDistrict: getAllDistrictHistories(c.uniCode),
    });
  }

  return Array.from(map.values()).sort((a, b) =>
    a.courseCode.localeCompare(b.courseCode, undefined, { numeric: true })
  );
}

export function getStaticDegreeByCode(code: string): StaticDegreeEntry | null {
  return getAllStaticDegrees().find((d) => d.courseCode === code) ?? null;
}

export function getAllStaticUniversities(): StaticUniversityEntry[] {
  const map = new Map<string, StaticUniversityEntry>();

  for (const c of ugcCoursesRaw as any[]) {
    const name = String(c.university.en);
    const slug = slugifyUniversity(name);
    if (!map.has(slug)) {
      map.set(slug, {
        slug,
        name,
        location: getUniversityLocation(name),
        courses: [],
      });
    }

    map.get(slug)!.courses.push({
      uniCode: c.uniCode,
      courseCode: String(c.courseCode),
      name: c.name.en,
      category: c.category,
      durationYears: c.durationYears || 4,
      proposedIntake: c.proposedIntake ?? null,
      mediums: c.mediums || ['English'],
      requiresAptitudeTest: Boolean(c.requiresAptitudeTest),
    });
  }

  return Array.from(map.values()).sort((a, b) => b.courses.length - a.courses.length);
}

export function getStaticUniversityBySlug(slug: string): StaticUniversityEntry | null {
  return getAllStaticUniversities().find((u) => u.slug === slug) ?? null;
}
