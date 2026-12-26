/**
 * Complete Sinhala Translation Engine for Sri Lanka A/L Pathway Finder
 * Keeps Uni-Codes, numbers, and standard acronyms (MBBS, IT, IESL, SLMC) readable.
 */

import {
  TA_CATEGORIES,
  TA_DISTRICTS,
  TA_MEDIUM,
  TA_SUBJECTS,
  trCourseNameTa,
  trUniversityTa,
} from './tamil';

export const SI_DISTRICTS: Record<string, string> = {
  COLOMBO: 'කොළඹ',
  GAMPAHA: 'ගම්පහ',
  KALUTARA: 'කළුතර',
  MATALE: 'මාතලේ',
  KANDY: 'මහනුවර',
  'NUWARA ELIYA': 'නුවරඑළිය',
  GALLE: 'ගාල්ල',
  MATARA: 'මාතර',
  HAMBANTOTA: 'හම්බන්තොට',
  JAFFNA: 'යාපනය',
  KILINOCHCHI: 'කිලිනොච්චි',
  MANNAR: 'මන්නාරම',
  MULLAITIVU: 'මුලතිව්',
  VAVUNIYA: 'වවුනියාව',
  TRINCOMALEE: 'ත්‍රිකුණාමලය',
  BATTICALOA: 'මඩකලපුව',
  AMPARA: 'අම්පාර',
  PUTTALAM: 'පුත්තලම',
  KURUNEGALA: 'කුරුණෑගල',
  ANURADHAPURA: 'අනුරාධපුරය',
  POLONNARUWA: 'පොළොන්නරුව',
  BADULLA: 'බදුල්ල',
  MONARAGALA: 'මොණරාගල',
  KEGALLE: 'කෑගල්ල',
  RATNAPURA: 'රත්නපුර',
};

export const SI_STREAMS: Record<string, string> = {
  MATHS: 'භෞතික විද්‍යා (ගණිත)',
  BIO: 'ජීව විද්‍යා (Bio)',
  COMMERCE: 'වාණිජ',
  ARTS: 'කලා',
  ET: 'ඉංජිනේරු තාක්ෂණවේදය (ET)',
  BST: 'ජෛව පද්ධති තාක්ෂණවේදය (BST)',
  PHYSICAL_SCIENCE: 'භෞතික විද්‍යා (ගණිත)',
  BIOLOGICAL_SCIENCE: 'ජීව විද්‍යා (Bio)',
  ENGINEERING_TECHNOLOGY: 'ඉංජිනේරු තාක්ෂණවේදය (ET)',
  BIOSYSTEMS_TECHNOLOGY: 'ජෛව පද්ධති තාක්ෂණවේදය (BST)',
};

export const SI_SUBJECTS: Record<string, string> = {
  'Combined Mathematics': 'සංයුක්ත ගණිතය',
  Physics: 'භෞතික විද්‍යාව',
  Chemistry: 'රසායන විද්‍යාව',
  Biology: 'ජීව විද්‍යාව',
  'Information & Communication Technology': 'තොරතුරු හා සන්නිවේදන තාක්ෂණය (ICT)',
  ICT: 'තොරතුරු හා සන්නිවේදන තාක්ෂණය (ICT)',
  'Agricultural Science': 'කෘෂි විද්‍යාව',
  Accounting: 'ගිණුම්කරණය',
  'Business Studies': 'ව්‍යාපාර අධ්‍යයනය',
  Economics: 'ආර්ථික විද්‍යාව',
  'Business Statistics': 'ව්‍යාපාර සංඛ්‍යානය',
  'Engineering Technology': 'ඉංජිනේරු තාක්ෂණවේදය',
  'Biosystems Technology': 'ජෛව පද්ධති තාක්ෂණවේදය',
  'Science for Technology': 'තාක්ෂණවේදය සඳහා විද්‍යාව (SFT)',
  Sinhala: 'සිංහල',
  Tamil: 'දෙමළ',
  English: 'ඉංග්‍රීසි',
  Geography: 'භූගෝල විද්‍යාව',
  'Political Science': 'දේශපාලන විද්‍යාව',
  History: 'ඉතිහාසය',
  Logic: 'තර්ක ශාස්ත්‍රය',
  'Buddhist Civilization': 'බෞද්ධ ශිෂ්ටාචාරය',
  'Communication & Media Studies': 'සන්නිවේදන හා මාධ්‍ය අධ්‍යයනය',
  'Home Economics': 'ගෘහ ආර්ථික විද්‍යාව',
  'Higher Mathematics': 'උසස් ගණිතය',
};

