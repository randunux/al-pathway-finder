import { ALStream, District } from '@/types';
import { StudentInput } from '@/engine/matcher';

export type DtetField =
  | 'IT & Computing'
  | 'Construction & QS'
  | 'Electrical & Electronics'
  | 'Mechanical & Automobile'
  | 'Business & Accounting'
  | 'Hospitality & Design';

export interface DtetCourse {
  id: string;
  name: string;
  nvqLevel: 'NVQ 5 & 6' | 'NVQ 5' | 'NVQ 4';
  duration: string;
  field: DtetField;
  streams: ALStream[];
  entryNote: string;
  careerPath: string;
}

const ALL_STREAMS: ALStream[] = [
  'PHYSICAL_SCIENCE',
  'BIOLOGICAL_SCIENCE',
  'COMMERCE',
  'ARTS',
  'ENGINEERING_TECH',
  'BIOSYSTEMS_TECH',
  'COMMON',
];

// Official 9 Colleges of Technology (CoT) & 30 Technical Colleges mapped by District
export const DTET_COLLEGES_BY_DISTRICT: Record<District, string[]> = {
  COLOMBO: ['Colombo Technical College (Maradana)', 'Ratmalana Technical College', 'Homagama Technical College'],
  GAMPAHA: ['College of Technology — Gampaha', 'Waragoda Technical College'],
  KALUTARA: ['Kalutara Technical College'],
  KANDY: ['College of Technology — Kandy (Aruppola)', 'Hasalaka Technical College'],
  MATALE: ['Matale Technical College', 'Dambulla Technical College'],
  'NUWARA ELIYA': ['Nuwara Eliya Technical College'],
  GALLE: ['College of Technology — Galle'],
  MATARA: ['Matara Technical College'],
  HAMBANTOTA: ['Beliatta Technical College', 'Tissamaharama Technical College'],
  JAFFNA: ['College of Technology — Jaffna'],
  KILINOCHCHI: ['Kilinochchi Technical College'],
  MANNAR: ['Mannar Technical College'],
  VAVUNIYA: ['Vavuniya Technical College'],
  MULLAITIVU: ['Mullaitivu Technical College'],
  BATTICALOA: ['Batticaloa Technical College'],
  AMPARA: ['College of Technology — Ampara', 'Sammanthurai Technical College', 'Akkaraipattu Technical College'],
  TRINCOMALEE: ['Trincomalee Technical College'],
  KURUNEGALA: ['College of Technology — Kurunegala', 'Kuliyapitiya Technical College', 'Wariyapola Technical College'],
  PUTTALAM: ['Puttalam Technical College'],
  ANURADHAPURA: ['College of Technology — Anuradhapura', 'Medawachchiya Technical College'],
  POLONNARUWA: ['Polonnaruwa Technical College'],
  BADULLA: ['College of Technology — Badulla', 'Keppetipola Technical College'],
  MONARAGALA: ['Monaragala Technical College'],
  RATNAPURA: ['College of Technology — Ratnapura', 'Embilipitiya Technical College', 'Balangoda Technical College'],
  KEGALLE: ['Kegalle Technical College'],
};

