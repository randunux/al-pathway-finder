export interface TriText {
  en: string;
  si: string;
  ta: string;
}

export type HowToSectionId = 'sec-match' | 'sec-explore' | 'sec-apply';

export interface HowToSectionMeta {
  id: HowToSectionId;
  num: string;
  firstStepId: string;
  badge: TriText;
  title: TriText;
  subtitle: TriText;
}

export interface VisualPathStep {
  id: string;
  sectionId: HowToSectionId;
  num: string;
  shortLabel: TriText;
  phaseBadge: TriText;
  image: string;
  imageAlt: TriText;
  title: TriText;
  subtitle: TriText;
  actions: {
    en: string[];
    si: string[];
    ta: string[];
  };
  ugcRuleTitle: TriText;
  ugcRuleBody: TriText;
  ugcRuleTone: 'purple' | 'green' | 'amber' | 'rose';
  ctaHref: string;
  ctaLabel: TriText;
  showOrderingComparison?: boolean;
}

export const HOWTO_SECTIONS: HowToSectionMeta[] = [
  {
    id: 'sec-match',
    num: '01',
    firstStepId: 'step-01',
    badge: {
      en: 'Section 1 · Steps 01–04',
      si: 'කොටස 1 · පියවර 01–04',
      ta: 'பிரிவு 1 · படிகள் 01–04',
    },
    title: {
      en: 'Check Your Courses with Z-Score',
      si: 'Z-Score අනුව සුදුසු පාඨමාලා බලන්න',
      ta: 'Z-Score மூலம் பாடநெறிகளைச் சரிபார்க்கவும்',
    },
    subtitle: {
      en: 'Enter A/L results once to check UGC State Degrees, Re-Scrutiny hints, and free government alternatives.',
      si: 'A/L ප්‍රතිඵල එක් වරක් ඇතුළත් කර UGC උපාධි, නැවත සමීක්ෂණ ඉඟි සහ නොමිලේ රජයේ විකල්ප බලන්න.',
      ta: 'உங்கள் உ/த பெறுபேறுகளை உள்ளிட்டு UGC பட்டங்கள், மீள்பரிசீலனை குறிப்புகள் மற்றும் இலவச மாற்று வழிகளைப் பாருங்கள்.',
    },
  },
  {
    id: 'sec-explore',
    num: '02',
    firstStepId: 'step-05',
    badge: {
      en: 'Section 2 · Steps 05–08',
      si: 'කොටස 2 · පියවර 05–08',
      ta: 'பிரிவு 2 · படிகள் 05–08',
    },
    title: {
      en: 'Explore Degrees, Maps, Universities & Search',
      si: 'උපාධි, සිතියම්, විශ්වවිද්‍යාල සහ සෙවුම',
      ta: 'பட்டங்கள், வரைபடங்கள், பல்கலைக்கழகங்கள் & தேடல்',
    },
    subtitle: {
      en: 'Use ⌘K Global Search, inspect full degree syllabi & 40/55/5 seat splits, explore the 25-district map, and browse campuses.',
      si: '⌘K සෙවුම, සම්පූර්ණ විෂය නිර්දේශ සහ 40/55/5 ආසන බෙදීම, දිස්ත්‍රික් 25 සිතියම සහ විශ්වවිද්‍යාල ගවේෂණය කරන්න.',
      ta: '⌘K தேடல், முழு பாடத்திட்டம், 40/55/5 இட ஒதுக்கீடு, 25 மாவட்ட வரைபடம் மற்றும் பல்கலைக்கழகங்களை ஆராயுங்கள்.',
    },
  },
  {
    id: 'sec-apply',
    num: '03',
    firstStepId: 'step-09',
    badge: {
      en: 'Section 3 · Steps 09–12',
      si: 'කොටස 3 · පියවර 09–12',
      ta: 'பிரிவு 3 · படிகள் 09–12',
    },
    title: {
      en: 'Compare, Shortlist & Prepare to Apply',
      si: 'සංසන්දනය, ලැයිස්තුගත කිරීම සහ අයදුම් කිරීම',
      ta: 'ஒப்பிடுங்கள், பட்டியலிடுங்கள் & விண்ணப்பிக்கத் தயாராகுங்கள்',
    },
    subtitle: {
      en: 'Compare top picks side-by-side, order Uni-Codes with the Boat Rule, save shortlists, and complete your readiness checklist.',
      si: 'හොඳම උපාධි සංසන්දනය කර, Boat නීතියෙන් Uni-Code සකසා, ලැයිස්තු සුරැක, අයදුම්පත් පිරික්සුම සම්පූර්ණ කරන්න.',
      ta: 'பட்டங்களை ஒப்பிட்டு, Boat விதியுடன் Uni-Code வரிசைப்படுத்தி, பட்டியலைச் சேமித்து, சரிபார்ப்புப் பட்டியலை முடிக்கவும்.',
    },
  },
];