export const SI_CATEGORIES: Record<string, string> = {
  Engineering: 'ඉංජිනේරු විද්‍යාව',
  'IT & Computing': 'තොරතුරු තාක්ෂණය සහ පරිගණක විද්‍යාව',
  'Medicine & Healthcare': 'වෛද්‍ය සහ සෞඛ්‍ය විද්‍යා',
  'Management & Commerce': 'කළමනාකරණය සහ වාණිජ',
  'Physical & Applied Sciences': 'භෞතික සහ ව්‍යවහාරික විද්‍යා',
  'Biological & Agricultural Sciences': 'ජීව සහ කෘෂිකර්ම විද්‍යා',
  'Arts & Humanities': 'කලා සහ මානව ශාස්ත්‍ර',
  'Architecture & Design': 'වාස්තු විද්‍යාව සහ නිර්මාණකරණය',
  Technology: 'තාක්ෂණවේදය',
  Law: 'නීතිය',
  'Other / Interdisciplinary': 'වෙනත් / අන්තර්-විෂය',
};

export const SI_PROVINCES: Record<string, string> = {
  Western: 'බස්නාහිර පළාත',
  Central: 'මධ්‍යම පළාත',
  Southern: 'දකුණු පළාත',
  Northern: 'උතුරු පළාත',
  Eastern: 'නැගෙනහිර පළාත',
  'North Central': 'උතුරු මැද පළාත',
  'North Western': 'වයඹ පළාත',
  Sabaragamuwa: 'සබරගමුව පළාත',
  Uva: 'ඌව පළාත',
  'State Campus': 'රාජ්‍ය විශ්වවිද්‍යාලය',
};

export const SI_CITIES: Record<string, string> = {
  Colombo: 'කොළඹ',
  Moratuwa: 'මොරටුව',
  Nugegoda: 'නුගේගොඩ',
  Kelaniya: 'කැලණිය',
  Horana: 'හොරණ',
  'Yakkala (Gampaha)': 'යක්කල (ගම්පහ)',
  'Peradeniya (Kandy)': 'පේරාදෙණිය (මහනුවර)',
  'Matara / Galle': 'මාතර / ගාල්ල',
  Jaffna: 'යාපනය',
  Vavuniya: 'වවුනියාව',
  Trincomalee: 'ත්‍රිකුණාමලය',
  Batticaloa: 'මඩකලපුව',
  'Vantharumoolai (Batticaloa)': 'වන්තාරුමූලෙයි (මඩකලපුව)',
  'Oluvil (Ampara)': 'ඔලුවිල් (අම්පාර)',
  'Mihintale (Anuradhapura)': 'මිහින්තලේ (අනුරාධපුරය)',
  'Belihuloya (Ratnapura)': 'බෙලිහුල්ඔය (රත්නපුර)',
  'Kuliyapitiya / Makandura': 'කුලියාපිටිය / මාකඳුර',
  Badulla: 'බදුල්ල',
  'Sri Lanka': 'ශ්‍රී ලංකාව',
};

export const SI_SECTORS: Record<string, string> = {
  'Private Sector': 'පෞද්ගලික අංශය',
  Government: 'රාජ්‍ය අංශය',
  'Tech & Remote': 'තාක්ෂණික / Remote රැකියා',
  'Migration-Friendly': 'විදේශ රැකියා / සංක්‍රමණයට සුදුසු',
  'Research & Academia': 'පර්යේෂණ සහ අධ්‍යයන',
  'Self-Employment': 'ස්වයං රැකියා / ව්‍යවසායකත්වය',
};

export const SI_DEMAND: Record<string, string> = {
  High: 'ඉහළ ඉල්ලුම',
  Steady: 'ස්ථාවර ඉල්ලුම',
  Niche: 'විශේෂිත ක්ෂේත්‍රය',
};

