import { District } from '@/types';

// Official 16 Educationally Disadvantaged Districts (UGC Handbook Section 1.1)
export const EDD_DISTRICTS: ReadonlySet<District> = new Set<District>([
  'NUWARA ELIYA',
  'HAMBANTOTA',
  'JAFFNA',
  'KILINOCHCHI',
  'MANNAR',
  'MULLAITIVU',
  'VAVUNIYA',
  'TRINCOMALEE',
  'BATTICALOA',
  'AMPARA',
  'PUTTALAM',
  'ANURADHAPURA',
  'POLONNARUWA',
  'BADULLA',
  'MONARAGALA',
  'RATNAPURA',
]);

// DCS Census 2012 District Populations (basis for UGC population ratio weights)
const DISTRICT_POPULATION: Record<District, number> = {
  COLOMBO: 2324349,
  GAMPAHA: 2304833,
  KALUTARA: 1221948,
  KANDY: 1375382,
  MATALE: 484531,
  'NUWARA ELIYA': 711644,
  GALLE: 1063334,
  MATARA: 814048,
  HAMBANTOTA: 599903,
  JAFFNA: 583882,
  KILINOCHCHI: 113510,
  MANNAR: 99570,
  VAVUNIYA: 172115,
  MULLAITIVU: 92238,
  BATTICALOA: 526567,
  AMPARA: 649402,
  TRINCOMALEE: 379541,
  KURUNEGALA: 1618465,
  PUTTALAM: 762396,
  ANURADHAPURA: 860575,
  POLONNARUWA: 406088,
  BADULLA: 815405,
  MONARAGALA: 451058,
  RATNAPURA: 1088007,
  KEGALLE: 840648,
};

const TOTAL_POPULATION = Object.values(DISTRICT_POPULATION).reduce(
  (sum, n) => sum + n,
  0
);

const TOTAL_EDD_POPULATION = Array.from(EDD_DISTRICTS).reduce(
  (sum, d) => sum + (DISTRICT_POPULATION[d] ?? 0),
  0
);

// Standard Arts courses selected on 100% All-Island Merit (UGC Handbook Section 1.1)
const ALL_ISLAND_MERIT_COURSE_CODES = new Set([
  '019', // Arts
  '020', // Arts (SP)
  '021', // Arts (SAB)
  '041', // Communication Studies / Arts variants
]);

export interface QuotaBreakdownResult {
  intake: number;
  isAllIslandMeritOnly: boolean;
  meritSeats: number;
  districtPoolSeats: number;
  eddPoolSeats: number;
  selectedDistrict?: {
    district: District;
    isEdd: boolean;
    districtQuotaSeats: number;
    eddQuotaSeats: number;
    totalReservedForDistrict: number;
  };
}

export function calculateQuotaBreakdown(
  proposedIntake: number | null | undefined,
  courseCode: string,
  category: string,
  district?: District
): QuotaBreakdownResult | null {
  if (!proposedIntake || proposedIntake <= 0) return null;

  const isAllIslandMeritOnly =
    ALL_ISLAND_MERIT_COURSE_CODES.has(courseCode) ||
    category === 'Arts & Humanities';

  if (isAllIslandMeritOnly) {
    return {
      intake: proposedIntake,
      isAllIslandMeritOnly: true,
      meritSeats: proposedIntake,
      districtPoolSeats: 0,
      eddPoolSeats: 0,
      selectedDistrict: district
        ? {
            district,
            isEdd: EDD_DISTRICTS.has(district),
            districtQuotaSeats: 0,
            eddQuotaSeats: 0,
            totalReservedForDistrict: 0,
          }
        : undefined,
    };
  }

  const meritSeats = Math.round(proposedIntake * 0.4);
  const districtPoolSeats = Math.round(proposedIntake * 0.55);
  const eddPoolSeats = Math.max(0, proposedIntake - meritSeats - districtPoolSeats);

  let selectedDistrict: QuotaBreakdownResult['selectedDistrict'];

  if (district && DISTRICT_POPULATION[district]) {
    const isEdd = EDD_DISTRICTS.has(district);
    const pop = DISTRICT_POPULATION[district];
    const districtQuotaSeats = Math.round(
      districtPoolSeats * (pop / TOTAL_POPULATION)
    );
    const eddQuotaSeats = isEdd
      ? Math.round(eddPoolSeats * (pop / TOTAL_EDD_POPULATION))
      : 0;

    selectedDistrict = {
      district,
      isEdd,
      districtQuotaSeats,
      eddQuotaSeats,
      totalReservedForDistrict: districtQuotaSeats + eddQuotaSeats,
    };
  }

  return {
    intake: proposedIntake,
    isAllIslandMeritOnly: false,
    meritSeats,
    districtPoolSeats,
    eddPoolSeats,
    selectedDistrict,
  };
}
