import ugcCoursesRaw from '@/data/ugcCourses.json';

function normalizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Single source of truth for official Sri Lankan UGC university & campus abbreviations.
 */
export const UNIVERSITY_SHORT_NAMES: Record<string, string> = {
  'university-of-colombo': 'UOC',
  'university-of-peradeniya': 'UOP',
  'university-of-sri-jayewardenepura': 'USJ',
  'university-of-kelaniya': 'UOK',
  'university-of-moratuwa': 'UOM',
  'university-of-jaffna': 'UOJ',
  'university-of-ruhuna': 'UOR',
  'eastern-university-sri-lanka': 'EUSL',
  'south-eastern-university-of-sri-lanka': 'SEUSL',
  'rajarata-university-of-sri-lanka': 'RUSL',
  'sabaragamuwa-university-of-sri-lanka': 'SUSL',
  'wayamba-university-of-sri-lanka': 'WUSL',
  'uva-wellassa-university-of-sri-lanka': 'UWU',
  'university-of-the-visual-and-performing-arts': 'UVPA',
  'gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka': 'GWUIM',
  'university-of-vavuniya-sri-lanka': 'UOV',
  'open-university-of-sri-lanka': 'OUSL',
  'university-of-colombo-school-of-computing': 'UCSC',
  'trincomalee-campus-eastern-university-sri-lanka': 'TRINCO',
  'swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka': 'SVIAS',
  'sripalee-campus-university-of-colombo': 'SPC',
};

export function getUniShortName(universityNameOrSlug: string): string {
  const slug = normalizeSlug(universityNameOrSlug);
  if (UNIVERSITY_SHORT_NAMES[slug]) return UNIVERSITY_SHORT_NAMES[slug];

  const upper = universityNameOrSlug.toUpperCase();
  if (upper.includes('SCHOOL OF COMPUTING') || upper.includes('UCSC')) return 'UCSC';
  if (upper.includes('SRIPALEE')) return 'SPC';
  if (upper.includes('TRINCOMALEE')) return 'TRINCO';
  if (upper.includes('VIPULANANDA') || upper.includes('SVIAS')) return 'SVIAS';
  if (upper.includes('COLOMBO')) return 'UOC';
  if (upper.includes('PERADENIYA')) return 'UOP';
  if (upper.includes('JAYEWARDENEPURA')) return 'USJ';
  if (upper.includes('KELANIYA')) return 'UOK';
  if (upper.includes('MORATUWA')) return 'UOM';
  if (upper.includes('JAFFNA')) return 'UOJ';
  if (upper.includes('RUHUNA')) return 'UOR';
  if (upper.includes('SOUTH EASTERN')) return 'SEUSL';
  if (upper.includes('EASTERN')) return 'EUSL';
  if (upper.includes('RAJARATA')) return 'RUSL';
  if (upper.includes('SABARAGAMUWA')) return 'SUSL';
  if (upper.includes('WAYAMBA')) return 'WUSL';
  if (upper.includes('UVA WELLASSA')) return 'UWU';
  if (upper.includes('VISUAL') && upper.includes('PERFORMING')) return 'UVPA';
  if (upper.includes('GAMPAHA WICKRAMARACHCHI')) return 'GWUIM';
  if (upper.includes('VAVUNIYA')) return 'UOV';
  if (upper.includes('OPEN UNIVERSITY')) return 'OUSL';

  return universityNameOrSlug.slice(0, 6).toUpperCase();
}

// Direct lookup table built from real UGC dataset (never guesses trailing letters)
const uniCodeLookup = new Map<string, { shortName: string; fullName: string }>();
for (const c of ugcCoursesRaw as any[]) {
  if (!c?.uniCode || !c?.university?.en) continue;
  const code = String(c.uniCode).toUpperCase();
  if (!uniCodeLookup.has(code)) {
    const fullName = String(c.university.en);
    uniCodeLookup.set(code, {
      shortName: getUniShortName(fullName),
      fullName,
    });
  }
}

export function getUniShortNameFromUniCode(uniCode: string): {
  shortName: string;
  fullName: string;
} {
  const key = String(uniCode).toUpperCase();
  return (
    uniCodeLookup.get(key) ?? {
      shortName: key,
      fullName: key,
    }
  );
}
