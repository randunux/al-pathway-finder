export type DegreeVisualFamily =
  | 'medicine'
  | 'allied-health'
  | 'veterinary-animal'
  | 'agriculture-food'
  | 'marine-environment'
  | 'bio-chem-science'
  | 'engineering'
  | 'architecture-qs'
  | 'physical-math'
  | 'computer-software'
  | 'ai-data'
  | 'business-it'
  | 'management-commerce'
  | 'finance-banking'
  | 'hospitality-tourism'
  | 'law-social'
  | 'arts-languages'
  | 'media-film'
  | 'design-fashion'
  | 'performing-sports';

export interface DegreeVisualMeta {
  family: DegreeVisualFamily;
  image: string;
  alt: {
    en: string;
    si: string;
    ta: string;
  };
}

export const DEGREE_VISUALS: Record<DegreeVisualFamily, DegreeVisualMeta> = {
  medicine: {
    family: 'medicine',
    image: '/degrees/medicine.jpg',
    alt: {
      en: 'Flat-editorial illustration of a stethoscope arching around a medical cross and healing leaves for Sri Lanka UGC Medicine and Healthcare degrees',
      si: 'ශ්‍රී ලංකා UGC වෛද්‍ය සහ සෞඛ්‍ය උපාධි නිරූපණය කරන වෙද නලාව සහ වෛද්‍ය සලකුණ ඇතුළත් සැරසිලි චිත්‍රය',
      ta: 'இலங்கை UGC மருத்துவம் மற்றும் சுகாதாரப் பட்டங்களைக் குறிக்கும் மருத்துவச் சின்னம் மற்றும் இதயத்துடிப்பு ஓவியம்',
    },
  },
  'allied-health': {
    family: 'allied-health',
    image: '/degrees/allied-health.jpg',
    alt: {
      en: 'Flat-editorial illustration of clinical lab flasks, capsules, and heartbeat pulse lines for Nursing, Pharmacy, and Allied Health Sciences degrees',
      si: 'හෙද, ඖෂධවේදය සහ සම සෞඛ්‍ය විද්‍යා උපාධි නිරූපණය කරන රසායනාගාර ප්ලාස්කු සහ ඖෂධ කැප්සියුල චිත්‍රය',
      ta: 'தாதியர், மருந்தகம் மற்றும் இணை சுகாதாரப் பட்டங்களுக்கான ஆய்வகக் குடுவைகள் மற்றும் மருந்து ஓவியம்',
    },
  },
  'veterinary-animal': {
    family: 'veterinary-animal',
    image: '/degrees/veterinary-animal.jpg',
    alt: {
      en: 'Flat-editorial illustration of stylized wildlife silhouettes framed by a stethoscope and botanical leaves for Veterinary and Animal Science degrees',
      si: 'පශු වෛද්‍ය සහ සත්ත්ව විද්‍යා උපාධි නිරූපණය කරන සත්ත්ව රූප සහ වෙද නලාව ඇතුළත් සැරසිලි චිත්‍රය',
      ta: 'கால்நடை மற்றும் விலங்கு விஞ்ஞானப் பட்டங்களைக் குறிக்கும் விலங்கு வடிவங்கள் மற்றும் மருத்துவ ஓவியம்',
    },
  },
  'agriculture-food': {
    family: 'agriculture-food',
    image: '/degrees/agriculture-food.jpg',
    alt: {
      en: 'Flat-editorial illustration of terraced green crops, a geometric greenhouse dome, and science beaker for Agriculture, Food Science, and Biosystems Technology degrees',
      si: 'කෘෂිකර්මය, ආහාර විද්‍යාව සහ ජෛව පද්ධති තාක්ෂණ උපාධි නිරූපණය කරන හරිතාගාරය සහ පැළෑටි චිත්‍රය',
      ta: 'விவசாயம், உணவு விஞ்ஞானம் மற்றும் உயிர்முறைமைத் தொழில்நுட்பப் பட்டங்களுக்கான பசுமைக்குடில் ஓவியம்',
    },
  },
  'marine-environment': {
    family: 'marine-environment',
    image: '/degrees/marine-environment.jpg',
    alt: {
      en: 'Flat-editorial illustration of geometric ocean waves, marine life, and an eco globe for Marine, Fisheries, and Environmental Conservation degrees',
      si: 'සාගර, ධීවර සහ පාරිසරික සංරක්ෂණ උපාධි නිරූපණය කරන සාගර රළ සහ පරිසර ගෝලය ඇතුළත් චිත්‍රය',
      ta: 'கடல்சார், மீன்பிடி மற்றும் சுற்றுச்சூழல் பாதுகாப்புப் பட்டங்களைக் குறிக்கும் அலைகள் மற்றும் புவி ஓவியம்',
    },
  },
  'bio-chem-science': {
    family: 'bio-chem-science',
    image: '/degrees/bio-chem-science.jpg',
    alt: {
      en: 'Flat-editorial illustration of a DNA double helix, microscope, and molecular hexagon rings for Biological Science, Biochemistry, and Chemistry degrees',
      si: 'ජීව විද්‍යාව, ජෛව රසායනය සහ රසායන විද්‍යා උපාධි නිරූපණය කරන DNA දාමය සහ අණ්වීක්ෂ චිත්‍රය',
      ta: 'உயிரியல், உயிர்வேதியியல் மற்றும் வேதியியல் பட்டங்களுக்கான DNA மற்றும் நுண்ணோக்கி ஓவியம்',
    },
  },
  engineering: {
    family: 'engineering',
    image: '/degrees/engineering.jpg',
    alt: {
      en: 'Flat-editorial illustration of geometric bridge arches, interlocking gears, and circuit pathways for Sri Lanka UGC Engineering and Engineering Technology degrees',
      si: 'ඉංජිනේරු සහ ඉංජිනේරු තාක්ෂණ උපාධි නිරූපණය කරන පාලම් ආරුක්කු, ගියර් රෝද සහ පරිපථ චිත්‍රය',
      ta: 'பொறியியல் மற்றும் பொறியியல் தொழில்நுட்பப் பட்டங்களைக் குறிக்கும் பாலம், சக்கரங்கள் மற்றும் மின்சுற்று ஓவியம்',
    },
  },
  'architecture-qs': {
    family: 'architecture-qs',
    image: '/degrees/architecture-qs.jpg',
    alt: {
      en: 'Flat-editorial illustration of architectural arches, drafting compass, and urban skyline blocks for Architecture, Quantity Surveying, and Town Planning degrees',
      si: 'ගෘහ නිර්මාණ ශිල්පය, ප්‍රමාණ සමීක්ෂණ සහ නාගරික සැලසුම් උපාධි නිරූපණය කරන ගොඩනැගිලි සැලසුම් චිත්‍රය',
      ta: 'கட்டிடக்கலை, அளவை மதிப்பீடு மற்றும் நகர திட்டமிடல் பட்டங்களுக்கான கட்டிட வரைபட ஓவியம்',
    },
  },
  'physical-math': {
    family: 'physical-math',
    image: '/degrees/physical-math.jpg',
    alt: {
      en: 'Flat-editorial illustration of a light-refracting prism, geometric polyhedra, and statistical curves for Physical Science, Statistics, and Mathematics degrees',
      si: 'භෞතික විද්‍යා, සංඛ්‍යාන සහ ගණිත උපාධි නිරූපණය කරන ප්‍රිස්මය සහ ජ්‍යාමිතික ප්‍රස්තාර චිත්‍රය',
      ta: 'பௌதிகவியல், புள்ளியியல் மற்றும் கணிதப் பட்டங்களுக்கான முப்பட்டகம் மற்றும் வரைபட ஓவியம்',
    },
  },
  'computer-software': {
    family: 'computer-software',
    image: '/degrees/computer-software.jpg',
    alt: {
      en: 'Flat-editorial illustration of layered software windows, microchip circuits, and network nodes for Computer Science, Software Engineering, and IT degrees',
      si: 'පරිගණක විද්‍යාව, මෘදුකාංග ඉංජිනේරු සහ තොරතුරු තාක්ෂණ උපාධි නිරූපණය කරන පරිගණක ජාල චිත්‍රය',
      ta: 'கணினி விஞ்ஞானம், மென்பொருள் பொறியியல் மற்றும் IT பட்டங்களுக்கான கணினி வலையமைப்பு ஓவியம்',
    },
  },
  'ai-data': {
    family: 'ai-data',
    image: '/degrees/ai-data.jpg',
    alt: {
      en: 'Flat-editorial illustration of a glowing geometric neural network and rising analytics bars for Artificial Intelligence and Data Science degrees',
      si: 'කෘත්‍රිම බුද්ධිය (AI) සහ දත්ත විද්‍යා උපාධි නිරූපණය කරන ස්නායු ජාල සහ දත්ත ප්‍රස්තාර චිත්‍රය',
      ta: 'செயற்கை நுண்ணறிவு (AI) மற்றும் தரவு விஞ்ஞானப் பட்டங்களுக்கான நரம்பியல் வலையமைப்பு ஓவியம்',
    },
  },
  'business-it': {
    family: 'business-it',
    image: '/degrees/business-it.jpg',
    alt: {
      en: 'Flat-editorial illustration of cloud analytics dashboards linked with a business briefcase for MIT, Information Systems, and Business IT degrees',
      si: 'කළමනාකරණ සහ තොරතුරු පද්ධති (MIT / BIS) උපාධි නිරූපණය කරන ව්‍යාපාරික දත්ත පුවරු චිත්‍රය',
      ta: 'முகாமைத்துவம் மற்றும் தகவல் முறைமை (MIT / BIS) பட்டங்களுக்கான வணிகத் தரவுப் பலகை ஓவியம்',
    },
  },
  'management-commerce': {
    family: 'management-commerce',
    image: '/degrees/management-commerce.jpg',
    alt: {
      en: 'Flat-editorial illustration of upward growth stairs, a geometric briefcase, and strategy compass for Management, Commerce, and Entrepreneurship degrees',
      si: 'කළමනාකරණ, වාණිජ සහ ව්‍යවසායකත්ව උපාධි නිරූපණය කරන ව්‍යාපාර වර්ධන පියගැටපෙළ චිත්‍රය',
      ta: 'முகாமைத்துவம், வர்த்தகம் மற்றும் தொழில்முனைவோர் பட்டங்களுக்கான வளர்ச்சிப் படிகள் ஓவியம்',
    },
  },
  'finance-banking': {
    family: 'finance-banking',
    image: '/degrees/finance-banking.jpg',
    alt: {
      en: 'Flat-editorial illustration of precision financial scales, stacked geometric coins, and upward trend lines for Finance, Banking, and Financial Economics degrees',
      si: 'මූල්‍ය ඉංජිනේරු, බැංකු සහ රක්ෂණ උපාධි නිරූපණය කරන මූල්‍ය තරාදිය සහ ප්‍රස්තාර චිත්‍රය',
      ta: 'நிதிப் பொறியியல், வங்கி மற்றும் காப்புறுதிப் பட்டங்களுக்கான நிதித் தராசு மற்றும் வரைபட ஓவியம்',
    },
  },
  'hospitality-tourism': {
    family: 'hospitality-tourism',
    image: '/degrees/hospitality-tourism.jpg',
    alt: {
      en: 'Flat-editorial illustration of a sunlit tropical pavilion arch, palm leaves, and travel compass for Hospitality, Tourism, and Events Management degrees',
      si: 'සංචාරක සහ ආගන්තුක සත්කාර කළමනාකරණ උපාධි නිරූපණය කරන සංචාරක මාලිමාව සහ ආරුක්කු චිත්‍රය',
      ta: 'விருந்தோம்பல் மற்றும் சுற்றுலா முகாமைத்துவப் பட்டங்களுக்கான திசைகாட்டி மற்றும் மண்டப ஓவியம்',
    },
  },
  'law-social': {
    family: 'law-social',
    image: '/degrees/law-social.jpg',
    alt: {
      en: 'Flat-editorial illustration of balanced geometric scales of justice, classical pillars, and an olive branch for Law, Peace, and Social Work degrees',
      si: 'නීතිය, සාමය සහ සමාජ වැඩ උපාධි නිරූපණය කරන යුක්තියේ තරාදිය සහ කුළුණු චිත්‍රය',
      ta: 'சட்டம், அமைதி மற்றும் சமூகப் பணிப் பட்டங்களுக்கான நீதித் தராசு மற்றும் தூண்கள் ஓவியம்',
    },
  },
  'arts-languages': {
    family: 'arts-languages',
    image: '/degrees/arts-languages.jpg',
    alt: {
      en: 'Flat-editorial illustration of open hardcover books, a fountain pen nib, and classical library arches for Arts, Languages, Translation, and Education degrees',
      si: 'කලා, භාෂා, පරිවර්තන සහ අධ්‍යාපන උපාධි නිරූපණය කරන විවෘත පොත් සහ පෑන් තුඩු චිත්‍රය',
      ta: 'கலை, மொழிகள், மொழிபெயர்ப்பு மற்றும் கல்விப் பட்டங்களுக்கான திறந்த புத்தகங்கள் ஓவியம்',
    },
  },
  'media-film': {
    family: 'media-film',
    image: '/degrees/media-film.jpg',
    alt: {
      en: 'Flat-editorial illustration of a cinema clapperboard, camera aperture lens, and broadcast waves for Mass Media, Communication, and Film Studies degrees',
      si: 'ජනමාධ්‍ය, සන්නිවේදන සහ චිත්‍රපට අධ්‍යයන උපාධි නිරූපණය කරන කැමරා කාචය සහ සිනමා චිත්‍රය',
      ta: 'வெகுஜன ஊடகம், தொடர்பாடல் மற்றும் திரைப்படக் கலைப் பட்டங்களுக்கான கமெரா மற்றும் ஒலி அலை ஓவியம்',
    },
  },
  'design-fashion': {
    family: 'design-fashion',
    image: '/degrees/design-fashion.jpg',
    alt: {
      en: 'Flat-editorial illustration of color swatch palettes, Bezier vector curves, and a geometric dress form for Design, Fashion, and Visual Arts degrees',
      si: 'මෝස්තර නිර්මාණ, විලාසිතා සහ දෘශ්‍ය කලා උපාධි නිරූපණය කරන වර්ණ පුවරු සහ නිර්මාණ චිත්‍රය',
      ta: 'வடிவமைப்பு, ஆடை வடிவமைப்பு மற்றும் காட்சிக் கலைப் பட்டங்களுக்கான வண்ணத் தட்டு ஓவியம்',
    },
  },
  'performing-sports': {
    family: 'performing-sports',
    image: '/degrees/performing-sports.jpg',
    alt: {
      en: 'Flat-editorial illustration of harmonic soundwaves, stage spotlights, and an athletic track arc for Music, Dance, Drama, and Sports Science degrees',
      si: 'සංගීතය, නර්තනය, නාට්‍ය සහ ක්‍රීඩා විද්‍යා උපාධි නිරූපණය කරන සංගීත තරංග සහ ක්‍රීඩා චිත්‍රය',
      ta: 'இசை, நடனம், நாடகம் மற்றும் விளையாட்டு விஞ்ஞானப் பட்டங்களுக்கான ஒலி அலை மற்றும் ஓடுபாதை ஓவியம்',
    },
  },
};

