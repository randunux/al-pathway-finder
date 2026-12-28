export interface TriText {
  en: string;
  si: string;
  ta: string;
}

export interface VisualPathStep {
  id: string;
  num: string;
  shortLabel: TriText;
  phaseBadge: TriText;
  image: string;
  imageAlt: TriText;
  title: TriText;
  subtitle: TriText;
  actions: { en: string[]; si: string[]; ta: string[] };
  ugcRuleTitle: TriText;
  ugcRuleBody: TriText;
  ugcRuleTone: 'purple' | 'green' | 'amber' | 'rose';
  showOrderingComparison?: boolean;
}

export const ORDERING_COMPARISON = {
  wrongTitle: {
    en: '❌ Wrong Order (Z-Score: 1.7200)',
    si: '❌ වැරදි පෙළගැස්ම (Z-Score: 1.7200)',
    ta: '❌ தவறான வரிசை (Z-Score: 1.7200)',
  },
  wrongDesc: {
    en: 'Safe course put at #1 (cutoff 1.1850). UGC gives #1 and STOPS—you lose #2 UCSC Computer Science (1.6800) forever!',
    si: 'අඩු කඩඉමක් ඇති Safe පාඨමාලාවක් #1ට දමා ඇත. UGC #1 ලබා දී නතර වේ—ලකුණු තිබුණද #2 UCSC (1.6800) සදහටම අහිමි වේ!',
    ta: 'Safe பட்டம் #1 இல் உள்ளது. UGC #1 ஐ வழங்கி நிறுத்திவிடும்—புள்ளி இருந்தும் #2 UCSC (1.6800) கிடைக்காது!',
  },
  wrongItems: [
    { rank: '#1', code: '013C', name: 'Physical Science (Cutoff 1.1850)', tag: 'Selected & Stops!' },
    { rank: '#2', code: '012C', name: 'UCSC Computer Sci (Cutoff 1.6800)', tag: 'Lost Forever' },
  ],
  rightTitle: {
    en: '✅ Winning Order (Z-Score: 1.7200)',
    si: '✅ නිවැරදි පෙළගැස්ම (Z-Score: 1.7200)',
    ta: '✅ சரியான வரிசை (Z-Score: 1.7200)',
  },
  rightDesc: {
    en: '#1 Dream Stretch checked first (open for Boats!), #2 Realistic UCSC selected, #3 Safe 4/4 sits ready as safety net!',
    si: '#1 සිහින Stretch පළමුව පරීක්ෂා වේ (බෝට්ටු සඳහාද විවෘතයි!), #2 UCSC තේරී පත් වේ, #3 ආරක්ෂාවට පහළින් ඇත!',
    ta: '#1 கனவு Stretch முதலில் பார்க்கப்படும் (Boat வாய்ப்பு!), #2 UCSC தேர்வாகும், #3 பாதுகாப்பிற்குக் கீழே உள்ளது!',
  },
  rightItems: [
    { rank: '#1', code: '008G', name: 'Moratuwa Eng — Dream (1.8500)', tag: 'Boat Eligible' },
    { rank: '#2', code: '012C', name: 'UCSC Computer Sci (1.6800)', tag: 'Selected! 🎉' },
    { rank: '#3', code: '013C', name: 'Physical Science — Safe (1.1850)', tag: 'Safety Net' },
  ],
};