export const DTET_COURSES: DtetCourse[] = [
  {
    id: 'dtet-ict-nvq5',
    name: 'National Diploma in Information & Communication Technology (ICT)',
    nvqLevel: 'NVQ 5 & 6',
    duration: '1.5 – 2 Years (Full-Time)',
    field: 'IT & Computing',
    streams: ALL_STREAMS,
    entryNote: 'A/L passes in any stream (or NVQ Level 4 ICT).',
    careerPath: 'Software / Web Developer, IT Support, Network Technician, or UNIVOTEC B.Tech.',
  },
  {
    id: 'dtet-networking',
    name: 'National Diploma in Computer Networking & Hardware Systems',
    nvqLevel: 'NVQ 5',
    duration: '1.5 Years (Full-Time)',
    field: 'IT & Computing',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMERCE', 'COMMON'],
    entryNote: 'A/L Maths / Tech / ICT passes or NVQ Level 4.',
    careerPath: 'Network Administrator, Systems Support, Telecom Technician.',
  },
  {
    id: 'dtet-qs',
    name: 'National Diploma in Quantity Surveying',
    nvqLevel: 'NVQ 5 & 6',
    duration: '2 Years (Full-Time)',
    field: 'Construction & QS',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'COMMERCE', 'COMMON'],
    entryNote: 'A/L Maths / Engineering Tech / Commerce passes or NVQ Level 4 Draughtsmanship.',
    careerPath: 'Assistant Quantity Surveyor, Estimator (high demand in Sri Lanka & Middle East).',
  },
  {
    id: 'dtet-construction',
    name: 'National Diploma in Construction Technology (Civil / Building)',
    nvqLevel: 'NVQ 5 & 6',
    duration: '2 Years (Full-Time)',
    field: 'Construction & QS',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'],
    entryNote: 'A/L Maths or Technology stream passes (or NVQ Level 4 Construction).',
    careerPath: 'Site Technical Officer (TO), Civil Supervisor, UNIVOTEC B.Tech pathway.',
  },
  {
    id: 'dtet-draughts',
    name: 'National Certificate in Engineering Draughtsmanship (AutoCAD / BIM)',
    nvqLevel: 'NVQ 4',
    duration: '1 Year (Full-Time)',
    field: 'Construction & QS',
    streams: ALL_STREAMS,
    entryNote: 'O/L passes (6 subjects incl. Maths & Science) — open even without 3 A/L passes.',
    careerPath: 'CAD / Architectural Draughtsperson, bridge to NVQ 5 Construction / QS.',
  },
  {
    id: 'dtet-mechatronics',
    name: 'National Diploma in Mechatronics & Industrial Automation',
    nvqLevel: 'NVQ 5 & 6',
    duration: '2 Years (Full-Time)',
    field: 'Electrical & Electronics',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'COMMON'],
    entryNote: 'A/L Maths / Physics / Engineering Tech passes or NVQ Level 4.',
    careerPath: 'PLC / Automation Technician, Factory Maintenance Lead, UNIVOTEC B.Tech.',
  },
  {
    id: 'dtet-electrical',
    name: 'National Diploma in Electrical & Electronic Technology',
    nvqLevel: 'NVQ 5 & 6',
    duration: '2 Years (Full-Time)',
    field: 'Electrical & Electronics',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'COMMON'],
    entryNote: 'A/L Maths / Engineering Tech passes or NVQ Level 4 Electrician/Electronics.',
    careerPath: 'Electrical Supervisor, Solar/Power Technician, Overseas Skilled Trade.',
  },
  {
    id: 'dtet-rac',
    name: 'National Diploma in Refrigeration & Air-Conditioning (HVAC)',
    nvqLevel: 'NVQ 5',
    duration: '1.5 Years (Full-Time)',
    field: 'Electrical & Electronics',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'],
    entryNote: 'A/L Tech / Science passes or NVQ Level 4 RAC Mechanic.',
    careerPath: 'HVAC Technician (strong demand in Hotels, Middle East, Europe & Australia).',
  },
  {
    id: 'dtet-auto',
    name: 'National Diploma in Automobile & Hybrid Vehicle Technology',
    nvqLevel: 'NVQ 5',
    duration: '1.5 – 2 Years (Full-Time)',
    field: 'Mechanical & Automobile',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'],
    entryNote: 'A/L Tech / Maths passes or NVQ Level 4 Automobile Mechanic.',
    careerPath: 'Hybrid/EV Diagnostic Technician, Service Advisor, Migration-Friendly Trade.',
  },
  {
    id: 'dtet-production',
    name: 'National Diploma in Production / Mechanical Technology (CNC & Welding)',
    nvqLevel: 'NVQ 5',
    duration: '1.5 – 2 Years (Full-Time)',
    field: 'Mechanical & Automobile',
    streams: ['PHYSICAL_SCIENCE', 'ENGINEERING_TECH', 'COMMON'],
    entryNote: 'A/L Tech / Maths passes or NVQ Level 4 Machinist / Welder.',
    careerPath: 'CNC Programmer, Production Supervisor, Overseas Skilled Manufacturing.',
  },
  {
    id: 'dtet-accounting',
    name: 'National Diploma in Accounting & Business Finance',
    nvqLevel: 'NVQ 5 & 6',
    duration: '2 Years (Full-Time)',
    field: 'Business & Accounting',
    streams: ['COMMERCE', 'ARTS', 'PHYSICAL_SCIENCE', 'COMMON'],
    entryNote: 'A/L Commerce / Accounting / Economics passes (or AAT / NVQ 4).',
    careerPath: 'Accounts Executive, Audit Assistant, Exemptions toward CA / AAT.',
  },
  {
    id: 'dtet-secretarial',
    name: 'National Certificate in Secretarial Practice & Office Management',
    nvqLevel: 'NVQ 4',
    duration: '1 Year (Full-Time)',
    field: 'Business & Accounting',
    streams: ALL_STREAMS,
    entryNote: 'O/L passes incl. English — open even without 3 A/L passes.',
    careerPath: 'Executive Secretary, Office Coordinator, Corporate Admin Assistant.',
  },
  {
    id: 'dtet-hospitality',
    name: 'National Diploma in Hospitality, Cookery & Hotel Operations',
    nvqLevel: 'NVQ 5',
    duration: '1.5 Years (Full-Time)',
    field: 'Hospitality & Design',
    streams: ALL_STREAMS,
    entryNote: 'A/L passes in any stream (or NVQ Level 4 Professional Cookery / Food & Beverage).',
    careerPath: 'Chef / Hotel Supervisor (very high overseas & cruise-line demand).',
  },
  {
    id: 'dtet-multimedia',
    name: 'National Diploma in Graphic Design, Video & Multimedia',
    nvqLevel: 'NVQ 5',
    duration: '1.5 Years (Full-Time)',
    field: 'Hospitality & Design',
    streams: ALL_STREAMS,
    entryNote: 'A/L passes in any stream or NVQ Level 4 Graphic Designer.',
    careerPath: 'Graphic Designer, Video Editor, Motion Designer, Freelance Creative.',
  },
  {
    id: 'dtet-food-agri',
    name: 'National Diploma in Food & Agro-Processing Technology',
    nvqLevel: 'NVQ 5',
    duration: '1.5 Years (Full-Time)',
    field: 'Hospitality & Design',
    streams: ['BIOLOGICAL_SCIENCE', 'BIOSYSTEMS_TECH', 'ARTS', 'COMMON'],
    entryNote: 'A/L Bio / Biosystems Tech / Agricultural Science passes or NVQ Level 4.',
    careerPath: 'Food Production QA Technician, Export Agri-Processing Supervisor.',
  },
];

const GRADE_RANK: Record<string, number> = { A: 4, B: 3, C: 2, S: 1, W: 0, F: 0 };

export function matchDtetCourses(input: StudentInput): {
  courses: DtetCourse[];
  hasThreePasses: boolean;
  nearestColleges: string[];
} {
  const passCount = (input.subjects || []).filter(
    (s: any) => (GRADE_RANK[String(s.grade ?? '').toUpperCase()] ?? 0) >= 1
  ).length;

  const hasThreePasses = passCount >= 3;
  const nearestColleges =
    DTET_COLLEGES_BY_DISTRICT[input.district] || ['Colombo Technical College (Maradana)'];

  // Students with 3 A/L passes see stream-matched NVQ 5/6 + NVQ 4 courses.
  // Students with < 3 A/L passes still see NVQ 4 entry courses + all-stream NVQ pathways.
  const courses = DTET_COURSES.filter((c) => {
    if (!hasThreePasses) {
      return c.nvqLevel === 'NVQ 4' || c.streams.includes(input.stream);
    }
    return c.streams.includes(input.stream);
  });

  return { courses, hasThreePasses, nearestColleges };
}
