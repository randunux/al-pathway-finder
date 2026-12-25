import { Language } from '@/types';

export const translations = {
  en: {
    appTitle: 'A/L Pathway Finder',
    appSubtitle: 'Smart State University & Alternative Career Guide for Every Sri Lankan Student',
    badgeDataYear: 'Based on Official 2022–2025 UGC Data',

    // Navigation Tabs
    tabUgc: 'State Universities',
    tabSectionB: 'Alternative Pathways',
    tabBuilder: 'Uni-Code Table',
    tabResources: 'Downloads & Guides',

    // Form Labels
    formTitle: 'Enter Your A/L Results',
    streamLabel: 'A/L Stream',
    districtLabel: 'District',
    zScoreLabel: 'Z-Score',
    zScorePlaceholder: 'e.g. 1.2450',
    districtRankLabel: 'District Rank (Optional)',
    islandRankLabel: 'Island Rank (Optional)',
    subjectsLabel: 'Your 3 A/L Subjects & Grades',
    subjectPlaceholder: 'Select Subject',
    olToggle: 'Include O/L English & Maths grades (for Nursing, Law & Diplomas)',
    olEnglish: 'O/L English',
    olMaths: 'O/L Mathematics',
    findBtn: 'Find My Best Pathways',
    resetBtn: 'Reset',

    // Streams
    streams: {
      PHYSICAL_SCIENCE: 'Physical Science (Maths)',
      BIOLOGICAL_SCIENCE: 'Biological Science (Bio)',
      COMMERCE: 'Commerce',
      ARTS: 'Arts',
      ENGINEERING_TECH: 'Engineering Technology (ET)',
      BIOSYSTEMS_TECH: 'Biosystems Technology (BST)',
      COMMON: 'Common / Other',
    },

    // Adaptive Mode & Match Status
    highScoreNotice: 'Strong Z-Score detected! Showing your eligible State University courses grouped by field.',
    showAlternativesToggle: 'Also show Aptitude Test & Alternative Pathways',
    lowScoreNotice: 'We prioritized Stretch UGC options, Aptitude Tests, and Free State / Govt Loan pathways for your results.',
    statusSafe: 'Safe Match',
    statusStretch: 'Stretch (Within 0.15)',
    statusAptitude: 'Aptitude Test Required',
    addToTable: 'Add to Uni-Code Table',
    addedToTable: 'Added ✓',
    noUgcMatches: 'No standard UGC cutoffs matched your Z-score—check the Aptitude Tests and Alternative Pathways below!',

    // Funding Badges (Section B)
    funding: {
      FREE: '100% Free (State)',
      FREE_WITH_STIPEND: 'Free + Monthly Stipend',
      FREE_WITH_BOND: 'Free (Service Bond)',
      GOVT_INTEREST_FREE_LOAN: 'Govt Interest-Free Loan',
      FEE_PAYING: 'Fee-Paying',
    },

    // Uni-Code Builder
    builderTitle: 'Your Uni-Code Preference Table',
    builderEmpty: 'Add courses from the State Universities tab to build and order your official UGC preference list.',
    exportCsv: 'Export CSV / Excel',
    printSheet: 'Print / Save PDF',
    moveUp: 'Up',
    moveDown: 'Down',
    remove: 'Remove',
  },

  si: {
    appTitle: 'A/L මාර්ගෝපදේශකය',
    appSubtitle: 'සෑම ශ්‍රී ලාංකික සිසුවෙකුටම රාජ්‍ය විශ්වවිද්‍යාල සහ විකල්ප අධ්‍යාපන මගපෙන්වීම',
    badgeDataYear: '2022–2025 නිල UGC දත්ත මත පදනම්ව',

    tabUgc: 'රාජ්‍ය විශ්වවිද්‍යාල',
    tabSectionB: 'විකල්ප මාර්ග (KDU/NTS/ණය)',
    tabBuilder: 'Uni-Code වගුව',
    tabResources: 'අත්පොත් සහ සබැඳි',

    formTitle: 'ඔබේ උසස් පෙළ ප්‍රතිඵල ඇතුළත් කරන්න',
    streamLabel: 'විෂය ධාරාව',
    districtLabel: 'දිස්ත්‍රික්කය',
    zScoreLabel: 'Z-ලකුණ (Z-Score)',
    zScorePlaceholder: 'උදා: 1.2450',
    districtRankLabel: 'දිස්ත්‍රික් කුසලතාව (අත්‍යවශ්‍ය නොවේ)',
    islandRankLabel: 'දිවයිනේ කුසලතාව (අත්‍යවශ්‍ය නොවේ)',
    subjectsLabel: 'ඔබේ A/L විෂයන් 3 සහ සාමාර්ථ',
    subjectPlaceholder: 'විෂය තෝරන්න',
    olToggle: 'O/L ඉංග්‍රීසි සහ ගණිතය සාමාර්ථ ඇතුළත් කරන්න (හෙද, නීති සහ ඩිප්ලෝමා සඳහා)',
    olEnglish: 'O/L ඉංග්‍රීසි',
    olMaths: 'O/L ගණිතය',
    findBtn: 'සුදුසු පාඨමාලා සොයන්න',
    resetBtn: 'මකන්න',

    streams: {
      PHYSICAL_SCIENCE: 'භෞතික විද්‍යා (ගණිත)',
      BIOLOGICAL_SCIENCE: 'ජීව විද්‍යා',
      COMMERCE: 'වාණිජ',
      ARTS: 'කලා',
      ENGINEERING_TECH: 'ඉංජිනේරු තාක්ෂණවේදය (ET)',
      BIOSYSTEMS_TECH: 'ජෛව පද්ධති තාක්ෂණවේදය (BST)',
      COMMON: 'පොදු / වෙනත්',
    },

    highScoreNotice: 'ඉහළ Z-ලකුණක් හඳුනාගත්තා! ඔබට සුදුසු රාජ්‍ය විශ්වවිද්‍යාල පාඨමාලා ක්ෂේත්‍ර අනුව පහත දැක්වේ.',
    showAlternativesToggle: 'අභියෝග්‍යතා පරීක්ෂණ සහ විකල්ප මාර්ගද පෙන්වන්න',
    lowScoreNotice: 'ඔබේ ප්‍රතිඵල සඳහා ආසන්න UGC පාඨමාලා, අභියෝග්‍යතා පරීක්ෂණ සහ නොමිලේ රාජ්‍ය/රජයේ ණය මාර්ග ප්‍රමුඛ කර ඇත.',
    statusSafe: 'සුදුසුයි (Safe)',
    statusStretch: 'ආසන්නයි (±0.15)',
    statusAptitude: 'අභියෝග්‍යතා පරීක්ෂණ',
    addToTable: 'වගුවට එක් කරන්න',
    addedToTable: 'එක් කළා ✓',
    noUgcMatches: 'ඔබේ Z-ලකුණට සාමාන්‍ය UGC කඩඉම් නොගැලපේ — පහත අභියෝග්‍යතා සහ විකල්ප මාර්ග බලන්න!',

    funding: {
      FREE: '100% නොමිලේ (රාජ්‍ය)',
      FREE_WITH_STIPEND: 'නොමිලේ + මාසික දීමනා',
      FREE_WITH_BOND: 'නොමිලේ (සේවා ගිවිසුම)',
      GOVT_INTEREST_FREE_LOAN: 'රජයේ පොලී රහිත ණය',
      FEE_PAYING: 'ගෙවීම් පදනම',
    },

    builderTitle: 'ඔබේ Uni-Code ප්‍රමුඛතා වගුව',
    builderEmpty: 'ඔබේ නිල UGC ප්‍රමුඛතා ලැයිස්තුව සෑදීමට රාජ්‍ය විශ්වවිද්‍යාල ටැබයෙන් පාඨමාලා එක් කරන්න.',
    exportCsv: 'CSV / Excel බාගන්න',
    printSheet: 'මුද්‍රණය / PDF',
    moveUp: 'ඉහළට',
    moveDown: 'පහළට',
    remove: 'ඉවත් කරන්න',
  },

  ta: {
    appTitle: 'A/L வழிகாட்டி',
    appSubtitle: 'அனைத்து இலங்கை மாணவர்களுக்கான அரச பல்கலைக்கழக மற்றும் மாற்று கல்வி வழிகாட்டி',
    badgeDataYear: '2022–2025 உத்தியோகபூர்வ UGC தரவுகளின் அடிப்படையில்',

    tabUgc: 'அரச பல்கலைக்கழகங்கள்',
    tabSectionB: 'மாற்று வழிகள் (KDU/NTS/கடன்)',
    tabBuilder: 'Uni-Code அட்டவணை',
    tabResources: 'கையேடுகள் & இணைப்புகள்',

    formTitle: 'உங்கள் A/L பெறுபேறுகளை உள்ளிடவும்',
    streamLabel: 'பாடப் பிரிவு',
    districtLabel: 'மாவட்டம்',
    zScoreLabel: 'Z-புள்ளி (Z-Score)',
    zScorePlaceholder: 'உதா: 1.2450',
    districtRankLabel: 'மாவட்ட நிலை (விருப்பத்திற்குரியது)',
    islandRankLabel: 'அகில இலங்கை நிலை (விருப்பத்திற்குரியது)',
    subjectsLabel: 'உங்கள் 3 A/L பாடங்கள் & சித்திகள்',
    subjectPlaceholder: 'பாடத்தைத் தேர்ந்தெடுக்கவும்',
    olToggle: 'O/L ஆங்கிலம் & கணித சித்திகளைச் சேர்க்கவும் (தாதியர், சட்டம், டிப்ளோமா)',
    olEnglish: 'O/L ஆங்கிலம்',
    olMaths: 'O/L கணிதம்',
    findBtn: 'பொருத்தமான பாடநெறிகளைக் காண்க',
    resetBtn: 'மீட்டமை',

    streams: {
      PHYSICAL_SCIENCE: 'பௌதிக விஞ்ஞானம் (கணிதம்)',
      BIOLOGICAL_SCIENCE: 'உயிரியல் விஞ்ஞானம்',
      COMMERCE: 'வர்த்தகம்',
      ARTS: 'கலை',
      ENGINEERING_TECH: 'பொறியியல் தொழில்நுட்பவியல் (ET)',
      BIOSYSTEMS_TECH: 'உயிர்முறைமைகள் தொழில்நுட்பவியல் (BST)',
      COMMON: 'பொது / ஏனையவை',
    },

    highScoreNotice: 'உயர் Z-புள்ளி கண்டறியப்பட்டது! உங்களுக்குப் பொருத்தமான அரச பல்கலைக்கழக பாடநெறிகள் கீழே உள்ளன.',
    showAlternativesToggle: 'திறமைப் பரீட்சை மற்றும் மாற்று வழிகளையும் காட்டு',
    lowScoreNotice: 'உங்கள் பெறுபேறுகளுக்கு நெருக்கமான UGC பாடநெறிகள், திறமைப் பரீட்சைகள் மற்றும் இலவச அரச/கடன் வழிகள் முதன்மைப்படுத்தப்பட்டுள்ளன.',
    statusSafe: 'பாதுகாப்பானது',
    statusStretch: 'நெருக்கமானது (±0.15)',
    statusAptitude: 'திறமைப் பரீட்சை தேவை',
    addToTable: 'அட்டவணையில் சேர்',
    addedToTable: 'சேர்க்கப்பட்டது ✓',
    noUgcMatches: 'சாதாரண UGC வெட்டுப்புள்ளிகள் பொருந்தவில்லை — கீழே உள்ள திறமைப் பரீட்சை மற்றும் மாற்று வழிகளைப் பார்க்கவும்!',

    funding: {
      FREE: '100% இலவசம் (அரசு)',
      FREE_WITH_STIPEND: 'இலவசம் + மாதாந்த கொடுப்பனவு',
      FREE_WITH_BOND: 'இலவசம் (சேவை ஒப்பந்தம்)',
      GOVT_INTEREST_FREE_LOAN: 'அரச வட்டி இல்லாத கடன்',
      FEE_PAYING: 'கட்டண அடிப்படையில்',
    },

    builderTitle: 'உங்கள் Uni-Code முன்னுரிமை அட்டவணை',
    builderEmpty: 'உங்கள் UGC முன்னுரிமைப் பட்டியலை உருவாக்க அரச பல்கலைக்கழக தாவலில் இருந்து பாடநெறிகளைச் சேர்க்கவும்.',
    exportCsv: 'CSV / Excel பதிவிறக்கு',
    printSheet: 'அச்சிடு / PDF',
    moveUp: 'மேலே',
    moveDown: 'கீழே',
    remove: 'நீக்கு',
  },
} as const;

export type TranslationKeys = typeof translations.en;

export function getLocalized(
  text: { en: string; si?: string; ta?: string } | undefined,
  lang: Language
): string {
  if (!text) return '';
  return text[lang] || text.en;
}