export const VISUAL_PATH_STEPS: VisualPathStep[] = [
  // ── SECTION 1: CHECK YOUR COURSES WITH Z-SCORE (01–04) ───────────────────
  {
    id: 'step-01',
    sectionId: 'sec-match',
    num: '01',
    shortLabel: { en: 'Enter Results', si: 'ප්‍රතිඵල ඇතුළත්', ta: 'முடிவுகள் உள்ளீடு' },
    phaseBadge: { en: 'Start Here', si: 'මෙතැනින් අරඹන්න', ta: 'இங்கிருந்து தொடங்கு' },
    image: '/howto/path-01-input.png',
    imageAlt: {
      en: 'Step 01 annotated mobile screen of /finder showing red pins on language switcher, A/L stream, district, Z-Score input, and 3 A/L subject selectors',
      si: 'පියවර 01 — භාෂාව, A/L විෂය ධාරාව, දිස්ත්‍රික්කය, Z-Score සහ විෂයයන් 3 තෝරන ආකාරය දැක්වෙන /finder තිර රූපය',
      ta: 'படி 01 — மொழி, உ/த பிரிவு, மாவட்டம், Z-Score மற்றும் 3 பாடங்களைத் தேர்ந்தெடுக்கும் /finder திரைக்காட்சி',
    },
    title: {
      en: 'Pick Language, Stream, District, Z-Score & 3 Subjects',
      si: 'භාෂාව, විෂය ධාරාව, දිස්ත්‍රික්කය, Z-Score සහ විෂය 3 තෝරන්න',
      ta: 'மொழி, பிரிவு, மாவட்டம், Z-Score & 3 பாடங்களைத் தேர்ந்தெடுக்கவும்',
    },
    subtitle: {
      en: 'Open the Z-Score Finder and enter your A/L result sheet exactly as printed.',
      si: 'Z-Score ගැලපුම්කරු විවෘත කර ඔබේ උසස් පෙළ ප්‍රතිඵල පත්‍රයේ ඇති ආකාරයටම ඇතුළත් කරන්න.',
      ta: 'Z-Score தேடலைத் திறந்து உங்கள் உ/த பெறுபேற்றுத் தாளில் உள்ளவாறே உள்ளிடவும்.',
    },
    actions: {
      en: [
        'Switch between English, සිංහල, and தமிழ் anytime using the top-right pill bar.',
        'Select your A/L Stream, exam District, and type your exact 4-decimal Z-Score (e.g., 1.8520).',
        'Pick your exact 3 A/L subjects and grades — mixed-stream combos auto-switch to Common.',
      ],
      si: [
        'ඉහළ දකුණු කෙළවරෙන් ඕනෑම වේලාවක English, සිංහල හෝ தமிழ் තෝරන්න.',
        'ඔබේ A/L විෂය ධාරාව, විභාග දිස්ත්‍රික්කය තෝරා Z-Score අගය (උදා: 1.8520) ඇතුළත් කරන්න.',
        'ඔබේ A/L විෂයයන් 3 සහ සාමාර්ථ තෝරන්න — මිශ්‍ර විෂයයන් ස්වයංක්‍රීයව Common ලෙස මාරු වේ.',
      ],
      ta: [
        'மேல் வலதுபுறத்தில் எந்த நேரத்திலும் English, සිංහල அல்லது தமிழ் மொழியை மாற்றலாம்.',
        'உங்கள் உ/த பிரிவு, பரீட்சை மாவட்டத்தைத் தேர்ந்தெடுத்து Z-Score ஐ (எ.கா. 1.8520) உள்ளிடவும்.',
        'உங்கள் 3 உ/த பாடங்களையும் தரங்களையும் தேர்ந்தெடுக்கவும் — கலப்பு பாடங்கள் தானாக Common ஆகும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Rule: Minimum Entry Baseline',
      si: 'නිල UGC නීතිය: අවම සුදුසුකම් සීමාව',
      ta: 'அதிகாரப்பூர்வ UGC விதி: குறைந்தபட்ச தகுதி',
    },
    ugcRuleBody: {
      en: 'To qualify for UGC admission, you need at least 3 "S" passes in ONE sitting AND at least 30% in the Common General Test (within your 3 attempts).',
      si: 'UGC විශ්වවිද්‍යාල ප්‍රවේශයට එක් වරකදී අවම වශයෙන් "S" සාමාර්ථ 3ක් සහ සාමාන්‍ය පොදු පරීක්ෂණයට (CGT) 30%ක් අනිවාර්ය වේ.',
      ta: 'UGC அனுமதிக்கு ஒரே அமர்வில் குறைந்தது 3 "S" சித்திகளும் பொதுப் பரீட்சையில் (CGT) 30% மதிப்பெண்ணும் அவசியம்.',
    },
    ugcRuleTone: 'purple',
    ctaHref: '/finder',
    ctaLabel: {
      en: 'Open Z-Score Finder →',
      si: 'Z-Score ගැලපුම්කරුට යන්න →',
      ta: 'Z-Score தேடலைத் திற →',
    },
  },
  {
    id: 'step-02',
    sectionId: 'sec-match',
    num: '02',
    shortLabel: { en: 'CGT & O/L', si: 'CGT සහ O/L', ta: 'CGT & O/L' },
    phaseBadge: { en: 'Smart Filters', si: 'විශේෂ පෙරහන්', ta: 'சிறப்பு வடிகட்டிகள்' },
    image: '/howto/path-02-options.png',
    imageAlt: {
      en: 'Step 02 annotated mobile screen showing red pins on Common General Test input, O/L grades toggle with 1-tap A B C S pills, and Find My Best Pathways submit button',
      si: 'පියවර 02 — CGT ලකුණු, O/L සාමාර්ථ තේරීම සහ Find My Best Pathways බොත්තම දැක්වෙන තිර රූපය',
      ta: 'படி 02 — CGT மதிப்பெண், O/L தரங்கள் மற்றும் Find My Best Pathways பொத்தானைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Add Optional CGT & O/L Grades + Run Matcher',
      si: 'CGT සහ O/L සාමාර්ථ එක් කර ගැලපුම්කරු ක්‍රියාත්මක කරන්න',
      ta: 'விருப்ப CGT & O/L தரங்களைச் சேர்த்து தேடலை இயக்கவும்',
    },
    subtitle: {
      en: 'Unlock strict O/L checks for Law, Nursing, IT & Management before scanning all 255 Uni-Codes.',
      si: 'නීතිය, හෙද, IT සහ කළමනාකරණ උපාධිවල O/L අවශ්‍යතා නිවැරදිව පරීක්ෂා කරන්න.',
      ta: 'சட்டம், தாதியர், IT & முகாமைத்துவப் பட்டங்களின் O/L நிபந்தனைகளைத் துல்லியமாகச் சரிபார்க்கவும்.',
    },
    actions: {
      en: [
        'Enter your Common General Test (CGT) mark if you have it — below 30% triggers an instant CGT warning.',
        'Toggle O/L Grades ON and tap A / B / C / S for English, Maths & Science (keep Sports OFF unless National/International colors).',
        'Tap the purple "Find My Best Pathways" button to scan all 255 UGC Uni-Codes across 4 years of cutoffs.',
      ],
      si: [
        'ඔබේ සාමාන්‍ය පොදු පරීක්ෂණ (CGT) ලකුණු ඇතුළත් කරන්න — 30%ට අඩු නම් ක්ෂණික අනතුරු ඇඟවීමක් පෙන්වයි.',
        'O/L සාමාර්ථ ON කර ඉංග්‍රීසි, ගණිතය සහ විද්‍යාව සඳහා A / B / C / S තෝරන්න (ජාතික මට්ටමේ ක්‍රීඩා නැතිනම් Sports OFF තබන්න).',
        '255ක් වූ UGC Uni-Codes සහ වසර 4ක කඩඉම් පරීක්ෂා කිරීමට "Find My Best Pathways" ඔබන්න.',
      ],
      ta: [
        'உங்கள் பொதுப் பரீட்சை (CGT) மதிப்பெண்ணை உள்ளிடவும் — 30% க்குக் குறைவானால் உடனடி எச்சரிக்கை காட்டும்.',
        'O/L தரங்களை ON செய்து ஆங்கிலம், கணிதம், அறிவியல் தரங்களைத் தட்டவும் (தேசிய விளையாட்டு இல்லையெனில் Sports OFF வைக்கவும்).',
        '255 UGC Uni-Codes மற்றும் 4 ஆண்டு வெட்டுப்புள்ளிகளைச் சரிபார்க்க "Find My Best Pathways" ஐத் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Rule: Hidden O/L Prerequisites',
      si: 'නිල UGC නීතිය: O/L විෂය අවශ්‍යතා',
      ta: 'அதிகாரப்பூர்வ UGC விதி: O/L பாட நிபந்தனைகள்',
    },
    ugcRuleBody: {
      en: 'Over 50 UGC degrees (including Law, Nursing, IT, MIT, Architecture & Management) require specific O/L English, Maths, or Science passes even if your Z-Score is high.',
      si: 'නීතිය, හෙද, IT, MIT, ගෘහ නිර්මාණ ශිල්පය සහ කළමනාකරණය ඇතුළු උපාධි 50කට වැඩි ගණනකට ඉහළ Z-Score තිබුණද නිශ්චිත O/L සාමාර්ථ අවශ්‍ය වේ.',
      ta: 'சட்டம், தாதியர், IT, MIT, கட்டிடக்கலை & முகாமைத்துவம் உள்ளிட்ட 50+ பட்டங்களுக்கு அதிக Z-Score இருந்தாலும் குறிப்பிட்ட O/L சித்திகள் அவசியம்.',
    },
    ugcRuleTone: 'amber',
    ctaHref: '/finder',
    ctaLabel: {
      en: 'Try the Matcher Now →',
      si: 'දැන් පරීක්ෂා කරන්න →',
      ta: 'இப்போது முயற்சிக்கவும் →',
    },
  },
  {
    id: 'step-03',
    sectionId: 'sec-match',
    num: '03',
    shortLabel: { en: 'Read Cutoffs', si: 'කඩඉම් කියවීම', ta: 'வெட்டுப்புள்ளிகள்' },
    phaseBadge: { en: 'Matched Results', si: 'ගැලපෙන උපාධි', ta: 'பொருந்தும் பட்டங்கள்' },
    image: '/howto/path-03-results.png',
    imageAlt: {
      en: 'Step 03 annotated mobile screen showing red pins on Safe or Stretch badge, 4-year district cutoff strip (2025 to 2022), and Compare plus Add to Uni-Code Table buttons',
      si: 'පියවර 03 — Safe/Stretch ලේබලය, වසර 4ක දිස්ත්‍රික් කඩඉම් සහ Compare / Add බොත්තම් දැක්වෙන තිර රූපය',
      ta: 'படி 03 — Safe/Stretch குறிப்பு, 4 ஆண்டு வெட்டுப்புள்ளிகள் & Compare / Add பொத்தான்களைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Read Safe / Target / Stretch Matches & Re-Scrutiny Hints',
      si: 'Safe / Stretch කඩඉම් සහ "එක් සාමාර්ථයකින් මගහැරුණු" ඉඟි බලන්න',
      ta: 'Safe / Stretch வெட்டுப்புள்ளிகள் & மீள்பரிசீலனை குறிப்புகள்',
    },
    subtitle: {
      en: 'See every UGC degree you qualify for, 4 years of district cutoffs, and courses one grade upgrade would unlock.',
      si: 'ඔබට සුදුසු සෑම UGC උපාධියක්ම, වසර 4ක දිස්ත්‍රික් කඩඉම් සහ නැවත සමීක්ෂණයෙන් විවෘත වන පාඨමාලා බලන්න.',
      ta: 'தகுதியான ஒவ்வொரு UGC பட்டத்தையும், 4 ஆண்டு மாவட்ட வெட்டுப்புள்ளிகளையும், 1 தர உயர்வில் கிடைக்கும் வாய்ப்புகளையும் பாருங்கள்.',
    },
    actions: {
      en: [
        'Check the Safe / Stretch badge and "Cleared X/4 yrs" pill — Stretch (within 0.15) is still worth placing at the top!',
        'Compare all 4 official cutoff years (2025, 2024, 2023, 2022) for your district and watch for the amber Re-Scrutiny hint bar if you missed a course by 1 grade.',
        'Tap Compare (up to 3 courses) or "+ Add to Uni-Code Table" to shortlist your favorites.',
      ],
      si: [
        'Safe / Stretch ලේබලය සහ "Cleared X/4 yrs" බලන්න — Stretch (0.15 ඇතුළත) පාඨමාලා ඉහළින් දැමීම වටී!',
        'ඔබේ දිස්ත්‍රික්කයේ 2025–2022 නිල කඩඉම් 4ම සසඳා බලන්න; එක් සාමාර්ථයකින් මගහැරුණු පාඨමාලා ඇත්නම් කහ පැහැති Re-Scrutiny තීරුව පෙන්වයි.',
        'උපාධි 3ක් දක්වා සැසඳීමට Compare හෝ ලැයිස්තුවට එක් කිරීමට "+ Add to Uni-Code Table" ඔබන්න.',
      ],
      ta: [
        'Safe / Stretch குறிப்பு மற்றும் "Cleared X/4 yrs" பார்க்கவும் — Stretch (0.15 உள்ளே) பட்டங்களை மேலே சேர்க்கலாம்!',
        'உங்கள் மாவட்டத்தின் 2025–2022 வெட்டுப்புள்ளிகளை ஒப்பிடுங்கள்; 1 தரத்தில் தவறிய பட்டங்கள் இருந்தால் Re-Scrutiny குறிப்பு தோன்றும்.',
        'ஒப்பிட Compare அல்லது பட்டியலில் சேர்க்க "+ Add to Uni-Code Table" ஐத் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Rule: Cutoff Shifts & Re-Scrutiny',
      si: 'නිල UGC නීතිය: කඩඉම් වෙනස්වීම් සහ නැවත සමීක්ෂණය',
      ta: 'அதிகாரப்பூர்வ UGC விதி: வெட்டுப்புள்ளி மாற்றங்கள் & மீள்பரிசீலனை',
    },
    ugcRuleBody: {
      en: 'Cutoffs shift by ±0.05 to ±0.15 every year. Always include Stretch choices on top and Safe 4/4 backups below. Re-Scrutiny grades can go up, down, or stay the same.',
      si: 'සෑම වසරකම කඩඉම් ±0.05 සිට ±0.15 දක්වා වෙනස් විය හැක. ඉහළින් Stretch ද, පහළින් Safe 4/4 උපාධි ද යොදන්න.',
      ta: 'வெட்டுப்புள்ளிகள் ஆண்டுதோறும் ±0.05 முதல் ±0.15 வரை மாறலாம். மேலே Stretch, கீழே Safe 4/4 பட்டங்களைச் சேர்க்கவும்.',
    },
    ugcRuleTone: 'green',
    ctaHref: '/finder',
    ctaLabel: {
      en: 'Check My Matches →',
      si: 'මගේ ගැලපෙන උපාධි බලන්න →',
      ta: 'எனது பொருத்தங்களைப் பார் →',
    },
  },
  {
    id: 'step-04',
    sectionId: 'sec-match',
    num: '04',
    shortLabel: { en: 'Free Backups', si: 'නොමිලේ විකල්ප', ta: 'இலவச மாற்றுகள்' },
    phaseBadge: { en: 'Section B', si: 'විකල්ප මාර්ග', ta: 'மாற்று வழிகள்' },
    image: '/howto/path-04-inside.png',
    imageAlt: {
      en: 'Step 04 annotated mobile screen of Section B alternatives with red pins on Vidyapeeta NCoE 49-Course Matcher, DTET NVQ Technical Colleges, and SLIATE / MOH / KDU / IFSLS cards',
      si: 'පියවර 04 — විද්‍යාපීඨ (NCoE), DTET NVQ තාක්ෂණ විද්‍යාල සහ SLIATE / MOH / IFSLS කාඩ්පත් දැක්වෙන තිර රූපය',
      ta: 'படி 04 — NCoE 49 பாடநெறிகள், DTET NVQ தொழில்நுட்பக் கல்லூரிகள் & SLIATE / MOH / IFSLS அட்டைகளின் திரைக்காட்சி',
    },
    title: {
      en: 'Explore Free Government & 0%-Loan Alternatives (NCoE, DTET, SLIATE, MOH)',
      si: 'නොමිලේ රජයේ සහ 0% ණය විකල්ප (විද්‍යාපීඨ, DTET, SLIATE, MOH)',
      ta: 'இலவச அரச & 0% கடன் மாற்று வழிகள் (NCoE, DTET, SLIATE, MOH)',
    },
    subtitle: {
      en: 'Scroll below UGC matches to inspect every free diploma, nursing school, technical college, and 0% IFSLS degree loan.',
      si: 'UGC උපාධි වලට පහළින් ඇති විද්‍යාපීඨ, හෙද විදුහල්, තාක්ෂණ විද්‍යාල සහ 0% IFSLS ණය පාඨමාලා බලන්න.',
      ta: 'UGC பட்டங்களுக்குக் கீழே உள்ள NCoE, தாதியர் பயிற்சி, தொழில்நுட்பக் கல்லூரிகள் & 0% IFSLS கடன்களைப் பாருங்கள்.',
    },
    actions: {
      en: [
        'Expand "Vidyapeeta (NCoE) 49-Course Matcher" to see free teaching diplomas matching your exact A/L subjects & medium.',
        'Expand "Free Technical Colleges (DTET / NVQ 4–6)" to find the nearest colleges in your district and the NVQ → UNIVOTEC B.Tech path.',
        'Check grade-filtered cards for MOH NTS Nursing, SLIATE HND, ITUM NDT, KDU, Sri Lanka Law College & IFSLS 0% Loans.',
      ],
      si: [
        'ඔබේ A/L විෂයයන්ට ගැලපෙන ගුරු පුහුණු ඩිප්ලෝමා 49 බැලීමට "Vidyapeeta (NCoE) Matcher" විවෘත කරන්න.',
        'ඔබේ දිස්ත්‍රික්කයේ ළඟම තාක්ෂණ විද්‍යාල සහ NVQ → UNIVOTEC B.Tech මග බැලීමට "DTET / NVQ" විවෘත කරන්න.',
        'MOH හෙද, SLIATE HND, ITUM NDT, KDU, නීති විද්‍යාලය සහ IFSLS 0% ණය පාඨමාලා පරීක්ෂා කරන්න.',
      ],
      ta: [
        'உங்கள் உ/த பாடங்களுக்குப் பொருந்தும் 49 இலவச ஆசிரியர் டிப்ளோமாக்களைப் பார்க்க "NCoE Matcher" ஐத் திறக்கவும்.',
        'உங்கள் மாவட்ட அருகிலுள்ள தொழில்நுட்பக் கல்லூரிகள் மற்றும் UNIVOTEC B.Tech வழியைப் பார்க்க "DTET / NVQ" ஐத் திறக்கவும்.',
        'MOH தாதியர், SLIATE HND, ITUM NDT, KDU, சட்டக் கல்லூரி & IFSLS 0% கடன் அட்டைகளைச் சரிபார்க்கவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'CRITICAL UGC Rule: Section 1.7 ("Free Education Once")',
      si: 'අතිශය වැදගත් UGC නීතිය: 1.7 වගන්තිය (2nd Shy උගුල)',
      ta: 'மிக முக்கிய UGC விதி: பிரிவு 1.7 (2nd Shy எச்சரிக்கை)',
    },
    ugcRuleBody: {
      en: 'Full-time registration at a State University, NCoE, UNIVOTEC, Ocean Uni, or KDU Cadet DISQUALIFIES future UGC admission on a 2nd/3rd shy. SLIATE/ITUM/NAITA allow official withdrawal within 60 days.',
      si: 'රාජ්‍ය විශ්වවිද්‍යාල, විද්‍යාපීඨ (NCoE), UNIVOTEC, Ocean Uni හෝ KDU Cadet ලියාපදිංචි වුවහොත් 2nd/3rd shy UGC අයදුම් කිරීමට නොහැකි වේ. (SLIATE/ITUM/NAITA සඳහා දින 60ක ඉවත් වීමේ කාලයක් ඇත.)',
      ta: 'அரச பல்கலைக்கழகம், NCoE, UNIVOTEC, Ocean Uni அல்லது KDU Cadet இல் முழுநேரமாகப் பதிவு செய்தால் 2nd/3rd shy UGC அனுமதி தடைபடும். (SLIATE/ITUM/NAITA: 60 நாள் விலகல் சலுகை.)',
    },
    ugcRuleTone: 'rose',
    ctaHref: '/blog/ugc-2nd-shy-trap-section-1-7',
    ctaLabel: {
      en: 'Read Section 1.7 Guide →',
      si: '1.7 වගන්තිය කියවන්න →',
      ta: 'பிரிவு 1.7 வழிகாட்டி →',
    },
  },

  // ── SECTION 2: EXPLORE DEGREES, MAPS, UNIVERSITIES & SEARCH (05–08) ──────
  {
    id: 'step-05',
    sectionId: 'sec-explore',
    num: '05',
    shortLabel: { en: '⌘K Search', si: '⌘K සෙවුම', ta: '⌘K தேடல்' },
    phaseBadge: { en: 'Instant Jump', si: 'ක්ෂණික සෙවුම', ta: 'உடனடி தேடல்' },
    image: '/howto/path-05-degrees.png',
    imageAlt: {
      en: 'Step 05 annotated mobile screen of the open Command Search modal with red pins on the search input, live matching UGC degree results, and university/guide quick links',
      si: 'පියවර 05 — ⌘K ක්ෂණික සෙවුම් කවුළුවේ සෙවුම් කොටුව, උපාධි ප්‍රතිඵල සහ විශ්වවිද්‍යාල ප්‍රතිඵල දැක්වෙන තිර රූපය',
      ta: 'படி 05 — ⌘K உலகளாவிய தேடல் சாளரத்தில் தேடல் பெட்டி, பட்டங்கள் மற்றும் பல்கலைக்கழக முடிவுகளைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Jump Anywhere Instantly with Global Search (⌘K)',
      si: 'Global Search (⌘K) මගින් ඕනෑම තැනකට ක්ෂණිකව යන්න',
      ta: 'உலகளாவிய தேடல் (⌘K) மூலம் உடனடியாக எங்கும் செல்லுங்கள்',
    },
    subtitle: {
      en: 'Search all 121 degrees, 20 state universities, and trilingual UGC guides from any page in one tap.',
      si: 'ඕනෑම පිටුවක සිට උපාධි 121ක්, විශ්වවිද්‍යාල 20ක් සහ ලිපි ක්ෂණිකව සොයා ගන්න.',
      ta: 'எந்தப் பக்கத்திலிருந்தும் 121 பட்டங்கள், 20 பல்கலைக்கழகங்கள் மற்றும் வழிகாட்டிகளை உடனடியாகத் தேடுங்கள்.',
    },
    actions: {
      en: [
        'Tap the Search icon in the top bar (or press ⌘K / Ctrl+K / "/" on desktop) from any page.',
        'Type a 3-digit course code (e.g., 001, 008), university short code (UOM, UOC, UOP), or keyword in EN/සිං/தமி.',
        'Tap any result (or use ↑/↓ + Enter) to jump straight to that degree, university, or guide.',
      ],
      si: [
        'ඕනෑම පිටුවක ඉහළ තීරුවේ ඇති සෙවුම් අයිකනය ඔබන්න (පරිගණකයේ ⌘K / Ctrl+K හෝ "/").',
        'අංක 3 පාඨමාලා කේතය (001, 008), විශ්වවිද්‍යාල කෙටි නම (UOM, UOC) හෝ ඕනෑම වචනයක් ටයිප් කරන්න.',
        'ප්‍රතිඵලයක් මත ක්ලික් කර කෙළින්ම එම උපාධි, විශ්වවිද්‍යාල හෝ බ්ලොග් පිටුවට යන්න.',
      ],
      ta: [
        'எந்தப் பக்கத்திலும் மேல் பட்டியில் உள்ள தேடல் ஐகானைத் தட்டவும் (கணினியில் ⌘K / Ctrl+K / "/").',
        '3 இலக்க குறியீடு (001, 008), பல்கலைக்கழகக் குறுக்கம் (UOM, UOC) அல்லது எந்தச் சொல்லையும் தட்டச்சு செய்யவும்.',
        'எந்த முடிவையும் தட்டி நேரடியாக அந்தப் பட்டம், பல்கலைக்கழகம் அல்லது வழிகாட்டிக்குச் செல்லுங்கள்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Pro Tip: Official UGC Short Codes Work Everywhere',
      si: 'ඉඟිය: නිල කෙටි නාම ඕනෑම තැනක භාවිතා කරන්න',
      ta: 'குறிப்பு: அதிகாரப்பூர்வ குறுக்கங்கள் எங்கும் செயல்படும்',
    },
    ugcRuleBody: {
      en: 'You can search using official Sri Lankan campus abbreviations like UOC, UOP, USJ, UOK, UOM, UOJ, UOR, UCSC, RUSL, SUSL, WUSL, or UWU.',
      si: 'UOC, UOP, USJ, UOK, UOM, UOJ, UOR, UCSC, RUSL, SUSL, WUSL, UWU වැනි නිල කෙටි නාම වලින් ඉක්මනින් සෙවිය හැක.',
      ta: 'UOC, UOP, USJ, UOK, UOM, UOJ, UOR, UCSC, RUSL, SUSL, WUSL, UWU போன்ற குறுக்கங்களைப் பயன்படுத்தி வேகமாகத் தேடலாம்.',
    },
    ugcRuleTone: 'purple',
    ctaHref: '/degrees',
    ctaLabel: {
      en: 'Browse All 121 Degrees →',
      si: 'උපාධි 121ම බලන්න →',
      ta: '121 பட்டங்களையும் பார் →',
    },
  },
  {
    id: 'step-06',
    sectionId: 'sec-explore',
    num: '06',
    shortLabel: { en: 'Degree Page', si: 'උපාධි පිටුව', ta: 'பட்டப் பக்கம்' },
    phaseBadge: { en: 'Deep Dive', si: 'සම්පූර්ණ විස්තර', ta: 'முழு விவரம்' },
    image: '/howto/path-06-universities.png',
    imageAlt: {
      en: 'Step 06 annotated mobile screen of /degrees/001 showing red pins on degree badges and Save/WhatsApp bar, full-width UGC 40/55/5 Seat Split strip, and What You Will Study plus Reality Check',
      si: 'පියවර 06 — /degrees/001 පිටුවේ Save/WhatsApp බොත්තම්, UGC 40/55/5 ආසන බෙදීම සහ විෂය නිර්දේශය දැක්වෙන තිර රූපය',
      ta: 'படி 06 — /degrees/001 பக்கத்தில் Save/WhatsApp, UGC 40/55/5 இட ஒதுக்கீடு மற்றும் பாடத்திட்டம் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Inspect Any Full Degree Page — Syllabus, Reality Check & 40/55/5 Seat Split',
      si: 'සම්පූර්ණ උපාධි පිටුව — විෂය නිර්දේශය, Reality Check සහ 40/55/5 ආසන',
      ta: 'முழு பட்டப் பக்கம் — பாடத்திட்டம், Reality Check & 40/55/5 இடங்கள்',
    },
    subtitle: {
      en: 'Every UGC degree has its own dedicated page with transparent intake quotas, curriculum, and honest career reality.',
      si: 'සෑම UGC උපාධියකටම ආසන බෙදීම, වසරින් වසර විෂය නිර්දේශය සහ රැකියා යථාර්ථය ඇතුළත් වෙනම පිටුවක් ඇත.',
      ta: 'ஒவ்வொரு UGC பட்டத்திற்கும் இட ஒதுக்கீடு, பாடத்திட்டம் மற்றும் வேலைவாய்ப்பு யதார்த்தம் கொண்ட தனிப் பக்கம் உள்ளது.',
    },
    actions: {
      en: [
        'Use Save (bookmarks to your device) or WhatsApp Share at the top to send any degree page to parents or teachers.',
        'Check the full-width UGC 40% Merit / 55% District / 5% EDD Seat Split bar to see the real national intake scale.',
        'Read "What You Will Study" (Year 1–4 roadmap) and "Career Roles & Reality Check" (including Best Fit If You…).',
      ],
      si: [
        'ඕනෑම උපාධියක් සුරැකීමට Save හෝ දෙමාපියන්ට යැවීමට WhatsApp බොත්තම භාවිතා කරන්න.',
        'ජාතික ආසන සංඛ්‍යාව 40% කුසලතා / 55% දිස්ත්‍රික් / 5% EDD ලෙස බෙදෙන ආකාරය බලන්න.',
        '"ඔබ ඉගෙන ගන්නා දේ" (වසර 1–4) සහ "රැකියා අවස්ථා සහ යථාර්ථය (Reality Check)" කියවන්න.',
      ],
      ta: [
        'பட்டத்தைச் சேமிக்க Save அல்லது பெற்றோருக்கு அனுப்ப WhatsApp பொத்தானைப் பயன்படுத்தவும்.',
        'தேசிய இடங்கள் 40% திறமை / 55% மாவட்டம் / 5% EDD எனப் பிரிவதை முழு அகலப் பட்டியில் பாருங்கள்.',
        '"நீங்கள் கற்கும் பாடங்கள்" மற்றும் "வேலைவாய்ப்பு & Reality Check" பகுதியைப் படிக்கவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Rule: Direct Entry vs. Year-2 GPA Selection',
      si: 'නිල UGC නීතිය: ඍජු ප්‍රවේශය vs. දෙවන වසර GPA තේරීම',
      ta: 'அதிகாரப்பூர்வ UGC விதி: நேரடி சேர்க்கை vs. 2ஆம் ஆண்டு GPA',
    },
    ugcRuleBody: {
      en: 'In broad degrees like Engineering (008) and Science (006/013), your Year-1 university GPA decides your Year-2 specialization (e.g., CSE, Civil, Electronic).',
      si: 'ඉංජිනේරු (008) සහ විද්‍යා (006/013) වැනි උපාධිවල ඔබේ විශේෂීකරණය (CSE, Civil, Electronic) තීරණය වන්නේ විශ්වවිද්‍යාලයේ පළමු වසර GPA අනුවයි.',
      ta: 'பொறியியல் (008), அறிவியல் (006/013) போன்ற பட்டங்களில் 1ஆம் ஆண்டு GPA அடிப்படையிலேயே 2ஆம் ஆண்டு சிறப்புத் துறை தேர்வாகும்.',
    },
    ugcRuleTone: 'purple',
    ctaHref: '/degrees/001',
    ctaLabel: {
      en: 'View Medicine (001) Page →',
      si: 'වෛද්‍ය (001) පිටුව බලන්න →',
      ta: 'மருத்துவம் (001) பக்கத்தைப் பார் →',
    },
  },
  {
    id: 'step-07',
    sectionId: 'sec-explore',
    num: '07',
    shortLabel: { en: '25-District Map', si: 'දිස්ත්‍රික් සිතියම', ta: '25 மாவட்ட வரைபடம்' },
    phaseBadge: { en: 'Cutoff Map', si: 'කඩඉම් සිතියම', ta: 'வெட்டுப்புள்ளி வரைபடம்' },
    image: '/howto/path-07-compare.png',
    imageAlt: {
      en: 'Step 07 annotated mobile screen of /degrees/008 showing red pins on the Select District dropdown, 16 EDD vs 9 Non-EDD legend, and clickable 25-district Sri Lanka SVG map',
      si: 'පියවර 07 — /degrees/008 පිටුවේ දිස්ත්‍රික් තේරීම, 16 EDD / 9 Non-EDD සටහන සහ ශ්‍රී ලංකා සිතියම දැක්වෙන තිර රූපය',
      ta: 'படி 07 — /degrees/008 பக்கத்தில் மாவட்டத் தேர்வு, 16 EDD / 9 Non-EDD குறிப்பு & இலங்கை வரைபடத் திரைக்காட்சி',
    },
    title: {
      en: 'Use the 25-District Sri Lanka Map & 4-Year Z-Score Sparkline',
      si: 'දිස්ත්‍රික් 25 ශ්‍රී ලංකා සිතියම සහ වසර 4ක Z-Score ප්‍රවණතා බලන්න',
      ta: '25 மாவட்ட இலங்கை வரைபடம் & 4 ஆண்டு Z-Score போக்கு',
    },
    subtitle: {
      en: 'Tap any district to inspect whether it gets the extra 5% EDD quota and compare 2022–2025 cutoffs.',
      si: 'ඕනෑම දිස්ත්‍රික්කයක් තෝරා එයට අමතර 5% EDD කෝටාව හිමිදැයි සහ 2022–2025 කඩඉම් සසඳන්න.',
      ta: 'எந்த மாவட்டத்தையும் தட்டி அதன் கூடுதல் 5% EDD ஒதுக்கீடு மற்றும் 2022–2025 வெட்டுப்புள்ளிகளைப் பாருங்கள்.',
    },
    actions: {
      en: [
        'Pick your exam district from the dropdown (or tap directly on the Sri Lanka SVG map).',
        'Check the teal 16 EDD (Extra 5% Quota) vs. lavender 9 Non-EDD legend and tap the ⓘ tooltip for plain-language explanations.',
        'Scroll just below the map to inspect the 4-Year Z-Score Sparklines and tap any district row in the 2025 table to lock a highlight across all universities.',
      ],
      si: [
        'ලැයිස්තුවෙන් ඔබේ දිස්ත්‍රික්කය තෝරන්න (හෝ ශ්‍රී ලංකා සිතියම මත කෙළින්ම තට්ටු කරන්න).',
        'ලා කොළ පැහැති EDD දිස්ත්‍රික්ක 16 (අමතර 5% කෝටාව) සහ Non-EDD දිස්ත්‍රික්ක 9 හඳුනාගෙන ⓘ අයිකනයෙන් විස්තර බලන්න.',
        'සිතියමට පහළින් ඇති වසර 4ක ප්‍රවණතා ප්‍රස්ථාර සහ 2025 වගුවේ ඕනෑම පේළියක් මත ක්ලික් කර highlight කර බලන්න.',
      ],
      ta: [
        'பட்டியலில் உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும் (அல்லது இலங்கை வரைபடத்தில் நேரடியாகத் தட்டவும்).',
        'நீல-பச்சை 16 EDD (கூடுதல் 5% ஒதுக்கீடு) vs 9 Non-EDD வேறுபாட்டைப் பார்த்து ⓘ ஐகானில் விளக்கம் காண்க.',
        'வரைபடத்திற்குக் கீழே 4 ஆண்டு Z-Score வரைபடத்தையும் 2025 அட்டவணையில் எந்த வரிசையையும் தட்டி ஒப்பிடவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Rule: 3-Year School Attendance = Your District',
      si: 'නිල UGC නීතිය: දිස්ත්‍රික්කය තීරණය වන්නේ පාසල් පැමිණීම මතයි',
      ta: 'அதிகாரப்பூர்வ UGC விதி: 3 ஆண்டு பாடசாலை வருகை = மாவட்டம்',
    },
    ugcRuleBody: {
      en: 'Your UGC quota district is determined by the district of the school where you studied for the 3 years prior to sitting A/Ls — NOT your home address or exam center.',
      si: 'ඔබේ UGC දිස්ත්‍රික්කය තීරණය වන්නේ නිවසේ ලිපිනය අනුව නොව, උසස් පෙළට පෙර වසර 3ක් අධ්‍යාපනය ලැබූ පාසල පිහිටි දිස්ත්‍රික්කය අනුවයි.',
      ta: 'உங்கள் UGC மாவட்டம் வீட்டு முகவரி அல்ல — உ/த பரீட்சைக்கு முன் 3 ஆண்டுகள் படித்த பாடசாலை அமைந்த மாவட்டமே கணக்கிடப்படும்.',
    },
    ugcRuleTone: 'amber',
    ctaHref: '/degrees/008',
    ctaLabel: {
      en: 'Explore Engineering Map →',
      si: 'ඉංජිනේරු සිතියම බලන්න →',
      ta: 'பொறியியல் வரைபடத்தைப் பார் →',
    },
  },
  {
    id: 'step-08',
    sectionId: 'sec-explore',
    num: '08',
    shortLabel: { en: 'Universities', si: 'විශ්වවිද්‍යාල', ta: 'பல்கலைக்கழகங்கள்' },
    phaseBadge: { en: 'Campuses', si: 'විශ්වවිද්‍යාල', ta: 'வளாகங்கள்' },
    image: '/howto/path-08-unicodes.png',
    imageAlt: {
      en: 'Step 08 annotated mobile screen of /universities/university-of-kelaniya showing red pins on the university header and crest, Official Website and Google Maps link chips, and offered degree cards',
      si: 'පියවර 08 — කැලණිය විශ්වවිද්‍යාල පිටුවේ ලාංඡනය, නිල වෙබ්/Google Maps සබැඳි සහ උපාධි කාඩ්පත් දැක්වෙන තිර රූපය',
      ta: 'படி 08 — களனி பல்கலைக்கழகப் பக்கத்தில் சின்னம், இணையதளம்/Google Maps & வழங்கப்படும் பட்டங்களைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Browse State Universities, Google Maps & Official Portals',
      si: 'රාජ්‍ය විශ්වවිද්‍යාල, Google Maps සහ නිල වෙබ් අඩවි බලන්න',
      ta: 'அரச பல்கலைக்கழகங்கள், Google Maps & அதிகாரப்பூர்வ தளங்கள்',
    },
    subtitle: {
      en: 'Inspect all 20 state universities and campuses with verified websites, Google Maps locations, and every course offered.',
      si: 'ශ්‍රී ලංකාවේ රාජ්‍ය විශ්වවිද්‍යාල සහ ආයතන 20හිම නිල වෙබ් අඩවි, Google Maps පිහිටීම් සහ පාඨමාලා බලන්න.',
      ta: '20 அரச பல்கலைக்கழகங்கள் மற்றும் வளாகங்களின் இணையதளம், Google Maps மற்றும் அனைத்து பாடநெறிகளையும் பாருங்கள்.',
    },
    actions: {
      en: [
        'Check the campus city, province, total offered UGC degree count, and official university crest at the top.',
        'Swipe the single-line chips to open the Official Website, Google Maps location, or verified university social channels.',
        'Tap any offered degree card below to jump straight to its 2025 district cutoffs and syllabus.',
      ],
      si: [
        'විශ්වවිද්‍යාලයේ නගරය, පළාත, පිරිනමන UGC උපාධි ගණන සහ නිල ලාංඡනය ඉහළින් බලන්න.',
        'නිල වෙබ් අඩවිය, Google Maps පිහිටීම සහ නිල සමාජ මාධ්‍ය විවෘත කිරීමට එක් පේළියේ ඇති බොත්තම් භාවිතා කරන්න.',
        'පහළ ඇති ඕනෑම උපාධි කාඩ්පතක් මත ක්ලික් කර එහි 2025 කඩඉම් සහ විෂය නිර්දේශය බලන්න.',
      ],
      ta: [
        'பல்கலைக்கழக நகரம், மாகாணம், வழங்கப்படும் UGC பட்டங்கள் மற்றும் அதிகாரப்பூர்வ சின்னத்தை மேலே பாருங்கள்.',
        'அதிகாரப்பூர்வ இணையதளம், Google Maps மற்றும் சமூக ஊடகங்களைத் திறக்க ஒற்றை வரி பொத்தான்களைப் பயன்படுத்தவும்.',
        'கீழே உள்ள எந்தப் பட்ட அட்டையையும் தட்டி அதன் 2025 வெட்டுப்புள்ளிகளைப் பாருங்கள்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Pro Tip: Always Verify the Actual Faculty City',
      si: 'ඉඟිය: පීඨය පිහිටි සැබෑ නගරය තහවුරු කරගන්න',
      ta: 'குறிப்பு: பீடம் அமைந்த உண்மையான நகரத்தைச் சரிபார்க்கவும்',
    },
    ugcRuleBody: {
      en: 'Some faculties are located far from the main campus — for example, Jaffna Engineering is in Kilinochchi and Ruhuna Engineering is in Hapugala (Galle).',
      si: 'සමහර පීඨ ප්‍රධාන විශ්වවිද්‍යාලයෙන් දුරින් පිහිටයි — උදා: යාපනය ඉංජිනේරු පීඨය කිලිනොච්චියේ සහ රුහුණ ඉංජිනේරු පීඨය ගාල්ලේ (හපුගල) පිහිටා ඇත.',
      ta: 'சில பீடங்கள் முதன்மை வளாகத்திலிருந்து தொலைவில் உள்ளன — எ.கா. யாழ் பொறியியல் கிளிநொச்சியிலும், ருஹுண பொறியியல் காலியிலும் உள்ளன.',
    },
    ugcRuleTone: 'green',
    ctaHref: '/universities',
    ctaLabel: {
      en: 'Browse All Universities →',
      si: 'සියලු විශ්වවිද්‍යාල බලන්න →',
      ta: 'அனைத்து பல்கலைக்கழகங்களும் →',
    },
  },

  // ── SECTION 3: COMPARE, SHORTLIST & PREPARE TO APPLY (09–12) ─────────────
  {
    id: 'step-09',
    sectionId: 'sec-apply',
    num: '09',
    shortLabel: { en: 'Compare', si: 'සංසන්දනය', ta: 'ஒப்பீடு' },
    phaseBadge: { en: 'Side-by-Side', si: 'සැසඳුම', ta: 'பக்கவாட்டு ஒப்பீடு' },
    image: '/howto/path-09-backups.png',
    imageAlt: {
      en: 'Step 09 annotated mobile screen of the Compare tab showing red pins on compared degree cards, auto-winner badges and 4-year odds, and Add to Uni-Code Table button',
      si: 'පියවර 09 — Compare ටැබයේ සංසන්දනය කළ උපාධි, Auto-Winner ලේබල් සහ Add to Uni-Code Table බොත්තම දැක්වෙන තිර රූපය',
      ta: 'படி 09 — Compare தாவலில் ஒப்பிடப்பட்ட பட்டங்கள், Auto-Winner & Add to Uni-Code Table பொத்தான் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Compare Up to 3 Degrees Side-by-Side',
      si: 'උපාධි 3ක් දක්වා එකිනෙක සංසන්දනය කරන්න',
      ta: '3 பட்டங்கள் வரை பக்கவாட்டில் ஒப்பிடுங்கள்',
    },
    subtitle: {
      en: 'Put tough choices head-to-head across duration, intake seats, 4-year cutoffs, accreditation, and career reality.',
      si: 'කාලසීමාව, ආසන සංඛ්‍යාව, වසර 4ක කඩඉම්, පිළිගැනීම සහ රැකියා යථාර්ථය එකවර සසඳා තීරණය ගන්න.',
      ta: 'காலம், இடங்கள், 4 ஆண்டு வெட்டுப்புள்ளிகள், அங்கீகாரம் & வேலைவாய்ப்பை நேருக்கு நேர் ஒப்பிட்டு முடிவு எடுங்கள்.',
    },
    actions: {
      en: [
        'Open the Compare tab from the navigation bar after picking up to 3 courses from your results.',
        'Review side-by-side Option A / B / C cards, Auto-Winner highlights, and 4-year district cutoff odds.',
        'Tap "+ Add to Uni-Code Table" directly on the winning degree to lock it into your preference list.',
      ],
      si: [
        'ප්‍රතිඵල වලින් උපාධි 3ක් දක්වා තේරූ පසු Compare ටැබය විවෘත කරන්න.',
        'Option A / B / C කාඩ්පත්, Auto-Winner ඉඟි සහ වසර 4ක කඩඉම් අවස්ථා එකිනෙක සසඳන්න.',
        'ඔබ තෝරාගත් හොඳම උපාධිය මත "+ Add to Uni-Code Table" ඔබා ලැයිස්තුවට එක් කරන්න.',
      ],
      ta: [
        'முடிவுகளில் 3 பாடநெறிகள் வரை தேர்ந்தெடுத்த பிறகு Compare தாவலைத் திறக்கவும்.',
        'Option A / B / C அட்டைகள், Auto-Winner மற்றும் 4 ஆண்டு வெட்டுப்புள்ளி வாய்ப்புகளை ஒப்பிடுங்கள்.',
        'சிறந்த தேர்வில் "+ Add to Uni-Code Table" ஐத் தட்டி உங்கள் பட்டியலில் சேர்க்கவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Pro Tip: Smart Stream Lock Prevents Invalid Pairs',
      si: 'ඉඟිය: නිවැරදි විෂය ධාරා සැසඳුම',
      ta: 'குறிப்பு: Smart Stream Lock தவறான ஒப்பீட்டைத் தவிர்க்கும்',
    },
    ugcRuleBody: {
      en: 'Compare defaults to compatible A/L stream degrees so you never waste time comparing courses you cannot enter — O/L students can toggle Cross-Stream Mode ON anytime.',
      si: 'ඔබේ A/L විෂය ධාරාවට ගැලපෙන උපාධි පමණක් සැසඳීමට මෙය උදව් වේ — O/L සිසුන්ට අවශ්‍ය නම් Cross-Stream Mode ON කළ හැක.',
      ta: 'உங்கள் உ/த பிரிவுக்குப் பொருந்தும் பட்டங்களை மட்டுமே ஒப்பிட உதவும் — O/L மாணவர்கள் Cross-Stream Mode ஐ ON செய்யலாம்.',
    },
    ugcRuleTone: 'purple',
    ctaHref: '/finder?tab=compare',
    ctaLabel: {
      en: 'Open Compare Tab →',
      si: 'Compare ටැබය විවෘත කරන්න →',
      ta: 'Compare தாவலைத் திற →',
    },
  },
  {
    id: 'step-10',
    sectionId: 'sec-apply',
    num: '10',
    shortLabel: { en: 'Uni-Codes', si: 'Uni-Code', ta: 'Uni-Codes' },
    phaseBadge: { en: 'Boat Rule', si: 'Boat නීතිය', ta: 'Boat விதி' },
    image: '/howto/path-10-blog.png',
    imageAlt: {
      en: 'Step 10 annotated mobile screen of the Uni-Code Preference Table tab showing red pins on Export/Print A4 Sheet button, numbered Uni-Code cards, and up/down priority reorder arrows',
      si: 'පියවර 10 — Uni-Code ලැයිස්තුවේ Export/Print A4 බොත්තම, Uni-Code අංක සහ ↑/↓ අනුපිළිවෙළ වෙනස් කරන ඊතල දැක්වෙන තිර රූපය',
      ta: 'படி 10 — Uni-Code பட்டியலில் Export/Print A4 பொத்தான், Uni-Code எண்கள் & ↑/↓ வரிசை அம்புகளைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Build Your Ordered Uni-Code Preference Table (Boat Rule)',
      si: 'නිල UGC Uni-Code කැමැත්තේ පිළිවෙළ සකසන්න (Boat නීතිය)',
      ta: 'உங்கள் UGC Uni-Code விருப்ப வரிசையை உருவாக்குங்கள் (Boat விதி)',
    },
    subtitle: {
      en: 'Order Stretch dream choices ON TOP and Safe 4/4 backups AT THE BOTTOM — then export CSV or print your A4 sheet.',
      si: 'සිහින (Stretch) උපාධි ඉහළින් සහ ආරක්ෂිත (Safe 4/4) උපාධි පහළින් තබා CSV හෝ A4 මුද්‍රණ පිටපතක් ලබාගන්න.',
      ta: 'கனவு (Stretch) பட்டங்களை மேலே, பாதுகாப்பான (Safe 4/4) பட்டங்களைக் கீழே அமைத்து CSV அல்லது A4 தாளை அச்சிடுங்கள்.',
    },
    actions: {
      en: [
        'Use the top toolbar to Export CSV, share via WhatsApp, or click "Export / Print A4 Sheet" for a clean paper copy.',
        'Verify every exact Uni-Code (e.g., 008G, 012A) and priority rank (#1, #2, #3… up to 125 choices).',
        'Tap ↑ / ↓ arrows to put Dream/Stretch picks at the TOP and Safe 4/4 backups at the BOTTOM.',
      ],
      si: [
        'CSV බාගැනීමට, WhatsApp හරහා යැවීමට හෝ "Export / Print A4 Sheet" මගින් මුද්‍රණ පිටපතක් ගැනීමට ඉහළ බොත්තම් භාවිතා කරන්න.',
        'සෑම නිවැරදි Uni-Code අංකයක්ම (උදා: 008G, 012A) සහ ප්‍රමුඛතා අංකය (#1, #2, #3…) පරීක්ෂා කරන්න.',
        '↑ / ↓ ඊතල භාවිතයෙන් සිහින (Stretch) උපාධි ඉහළින් සහ ආරක්ෂිත (Safe) උපාධි පහළින් තබන්න.',
      ],
      ta: [
        'CSV பதிவிறக்கம், WhatsApp பகிர்வு அல்லது "Export / Print A4 Sheet" மூலம் அச்சுப் பிரதி எடுக்க மேல் பொத்தான்களைப் பயன்படுத்தவும்.',
        'ஒவ்வொரு துல்லியமான Uni-Code (எ.கா. 008G, 012A) மற்றும் முன்னுரிமை வரிசையை (#1, #2, #3…) சரிபார்க்கவும்.',
        '↑ / ↓ அம்புகளைப் பயன்படுத்தி Stretch பட்டங்களை மேலே மற்றும் Safe 4/4 பட்டங்களைக் கீழே வரிசைப்படுத்தவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Rule: How the Computer & "Boat" Upgrade Work',
      si: 'නිල UGC නීතිය: පරිගණක තේරීම සහ "Boat" උසස්වීම්',
      ta: 'அதிகாரப்பூர்வ UGC விதி: கணினித் தேர்வு & "Boat" உயர்வு',
    },
    ugcRuleBody: {
      en: 'UGC checks your list from #1 downwards and STOPS at the FIRST cutoff you clear. Register online (Rs. 50) for your first offer so you automatically move UP via the "Boat" if higher vacancies open.',
      si: 'UGC පරිගණකය #1 සිට පහළට පරීක්ෂා කර ඔබ සමත් වන පළමු කඩඉමේදී නවතී. පළමු තේරීමට රු. 50 ගෙවා ලියාපදිංචි වීමෙන් ඉහළ පුරප්පාඩු ලැබුණු විට Boat මගින් ඉහළට යා හැක.',
      ta: 'UGC கணினி #1 இலிருந்து கீழே சரிபார்த்து நீங்கள் கடக்கும் முதல் வெட்டுப்புள்ளியில் நிற்கும். முதல் வாய்ப்பிற்கு ரூ. 50 செலுத்திப் பதிவு செய்தால் காலியிடங்களில் Boat மூலம் மேலே உயரலாம்.',
    },
    ugcRuleTone: 'amber',
    ctaHref: '/finder?tab=builder',
    ctaLabel: {
      en: 'Open Uni-Code Table →',
      si: 'Uni-Code ලැයිස්තුව විවෘත කරන්න →',
      ta: 'Uni-Code பட்டியலைத் திற →',
    },
    showOrderingComparison: true,
  },
  {
    id: 'step-11',
    sectionId: 'sec-apply',
    num: '11',
    shortLabel: { en: 'Saved & Blog', si: 'සුරැකි සහ බ්ලොග්', ta: 'சேமித்தவை & வலைப்பதிவு' },
    phaseBadge: { en: 'Shortlist', si: 'සුරැකුම් ලැයිස්තුව', ta: 'சேமிப்புப் பட்டியல்' },
    image: '/howto/path-11-saved.png',
    imageAlt: {
      en: 'Step 11 annotated mobile screen showing the open Saved Shortlist drawer with red pins on the Degrees/Unis/Articles tabs, saved degree items, and quick Remove/Open links',
      si: 'පියවර 11 — Saved Shortlist ලාච්චුවේ උපාධි/විශ්වවිද්‍යාල/ලිපි ටැබ් සහ සුරැකි අයිතම දැක්වෙන තිර රූපය',
      ta: 'படி 11 — Saved Shortlist சாளரத்தில் பட்டங்கள்/பல்கலை./கட்டுரைகள் தாவல்கள் மற்றும் சேமித்த உருப்படிகளைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Save Shortlists (Saved Drawer) & Read Trilingual UGC Rules',
      si: 'සුරැකි ලැයිස්තුව (Saved Drawer) සහ ත්‍රෛභාෂා UGC ලිපි කියවන්න',
      ta: 'சேமித்த பட்டியல் (Saved Drawer) & மும்மொழி UGC வழிகாட்டிகள்',
    },
    subtitle: {
      en: 'Bookmark degrees, universities, and blog guides privately on your own device — zero login needed.',
      si: 'ගිණුමක් නොමැතිවම ඔබේ දුරකථනයේ උපාධි, විශ්වවිද්‍යාල සහ බ්ලොග් ලිපි සුරකින්න.',
      ta: 'கணக்கு இல்லாமலேயே உங்கள் சாதனத்தில் பட்டங்கள், பல்கலைக்கழகங்கள் மற்றும் கட்டுரைகளைச் சேமித்து வையுங்கள்.',
    },
    actions: {
      en: [
        'Tap the Bookmark icon on any degree, university, or blog guide — open your Saved Drawer anytime from the top Navbar.',
        'Switch between Saved Degrees, Universities, and Articles tabs to review your entire shortlist in one place.',
        'Visit /blog for plain-language guides on Section 1.7 2nd-shy rules, 40/55/5 quotas, Aptitude Tests, and CGT 30%.',
      ],
      si: [
        'ඕනෑම උපාධියක, විශ්වවිද්‍යාලයක හෝ ලිපියක Save ඔබන්න — ඉහළ තීරුවෙන් ඕනෑම වේලාවක Saved Drawer විවෘත කරන්න.',
        'සුරැකි උපාධි, විශ්වවිද්‍යාල සහ ලිපි ටැබ් 3 අතර මාරු වී ඔබේ සම්පූර්ණ ලැයිස්තුව බලන්න.',
        '1.7 2nd-shy නීති, 40/55/5 කෝටා, අභියෝග්‍යතා පරීක්ෂණ සහ CGT 30% පිළිබඳ ලිපි සඳහා /blog වෙත යන්න.',
      ],
      ta: [
        'எந்தப் பட்டம், பல்கலைக்கழகம் அல்லது கட்டுரையிலும் Save தட்டி மேல் பட்டியிலிருந்து Saved Drawer ஐத் திறக்கவும்.',
        'சேமித்த பட்டங்கள், பல்கலைக்கழகங்கள் மற்றும் கட்டுரைகள் தாவல்களுக்கு இடையே மாறிப் பாருங்கள்.',
        'பிரிவு 1.7 2nd-shy விதிகள், 40/55/5 ஒதுக்கீடு, உளச்சார்பு பரீட்சை & CGT 30% வழிகாட்டிகளுக்கு /blog செல்லுங்கள்.',
      ],
    },
    ugcRuleTitle: {
      en: '100% Private on Your Device',
      si: '100% පෞද්ගලිකයි — ඔබේ උපාංගයේම සුරැකේ',
      ta: 'உங்கள் சாதனத்தில் 100% தனியுரிமை',
    },
    ugcRuleBody: {
      en: 'Your saved shortlist, A/L grades, Z-Score, and checklist progress are stored strictly in your browser’s localStorage and are never transmitted to any server.',
      si: 'ඔබේ සුරැකි ලැයිස්තුව, A/L සාමාර්ථ, Z-Score සහ පිරික්සුම් ප්‍රගතිය ඔබේ බ්‍රවුසරයේ පමණක් සුරැකෙන අතර කිසිදු සේවාදායකයකට යවන්නේ නැත.',
      ta: 'உங்கள் சேமிப்புப் பட்டியல், உ/த தரங்கள், Z-Score & சரிபார்ப்புப் பட்டியல் உங்கள் உலாவியில் மட்டுமே சேமிக்கப்படும்.',
    },
    ugcRuleTone: 'green',
    ctaHref: '/blog',
    ctaLabel: {
      en: 'Read Trilingual Blog Guides →',
      si: 'UGC බ්ලොග් ලිපි කියවන්න →',
      ta: 'UGC வழிகாட்டி கட்டுரைகள் →',
    },
  },
  {
    id: 'step-12',
    sectionId: 'sec-apply',
    num: '12',
    shortLabel: { en: 'Checklist', si: 'පිරික්සුම', ta: 'சரிபார்ப்பு' },
    phaseBadge: { en: 'Apply Ready', si: 'අයදුම් සූදානම', ta: 'விண்ணப்பத் தயார்' },
    image: '/howto/path-12-checklist.png',
    imageAlt: {
      en: 'Step 12 annotated mobile screen of /ugc-handbook showing red pins on the UGC Application Readiness Checklist progress counter, interactive checkboxes, and official portal verification links',
      si: 'පියවර 12 — /ugc-handbook පිටුවේ අයදුම්පත් සූදානම් කිරීමේ පිරික්සුම් ලැයිස්තුව, ප්‍රගති තීරුව සහ සලකුණු කොටු දැක්වෙන තිර රූපය',
      ta: 'படி 12 — /ugc-handbook பக்கத்தில் விண்ணப்பத் தயார்நிலை சரிபார்ப்புப் பட்டியல் மற்றும் முன்னேற்றப் பட்டியைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Print Your A4 Uni-Code Sheet & Complete the UGC Readiness Checklist',
      si: 'A4 Uni-Code පත්‍රිකාව මුද්‍රණය කර UGC පිරික්සුම් ලැයිස්තුව සම්පූර්ණ කරන්න',
      ta: 'A4 Uni-Code தாளை அச்சிட்டு UGC சரிபார்ப்புப் பட்டியலை முடிக்கவும்',
    },
    subtitle: {
      en: 'Tick off all 7 required UGC documents on /ugc-handbook before logging into ugc.ac.lk to submit.',
      si: 'ugc.ac.lk වෙත පිවිස අයදුම්පත ඉදිරිපත් කිරීමට පෙර අත්‍යවශ්‍ය ලේඛන 7ම /ugc-handbook හි සලකුණු කර තහවුරු කරගන්න.',
      ta: 'ugc.ac.lk இல் விண்ணப்பிக்கும் முன் தேவையான 7 ஆவணங்களையும் /ugc-handbook இல் சரிபார்த்து உறுதிசெய்யுங்கள்.',
    },
    actions: {
      en: [
        'Track your "X / 7 Ready" progress bar on /ugc-handbook (saved automatically on your phone).',
        'Tick off NIC, Birth Certificate, A/L Result Sheet, O/L Certificate, 3-Year School Attendance, Principal/JP Certification, and Aptitude Test notices.',
        'Keep your printed A4 Uni-Code sheet beside you and verify final deadlines directly on ugc.ac.lk.',
      ],
      si: [
        '/ugc-handbook පිටුවේ ඇති "X / 7 Ready" ප්‍රගති තීරුවෙන් ඔබේ සූදානම පරීක්ෂා කරන්න.',
        'NIC, උප්පැන්න සහතිකය, A/L සහ O/L ප්‍රතිඵල, වසර 3 පාසල් පැමිණීම, විදුහල්පති/JP සහතිකය සහ අභියෝග්‍යතා අයදුම්පත් සලකුණු කරන්න.',
        'මුද්‍රණය කළ A4 Uni-Code පත්‍රිකාව ළඟ තබාගෙන අවසන් දින නිල ugc.ac.lk වෙබ් අඩවියෙන් තහවුරු කරගන්න.',
      ],
      ta: [
        '/ugc-handbook பக்கத்தில் "X / 7 Ready" முன்னேற்றப் பட்டியைக் கண்காணிக்கவும் (உங்கள் தொலைபேசியில் தானாகச் சேமிக்கப்படும்).',
        'NIC, பிறப்புச் சான்றிதழ், உ/த & சா/த சான்றிதழ்கள், 3 ஆண்டு பாடசாலை வருகை, அதிபர்/JP சான்று & உளச்சார்பு பரீட்சைகளைச் சரிபார்க்கவும்.',
        'அச்சிட்ட A4 Uni-Code தாளை அருகில் வைத்து இறுதித் திகதிகளை ugc.ac.lk இல் உறுதிப்படுத்தவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Final Verification: Always Confirm on Official Portals',
      si: 'අවසන් තහවුරු කිරීම: නිල වෙබ් අඩවි පරීක්ෂා කරන්න',
      ta: 'இறுதி உறுதிப்படுத்தல்: அதிகாரப்பூர்வ தளங்களில் சரிபார்க்கவும்',
    },
    ugcRuleBody: {
      en: 'Always verify final closing dates, Uni-Code changes, and Gazette criteria directly on ugc.ac.lk, doenets.lk, ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, and studentloans.mohe.gov.lk.',
      si: 'අවසන් අයදුම්පත් භාරගන්නා දින සහ ගැසට් නිර්ණායක සැමවිටම ugc.ac.lk, doenets.lk, ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk සහ studentloans.mohe.gov.lk වලින් තහවුරු කරගන්න.',
      ta: 'இறுதித் திகதிகள் மற்றும் வர்த்தமானி விதிகளை எப்போதும் ugc.ac.lk, doenets.lk, ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk & studentloans.mohe.gov.lk இல் உறுதிப்படுத்தவும்.',
    },
    ugcRuleTone: 'purple',
    ctaHref: '/ugc-handbook',
    ctaLabel: {
      en: 'Open Readiness Checklist →',
      si: 'පිරික්සුම් ලැයිස්තුව විවෘත කරන්න →',
      ta: 'சரிபார்ப்புப் பட்டியலைத் திற →',
    },
  },
];

export const ORDERING_COMPARISON = {
  wrongTitle: {
    en: 'Wrong Order (Safe Put First)',
    si: 'වැරදි පිළිවෙළ (Safe උඩින් දැමීම)',
    ta: 'தவறான வரிசை (Safe மேலே)',
  },
  wrongDesc: {
    en: 'You get locked into #1 and UGC NEVER checks #2.',
    si: '#1 ලැබුණු වහාම නවතින නිසා #2 කවදාවත් ලැබෙන්නේ නැත.',
    ta: '#1 கிடைத்ததும் நின்றுவிடும்; #2 ஒருபோதும் சரிபார்க்கப்படாது.',
  },
  wrongItems: [
    { rank: '#1', code: '013A', name: 'Physical Science (Safe)', tag: 'Locked Here' },
    { rank: '#2', code: '008G', name: 'Engineering — UOM (Stretch)', tag: 'Skipped!' },
  ],
  rightTitle: {
    en: 'Winning Order (Dream → Safe)',
    si: 'නිවැරදි පිළිවෙළ (Dream → Safe)',
    ta: 'சரியான வரிசை (Dream → Safe)',
  },
  rightDesc: {
    en: 'UGC tries #1 first, falls back to #2, and upgrades you later via Boat.',
    si: '#1 මුලින් පරීක්ෂා කර, නැතිනම් #2 දී පසුව Boat මගින් #1ට උසස් කරයි.',
    ta: '#1 முதலில் முயற்சித்து, இல்லையெனில் #2 வழங்கி பின்னர் Boat மூலம் உயர்த்தும்.',
  },
  rightItems: [
    { rank: '#1', code: '008G', name: 'Engineering — UOM (Stretch)', tag: 'Tried First' },
    { rank: '#2', code: '013A', name: 'Physical Science (Safe)', tag: 'Safety Net' },
  ],
};

// Backwards-compatible alias for layout.tsx JSON-LD
export const HOWTO_STEPS = VISUAL_PATH_STEPS;