export const SI_INTERNSHIP: Record<string, string> = {
  Mandatory: 'අනිවාර්ය පුහුණුව',
  'Clinical / Practicum': 'සායනික / ප්‍රායෝගික පුහුණුව',
  'Optional / Varies': 'විකල්ප / විශ්වවිද්‍යාලය අනුව',
  None: 'නැත',
};

export const SI_MEDIUM: Record<string, string> = {
  English: 'ඉංග්‍රීසි',
  Sinhala: 'සිංහල',
  Tamil: 'දෙමළ',
};

export const SI_UI = {
  // Navigation & Tabs
  tabFinder: 'රාජ්‍ය විශ්වවිද්‍යාල සහ විකල්ප මාර්ග',
  tabFinderShort: 'සොයන්න',
  tabDegrees: 'උපාධි මාර්ගෝපදේශය',
  tabDegreesShort: 'උපාධි',
  tabCompare: 'සසඳන්න',
  tabBuilder: 'Uni-Code ලැයිස්තුව',
  tabBuilderShort: 'Uni-Code',
  tabResources: 'බාගත කිරීම් සහ මාර්ගෝපදේශ',
  tabResourcesShort: 'මාර්ගෝපදේශ',
  compareFloating: (n: number) => `සසඳන්න (${n}/3)`,

  // CourseResults badges & controls
  safeCount: (n: number) => `ආරක්ෂිත ${n}`,
  stretchCount: (n: number) => `ආසන්න ${n}`,
  clearedYears: (cleared: number, total: number) => `වසර ${total}න් ${cleared}ක් සමත්`,
  trendRising: 'ඉහළ යයි',
  trendFalling: 'පහළ යයි',
  trendStable: 'ස්ථාවරයි',
  specialIntake: '6.2 ක්‍රීඩා/බාහිර',
  olCopyReq: 'O/L සහතික අවශ්‍යතාව:',
  mediumOnly: (meds: string) => `මාධ්‍යය: ${meds} පමණි`,
  insideDegree: 'උපාධිය පිළිබඳ විස්තර',
  duration: 'කාලය',
  yearsUnit: (n: number) => `වසර ${n}`,
  seats: 'ආසන',
  medium: 'මාධ්‍යය',
  specializationsHeading: 'උපාධි / විශේෂීකරණ:',
  handbookPage: (p: number | string) => `UGC අත්පොත 2025/2026 · පිටුව ${p}`,
  readCareerBrief: 'රැකියා අවස්ථා සහ විස්තර කියවන්න →',
  compareBtn: 'සසඳන්න',
  comparingBtn: 'සසඳමින්',
  maxCompareTip: 'උපරිම උපාධි 3ක් පමණි',
  copySummary: 'සාරාංශය පිටපත් කරන්න',
  copied: 'පිටපත් විය!',
  whatsapp: 'WhatsApp',
  costReality: 'වියදම් සහ දීමනා විස්තර',
  tuition: 'පාඨමාලා ගාස්තු:',
  stipend: 'දීමනාව:',
  note: 'සටහන:',
  maxAge: (age: number | string) => `උපරිම වයස: ${age}`,
  annualIntake: 'වාර්ෂික බඳවා ගැනීම',
  officialPortal: 'නිල වෙබ් අඩවිය',

  // Degree Guide
  guideTitle: 'උපාධි සහ රැකියා මාර්ගෝපදේශය',
  guideSubtitle: 'සෑම UGC පාඨමාලාවක්ම වෙන වෙනම — රැකියා අවස්ථා, 2වන වසර විශේෂීකරණ සහ සත්‍ය තොරතුරු',
  guideCountBadge: (n: number) => `වෙනම උපාධි ${n} · Uni-Code 255`,
  viewingCourse: 'බලමින් සිටින පාඨමාලාව',
  showAllDegrees: (n: number) => `සියලුම උපාධි ${n} පෙන්වන්න`,
  searchDegreesPlaceholder: 'උපාධිය, විශේෂීකරණය (උදා: Software Engineering, Physiotherapy) හෝ Uni-Code සොයන්න...',
  allCategories: 'සියලුම කාණ්ඩ',
  allSectors: 'සියලුම අංශ',
  highDemandFilter: 'ඉහළ ඉල්ලුම',
  showingPrograms: (shown: number, total: number) => `මුළු UGC පාඨමාලා ${total}න් ${shown}ක් පෙන්වයි`,
  noDegreesFound: (q: string) => `"${q}" සඳහා ගැලපෙන උපාධි හමු නොවීය. වෙනත් වචනයක් උත්සාහ කරන්න.`,
  codeLabel: (c: string) => `කේතය ${c}`,
  directEntry: 'සෘජු ප්‍රවේශය',
  broadEntry: 'පොදු ප්‍රවේශය (2වන වසර විශේෂීකරණය)',
  internshipLabel: 'පුහුණුව:',
  year2SpecsHeading: '2වන වසර විශේෂීකරණ මාර්ග (1වන වසර GPA මත)',
  alsoReachableHeading: 'වෙනත් පොදු උපාධි හරහාද පිවිසිය හැකියි',
  viewBtn: 'බලන්න',
  coreJobRoles: 'ප්‍රධාන රැකියා අවස්ථා',
  accreditationLabel: 'වෘත්තීය පිළිගැනීම:',
  realityCheckLabel: 'සත්‍ය තත්ත්වය:',
  offeredAt: (n: number) => `විශ්වවිද්‍යාල ${n}ක පිරිනමයි`,

  // Comparator
  compTitle: 'උපාධි සැසඳීම (Degree vs. Degree)',
  compSubtitle: 'ගැලපෙන UGC Uni-Code 3ක් දක්වා Z-score, රැකියා සහ කොන්දේසි එකවර සසඳන්න',
  selectedCount: (n: number) => `${n} / 3 තෝරා ඇත`,
  clearAll: 'සියල්ල මකන්න',
  olCrossStreamLabel: 'O/L හරස්-ධාරා මාදිලිය',
  maxSelectedLabel: 'උපරිම උපාධි 3ක් තෝරා ඇත (වෙනස් කිරීමට එකක් ඉවත් කරන්න)',
  addCourseLabel: (left: number) => `ගැලපෙන UGC Uni-Code එකක් එක් කරන්න (තවත් ${left}ක් ඉතිරියි)`,
  searchComparePlaceholder: 'Uni-Code, උපාධි නම හෝ විශ්වවිද්‍යාලය සොයන්න...',
  streamFilterLabel: 'උසස් පෙළ විෂය ධාරාව',
  autoLockOption: 'ස්වයංක්‍රීය (1වන තේරීමට අනුව)',
  districtCutoffLabel: 'Z-Score දිස්ත්‍රික්කය',
  emptyCompareTitle: 'සැසඳීමට උපාධි 2ක් හෝ 3ක් තෝරන්න',
  emptyCompareDesc:
    'ඉහත සෙවුම් කොටුවෙන් ඕනෑම UGC Uni-Code එකක් තෝරන්න — නැතිනම් ප්‍රතිඵල පිටුවේ ඇති "සසඳන්න" බොත්තම ඔබන්න.',
  decisionFactor: 'තීරණාත්මක සාධකය',
  optionLabel: (idx: number) => ['විකල්පය A', 'විකල්පය B', 'විකල්පය C'][idx] || `විකල්පය ${idx + 1}`,
  safestEntry: 'ආරක්ෂිතම ප්‍රවේශය',
  fastestBadge: 'වේගවත්ම',
  noExtraHurdles: 'අමතර කොන්දේසි නැත',
  aptitudeRequired: 'අභියෝග්‍යතා පරීක්ෂණය අනිවාර්යයි',
  openAllStreams: 'සියලුම උසස් පෙළ ධාරා සඳහා විවෘතයි',
  fullCareerBrief: 'සම්පූර්ණ රැකියා විස්තරය →',
  rowOdds: (dist: string) => `ඇතුළත් වීමේ අවස්ථාව (${dist})`,
  rowStreams: 'සුදුසු උසස් පෙළ ධාරා',
  rowStructure: 'උපාධි ව්‍යුහය',
  rowIntake: 'වාර්ෂික බඳවා ගැනීම',
  rowHurdles: 'විශේෂ කොන්දේසි සහ නීති',
  rowCareer: 'රැකියා සහ වෙළඳපොළ ඉල්ලුම',
  rowAccred: 'වෘත්තීය පිළිගැනීම සහ පුහුණුව',
  rowLocation: 'විශ්වවිද්‍යාල පිහිටීම',
  rowReality: 'සත්‍ය තත්ත්වය',
  seatsPerYr: (n: number) => `වසරකට ආසන ${n}`,
  varies: 'වෙනස් වේ',
  smallBatch: 'කුඩා විශේෂිත කණ්ඩායමක්',
  mediumBatch: 'මධ්‍යම ප්‍රමාණයේ බඳවා ගැනීමක්',
  largeBatch: 'විශාල ජාතික බඳවා ගැනීමක්',
  checkHandbook: 'UGC අත්පොත පරීක්ෂා කරන්න',
  separateCohortNote: 'වෙනස් උසස් පෙළ ධාරාවන් — Z-score සෘජුව සැසඳිය නොහැක',
  crossStreamWarningTitle: 'වෙනස් උසස් පෙළ විෂය ධාරාවන් හඳුනාගැනුණි:',
  crossStreamWarningBody:
    'මෙම උපාධි වෙනස් විෂය ධාරාවලට අයත් බැවින් Z-score කඩඉම් සෘජුව සැසඳිය නොහැක ("ආරක්ෂිතම ප්‍රවේශය" සඟවා ඇත). රැකියා අවස්ථා, කාලය සහ පිහිටීම සැසඳීමට මෙය භාවිතා කරන්න.',
  builtInInternship: (label: string) => `ඇතුළත් පුහුණුව: ${label}`,
};