const CODE_TO_FAMILY: Record<string, DegreeVisualFamily> = {
  // Medicine
  '001': 'medicine',
  '002': 'medicine',
  '032': 'medicine',
  '033': 'medicine',
  '036': 'medicine',
  // Allied Health
  '037': 'allied-health',
  '050': 'allied-health',
  '051': 'allied-health',
  '052': 'allied-health',
  '053': 'allied-health',
  '054': 'allied-health',
  '083': 'allied-health',
  '115': 'allied-health',
  '116': 'allied-health',
  '138': 'allied-health',
  // Veterinary & Animal
  '003': 'veterinary-animal',
  '067': 'veterinary-animal',
  '086': 'veterinary-animal',
  // Agriculture, Food & BST
  '004': 'agriculture-food',
  '005': 'agriculture-food',
  '035': 'agriculture-food',
  '039': 'agriculture-food',
  '073': 'agriculture-food',
  '087': 'agriculture-food',
  '093': 'agriculture-food',
  '094': 'agriculture-food',
  '095': 'agriculture-food',
  '103': 'agriculture-food',
  '107': 'agriculture-food',
  '135': 'agriculture-food',
  // Marine & Environment
  '055': 'marine-environment',
  '062': 'marine-environment',
  '088': 'marine-environment',
  '106': 'marine-environment',
  '129': 'marine-environment',
  '130': 'marine-environment',
  // Bio & Chem Sciences
  '006': 'bio-chem-science',
  '007': 'bio-chem-science',
  '058': 'bio-chem-science',
  '118': 'bio-chem-science',
  '139': 'bio-chem-science',
  // Engineering & ET
  '008': 'engineering',
  '009': 'engineering',
  '010': 'engineering',
  '057': 'engineering',
  '102': 'engineering',
  '143': 'engineering',
  // Architecture, QS, Planning, Surveying, Real Estate
  '011': 'architecture-qs',
  '014': 'architecture-qs',
  '017': 'architecture-qs',
  '023': 'architecture-qs',
  '030': 'architecture-qs',
  '056': 'architecture-qs',
  '097': 'architecture-qs',
  // Physical, Math, Stats, GIS, Mineral
  '013': 'physical-math',
  '015': 'physical-math',
  '059': 'physical-math',
  '060': 'physical-math',
  '064': 'physical-math',
  '076': 'physical-math',
  '111': 'physical-math',
  '113': 'physical-math',
  '142': 'physical-math',
  // Computer Science, Software & IT
  '012': 'computer-software',
  '026': 'computer-software',
  '038': 'computer-software',
  '065': 'computer-software',
  '075': 'computer-software',
  '099': 'computer-software',
  '104': 'computer-software',
  '108': 'computer-software',
  '119': 'computer-software',
  // AI & Data Science
  '117': 'ai-data',
  '136': 'ai-data',
  // Business IT / Information Systems
  '027': 'business-it',
  '077': 'business-it',
  '079': 'business-it',
  '091': 'business-it',
  '096': 'business-it',
  '127': 'business-it',
  '128': 'business-it',
  // Management & Commerce
  '016': 'management-commerce',
  '018': 'management-commerce',
  '022': 'management-commerce',
  '028': 'management-commerce',
  '066': 'management-commerce',
  '101': 'management-commerce',
  '109': 'management-commerce',
  '114': 'management-commerce',
  // Finance & Banking
  '110': 'finance-banking',
  '131': 'finance-banking',
  '133': 'finance-banking',
  // Hospitality & Tourism
  '090': 'hospitality-tourism',
  '092': 'hospitality-tourism',
  // Law & Social
  '025': 'law-social',
  '031': 'law-social',
  '112': 'law-social',
  // Arts, Languages & Education
  '019': 'arts-languages',
  '021': 'arts-languages',
  '063': 'arts-languages',
  '084': 'arts-languages',
  '098': 'arts-languages',
  '105': 'arts-languages',
  '132': 'arts-languages',
  '137': 'arts-languages',
  // Media & Film
  '020': 'media-film',
  '029': 'media-film',
  '100': 'media-film',
  // Design, Fashion & Visual Arts
  '024': 'design-fashion',
  '034': 'design-fashion',
  '070': 'design-fashion',
  '072': 'design-fashion',
  '085': 'design-fashion',
  // Performing Arts & Sports
  '041': 'performing-sports',
  '068': 'performing-sports',
  '069': 'performing-sports',
  '071': 'performing-sports',
  '081': 'performing-sports',
  '082': 'performing-sports',
  '134': 'performing-sports',
  '141': 'performing-sports',
};

export function getDegreeVisual(
  courseCode: string,
  category?: string
): DegreeVisualMeta {
  const padded = String(courseCode).padStart(3, '0');
  const family = CODE_TO_FAMILY[padded];
  if (family) return DEGREE_VISUALS[family];

  const cat = (category || '').toLowerCase();
  if (cat.includes('medicine') || cat.includes('health')) return DEGREE_VISUALS.medicine;
  if (cat.includes('engineer')) return DEGREE_VISUALS.engineering;
  if (cat.includes('it') || cat.includes('comput')) return DEGREE_VISUALS['computer-software'];
  if (cat.includes('arch')) return DEGREE_VISUALS['architecture-qs'];
  if (cat.includes('law')) return DEGREE_VISUALS['law-social'];
  if (cat.includes('manage') || cat.includes('commerce')) return DEGREE_VISUALS['management-commerce'];
  if (cat.includes('bio') || cat.includes('agri')) return DEGREE_VISUALS['agriculture-food'];
  if (cat.includes('phys')) return DEGREE_VISUALS['physical-math'];
  if (cat.includes('design') || cat.includes('sport')) return DEGREE_VISUALS['design-fashion'];
  return DEGREE_VISUALS['arts-languages'];
}
