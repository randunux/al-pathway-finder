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
        'Tap EN, සිං, or தமி at the top right to switch the entire app into your preferred language.',
        'Choose your A/L Stream, your exam District, and type your exact Z-Score (e.g., 1.6500).',
        'Pick your exact 3 A/L subjects and grades (A / B / C / S). If you did mixed subjects (like Maths + Physics + ICT), the app auto-switches to "Common" and matches exact subject rules.',
      ],
      si: [
        'ඉහළ දකුණු කෙළවරේ EN, සිං හෝ தமி ඔබා මුළු යෙදුමම ඔබට හුරු භාෂාවට හරවා ගන්න.',
        'ඔබේ A/L විෂය ධාරාව, විභාග දිස්ත්‍රික්කය සහ නිවැරදි Z-Score අගය (උදා: 1.6500) ඇතුළත් කරන්න.',
        'ඔබේ A/L විෂයන් 3 සහ සාමාර්ථ (A / B / C / S) තෝරන්න. මිශ්‍ර විෂයන් (උදා: Maths + Physics + ICT) තේරූ විට යෙදුම ඉබේම "Common" වෙත මාරු වී නිවැරදිව ගලපයි.',
      ],
      ta: [
        'மேல் வலதுபுறத்தில் EN, සිං அல்லது தமி பொத்தானைத் தட்டி முழு செயலியையும் உங்கள் மொழிக்கு மாற்றவும்.',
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
    title: {
      en: 'Read Safe vs. Stretch Cards & 4-Year Cutoff History',
      si: 'Safe සහ Stretch කාඩ්පත් හා වසර 4ක කඩඉම් ඉතිහාසය කියවන්න',
      ta: 'Safe vs Stretch அட்டைகள் & 4 ஆண்டு வெட்டுப்புள்ளிகளைப் படிக்கவும்',
    },
    subtitle: {
      en: 'Your eligible degrees appear automatically, sorted from highest-demand categories downward.',
      si: 'ඔබට අයදුම් කළ හැකි සියලුම රාජ්‍ය විශ්වවිද්‍යාල උපාධි ඉහළම ඉල්ලුමේ සිට පිළිවෙළින් පෙන්වයි.',
      ta: 'உங்களுக்குத் தகுதியான அனைத்து அரச பல்கலைக்கழகப் பட்டங்களும் அதிக தேவையின் அடிப்படையில் வரிசையாகக் காட்டப்படும்.',
    },
    actions: {
      en: [
        'Look at the top-right status pill (Safe = cleared 2025 cutoff; Stretch = within 0.15 below cutoff) and the "Cleared X/4 yrs" consistency badge.',
        'Check the 2025, 2024, 2023, and 2022 cutoffs for your district inside the 4-column strip.',
        'Tap the Scale icon to add a course to Compare (max 3), or tap "+ Add to Uni-Code Table" to save it.',
      ],
      si: [
        'දකුණු ඉහළ ලේබලය (Safe = 2025 කඩඉම ඉක්මවා ඇත; Stretch = කඩඉමට 0.15ක් ඇතුළත ආසන්නයි) සහ "Cleared X/4 yrs" ලේබලය බලන්න.',
        '2025, 2024, 2023 සහ 2022 වසර 4 තුළ ඔබේ දිස්ත්‍රික්කයේ කඩඉම් ලකුණු වෙනස් වී ඇති ආකාරය පරීක්ෂා කරන්න.',
        'සැසඳීමට තරාදිය (Scale) බොත්තමද, ඔබේ මනාප ලැයිස්තුවට එක් කිරීමට "+ Add to Uni-Code Table" බොත්තමද ඔබන්න.',
      ],
      ta: [
        'மேல் வலதுபுறத்தில் உள்ள Safe / Stretch குறியீட்டையும் "Cleared X/4 yrs" நிலைத்தன்மைப் பட்டியையும் பார்க்கவும்.',
        'உங்கள் மாவட்டத்திற்கான 2025, 2024, 2023, 2022 ஆகிய 4 ஆண்டு வெட்டுப்புள்ளிகளை ஒப்பிட்டுப் பார்க்கவும்.',
        'ஒப்பிடுவதற்கு தராசு பொத்தானையும், பட்டியலில் சேமிக்க "+ Add to Uni-Code Table" பொத்தானையும் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'Pro Strategy: Never Skip "Stretch" Courses!',
      si: 'වැදගත් උපායමාර්ගය: "Stretch" උපාධි කිසිවිටෙක අතහරින්න එපා!',
      ta: 'முக்கிய உத்தி: "Stretch" பட்டங்களை ஒருபோதும் தவிர்க்காதீர்கள்!',
    },
    ugcRuleBody: {
      en: 'District cutoffs shift every year. Always put your favorite Stretch degrees at the top of your preference list, and rely on "Cleared 4/4 yrs" Safe courses at the bottom as your guaranteed safety net.',
      si: 'සෑම වසරකම කඩඉම් ලකුණු ඉහළ පහළ යයි. එබැවින් ඔබ ආසා කරන Stretch උපාධි ලැයිස්තුවේ ඉහළින්ම තබා, "Cleared 4/4 yrs" සහිත ආරක්ෂිත උපාධි පහළින් ආරක්ෂාවට තබන්න.',
      ta: 'ஒவ்வொரு ஆண்டும் வெட்டுப்புள்ளிகள் மாறும். எனவே விரும்பிய Stretch பட்டங்களை மேலேயும், "Cleared 4/4 yrs" கொண்ட Safe பட்டங்களைக் கீழே பாதுகாப்பிற்காகவும் வைக்கவும்.',
    },
    ugcRuleTone: 'green',
  },

  {
    id: 'step-04',
    num: '04',
    shortLabel: { en: 'Inside Degree', si: 'උපාධි විස්තර', ta: 'பட்ட விவரம்' },
    phaseBadge: { en: 'Hidden Details', si: 'සැඟවුණු තොරතුරු', ta: 'மறைந்த விவரங்கள்' },
    image: '/howto/path-04-inside.png',
    title: {
      en: 'Tap "Inside the Degree" for Seats, Medium & Aptitude Rules',
      si: '"Inside the Degree" විවෘත කර ආසන ගණන, මාධ්‍යය සහ විශේෂ නීති බලන්න',
      ta: '"Inside the Degree" ஐத் திறந்து ஆசனங்கள், மொழி & விதிகளைப் பார்க்கவும்',
    },
    subtitle: {
      en: 'Every card hides crucial UGC Handbook details just one tap away—check them before adding a course.',
      si: 'සෑම කාඩ්පතක් තුළම නිල UGC අත්පොතේ අත්‍යවශ්‍ය තොරතුරු අඩංගු වේ—ලැයිස්තුවට එක් කිරීමට පෙර එය විවෘත කර බලන්න.',
      ta: 'ஒவ்வொரு அட்டையிலும் UGC கையேட்டின் முக்கிய விவரங்கள் உள்ளன—பட்டியலில் சேர்க்கும் முன் அதைத் திறந்து பார்க்கவும்.',
    },
    actions: {
      en: [
        'Tap "Inside the Degree" on any card to expand it.',
        'Check Duration (3 / 4 / 5 yrs), Proposed Intake seats, Teaching Medium (English / Sinhala / Tamil), and UGC Handbook page number.',
        'Tap "Read Career Brief & Job Roles →" to jump directly to that degree’s full syllabus and career guide.',
      ],
      si: [
        'ඕනෑම කාඩ්පතක "Inside the Degree" මත ක්ලික් කර එය දිගහරින්න.',
        'උපාධි කාලය (වසර 3/4/5), බඳවාගන්නා සිසුන් ගණන (Intake), ඉගැන්වීමේ මාධ්‍යය සහ UGC අත්පොතේ පිටු අංකය පරීක්ෂා කරන්න.',
        'එම උපාධියේ සම්පූර්ණ විෂය මාලාව සහ රැකියා බැලීමට "Read Career Brief & Job Roles →" ඔබන්න.',
      ],
      ta: [
        'எந்த அட்டையிலும் "Inside the Degree" ஐத் தட்டி விரிவுபடுத்தவும்.',
        'படிப்புக் காலம் (3/4/5 ஆண்டுகள்), ஆசன எண்ணிக்கை, கற்பித்தல் மொழி மற்றும் UGC கையேட்டுப் பக்க எண்ணைச் சரிபார்க்கவும்.',
        'முழுப் பாடத்திட்டம் மற்றும் வேலைவாய்ப்புகளைக் காண "Read Career Brief & Job Roles →" பொத்தானைத் தட்டவும்.',
      ],
    },
    ugcRuleTitle: {
      en: 'The 24 Aptitude Test Courses Trap!',
      si: 'අභියෝග්‍යතා පරීක්ෂණ (Aptitude Test) උපාධි 24 හි විශේෂ නීතිය!',
      ta: '24 உளச்சார்புத் தேர்வு (Aptitude) பட்டங்களின் முக்கிய விதி!',
    },
    ugcRuleBody: {
      en: 'For courses marked "Aptitude Test" (Moratuwa Architecture/Design/Fashion, Sports Science, Performing Arts, etc.), listing the Uni-Code on ugc.ac.lk does NOT register you for the exam! You must watch university notices and apply separately to each university.',
      si: '"Aptitude Test" ලෙස සඳහන් පාඨමාලා (වාස්තු විද්‍යාව, Design, Fashion, ක්‍රීඩා, සෞන්දර්ය ආදිය) ugc.ac.lk හි ඇතුළත් කළ පමණින් විභාගයට කැඳවන්නේ නැත! අදාළ විශ්වවිද්‍යාල ගැසට් දැන්වීම් පළ කළ විට එම විශ්වවිද්‍යාලයට වෙනම අයදුම් කර විභාගය සමත් විය යුතුය.',
      ta: '"Aptitude Test" எனக் குறிக்கப்பட்ட பட்டங்களுக்கு ugc.ac.lk இல் குறியீட்டை இடுவது மட்டும் போதாது! அந்தந்தப் பல்கலைக்கழக அறிவிப்பு வந்தவுடன் தனியாக விண்ணப்பித்துத் தேர்வில் சித்தியடைய வேண்டும்.',
    },
    ugcRuleTone: 'rose',
  },

  {
    id: 'step-05',
    num: '05',
    shortLabel: { en: 'Career Guide', si: 'විෂය මාලාව', ta: 'பாடத்திட்டம்' },
    phaseBadge: { en: 'Explore Tab', si: 'Explore පිටුව', ta: 'Explore பகுதி' },
    image: '/howto/path-05-degrees.png',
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
    shortLabel: { en: 'Backups & 2nd Shy', si: 'විකල්ප සහ 2nd Shy', ta: 'மாற்று & 2nd Shy' },
    phaseBadge: { en: 'Safety & Official Portals', si: 'විකල්ප මාර්ග සහ PDF', ta: 'மாற்று வழிகள் & PDF' },
    image: '/howto/path-09-backups.png',
    title: {
      en: 'Explore Free Stipend Diplomas, 0% Loans & 2nd-Shy Rules',
      si: 'දීමනා සහිත රජයේ පාඨමාලා, 0% උපාධි ණය සහ 2nd-Shy නීති දැනගන්න',
      ta: 'அரச உதவித்தொகை டிப்ளோமா, 0% கடன் & 2nd-Shy விதிகளை அறிக',
    },
    subtitle: {
      en: 'Scroll below your UGC matches for alternative pathways, and open the "Guides" tab anytime for official UGC Handbooks & application portals.',
      si: 'UGC ප්‍රතිඵලවලට පහළින් ඇති විකල්ප රජයේ මාර්ග බලන්න; නිල UGC අත්පොත් (PDF) සහ අයදුම් වෙබ් අඩවි සඳහා "Guides" පිටුව විවෘත කරන්න.',
      ta: 'UGC முடிவுகளுக்குக் கீழே மாற்று வழிகளையும், "Guides" பகுதியில் அதிகாரப்பூர்வ UGC கையேடுகள் (PDF) மற்றும் விண்ணப்ப இணையதளங்களையும் காணலாம்.',
    },
    actions: {
      en: [
        'Check the funding badge on each Section B pathway: Free + Monthly Stipend (NTS Nursing & MOH Paramedical), 100% Free NVQ 6 / B.Tech (SLIATE, UNIVOTEC, ITUM NDT, NCoE, Ocean Uni), KDU, Law College, or 0% Govt Interest-Free Degree Loan (IFSLS).',
        'Review realistic Tuition (Rs. 0), Monthly Stipend (~Rs. 30,000+/mo), and Service Bond details.',
        'Read the amber warning box carefully before registering if you are planning a 2nd or 3rd A/L shy.',
      ],
      si: [
        'විකල්ප මාර්ගවල මූල්‍ය ලේබලය බලන්න: නොමිලේ + මාසික දීමනා (NTS හෙද / පැරාමෙඩිකල්), 100% නොමිලේ NVQ 6 / B.Tech (SLIATE, UNIVOTEC, ITUM NDT, විද්‍යාපීඨ), KDU, නීති විද්‍යාලය හෝ 0% පොලී රහිත රජයේ උපාධි ණය (IFSLS).',
        'පාඨමාලා ගාස්තු (රු. 0), මාසික දීමනාව (~රු. 30,000+) සහ සේවා ගිවිසුම් (Bond) විස්තර කියවන්න.',
        'ඔබ 2වන හෝ 3වන වර A/L ලිවීමට සිතන්නේ නම් ලියාපදිංචි වීමට පෙර තැඹිලි පාට අවවාද කොටුව අනිවාර්යයෙන් කියවන්න.',
      ],
      ta: [
        'மாற்று வழிகளின் நிதி வகையைப் பார்க்கவும்: இலவசம் + மாதாந்த கொடுப்பனவு (NTS தாதியியல்), 100% இலவச NVQ 6 / B.Tech (SLIATE, UNIVOTEC, ITUM, NCoE), KDU, சட்டக் கல்லூரி மற்றும் 0% வட்டியில்லா அரச பட்டக் கடன் (IFSLS).',
        'கட்டணம் (ரூ. 0), மாதாந்த கொடுப்பனவு (~ரூ. 30,000+) மற்றும் சேவை ஒப்பந்த விவரங்களைப் படிக்கவும்.',
        '2ஆம் அல்லது 3ஆம் முறை A/L எழுதத் திட்டமிட்டால் பதிவு செய்யும் முன் மஞ்சள் எச்சரிக்கைப் பெட்டியைக் கட்டாயம் படியுங்கள்.',
      ],
    },
    ugcRuleTitle: {
      en: '⚠️ CRITICAL 2nd / 3rd Shy Trap ("Free Education Once" — UGC Sec 1.7)',
      si: '⚠️ 2nd / 3rd Shy සිසුන්ගේ අවධානයට ("නිදහස් අධ්‍යාපනය එක් වරක් පමණි" — 1.7 වගන්තිය)',
      ta: '⚠️ 2nd / 3rd Shy மாணவர் எச்சரிக்கை ("இலவசக் கல்வி ஒருமுறை மட்டும்" — பிரிவு 1.7)',
    },
    ugcRuleBody: {
      en: 'Registering full-time at a State University, NCoE, UNIVOTEC, ITUM, Ocean Uni, or KDU permanently disqualifies you from applying to UGC with next year’s A/L results! (SLIATE allows official withdrawal ONLY within 60 days of registration closing.) Open University (OUSL) and External Degrees are 100% safe while repeating A/L.',
      si: 'රාජ්‍ය විශ්වවිද්‍යාලයක, විද්‍යාපීඨයක (NCoE), UNIVOTEC, ITUM, Ocean Uni හෝ KDU හි පූර්ණ කාලීනව ලියාපදිංචි වුවහොත් ඊළඟ වර A/L ප්‍රතිඵලයෙන් නැවත UGC අයදුම් කිරීමේ අයිතිය සදහටම අහිමි වේ! (SLIATE සඳහා පමණක් ලියාපදිංචිය අවසන් වී දින 60ක් ඇතුළත නිල වශයෙන් ඉවත් වීමේ අවස්ථාව ඇත.) OUSL සහ බාහිර උපාධි (External) 2nd Shy සඳහා බාධාවක් නොවේ.',
      ta: 'அரச பல்கலைக்கழகம், NCoE, UNIVOTEC, ITUM, Ocean Uni அல்லது KDU இல் முழுநேரப் பதிவு செய்தால் அடுத்த A/L முடிவுடன் மீண்டும் UGC விண்ணப்பிக்கும் தகுதியை நிரந்தரமாக இழப்பீர்கள்! (SLIATE இல் மட்டும் 60 நாட்களுக்குள் விலக அனுமதி உண்டு.) திறந்த பல்கலைக்கழகம் (OUSL) மற்றும் வெளிவாரிப் பட்டங்கள் (External) பாதுகாப்பானவை.',
    },
    ugcRuleTone: 'rose',
  },
];