/** Translate District name */
export function trDistrict(district: string, lang: string): string {
  if (lang === 'si') return SI_DISTRICTS[district.toUpperCase()] || district;
  if (lang === 'ta') return TA_DISTRICTS[district.toUpperCase()] || district;
  return district;
}

/** Translate Subject name */
export function trSubject(subject: string, lang: string): string {
  if (lang === 'si') return SI_SUBJECTS[subject] || subject;
  if (lang === 'ta') return TA_SUBJECTS[subject] || subject;
  return subject;
}

/** Translate Category name */
export function trCategory(category: string, lang: string): string {
  if (lang === 'si') return SI_CATEGORIES[category] || category;
  if (lang === 'ta') return TA_CATEGORIES[category] || category;
  return category;
}

/** Translate Medium list */
export function trMediums(mediums: string[], lang: string): string {
  if (lang === 'si') return mediums.map((m) => SI_MEDIUM[m] || m).join(' / ');
  if (lang === 'ta') return mediums.map((m) => TA_MEDIUM[m] || m).join(' / ');
  return mediums.join(' / ');
}

/** Translate University name to official Sinhala/Tamil */
export function trUniversity(name: string, lang: string): string {
  if (lang === 'ta') return trUniversityTa(name);
  if (lang !== 'si') return name;
  const u = name.toUpperCase();
  if (u.includes('UCSC') || u.includes('SCHOOL OF COMPUTING')) {
    return 'කොළඹ විශ්වවිද්‍යාලයීය පරිගණක අධ්‍යයනායතනය (UCSC)';
  }
  if (u.includes('SRIPALEE')) return 'ශ්‍රීපාලි මණ්ඩපය (කොළඹ විශ්වවිද්‍යාලය)';
  if (u.includes('TRINCOMALEE')) return 'ත්‍රිකුණාමලය මණ්ඩපය (නැගෙනහිර විශ්වවිද්‍යාලය)';
  if (u.includes('VIPULANANDA')) return 'ස්වාමි විපුලානන්ද සෞන්දර්ය අධ්‍යයන ආයතනය';
  if (u.includes('VISUAL') && u.includes('PERFORMING')) return 'සෞන්දර්ය කලා විශ්වවිද්‍යාලය';
  if (u.includes('GAMPAHA') || u.includes('WICKRAMARACHCHI')) {
    return 'ගම්පහ වික්‍රමාරච්චි දේශීය වෛද්‍ය විශ්වවිද්‍යාලය';
  }
  if (u.includes('INDIGENOUS MEDICINE')) return 'දේශීය වෛද්‍ය විද්‍යායතනය (කොළඹ විශ්වවිද්‍යාලය)';
  if (u.includes('COLOMBO')) return 'කොළඹ විශ්වවිද්‍යාලය';
  if (u.includes('PERADENIYA')) return 'පේරාදෙණිය විශ්වවිද්‍යාලය';
  if (u.includes('JAYEWARDENEPURA')) return 'ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලය';
  if (u.includes('KELANIYA')) return 'කැලණිය විශ්වවිද්‍යාලය';
  if (u.includes('MORATUWA')) return 'මොරටුව විශ්වවිද්‍යාලය';
  if (u.includes('JAFFNA')) return 'යාපනය විශ්වවිද්‍යාලය';
  if (u.includes('RUHUNA')) return 'රුහුණ විශ්වවිද්‍යාලය';
  if (u.includes('SOUTH EASTERN')) return 'ශ්‍රී ලංකා අග්නිදිග විශ්වවිද්‍යාලය';
  if (u.includes('EASTERN')) return 'ශ්‍රී ලංකා නැගෙනහිර විශ්වවිද්‍යාලය';
  if (u.includes('RAJARATA')) return 'ශ්‍රී ලංකා රජරට විශ්වවිද්‍යාලය';
  if (u.includes('SABARAGAMUWA')) return 'ශ්‍රී ලංකා සබරගමුව විශ්වවිද්‍යාලය';
  if (u.includes('WAYAMBA')) return 'ශ්‍රී ලංකා වයඹ විශ්වවිද්‍යාලය';
  if (u.includes('UVA WELLASSA')) return 'ශ්‍රී ලංකා ඌව වෙල්ලස්ස විශ්වවිද්‍යාලය';
  if (u.includes('VAVUNIYA')) return 'වවුනියාව විශ්වවිද්‍යාලය';
  return name;
}

