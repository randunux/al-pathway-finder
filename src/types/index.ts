export type Language = 'en' | 'si' | 'ta';

export type ALGrade = 'A' | 'B' | 'C' | 'S' | 'F';

export type ALStream =
  | 'PHYSICAL_SCIENCE'
  | 'BIOLOGICAL_SCIENCE'
  | 'COMMERCE'
  | 'ARTS'
  | 'ENGINEERING_TECH'
  | 'BIOSYSTEMS_TECH'
  | 'COMMON';

export type StudyMedium = 'ANY' | 'English' | 'Sinhala' | 'Tamil';

export type District =
  | 'COLOMBO' | 'GAMPAHA' | 'KALUTARA' | 'MATALE' | 'KANDY'
  | 'NUWARA ELIYA' | 'GALLE' | 'MATARA' | 'HAMBANTOTA' | 'JAFFNA'
  | 'KILINOCHCHI' | 'MANNAR' | 'MULLAITIVU' | 'VAVUNIYA' | 'TRINCOMALEE'
  | 'BATTICALOA' | 'AMPARA' | 'PUTTALAM' | 'KURUNEGALA' | 'ANURADHAPURA'
  | 'POLONNARUWA' | 'BADULLA' | 'MONARAGALA' | 'KEGALLE' | 'RATNAPURA';

export type FundingType =
  | 'FREE'
  | 'FREE_WITH_STIPEND'
  | 'FREE_WITH_BOND'
  | 'GOVT_INTEREST_FREE_LOAN'
  | 'FEE_PAYING';

export interface LocalizedText {
  en: string;
  si?: string;
  ta?: string;
}

export interface CostBreakdown {
  tuition: string;
  stipend: string;
  extraCosts: string;
}

export interface SectionBPathway {
  id: string;
  institution: LocalizedText;
  programName: LocalizedText;
  category: string;
  fundingType: FundingType;
  costBreakdown?: CostBreakdown;
  freeEducationWarning?: string;
  bondDetails?: LocalizedText;
  eligibleStreams: ALStream[];
  minALPasses: number;
  minGradePattern?: '2C_1S' | '3C';
  minCgtMarks?: number;
  subjectRules?: any[];
  extraConditions?: { en: string; si: string; ta: string }[];
  ageLimit?: number;
  description: LocalizedText;
  officialUrl: string;
  intakeWindow?: string;
}