export const VISUAL_PATH_STEPS: VisualPathStep[] = [
  {
    id: 'step-01',
    num: '01',
    shortLabel: { en: 'Enter Results', si: 'ප්‍රතිඵල', ta: 'முடிவுகள்' },
    phaseBadge: { en: 'Start Here', si: 'ආරම්භය', ta: 'தொடக்கம்' },
    image: '/howto/path-01-input.png',
    imageAlt: {
      en: 'Step 1: Enter GCE A/L stream, exam district, Z-Score, and 3 subject grades using the top language switcher and input form in A/L Pathway Finder',
      si: 'පියවර 1: A/L Pathway Finder හි භාෂාව, A/L විෂය ධාරාව, දිස්ත්‍රික්කය, Z-Score සහ විෂය සාමාර්ථ 3 ඇතුළත් කරන තිර රූපය',
      ta: 'படி 1: A/L Pathway Finder-இல் மொழி, A/L பிரிவு, மாவட்டம், Z-Score மற்றும் 3 பாடச் சித்திகளை உள்ளிடும் திரைக்காட்சி',
    },
    title: {
      en: 'Pick Language, Stream, District, Z-Score & 3 Subjects',
      si: 'භාෂාව, විෂය ධාරාව, දිස්ත්‍රික්කය, Z-Score සහ විෂයන් 3 ඇතුළත් කරන්න',
      ta: 'மொழி, பிரிவு, மாவட்டம், Z-Score & 3 பாடங்களை உள்ளிடவும்',
    },
    subtitle: {
      en: 'Start at the top of the home page with your official A/L result sheet.',
      si: 'ඔබේ නිල උසස් පෙළ ප්‍රතිඵල පත්‍රය අතැතිව මුල් පිටුවේ ඉහළින්ම ආරම්භ කරන්න.',
      ta: 'உங்கள் அதிகாரப்பூர்வ A/L முடிவுத் தாளுடன் முகப்புப் பக்கத்தின் மேலிருந்து தொடங்கவும்.',
    },
    actions: {
      en: [
        'Switch between English, සිංහල, and தமிழ் anytime at the top-right—or tap "Blog" right next to it to read handbook-backed A/L & UGC guides.',
        'Choose your A/L Stream, your exam District, and type your exact Z-Score (e.g., 1.6500).',
        'Pick your exact 3 A/L subjects and grades (A / B / C / S). If you did mixed subjects (like Maths + Physics + ICT), the app auto-switches to "Common" and matches exact subject rules.',
      ],
      si: [
        'ඉහළ දකුණු කෙළවරේ ඇති බොත්තම් මගින් English, සිංහල හෝ தமிழ் මාරු කරන්න—එසේම එයට යාබද "බ්ලොග්" බොත්තමෙන් UGC නීති සහ මාර්ගෝපදේශ කියවන්න.',
        'ඔබේ A/L විෂය ධාරාව, විභාග දිස්ත්‍රික්කය සහ නිවැරදි Z-Score අගය (උදා: 1.6500) ඇතුළත් කරන්න.',
        'ඔබේ A/L විෂයන් 3 සහ සාමාර්ථ (A / B / C / S) තෝරන්න. මිශ්‍ර විෂයන් (උදා: Maths + Physics + ICT) තේරූ විට යෙදුම ඉබේම "Common" වෙත මාරු වී නිවැරදිව ගලපයි.',
      ],
      ta: [
        'மேல் வலதுபுறத்தில் English, සිංහල அல்லது தமிழ் மொழியை மாற்றலாம்—அதன் அருகிலுள்ள "வலைப்பதிவு" பொத்தானை அழுத்தி UGC வழிகாட்டிகளைப் படிக்கலாம்.',
        'உங்கள் A/L பிரிவு, தேர்வு மாவட்டம் மற்றும் சரியான Z-Score ஐ (எ.கா: 1.6500) உள்ளிடவும்.',
        'உங்கள் 3 A/L பாடங்களையும் பெறுபேறுகளையும் (A / B / C / S) தேர்ந்தெடுக்கவும். கலப்புப் பாடங்களாயின் செயலி தானாகவே "Common" பிரிவுக்கு மாறிப் பொருத்தும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Official UGC Minimum Baseline',
      si: 'නිල UGC අවම මූලික සුදුසුකම',
      ta: 'அதிகாரப்பூர்வ UGC அடிப்படைத் தகுதி',
    },
    ugcRuleBody: {
      en: 'To apply for any UGC state university degree, you must pass at least 3 A/L subjects ("S" or above) in ONE sitting AND score at least 30% (30 marks) in the Common General Test (within 3 attempts).',
      si: 'රාජ්‍ය විශ්වවිද්‍යාල වරම් ලැබීමට එකම වාරයකදී විෂයන් 3කින් අවම "S" සාමාර්ථ 3ක් සහ සාමාන්‍ය පොදු පරීක්ෂණයට ලකුණු 30%ක් හෝ වැඩි ගණනක් (උත්සාහයන් 3ක් ඇතුළත) අනිවාර්ය වේ.',
      ta: 'அரச பல்கலைக்கழகப் பட்டத்திற்கு ஒரே அமர்வில் 3 பாடங்களில் குறைந்தது "S" சித்தியும், பொதுப் பரீட்சையில் குறைந்தது 30% புள்ளிகளும் (3 முயற்சிகளுக்குள்) அவசியம்.',
    },
    ugcRuleTone: 'purple',
  },

  {
    id: 'step-02',
    num: '02',
    shortLabel: { en: 'O/L & Search', si: 'O/L සහ සෙවීම', ta: 'O/L & தேடல்' },
    phaseBadge: { en: 'Eligibility Check', si: 'සුදුසුකම් පරීක්ෂාව', ta: 'தகுதிச் சரிபார்ப்பு' },
    image: '/howto/path-02-options.png',
    imageAlt: {
      en: 'Step 2: Select O/L English, Mathematics, and Science grades with 1-tap pills, check the Sports Quota toggle, and tap Find My Best Pathways',
      si: 'පියවර 2: O/L ඉංග්‍රීසි, ගණිතය සහ විද්‍යාව සාමාර්ථ තෝරා ක්‍රීඩා කෝටාව පරීක්ෂා කර සෙවුම් බොත්තම ඔබන තිර රූපය',
      ta: 'படி 2: O/L ஆங்கிலம், கணிதம், விஞ்ஞான சித்திகளைத் தேர்வு செய்து விளையாட்டு ஒதுக்கீட்டைச் சரிபார்த்து தேடும் திரைக்காட்சி',
    },
    title: {
      en: 'Add O/L Grades, Check Sports Rule & Tap Search',
      si: 'O/L සාමාර්ථ එක් කර, ක්‍රීඩා කෝටාව පරීක්ෂා කර Search ඔබන්න',
      ta: 'O/L பெறுபேறுகளைச் சேர்த்து Search பொத்தானைத் தட்டவும்',
    },
    subtitle: {
      en: 'Scroll slightly to the bottom half of the form before searching so hidden O/L rules are checked automatically.',
      si: 'සෙවීමට පෙර පෝරමයේ පහළ කොටසේ ඇති O/L ස්විචය ක්‍රියාත්මක කිරීමෙන් සැඟවුණු O/L කොන්දේසි ඉබේම පරීක්ෂා වේ.',
      ta: 'தேடுவதற்கு முன் படிவத்தின் கீழ்ப்பகுதியில் உள்ள O/L சுவிட்சை இயக்கினால் மறைமுக O/L நிபந்தனைகள் தானாகச் சரிபார்க்கப்படும்.',
    },
    actions: {
      en: [
        'Turn ON the O/L Grades switch and tap your English, Mathematics & Science grades (A / B / C / S / W) in 1 tap.',
        'Leave the Sports Achievements switch OFF unless you have National or International sports certificates (tap ⓘ if unsure).',
        'Tap the purple "Find My Best Pathways →" button to scan all 255 UGC Uni-Codes.',
      ],
      si: [
        'O/L ස්විචය ON කර ඉංග්‍රීසි, ගණිතය සහ විද්‍යාව සඳහා ඔබේ සාමාර්ථ (A / B / C / S / W) එක් ක්ලික් එකකින් තෝරන්න.',
        'ජාතික/ජාත්‍යන්තර ක්‍රීඩා ජයග්‍රහණ සහතික නොමැති නම් ක්‍රීඩා ස්විචය OFF කර තබන්න (සැක නම් ⓘ ඔබා කියවන්න).',
        'සියලුම UGC Uni-Code 255 පරීක්ෂා කිරීමට දම් පාට "Find My Best Pathways →" බොත්තම ඔබන්න.',
      ],
      ta: [
        'O/L சுவிட்சை ON செய்து ஆங்கிலம், கணிதம், விஞ்ஞான பெறுபேறுகளை (A / B / C / S / W) ஒரே தட்டலில் தேர்வு செய்யவும்.',
        'தேசிய/சர்வதேச விளையாட்டுச் சான்றிதழ் இல்லையெனில் விளையாட்டு சுவிட்சை OFF நிலையிலேயே வைக்கவும்.',
        '255 UGC Uni-Codes அனைத்தையும் பொருத்த ஊதா நிற "Find My Best Pathways →" பொத்தானைத் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Why 50+ Courses Check Your O/L Certificate',
      si: 'උපාධි 50කට වැඩි ගණනක් O/L සහතිකය පරීක්ෂා කරන්නේ ඇයි?',
      ta: '50+ பட்டங்களுக்கு O/L சான்றிதழ் ஏன் முக்கியம்?',
    },
    ugcRuleBody: {
      en: 'Degrees like Law (LL.B), BSc Nursing, Information Systems, MIT, Management, and TESL reject applicants who lack a "C" or "B" in O/L English, Maths, or Science—even with a high A/L Z-Score.',
      si: 'නීතිය (LL.B), BSc හෙද, Information Systems, MIT, කළමනාකරණ වැනි පාඨමාලා රැසකට O/L ඉංග්‍රීසි, ගණිතය හෝ විද්‍යාව "C" හෝ "B" අනිවාර්ය වේ. එය නොමැති නම් ඉහළ Z-Score තිබුණද ප්‍රතික්ෂේප වේ.',
      ta: 'சட்டம் (LL.B), தாதியியல், IT, MIT, முகாமைத்துவம் போன்ற பட்டங்களுக்கு O/L ஆங்கிலம்/கணிதம்/விஞ்ஞானத்தில் "C" அல்லது "B" இல்லாவிட்டால் அதிக Z-Score இருந்தும் நிராகரிக்கப்படும்.',
    },
    ugcRuleTone: 'amber',
  },

  {
    id: 'step-03',
    num: '03',
    shortLabel: { en: 'Read Cutoffs', si: 'කඩඉම් කියවීම', ta: 'வெட்டுப்புள்ளிகள்' },
    phaseBadge: { en: 'Matched Results', si: 'ගැලපෙන උපාධි', ta: 'பொருந்தும் பட்டங்கள்' },
    image: '/howto/path-03-results.png',
    imageAlt: {
      en: 'Step 3: Review the Missed by 1 Grade Re-Scrutiny hint bar, Safe vs Stretch status badges, 2022–2025 district cutoffs, and Compare or Add buttons',
      si: 'පියවර 3: Missed by 1 Grade Re-Scrutiny තීරුව, Safe හා Stretch ලේබල්, 2022–2025 දිස්ත්‍රික් කඩඉම් සහ Compare/Add බොත්තම් පෙන්වන තිර රූපය',
      ta: 'படி 3: Missed by 1 Grade Re-Scrutiny பட்டி, Safe/Stretch குறியீடுகள், 2022–2025 மாவட்ட வெட்டுப்புள்ளிகளைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Read Safe vs. Stretch Cutoffs & "Missed by 1 Grade" Hints',
      si: 'Safe / Stretch කඩඉම් සහ "එක් සාමාර්ථයකින් මගහැරුණු" ඉඟි බලන්න',
      ta: 'Safe / Stretch வெட்டுப்புள்ளிகள் & "1 சித்தியில் தவறிய" குறிப்புகளைப் படிக்கவும்',
    },
    subtitle: {
      en: 'Your eligible degrees appear automatically, along with a compact Re-Scrutiny hint bar if a single grade upgrade unlocks extra courses.',
      si: 'ඔබට සුදුසු උපාධි පිළිවෙළින් පෙන්වන අතර, එක් විෂයක් ඉහළ යාමෙන් අමතර උපාධි විවෘත වේ නම් Re-Scrutiny ඉඟි තීරුවද පෙන්වයි.',
      ta: 'தகுதியான பட்டங்களுடன், ஒரு பாடத்தில் 1 நிலை உயர்ந்தால் திறக்கும் வாய்ப்புகளுக்கான Re-Scrutiny குறிப்பும் காட்டப்படும்.',
    },
    actions: {
      en: [
        'If the amber "Missed by 1 Grade — Re-Scrutiny Hints" bar appears at the top, tap it to see which extra courses a single grade upgrade unlocks and the estimated DoE fee.',
        'Check the top-right status pill on each card (Safe = cleared 2025 cutoff; Stretch = within 0.15 below cutoff) along with the "Cleared X/4 yrs" badge.',
        'Inspect all 4 years of your district’s official UGC cutoffs (2025, 2024, 2023, and 2022) inside the 4-column strip.',
        'Tap the Scale icon to Compare (max 3), or tap "+ Add to Uni-Code Table" to save the course into your final list.',
      ],
      si: [
        'ඉහළින් තැඹිලි පාට "Missed by 1 Grade — Re-Scrutiny Hints" තීරුව පෙන්වයි නම්, එය ක්ලික් කර එක් විෂයක් ඉහළ යාමෙන් විවෘත වන අමතර පාඨමාලා සහ ඇස්තමේන්තු ගාස්තුව බලන්න.',
        'එක් එක් කාඩ්පතේ දකුණු ඉහළ ලේබලය (Safe = 2025 කඩඉම ඉක්මවා ඇත; Stretch = කඩඉමට 0.15ක් ඇතුළත) සහ "Cleared X/4 yrs" ලේබලය පරීක්ෂා කරන්න.',
        '2025, 2024, 2023 සහ 2022 වසර 4 තුළ ඔබේ දිස්ත්‍රික්කයේ නිල UGC කඩඉම් ලකුණු වෙනස් වී ඇති ආකාරය බලන්න.',
        'සැසඳීමට තරාදිය (Scale) බොත්තමද, ඔබේ මනාප ලැයිස්තුවට එක් කිරීමට "+ Add to Uni-Code Table" බොත්තමද ඔබන්න.',
      ],
      ta: [
        'மேலே மஞ்சள் "Missed by 1 Grade — Re-Scrutiny Hints" பட்டி தோன்றினால், அதைத் தட்டி 1 நிலை உயர்வால் திறக்கும் பட்டங்களையும் மதிப்பீட்டுக் கட்டணத்தையும் பார்க்கவும்.',
        'ஒவ்வொரு அட்டையின் மேல் வலதுபுறத்தில் Safe / Stretch குறியீட்டையும் "Cleared X/4 yrs" நிலைத்தன்மைப் பட்டியையும் சரிபார்க்கவும்.',
        'உங்கள் மாவட்டத்திற்கான 2025, 2024, 2023, 2022 ஆகிய 4 ஆண்டு அதிகாரப்பூர்வ UGC வெட்டுப்புள்ளிகளை ஒப்பிடவும்.',
        'ஒப்பிடுவதற்கு தராசு (Scale) பொத்தானையும், உங்கள் பட்டியலில் சேமிக்க "+ Add to Uni-Code Table" பொத்தானையும் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Pro Strategy: Never Skip "Stretch" Courses (or Re-Scrutiny Checks!)',
      si: 'වැදගත් උපායමාර්ගය: "Stretch" උපාධි හෝ Re-Scrutiny ඉඟි අතහරින්න එපා!',
      ta: 'முக்கிய உத்தி: "Stretch" பட்டங்களையும் Re-Scrutiny குறிப்புகளையும் தவறவிடாதீர்கள்!',
    },
    ugcRuleBody: {
      en: 'District cutoffs shift every year—put Stretch degrees on top and "Cleared 4/4 yrs" Safe courses at the bottom. If you missed Pharmacy, Law, or MOH diplomas by 1 grade (or CGT < 30%), check the Re-Scrutiny bar before the DoE deadline.',
      si: 'සෑම වසරකම කඩඉම් වෙනස් වන නිසා Stretch උපාධි ඉහළින්ද, "Cleared 4/4 yrs" Safe උපාධි පහළින්ද තබන්න. Pharmacy, නීතිය හෝ MOH පාඨමාලා 1 සාමාර්ථයකින් මගහැරුණේ නම් Re-Scrutiny තීරුව පරීක්ෂා කරන්න.',
      ta: 'வெட்டுப்புள்ளிகள் ஆண்டுதோறும் மாறும்—Stretch பட்டங்களை மேலேயும், Safe 4/4 பட்டங்களைக் கீழேயும் வைக்கவும். 1 சித்தியில் பட்டம் தவறினால் DoE காலக்கெடுவுக்குள் Re-Scrutiny குறிப்பைச் சரிபார்க்கவும்.',
    },
    ugcRuleTone: 'green',
  },

  {
    id: 'step-04',
    num: '04',
    shortLabel: { en: 'Inside & Quotas', si: 'ආසන සහ කෝටා', ta: 'ஆசனப் பகிர்வு' },
    phaseBadge: { en: 'Seats & Quotas', si: 'ආසන සහ කෝටා', ta: 'ஆசன & ஒதுக்கீடு' },
    image: '/howto/path-04-inside.png',
    imageAlt: {
      en: 'Step 4: Expanded Inside the Degree panel showing duration, proposed intake, 40% Merit / 55% District / 5% EDD Quota Breakdown, and Career Brief link',
      si: 'පියවර 4: Inside the Degree විවෘත කළ විට පෙන්වන කාලය, ආසන ගණන, 40/55/5 කෝටා බෙදීම සහ Career Brief සබැඳිය දැක්වෙන තිර රූපය',
      ta: 'படி 4: Inside the Degree பகுதியில் காலம், ஆசனங்கள், 40/55/5 ஒதுக்கீடு மற்றும் Career Brief இணைப்பைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Open "Inside the Degree" for 40/55/5 Quotas, Medium & Hurdles',
      si: '"Inside the Degree" තුළින් 40/55/5 ආසන කෝටා, මාධ්‍යය සහ විශේෂ නීති බලන්න',
      ta: '"Inside the Degree" இல் 40/55/5 ஒதுக்கீடு, மொழி & விதிகளைப் பார்க்கவும்',
    },
    subtitle: {
      en: 'Expand any card to see how national intake splits into Merit, District, and EDD seats—plus hidden Aptitude or O/L hurdles.',
      si: 'ඕනෑම කාඩ්පතක් දිගහැර ඔබේ දිස්ත්‍රික්කයට හිමිවන ආසන ඇස්තමේන්තුව, මාධ්‍යය සහ අභියෝග්‍යතා නීති පරීක්ෂා කරන්න.',
      ta: 'எந்த அட்டையையும் விரிவுபடுத்தி உங்கள் மாவட்டத்திற்கான ஆசன மதிப்பீடு, மொழி மற்றும் சிறப்பு விதிகளைப் பார்க்கவும்.',
    },
    actions: {
      en: [
        'Tap "Inside the Degree" on any card to expand Duration, Proposed Intake, and Teaching Medium.',
        'Check the 40% Merit / 55% District / 5% EDD Quota Breakdown bar to see estimated seats reserved for your district (Arts courses show 100% All-Island Merit).',
        'Check any Aptitude Test / O/L flags, then tap "Read Career Brief & Job Roles →" to jump straight to that degree’s full guide.',
      ],
      si: [
        'ඕනෑම කාඩ්පතක "Inside the Degree" ඔබා උපාධි කාලය, මුළු ආසන ගණන සහ ඉගැන්වීමේ මාධ්‍යය බලන්න.',
        '40% කුසලතා / 55% දිස්ත්‍රික් / 5% දුෂ්කර (EDD) ආසන බෙදීමේ තීරුවෙන් ඔබේ දිස්ත්‍රික්කයට ඇස්තමේන්තු ආසන ගණන පරීක්ෂා කරන්න.',
        'අභියෝග්‍යතා පරීක්ෂණ හෝ O/L කොන්දේසි බලා, සම්පූර්ණ විෂය මාලාවට යාමට "Read Career Brief & Job Roles →" ඔබන්න.',
      ],
      ta: [
        'எந்த அட்டையிலும் "Inside the Degree" ஐத் தட்டி காலம், ஆசனங்கள் மற்றும் கற்பித்தல் மொழியைப் பார்க்கவும்.',
        '40% திறமை / 55% மாவட்டம் / 5% EDD ஆசனப் பகிர்வில் உங்கள் மாவட்டத்திற்கான மதிப்பீட்டு ஆசனங்களைச் சரிபார்க்கவும்.',
        'Aptitude / O/L விதிகளைச் சரிபார்த்து, முழுப் பாடத்திட்டத்தைக் காண "Read Career Brief & Job Roles →" பொத்தானைத் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'UGC 40/55/5 Quota Formula & The 24 Aptitude Test Trap',
      si: 'UGC 40/55/5 කෝටා නීතිය සහ අභියෝග්‍යතා පරීක්ෂණ 24 හි විශේෂ නීතිය',
      ta: 'UGC 40/55/5 ஒதுக்கீட்டு விதி & 24 உளச்சார்புத் தேர்வு விதி',
    },
    ugcRuleBody: {
      en: 'Most UGC intakes award 40% on All-Island Merit, 55% across 25 districts by population, and 5% to 16 Educationally Disadvantaged Districts (EDD). Also remember: for 24 Aptitude Test courses, listing the Uni-Code on ugc.ac.lk does NOT register you for the exam—apply separately to each university!',
      si: 'බොහෝ UGC උපාධිවල 40% කුසලතාවටද, 55% දිස්ත්‍රික් ජනගහන අනුපාතයටද, 5% දුෂ්කර දිස්ත්‍රික්ක 16 (EDD) සඳහාද වෙන් වේ. එමෙන්ම "Aptitude Test" පාඨමාලා 24 සඳහා අදාළ විශ්වවිද්‍යාලයට වෙනම අයදුම් කිරීම අනිවාර්ය වේ!',
      ta: 'பெரும்பாலான UGC பட்டங்களில் 40% திறமைக்கும், 55% மாவட்டங்களுக்கும், 5% பின்தங்கிய 16 மாவட்டங்களுக்கும் (EDD) ஒதுக்கப்படும். மேலும் 24 Aptitude Test பட்டங்களுக்கு அந்தந்தப் பல்கலைக்கழகங்களுக்குத் தனியாக விண்ணப்பிப்பது கட்டாயம்!',
    },
    ugcRuleTone: 'rose',
  },

  {
    id: 'step-05',
    num: '05',
    shortLabel: { en: 'Career Guide', si: 'විෂය මාලාව', ta: 'பாடத்திட்டம்' },
    phaseBadge: { en: 'Explore Tab', si: 'Explore පිටුව', ta: 'Explore பகுதி' },
    image: '/howto/path-05-degrees.png',
    imageAlt: {
      en: 'Step 5: Degree Guide detail view displaying Direct Entry vs Broad Entry badges, Overview, What You Will Learn syllabus, and Study Style tabs',
      si: 'පියවර 5: උපාධි මාර්ගෝපදේශයේ Direct Entry/Broad Entry ලේබල්, විෂය මාලාව සහ Study Style ටැබ් පෙන්වන තිර රූපය',
      ta: 'படி 5: பட்டப்படிப்பு வழிகாட்டியில் Direct/Broad Entry குறியீடு, பாடத்திட்டம் மற்றும் Study Style பகுதிகளைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Check What You Will Actually Study & Direct vs. GPA Entry',
      si: 'උපාධියේ සැබෑ විෂය මාලාව සහ Direct Entry / GPA තේරීම පරීක්ෂා කරන්න',
      ta: 'பாடத்திட்டம் & Direct Entry / GPA தேர்வைச் சரிபார்க்கவும்',
    },
    subtitle: {
      en: 'Open Explore → Degrees and tap any degree card to see everything before committing 4 years of your life.',
      si: 'වසර 4ක තීරණයක් ගැනීමට පෙර Explore → Degrees වෙත ගොස් ඕනෑම උපාධියක සම්පූර්ණ ඇතුළාන්තය කියවන්න.',
      ta: '4 ஆண்டு வாழ்க்கைத் தீர்மானத்தை எடுக்கும் முன் Explore → Degrees இல் ஒவ்வொரு பட்டத்தின் முழு விவரத்தையும் படியுங்கள்.',
    },
    actions: {
      en: [
        'Check the entry badge at the top: "Direct Entry" (field guaranteed Day 1) vs. "Broad Entry (Year-2 Spec)".',
        'Switch across the 3 tabs: Overview (Jobs & Accreditation), What You’ll Learn (Year 1–4 subjects), and Study Style (Best Fit vs. Think Twice).',
        'Read the Reality Check & Year-2 Specialization tracks (and tap ← Back anytime to return to your exact previous spot).',
      ],
      si: [
        'ඉහළ ඇති ලේබලය බලන්න: "Direct Entry" (පළමු දින සිටම ක්ෂේත්‍රය ස්ථිරයි) හෝ "Broad Entry" (1වන වසරේ GPA මත ක්ෂේත්‍රය තීරණය වේ).',
        'ටැබ් 3 හරහා බලන්න: සාරාංශය (රැකියා/පිළිගැනීම), ඉගෙනගන්නා දේ (1–4 වසර විෂයයන්), සහ ගැලපීම (Study Style).',
        '2වන වසරේ විශේෂීකරණ මාර්ග සහ Reality Check කියවන්න (ආපසු යාමට ඉහළ ← Back ඔබන්න).',
      ],
      ta: [
        'மேலே உள்ள Direct Entry (முதல் நாளிலிருந்தே துறை உறுதி) vs Broad Entry (1ஆம் ஆண்டு GPA போட்டி) குறியீட்டைப் பார்க்கவும்.',
        'சுருக்கம் (வேலை/அங்கீகாரம்), பாடங்கள் (ஆண்டு 1–4), மற்றும் பொருத்தம் ஆகிய 3 பகுதிகளையும் மாற்றிப் படிக்கவும்.',
        'உண்மை நிலை (Reality Check) மற்றும் 2ஆம் ஆண்டு பிரிவுகளைப் படிக்கவும் (திரும்ப ← Back பொத்தானைத் தட்டவும்).',
      ],
    },
    ugcRuleTitle: {
      en: 'Direct Entry vs. Year-1 GPA Competition',
      si: 'Direct Entry සහ 1වන වසරේ GPA තරඟය අතර වෙනස',
      ta: 'Direct Entry vs 1ஆம் ஆண்டு GPA போட்டி',
    },
    ugcRuleBody: {
      en: 'In Engineering (008), Physical Science (013), Bio Science (006), and Management (016), everyone enters a common Year 1—and high-demand branches (like CSE or 4-year Honours) depend on your Year-1 university GPA. Direct Entry degrees (like CS 012, SE, AI, QS, Medicine, Law) lock your field from Day 1.',
      si: 'ඉංජිනේරු (008), විද්‍යා (013/006) සහ කළමනාකරණ (016) උපාධිවලදී 1වන වසර පොදු වන අතර CSE හෝ වසර 4 Honours තේරෙන්නේ 1වන වසරේ විශ්වවිද්‍යාල GPA මතය. නමුත් CS (012), SE, QS, වෛද්‍ය, නීතිය වැනි Direct Entry උපාධිවල පළමු දිනයේ සිටම ක්ෂේත්‍රය ස්ථිරයි.',
      ta: 'பொறியியல் (008), அறிவியல் (013/006), முகாமைத்துவம் (016) பட்டங்களில் CSE அல்லது 4 ஆண்டு Honours பிரிவு 1ஆம் ஆண்டு பல்கலைக்கழக GPA மூலமே கிடைக்கும். ஆனால் CS (012), SE, மருத்துவம், சட்டம் போன்ற Direct Entry பட்டங்களில் முதல் நாளிலிருந்தே துறை உறுதி.',
    },
    ugcRuleTone: 'purple',
  },

  {
    id: 'step-06',
    num: '06',
    shortLabel: { en: 'Universities', si: 'විශ්වවිද්‍යාල', ta: 'பல்கலை.' },
    phaseBadge: { en: 'Campus Directory', si: 'මණ්ඩප නාමාවලිය', ta: 'வளாக விவரம்' },
    image: '/howto/path-06-universities.png',
    imageAlt: {
      en: 'Step 6: Sri Lankan State Universities directory with search bar, province filter pills, faculty city locations, and offered degree counts',
      si: 'පියවර 6: ශ්‍රී ලංකා රාජ්‍ය විශ්වවිද්‍යාල නාමාවලිය, පළාත් පෙරහන් බොත්තම් සහ පීඨ පිහිටි නගර පෙන්වන තිර රූපය',
      ta: 'படி 6: இலங்கை அரச பல்கலைக்கழகப் பட்டியல், மாகாண வடிகட்டிகள் மற்றும் பீட நகரங்களைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Browse Every State University & Verify Faculty Cities',
      si: 'සෑම රාජ්‍ය විශ්වවිද්‍යාලයක්ම සහ පීඨ පිහිටි සැබෑ නගර පරීක්ෂා කරන්න',
      ta: 'ஒவ்வொரு அரச பல்கலைக்கழகத்தையும் பீட நகரத்தையும் சரிபார்க்கவும்',
    },
    subtitle: {
      en: 'Switch to Universities inside Explore (or on the top desktop bar) to check locations and offered degrees.',
      si: 'Explore තුළ ඇති Universities වෙත ගොස් එක් එක් විශ්වවිද්‍යාලයේ පිහිටීම සහ පිරිනමන සියලුම උපාධි බලන්න.',
      ta: 'Explore இல் உள்ள Universities பகுதிக்குச் சென்று பல்கலைக்கழக இடங்களையும் வழங்கப்படும் பட்டங்களையும் பார்க்கவும்.',
    },
    actions: {
      en: [
        'Search by university, city, or degree name in the search bar.',
        'Tap any Province pill (Western, Southern, Central, Northern, etc.) to filter campuses near home.',
        'Tap any university card to inspect all its Uni-Codes grouped by faculty—and Compare or + Add right from there.',
      ],
      si: [
        'සෙවුම් කොටුවේ විශ්වවිද්‍යාලය, නගරය හෝ පාඨමාලාව ටයිප් කර සොයන්න.',
        'පළාත් බොත්තම් (බස්නාහිර, දකුණ, මධ්‍යම ආදී) එබීමෙන් ඔබට ආසන්න විශ්වවිද්‍යාල පෙරා බලන්න.',
        'ඕනෑම විශ්වවිද්‍යාල කාඩ්පතක් මත ක්ලික් කර එහි සියලුම Uni-Code බලා එතැනින්ම Compare හෝ + Add කරන්න.',
      ],
      ta: [
        'தேடல் பெட்டியில் பல்கலைக்கழகம், நகரம் அல்லது பட்டத்தின் பெயரைத் தட்டச்சு செய்து தேடவும்.',
        'மாகாணப் பொத்தான்களைத் தட்டி உங்களுக்கு அருகிலுள்ள பல்கலைக்கழகங்களை வடிகட்டவும்.',
        'எந்தப் பல்கலைக்கழக அட்டையையும் தட்டி அதன் அனைத்து Uni-Codes ஐயும் பார்த்து Compare அல்லது + Add செய்யவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Don’t Assume the Faculty Is in the Main City!',
      si: 'සෑම පීඨයක්ම ප්‍රධාන නගරයේම ඇතැයි අනුමාන නොකරන්න!',
      ta: 'பீடம் பிரதான நகரத்திலேயே இருக்கும் என நினைக்க வேண்டாம்!',
    },
    ugcRuleBody: {
      en: 'Several faculties sit in separate towns: University of Jaffna’s Engineering, Technology & Agriculture faculties are in Kilinochchi; Ruhuna Engineering is in Hapugala (Galle) while Medicine is in Karapitiya; Wayamba spans Kuliyapitiya & Makandura.',
      si: 'සමහර පීඨ ප්‍රධාන මණ්ඩපයෙන් බැහැරව පිහිටා ඇත: යාපනය ඉංජිනේරු, තාක්ෂණ හා කෘෂි පීඨ ඇත්තේ කිලිනොච්චියේය; රුහුණ ඉංජිනේරු පීඨය ගාල්ල හපුගලද, වෛද්‍ය පීඨය කරාපිටියේද පිහිටා ඇත.',
      ta: 'சில பீடங்கள் தனி நகரங்களில் உள்ளன: யாழ் பொறியியல், தொழில்நுட்ப & விவசாய பீடங்கள் கிளிநொச்சியிலும், ருஹுண பொறியியல் பீடம் காலி ஹப்புகலையிலும் அமைந்துள்ளன.',
    },
    ugcRuleTone: 'amber',
  },

  {
    id: 'step-07',
    num: '07',
    shortLabel: { en: 'Compare 3', si: 'සැසඳීම', ta: 'ஒப்பீடு' },
    phaseBadge: { en: 'Decision Tool', si: 'තීරණ මෙවලම', ta: 'முடிவுக் கருவி' },
    image: '/howto/path-07-compare.png',
    imageAlt: {
      en: 'Step 7: Side-by-side Degree Comparator contrasting compatible UGC courses with Auto-Winner badges, admission odds, and Add to Uni-Code Table buttons',
      si: 'පියවර 7: උපාධි 3ක් දක්වා එකවර සසඳන Compare පිටුව, ජයග්‍රාහී ලේබල් සහ මනාප ලැයිස්තුවට එක් කිරීමේ බොත්තම් පෙන්වන තිර රූපය',
      ta: 'படி 7: 3 பட்டங்கள் வரை ஒப்பிடும் Compare பக்கம், Auto-Winner விருதுகள் மற்றும் Uni-Code சேர்க்கும் பொத்தானைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Compare Up to 3 Compatible Degrees Side-by-Side',
      si: 'ගැලපෙන උපාධි 3ක් දක්වා එකවර සසඳා හොඳම තේරීම ගන්න',
      ta: 'பொருத்தமான 3 பட்டங்கள் வரை ஒப்பிட்டுச் சிறந்ததைத் தேர்ந்தெடுக்கவும்',
    },
    subtitle: {
      en: 'Unsure which Uni-Code deserves the higher priority spot? Let the Comparator weigh cutoffs, seats, and careers for you.',
      si: 'උපාධි දෙකකින් හෝ තුනකින් ඉහළ මනාපය දිය යුත්තේ කුමකටදැයි තීරණය කිරීමට Compare පිටුව භාවිතා කරන්න.',
      ta: 'இரண்டு அல்லது மூன்று பட்டங்களில் எதற்கு மேல் முன்னுரிமை கொடுப்பது எனத் தீர்மானிக்க Compare பகுதியைப் பயன்படுத்தவும்.',
    },
    actions: {
      en: [
        'Review your selected Option A, Option B, and Option C cards (or add any of the 255 Uni-Codes from the dropdown).',
        'Tap "+ Add to Uni-Code Table" right on the course that wins your comparison.',
        'Scroll down the comparison rows to check Auto-Winner badges (🏆 Safest Entry, Fastest, Built-in Internship, High Demand), seats, and hurdles.',
      ],
      si: [
        'තෝරාගත් Option A, Option B සහ Option C පාඨමාලා පරීක්ෂා කරන්න (නැතහොත් සෙවුම් කොටුවෙන් ඕනෑම Uni-Code එකක් එක් කරන්න).',
        'සැසඳීමෙන් ඔබ වඩාත් කැමති වූ උපාධිය එතැනින්ම "+ Add to Uni-Code Table" මගින් ලැයිස්තුවට එක් කරගන්න.',
        'පහළට ගොස් ජයග්‍රාහී ලේබල් (🏆 Safest Entry, Fastest, High Demand), ආසන ගණන සහ විශේෂ කොන්දේසි සසඳන්න.',
      ],
      ta: [
        'தேர்ந்தெடுத்த Option A, Option B, Option C அட்டைகளைப் பார்க்கவும் (அல்லது தேடல் பட்டியலிலிருந்து சேர்க்கவும்).',
        'ஒப்பீட்டில் சிறந்த பட்டத்தை அங்கிருந்தே "+ Add to Uni-Code Table" மூலம் உங்கள் பட்டியலில் சேர்க்கவும்.',
        'கீழே சென்று 🏆 Safest Entry, Fastest, High Demand விருதுகள், ஆசனங்கள் மற்றும் நிபந்தனைகளை ஒப்பிடவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Smart Stream Lock (+ O/L Student Cross-Stream Mode)',
      si: 'Smart Stream Lock (+ O/L සිසුන් සඳහා Cross-Stream Mode)',
      ta: 'Smart Stream Lock (+ O/L மாணவர் Cross-Stream Mode)',
    },
    ugcRuleBody: {
      en: 'By default, Compare locks to your A/L stream so you never compare impossible combinations (like Medicine vs. Engineering). If you are an O/L student deciding which A/L stream to pick, toggle "O/L Cross-Stream Mode" ON at the top of Compare!',
      si: 'සාමාන්‍යයෙන් Compare පිටුව ඔබේ A/L විෂය ධාරාවට අගුළු වැටී ඇති නිසා නොගැලපෙන උපාධි (උදා: වෛද්‍ය සහ ඉංජිනේරු) වැරදී සැසඳීම වළක්වයි. O/L අවසන් කර A/L ධාරාවක් තෝරන සිසුන්ට ඉහළ ඇති "O/L Cross-Stream Mode" ON කළ හැක.',
      ta: 'Compare பகுதி உங்கள் A/L பிரிவுக்கு ஏற்பப் பூட்டப்பட்டிருக்கும். O/L முடித்து எந்த A/L பிரிவைத் தேர்ந்தெடுப்பது எனப் பார்க்கும் மாணவர்கள் மேலே உள்ள "O/L Cross-Stream Mode" ஐ ON செய்யலாம்!',
    },
    ugcRuleTone: 'green',
  },

  {
    id: 'step-08',
    num: '08',
    shortLabel: { en: 'Uni-Code Order', si: 'Uni-Code පෙළගැස්ම', ta: 'Uni-Code வரிசை' },
    phaseBadge: { en: 'Most Important Step', si: 'වැදගත්ම පියවර', ta: 'மிக முக்கிய படி' },
    image: '/howto/path-08-unicodes.png',
    imageAlt: {
      en: 'Step 8: Uni-Code Preference Table Builder with WhatsApp share, CSV and PDF export buttons, and up/down priority reorder controls from Dream to Safe',
      si: 'පියවර 8: Uni-Code මනාප ලැයිස්තුව පෙළගස්වන, WhatsApp බෙදාගැනීමේ සහ CSV/PDF බාගත කිරීමේ තිර රූපය',
      ta: 'படி 8: Uni-Code விருப்பப் பட்டியலை வரிசைப்படுத்தும் மற்றும் WhatsApp/CSV/PDF ஏற்றுமதி செய்யும் திரைக்காட்சி',
    },
    title: {
      en: 'Order Your Final Uni-Code List (#1–#125) & Export cleanly',
      si: 'නිල Uni-Code මනාප ලැයිස්තුව (#1–#125) නිවැරදිව පෙළගස්වා බාගත කරන්න',
      ta: 'இறுதி Uni-Code பட்டியலை (#1–#125) சரியாக வரிசைப்படுத்திச் சேமிக்கவும்',
    },
    subtitle: {
      en: 'Open the Uni-Codes tab to check warnings, arrange your exact #1 to #125 priority order, and export for ugc.ac.lk.',
      si: 'Uni-Codes පිටුව විවෘත කර ඔබේ මනාප අනුපිළිවෙළ #1 සිට #125 දක්වා සකසා නිල ugc.ac.lk අයදුම්පතට සූදානම් කරගන්න.',
      ta: 'Uni-Codes பகுதியைத் திறந்து #1 முதல் #125 வரை முன்னுரிமை வரிசையை அமைத்து ugc.ac.lk விண்ணப்பத்திற்குத் தயாராக வைக்கவும்.',
    },
    actions: {
      en: [
        'Use WhatsApp to share your summary with parents/teachers, or Export CSV / Print PDF to keep beside you during UGC registration.',
        'Check each exact 4-character Uni-Code (e.g., 008F) and read the automatic Sanity Checker warnings above the table.',
        'Use the ↑ and ↓ buttons to place Dream / Stretch courses AT THE TOP (#1, #2, #3) and Safe (4/4 yrs) backups AT THE BOTTOM.',
      ],
      si: [
        'දෙමාපියන්/ගුරුවරුන් සමඟ සාකච්ඡා කිරීමට WhatsApp මගින් යවන්න; නැතහොත් Export CSV / Print PDF මගින් පිටපතක් සුරකින්න.',
        'සෑම අකුරු 4ක Uni-Code එකක්ම (උදා: 008F) සහ ඉහළින් පෙන්වන Sanity Checker උපදෙස් හොඳින් පරීක්ෂා කරන්න.',
        '↑ සහ ↓ ඊතල භාවිතා කර වඩාත් කැමති සිහින/Stretch උපාධි ඉහළින්ම (#1, #2) ද, ආරක්ෂිත (Safe 4/4) උපාධි පහළින්ද තබන්න.',
      ],
      ta: [
        'பெற்றோர்/ஆசிரியர்களுடன் பகிர WhatsApp பொத்தானையும், சேமிக்க Export CSV / Print PDF பொத்தானையும் பயன்படுத்தவும்.',
        'ஒவ்வொரு 4 எழுத்து Uni-Code ஐயும் (எ.கா: 008F) மேலே உள்ள Sanity Checker ஆலோசனைகளையும் சரிபார்க்கவும்.',
        '↑ மற்றும் ↓ அம்புக்குறிகளைப் பயன்படுத்தி கனவு/Stretch பட்டங்களை மேலேயும் (#1, #2), Safe 4/4 பட்டங்களைக் கீழேயும் வைக்கவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Golden UGC Selection Rule + Mandatory Rs. 50 "Boat" Rule',
      si: 'UGC තේරීමේ රන් නීතිය + අනිවාර්ය රු. 50 "බෝට්ටු" ලියාපදිංචි නීතිය',
      ta: 'UGC தெரிவு விதி + கட்டாய ரூ. 50 "Boat" பதிவு விதி',
    },
    ugcRuleBody: {
      en: 'UGC checks #1 → #125 in strict order and STOPS at the first course you clear (list up to 125 codes—UGC never gives an unlisted course!). And if you get selected for e.g. #6, you MUST pay Rs. 50 and register online for #6 first; otherwise you lose #6 AND lose all "Boat" upgrades to #1–#5!',
      si: 'UGC පරිගණකය #1 සිට පහළට පරීක්ෂා කර ඔබ කඩඉම පසුකරන පළමු පාඨමාලාවේදීම නතර වේ. එමෙන්ම ඔබට මුලින්ම #6 ලැබුණහොත්, #1–#5 දක්වා "බෝට්ටු" (පුරප්පාඩු උසස්වීම්) ලැබීමට නම් පළමුව #6 සඳහා රු. 50 ගෙවා මාර්ගගතව ලියාපදිංචි වීම අනිවාර්ය වේ!',
      ta: 'UGC கணினி #1 முதல் கீழாகச் சரிபார்த்து வெட்டுப்புள்ளி போதும் முதல் பாடநெறியிலேயே நின்றுவிடும். மேலும் உங்களுக்கு #6 கிடைத்தால், #1–#5 க்கு "Boat" உயர்வு பெற முதலில் #6 க்கு ரூ. 50 செலுத்தி ஆன்லைனில் பதிவு செய்வது கட்டாயம்!',
    },
    ugcRuleTone: 'rose',
    showOrderingComparison: true,
  },

  {
    id: 'step-09',
    num: '09',
    shortLabel: { en: 'NCoE, DTET & Backups', si: 'විද්‍යාපීඨ, NVQ & විකල්ප', ta: 'NCoE, DTET & மாற்று' },
    phaseBadge: { en: 'Free Diplomas & 2nd Shy', si: 'නොමිලේ ඩිප්ලෝමා & 2nd Shy', ta: 'இலவச டிப்ளோமா & 2nd Shy' },
    image: '/howto/path-09-backups.png',
    imageAlt: {
      en: 'Step 9: Section B alternative pathways showing the Vidyapeeta NCoE 49-Course Matcher, Free DTET NVQ Technical Colleges by district, and 2nd-Shy warning rules',
      si: 'පියවර 9: විද්‍යාපීඨ (NCoE) 49 ගැලපුම්කරු, නොමිලේ DTET NVQ කාර්මික විද්‍යාල සහ Section B 2nd-Shy නීති පෙන්වන තිර රූපය',
      ta: 'படி 9: NCoE 49 பாடநெறிப் பொருத்தி, இலவச DTET NVQ தொழில்நுட்பக் கல்லூரிகள் மற்றும் Section B 2nd-Shy விதிகளைக் காட்டும் திரைக்காட்சி',
    },
    title: {
      en: 'Match Vidyapeeta (49 Courses), Free DTET NVQ & Section B Pathways',
      si: 'විද්‍යාපීඨ පාඨමාලා 49, නොමිලේ DTET NVQ සහ Section B විකල්ප මාර්ග බලන්න',
      ta: 'கல்வியியற் கல்லூரி (49), இலவச DTET NVQ & Section B மாற்று வழிகளைப் பார்க்கவும்',
    },
    subtitle: {
      en: 'Scroll below your UGC matches to expand the NCoE 49-Course Matcher, nearest Free Technical Colleges (DTET / NVQ 4–6), and strict grade-filtered Section B cards.',
      si: 'UGC ප්‍රතිඵලවලට පහළින් විද්‍යාපීඨ 49 ගැලපුම්කරු, ඔබේ දිස්ත්‍රික්කයේ නොමිලේ කාර්මික විද්‍යාල (DTET / NVQ) සහ රජයේ ඩිප්ලෝමා/ණය බලන්න.',
      ta: 'UGC முடிவுகளுக்குக் கீழே NCoE 49 பாடநெறிகள், அருகிலுள்ள அரச தொழில்நுட்பக் கல்லூரிகள் (DTET / NVQ) மற்றும் Section B வழிகளை விரிவுபடுத்திப் பார்க்கவும்.',
    },
    actions: {
      en: [
        'Expand "Vidyapeeta (NCoE) 49-Course Matcher" to see which National Diploma in Teaching courses match your A/L subjects and filter by Sinhala, Tamil, or English medium.',
        'Expand "Free Government Technical Colleges (DTET / NVQ 4–6)" to see the nearest colleges in your district—including NVQ 3/4 → UNIVOTEC B.Tech paths even without 3 A/L passes.',
        'Review grade-filtered Section B cards (NTS Nursing, split MOH diplomas with Extra Conditions pills, SLIATE, UNIVOTEC, ITUM, KDU, Law College & IFSLS 0% Loans) and read the amber 2nd-Shy Warning.',
      ],
      si: [
        '"විද්‍යාපීඨ (NCoE) පාඨමාලා 49 ගැලපුම්කරු" විවෘත කර ඔබේ A/L විෂයන්ට ගැලපෙන ගුරු පුහුණු පාඨමාලා සිංහල/දෙමළ/ඉංග්‍රීසි මාධ්‍යයෙන් පෙරා බලන්න.',
        '"රජයේ කාර්මික විද්‍යාල (DTET / NVQ 4–6)" විවෘත කර ඔබේ දිස්ත්‍රික්කයේ ආසන්නතම විද්‍යාපීඨ සහ නොමිලේ NVQ 4–6 පාඨමාලා බලන්න (A/L S 3ක් නැතත් NVQ 4 හරහා UNIVOTEC B.Tech යා හැක).',
        'NTS හෙද, වෙන්කළ MOH පාඨමාලා (විශේෂ කොන්දේසි සමඟ), SLIATE, UNIVOTEC, ITUM, KDU, නීති විද්‍යාලය සහ 0% IFSLS ණය බලා තැඹිලි පාට 2nd-Shy අවවාදය කියවන්න.',
      ],
      ta: [
        '"NCoE 49 பாடநெறிப் பொருத்தி" ஐத் திறந்து உங்கள் A/L பாடங்களுக்குப் பொருந்தும் ஆசிரியர் பயிற்சிப் பாடநெறிகளை மொழி வாரியாக வடிகட்டவும்.',
        '"அரச தொழில்நுட்பக் கல்லூரிகள் (DTET / NVQ 4–6)" ஐத் திறந்து உங்கள் மாவட்டக் கல்லூரிகளைப் பார்க்கவும் (3 A/L சித்தி இல்லாவிட்டாலும் NVQ 4 மூலம் UNIVOTEC B.Tech செல்லலாம்).',
        'NTS தாதியியல், தனித்தனி MOH டிப்ளோமாக்கள், SLIATE, UNIVOTEC, ITUM, KDU, சட்டக் கல்லூரி & 0% IFSLS கடன்களைப் பார்த்து 2nd-Shy எச்சரிக்கையைப் படியுங்கள்.',
      ],
    },
    ugcRuleTitle: {
      en: '⚠️ CRITICAL 2nd / 3rd Shy Trap ("Free Education Once" — UGC Sec 1.7)',
      si: '⚠️ 2nd / 3rd Shy සිසුන්ගේ අවධානයට ("නිදහස් අධ්‍යාපනය එක් වරක් පමණි" — 1.7 වගන්තිය)',
      ta: '⚠️ 2nd / 3rd Shy மாணவர் எச்சரிக்கை ("இலவசக் கல்வி ஒருமுறை மட்டும்" — பிரிவு 1.7)',
    },
    ugcRuleBody: {
      en: 'Registering full-time at a State University, NCoE, UNIVOTEC, ITUM, Ocean Uni, or KDU permanently disqualifies you from applying to UGC with next year’s A/L results! (SLIATE allows official withdrawal ONLY within 60 days.) Open University (OUSL) and External Degrees are 100% safe while repeating A/L.',
      si: 'රාජ්‍ය විශ්වවිද්‍යාලයක, විද්‍යාපීඨයක (NCoE), UNIVOTEC, ITUM, Ocean Uni හෝ KDU හි පූර්ණ කාලීනව ලියාපදිංචි වුවහොත් ඊළඟ වර A/L ප්‍රතිඵලයෙන් නැවත UGC අයදුම් කිරීමේ අයිතිය සදහටම අහිමි වේ! (SLIATE දින 60ක් ඇතුළත ඉවත් විය හැක.) OUSL සහ බාහිර උපාධි 2nd Shy සඳහා 100% ආරක්ෂිතයි.',
      ta: 'அரச பல்கலைக்கழகம், NCoE, UNIVOTEC, ITUM, Ocean Uni அல்லது KDU இல் முழுநேரப் பதிவு செய்தால் அடுத்த A/L முடிவுடன் மீண்டும் UGC விண்ணப்பிக்க முடியாது! (SLIATE இல் மட்டும் 60 நாட்களுக்குள் விலகலாம்.) OUSL மற்றும் வெளிவாரிப் பட்டங்கள் 100% பாதுகாப்பானவை.',
    },
    ugcRuleTone: 'rose',
  },
];