/** Translate common UGC Course Titles cleanly into Sinhala/Tamil */
export function trCourseName(name: string, lang: string): string {
  if (lang === 'ta') return trCourseNameTa(name);
  if (lang !== 'si') return name;
  const c = name.trim();
  const exact: Record<string, string> = {
    Medicine: 'වෛද්‍ය විද්‍යාව (MBBS)',
    'Dental Surgery': 'දන්ත ශල්‍ය වෛද්‍ය විද්‍යාව (BDS)',
    'Veterinary Science': 'පශු වෛද්‍ය විද්‍යාව (BVSc)',
    Agriculture: 'කෘෂිකර්ම විද්‍යාව',
    'Food Science & Nutrition': 'ආහාර විද්‍යාව සහ පෝෂණය',
    'Food Science & Technology': 'ආහාර විද්‍යාව සහ තාක්ෂණය',
    'Biological Science': 'ජීව විද්‍යාව',
    Engineering: 'ඉංජිනේරු විද්‍යාව',
    'Engineering (EM)': 'ඉංජිනේරු විද්‍යාව (EM)',
    'Engineering (TM)': 'ඉංජිනේරු විද්‍යාව (TM)',
    'Computer Science': 'පරිගණක විද්‍යාව (CS)',
    'Software Engineering': 'මෘදුකාංග ඉංජිනේරු විද්‍යාව (SE)',
    'Physical Science': 'භෞතික විද්‍යාව',
    'Physical Science - ICT': 'භෞතික විද්‍යාව - ICT',
    Management: 'කළමනාකරණය',
    Commerce: 'වාණිජවේදය',
    Arts: 'කලා',
    Architecture: 'වාස්තු විද්‍යාව',
    'Landscape Architecture': 'භූ දර්ශන වාස්තු විද්‍යාව',
    'Quantity Surveying': 'ප්‍රමාණ සමීක්ෂණය (QS)',
    Law: 'නීතිය (LL.B)',
    'Information Technology': 'තොරතුරු තාක්ෂණය (IT)',
    'Information Technology (IT)': 'තොරතුරු තාක්ෂණය (IT)',
    'Information Systems': 'තොරතුරු පද්ධති (IS)',
    'Information & Communication Technology': 'තොරතුරු හා සන්නිවේදන තාක්ෂණය (ICT)',
    'Town & Country Planning': 'නගර හා ග්‍රාම නිර්මාණය',
    'Transport & Logistics Management': 'ප්‍රවාහන හා සැපයුම් කළමනාකරණය',
    'Surveying Science': 'මිනින්දෝරු විද්‍යාව',
    'Facilities Management': 'පහසුකම් කළමනාකරණය (FM)',
    Nursing: 'හෙද විද්‍යාව (Nursing)',
    Pharmacy: 'ඖෂධවේදය (Pharmacy)',
    'Medical Laboratory Sciences': 'වෛද්‍ය රසායනාගාර විද්‍යාව (MLS)',
    Radiography: 'විකිරණවේදය (Radiography)',
    Physiotherapy: 'භෞතචිකිත්සාව (Physiotherapy)',
    'Speech and Hearing Sciences': 'කථන හා ශ්‍රවණ විද්‍යාව',
    'Occupational Therapy': 'වෘත්තීය චිකිත්සාව',
    Optometry: 'දෘෂ්ටිමිතිය (Optometry)',
    'Ayurveda Medicine and Surgery': 'ආයුර්වේද වෛද්‍ය සහ ශල්‍ය විද්‍යාව',
    'Unani Medicine and Surgery': 'යුනානි වෛද්‍ය සහ ශල්‍ය විද්‍යාව',
    'Siddha Medicine and Surgery': 'සිද්ධ වෛද්‍ය සහ ශල්‍ය විද්‍යාව',
    'Engineering Technology (ET)': 'ඉංජිනේරු තාක්ෂණවේදය (ET)',
    'Biosystems Technology (BST)': 'ජෛව පද්ධති තාක්ෂණවේදය (BST)',
    'Translation Studies': 'පරිවර්තන අධ්‍යයනය',
    'Fashion Design & Product Development': 'විලාසිතා නිර්මාණ සහ නිෂ්පාදන සංවර්ධනය',
    'Data Science': 'දත්ත විද්‍යාව (Data Science)',
    'Artificial Intelligence': 'කෘත්‍රිම බුද්ධිය (AI)',
  };

  if (exact[c]) return exact[c];

  // Fallback phrase replacements for remaining specialized titles
  return c
    .replace(/Engineering Technology/gi, 'ඉංජිනේරු තාක්ෂණවේදය')
    .replace(/Biosystems Technology/gi, 'ජෛව පද්ධති තාක්ෂණවේදය')
    .replace(/Software Engineering/gi, 'මෘදුකාංග ඉංජිනේරු විද්‍යාව')
    .replace(/Computer Science/gi, 'පරිගණක විද්‍යාව')
    .replace(/Information Systems/gi, 'තොරතුරු පද්ධති')
    .replace(/Information Technology/gi, 'තොරතුරු තාක්ෂණය')
    .replace(/Applied Sciences/gi, 'ව්‍යවහාරික විද්‍යාව')
    .replace(/Physical Science/gi, 'භෞතික විද්‍යාව')
    .replace(/Biological Science/gi, 'ජීව විද්‍යාව')
    .replace(/Management/gi, 'කළමනාකරණය')
    .replace(/Tourism & Hospitality/gi, 'සංචාරක සහ ආගන්තුක සත්කාර')
    .replace(/Sports Science/gi, 'ක්‍රීඩා විද්‍යාව')
    .replace(/Financial Mathematics/gi, 'මූල්‍ය ගණිතය')
    .replace(/Statistics/gi, 'සංඛ්‍යානය')
    .replace(/Molecular Biology/gi, 'අණුක ජීව විද්‍යාව')
    .replace(/Animal Science/gi, 'සත්ත්ව විද්‍යාව')
    .replace(/Fisheries/gi, 'ධීවර විද්‍යාව')
    .replace(/Mass Media/gi, 'ජනමාධ්‍ය');
}
