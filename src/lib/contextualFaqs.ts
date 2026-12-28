import ugcCoursesRaw from '@/data/ugcCourses.json';
import zScoreCutoffsRaw from '@/data/zScoreCutoffs.json';
import { getCareerBrief, getUniversityLocation } from '@/data/careerBriefs';
import { getUniversityMeta } from '@/data/universitiesMeta';
import { trCourseName, trUniversity } from '@/i18n/sinhala';

export interface LocalizedFaqString {
  en: string;
  si: string;
  ta: string;
}

export interface ContextualFaqItem {
  q: LocalizedFaqString;
  a: LocalizedFaqString;
}

export interface ContextualFaqSet {
  title: LocalizedFaqString;
  items: ContextualFaqItem[];
}

export type FaqContext =
  | { kind: 'home' }
  | { kind: 'degrees' }
  | { kind: 'universities' }
  | { kind: 'compare' }
  | { kind: 'builder' }
  | { kind: 'resources' }
  | { kind: 'handbook' }
  | { kind: 'degree'; courseCode: string }
  | { kind: 'university'; university: string };

const zScoreByUniCode = new Map<string, any>();
for (const rec of zScoreCutoffsRaw as any[]) {
  if (rec.uniCode) zScoreByUniCode.set(rec.uniCode, rec);
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const HOME_FAQS: ContextualFaqSet = {
  title: {
    en: 'Sri Lanka Z-Score & UGC Admissions FAQ',
    si: 'Z-Score සහ UGC විශ්වවිද්‍යාල ප්‍රවේශය පිළිබඳ ගැටළු',
    ta: 'Z-Score & UGC பல்கலைக்கழக அனுமதி கேள்விகள்',
  },
  items: [
    {
      q: {
        en: 'How do I check which Sri Lankan State Universities I qualify for with my Z-Score?',
        si: 'මගේ Z-Score අගයට සුදුසු ශ්‍රී ලංකාවේ රජයේ විශ්වවිද්‍යාල පරීක්ෂා කරන්නේ කෙසේද?',
        ta: 'எனது Z-Score-க்கு தகுதியான இலங்கை அரச பல்கலைக்கழகங்களை எவ்வாறு சரிபார்ப்பது?',
      },
      a: {
        en: 'Enter your A/L stream, district, Z-Score, and 3 subject grades above. A/L Pathway Finder checks official 2022–2025 UGC district cutoffs, subject requirements, and O/L rules to show your Safe and Stretch Uni-Codes instantly.',
        si: 'ඉහත පෝරමයේ ඔබේ A/L විෂය ධාරාව, දිස්ත්‍රික්කය, Z-Score අගය සහ විෂය සාමාර්ථ 3 ඇතුළත් කරන්න. 2022–2025 නිල UGC දිස්ත්‍රික් කඩඉම් සහ විෂය සුදුසුකම් අනුව ඔබට සුදුසු Safe සහ Stretch Uni-Codes ක්ෂණිකව පෙන්වයි.',
        ta: 'மேலே உங்கள் A/L பிரிவு, மாவட்டம், Z-Score மற்றும் 3 பாடச் சித்திகளை உள்ளிடவும். 2022–2025 அதிகாரப்பூர்வ UGC வெட்டுப்புள்ளிகளின் அடிப்படையில் உங்கள் Safe & Stretch Uni-Codes உடனடியாகக் காட்டப்படும்.',
      },
    },
    {
      q: {
        en: 'How does the UGC 40% Merit, 55% District, and 5% EDD quota work?',
        si: 'UGC 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටාව ක්‍රියාත්මක වන්නේ කෙසේද?',
        ta: 'UGC 40% திறமை, 55% மாவட்டம் மற்றும் 5% EDD ஒதுக்கீடு எவ்வாறு செயல்படுகிறது?',
      },
      a: {
        en: 'For most UGC degrees, 40% of seats go to the highest Z-Scores islandwide, 55% are distributed across all 25 districts by population, and 5% are reserved for the 16 Educationally Disadvantaged Districts (EDD). Standard Arts degrees use 100% All-Island Merit.',
        si: 'බොහෝ UGC උපාධි සඳහා ආසන 40%ක් සමස්ත දිවයින් කුසලතාව මතද, 55%ක් දිස්ත්‍රික්ක 25 අතර ජනගහන අනුපාතයටද, 5%ක් EDD දිස්ත්‍රික්ක 16 සඳහාද වෙන් කෙරේ. සාමාන්‍ය කලා උපාධි 100% කුසලතා මත තෝරා ගැනේ.',
        ta: 'பெரும்பாலான UGC பட்டங்களுக்கு 40% அகில இலங்கை திறமை, 55% மாவட்ட ஒதுக்கீடு மற்றும் 5% 16 EDD மாவட்டங்களுக்கு ஒதுக்கப்படும். சாதாரண கலைப் பட்டங்கள் 100% திறமை அடிப்படையில் தெரிவாகும்.',
      },
    },
    {
      q: {
        en: 'What free government courses can I do with 3 "S" passes in A/L?',
        si: 'A/L S 3ක් ඇති සිසුවෙකුට හැදෑරිය හැකි නොමිලේ රජයේ පාඨමාලා මොනවාද?',
        ta: 'A/L-இல் 3 "S" சித்தி பெற்றவர்கள் படிக்கக்கூடிய இலவச அரச பாடநெறிகள் எவை?',
      },
      a: {
        en: 'Students with 3 S passes can apply for National Colleges of Education (NCoE), SLIATE HND diplomas, DTET NVQ 4–6 Technical Colleges, MOH Nursing & Paramedical diplomas, UNIVOTEC, Ocean University, or the 0% Interest-Free Student Loan Scheme (IFSLS).',
        si: 'S 3ක් ඇති සිසුන්ට විද්‍යාපීඨ (NCoE), SLIATE HND, DTET NVQ තාක්ෂණ විද්‍යාල, සෞඛ්‍ය අමාත්‍යාංශයේ හෙද/අතුරු වෛද්‍ය ඩිප්ලෝමා, UNIVOTEC, සාගර විශ්වවිද්‍යාලය හෝ 0% IFSLS ශිෂ්‍ය ණය සඳහා අයදුම් කළ හැකිය.',
        ta: '3 S சித்தி பெற்றவர்கள் NCoE, SLIATE HND, DTET NVQ தொழில்நுட்பக் கல்லூரிகள், சுகாதார அமைச்சின் தாதியர்/துணை மருத்துவ டிப்ளோமா, UNIVOTEC, சமுத்திரப் பல்கலைக்கழகம் அல்லது 0% IFSLS மாணவர் கடனுக்கு விண்ணப்பிக்கலாம்.',
      },
    },
    {
      q: {
        en: 'Can I still apply for a State University on my 2nd Shy if I join SLIATE or NCoE?',
        si: 'SLIATE හෝ විද්‍යාපීඨයක (NCoE) ලියාපදිංචි වුවහොත් 2nd Shy එකෙන් UGC අයදුම් කළ හැකිද?',
        ta: 'SLIATE அல்லது NCoE-இல் பதிவு செய்தால் 2nd Shy-இல் UGC-க்கு விண்ணப்பிக்கலாமா?',
      },
      a: {
        en: 'Under UGC Section 1.7, registering internally at NCoE, UNIVOTEC, or Ocean University disqualifies you from future State University admission. For SLIATE HND, ITUM NDT, and NAITA NDES, you must officially cancel registration within 60 days to keep UGC eligibility.',
        si: 'UGC 1.7 වගන්තියට අනුව NCoE, UNIVOTEC හෝ සාගර විශ්වවිද්‍යාලයේ අභ්‍යන්තරව ලියාපදිංචි වීමෙන් UGC වරම අහිමි වේ. SLIATE HND, ITUM NDT සහ NAITA NDES සඳහා දින 60ක් ඇතුළත ලියාපදිංචිය අවලංගු කළ යුතුය.',
        ta: 'UGC பிரிவு 1.7-இன் கீழ் NCoE, UNIVOTEC அல்லது சமுத்திரப் பல்கலைக்கழகத்தில் உள்வாரிப் பதிவு செய்தால் UGC தகுதி போய்விடும். SLIATE HND, ITUM NDT மற்றும் NAITA NDES-க்கு 60 நாட்களுக்குள் பதிவை இரத்து செய்ய வேண்டும்.',
      },
    },
    {
      q: {
        en: 'Where can I download the official 2025/2026 UGC Handbook and Z-Score Cutoff PDF?',
        si: 'නිල 2025/2026 UGC අත්පොත සහ Z-Score කඩඉම් ලකුණු PDF බාගත කරන්නේ කොතැනින්ද?',
        ta: 'அதிகாரப்பூர்வ 2025/2026 UGC கையேடு மற்றும் Z-Score வெட்டுப்புள்ளி PDF-ஐ எங்கே பதிவிறக்குவது?',
      },
      a: {
        en: 'You can access the official UGC Admissions Handbook (2025/2026), Z-Score cutoff tables, and key application rules on our UGC Handbook page or directly from ugc.ac.lk.',
        si: 'නිල 2025/2026 UGC විශ්වවිද්‍යාල ප්‍රවේශ අත්පොත, Z-Score කඩඉම් ලකුණු සහ ප්‍රධාන නීති අපගේ UGC Handbook පිටුවෙන් හෝ ugc.ac.lk වෙතින් සෘජුවම ලබාගත හැකිය.',
        ta: 'அதிகாரப்பூர்வ 2025/2026 UGC கையேடு, Z-Score வெட்டுப்புள்ளி அட்டவணைகள் மற்றும் முக்கிய விதிகளை எமது UGC Handbook பக்கத்தில் அல்லது ugc.ac.lk-இல் நேரடியாகப் பெறலாம்.',
      },
    },
  ],
};

const PAGE_FAQS: Record<
  'degrees' | 'universities' | 'compare' | 'builder' | 'resources' | 'handbook',
  ContextualFaqSet
> = {
  degrees: {
    title: {
      en: 'Sri Lanka UGC Degrees & Career Guide FAQ',
      si: 'UGC උපාධි සහ වෘත්තීය මාර්ගෝපදේශ ප්‍රශ්න',
      ta: 'UGC பட்டப்படிப்புகள் & தொழில் வழிகாட்டி கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'What is the difference between Direct Entry and Broad Entry (Year-2 Spec) degrees?',
          si: 'සෘජු ප්‍රවේශ (Direct Entry) සහ 2වන වසර විශේෂීකරණ (Broad Entry) උපාධි අතර වෙනස කුමක්ද?',
          ta: 'Direct Entry மற்றும் Broad Entry (2ஆம் ஆண்டு சிறப்புப் பிரிவு) பட்டங்களுக்கு இடையிலான வேறுபாடு என்ன?',
        },
        a: {
          en: 'Direct Entry degrees (e.g., Medicine, Architecture, Software Engineering) lock in your specialization from Year 1. Broad Entry degrees (e.g., Engineering, Physical Science, Management) let you compete for Year-2/Year-3 Honors specializations based on your Year-1 university GPA.',
          si: 'Direct Entry උපාධිවලදී පළමු වසරේ සිටම විශේෂීකරණය තීරණය වේ. Broad Entry උපාධිවලදී (උදා: Engineering, Physical Science) පළමු වසරේ GPA ලකුණු අනුව 2වන වසරේදී විශේෂ ක්ෂේත්‍රය තෝරා ගත හැකිය.',
          ta: 'Direct Entry பட்டங்களில் முதல் ஆண்டிலேயே சிறப்புப் பிரிவு உறுதியாகும். Broad Entry பட்டங்களில் முதல் ஆண்டு GPA அடிப்படையில் 2ஆம் ஆண்டில் சிறப்புப் பிரிவைத் தேர்வு செய்யலாம்.',
        },
      },
      {
        q: {
          en: 'Why do some UGC degrees require separate Aptitude Tests?',
          si: 'සමහර UGC උපාධි සඳහා වෙනම අභියෝග්‍යතා පරීක්ෂණ (Aptitude Tests) අවශ්‍ය වන්නේ ඇයි?',
          ta: 'சில UGC பட்டங்களுக்கு ஏன் தனி உளச்சார்பு (Aptitude) பரீட்சைகள் தேவை?',
        },
        a: {
          en: 'Courses like Architecture, Design, ITM (Moratuwa), Film, Sport Science, and Performing Arts test practical or creative ability in addition to Z-Score. You must apply directly to the respective university before its Gazette deadline.',
          si: 'Architecture, Design, ITM, Film, Sport Science වැනි උපාධි සඳහා Z-Score වලට අමතරව ප්‍රායෝගික හැකියාව පරීක්ෂා කෙරේ. ඒ සඳහා අදාළ විශ්වවිද්‍යාලයට වෙනම අයදුම්පතක් යොමු කළ යුතුය.',
          ta: 'Architecture, Design, ITM, Sport Science போன்ற பட்டங்களுக்கு Z-Score உடன் திறமைப் பரீட்சையும் அவசியம். இதற்கு அந்தந்தப் பல்கலைக்கழகத்திற்கு தனியாக விண்ணப்பிக்க வேண்டும்.',
        },
      },
      {
        q: {
          en: 'Why should I check accreditation (IESL, SLMC, SLNC, IQSSL) before choosing a degree?',
          si: 'උපාධියක් තෝරාගැනීමට පෙර IESL, SLMC, SLNC වැනි වෘත්තීය පිළිගැනීම පරීක්ෂා කළ යුත්තේ ඇයි?',
          ta: 'பட்டம் தேர்வு செய்யும் முன் IESL, SLMC, SLNC போன்ற அங்கீகாரங்களை ஏன் சரிபார்க்க வேண்டும்?',
        },
        a: {
          en: 'Professional recognition determines whether you can register as a Chartered Engineer (IESL), Medical Officer (SLMC), Registered Nurse (SLNC), or Quantity Surveyor (IQSSL) locally and for overseas migration.',
          si: 'ශ්‍රී ලංකාවේ මෙන්ම විදේශ රැකියා සඳහා වෘත්තීය ලියාපදිංචිය (වෛද්‍ය, ඉංජිනේරු, හෙද, QS) ලබා ගැනීමට නිල වෘත්තීය ආයතනවල පිළිගැනීම ඉතා වැදගත් වේ.',
          ta: 'இலங்கையிலும் வெளிநாடுகளிலும் தொழில்முறைப் பதிவு பெற IESL, SLMC, SLNC போன்ற அங்கீகாரங்கள் மிகவும் அவசியம்.',
        },
      },
    ],
  },
  universities: {
    title: {
      en: 'Sri Lankan State Universities Directory FAQ',
      si: 'ශ්‍රී ලංකා රාජ්‍ය විශ්වවිද්‍යාල පිළිබඳ නිතර අසන ප්‍රශ්න',
      ta: 'இலங்கை அரச பல்கலைக்கழகங்கள் பற்றிய கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'What do the letters at the end of UGC Uni-Codes (A, B, C, G, J) mean?',
          si: 'UGC Uni-Codes අගට ඇති අකුරු (A, B, C, G, J) වලින් අදහස් වන්නේ කුමක්ද?',
          ta: 'UGC Uni-Codes இறுதியில் உள்ள எழுத்துக்கள் (A, B, C, G, J) எதைக் குறிக்கின்றன?',
        },
        a: {
          en: 'The first 3 digits identify the Course of Study (e.g., 001 = Medicine) and the trailing letter identifies the specific State University or Campus (e.g., A = Colombo, B = Peradeniya, C = Sri Jayewardenepura, G = Moratuwa).',
          si: 'මුල් ඉලක්කම් 3න් උපාධි පාඨමාලාව (උදා: 001 = Medicine) ද, අග අකුරෙන් විශ්වවිද්‍යාලය ද (උදා: A = කොළඹ, B = පේරාදෙණිය, C = ජයවර්ධනපුර, G = මොරටුව) හඳුනාගැනේ.',
          ta: 'முதல் 3 இலக்கங்கள் பட்டப்படிப்பையும், இறுதி எழுத்து பல்கலைக்கழகத்தையும் (A = கொழும்பு, B = பேராதனை, G = மொரட்டுவ) குறிக்கும்.',
        },
      },
      {
        q: {
          en: 'Are all 17+ UGC State Universities 100% free of tuition fees?',
          si: 'UGC රාජ්‍ය විශ්වවිද්‍යාල සියල්ලම 100%ක් නොමිලේ අධ්‍යාපනය ලබා දෙයිද?',
          ta: 'அனைத்து UGC அரச பல்கலைக்கழகங்களிலும் கல்வி 100% இலவசமா?',
        },
        a: {
          en: 'Yes. Every internal undergraduate degree selected through the UGC carries zero tuition fees under Sri Lanka’s Free Education policy, and eligible students can also apply for Mahapola or Bursary monthly allowances.',
          si: 'ඔව්. UGC හරහා තේරී පත්වන සියලුම අභ්‍යන්තර උපාධි සඳහා පාඨමාලා ගාස්තු අය නොකෙරෙන අතර සුදුසුකම් ලත් සිසුන්ට මහපොළ හෝ ශිෂ්‍යාධාර ද හිමිවේ.',
          ta: 'ஆம். UGC மூலம் தெரிவாகும் அனைத்து உள்வாரிப் பட்டங்களுக்கும் கட்டணம் இல்லை; தகுதியானவர்களுக்கு மஹபொல புலமைப்பரிசிலும் கிடைக்கும்.',
        },
      },
      {
        q: {
          en: 'Does university location affect my UGC Z-Score cutoff?',
          si: 'විශ්වවිද්‍යාලයේ පිහිටීම මගේ Z-Score කඩඉම් ලකුණට බලපානවාද?',
          ta: 'பல்கலைக்கழகத்தின் இடம் எனது Z-Score வெட்டுப்புள்ளியை பாதிக்குமா?',
        },
        a: {
          en: 'Your district quota is determined by where you sat your A/Ls (3-year school rule), not where the university is located—however, higher-demand campuses (like Colombo, Peradeniya, Moratuwa) naturally have higher cutoffs for the same degree.',
          si: 'ඔබේ දිස්ත්‍රික් කෝටාව තීරණය වන්නේ ඔබ A/L පෙනී සිටි දිස්ත්‍රික්කය අනුවයි. නමුත් කොළඹ, පේරාදෙණිය, මොරටුව වැනි ඉල්ලුම වැඩි විශ්වවිද්‍යාලවල කඩඉම් ලකුණු සාමාන්‍යයෙන් ඉහළයි.',
          ta: 'உங்கள் மாவட்ட ஒதுக்கீடு நீங்கள் A/L எழுதிய மாவட்டத்தைப் பொறுத்தது. இருப்பினும் கொழும்பு, பேராதனை, மொரட்டுவ போன்ற பல்கலைக்கழகங்களின் வெட்டுப்புள்ளிகள் அதிகமாக இருக்கும்.',
        },
      },
    ],
  },
  compare: {
    title: {
      en: 'Degree Comparator FAQ',
      si: 'උපාධි සංසන්දනය පිළිබඳ ප්‍රශ්න',
      ta: 'பட்டப்படிப்பு ஒப்பீட்டுக் கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'How should I decide between two UGC degrees with similar Z-Score cutoffs?',
          si: 'සමාන Z-Score කඩඉම් ඇති උපාධි දෙකක් අතරින් හොඳම උපාධිය තෝරාගන්නේ කෙසේද?',
          ta: 'ஒரே மாதிரியான Z-Score கொண்ட இரு பட்டங்களில் சிறந்ததை எவ்வாறு தேர்ந்தெடுப்பது?',
        },
        a: {
          en: 'Compare 4-year cutoff consistency (not just 2025), mandatory internship/clinical training, professional accreditation, and campus location. Never rank a degree higher just because its cutoff is slightly higher if the career path does not fit you.',
          si: '2025 කඩඉම පමණක් නොව වසර 4ක ප්‍රවණතාව, අනිවාර්ය පුහුණුව (Internship), වෘත්තීය පිළිගැනීම සහ ඔබේ කැමැත්ත සසඳා තීරණය කරන්න.',
          ta: '2025 வெட்டுப்புள்ளியை மட்டும் பார்க்காமல் 4 ஆண்டுப் போக்கு, கட்டாயப் பயிற்சி, அங்கீகாரம் மற்றும் தொழில் வாய்ப்பை ஒப்பிட்டு முடிவு செய்யவும்.',
        },
      },
      {
        q: {
          en: 'Can I compare degrees from different A/L streams?',
          si: 'වෙනස් A/L විෂය ධාරාවල උපාධි එකට සංසන්දනය කළ හැකිද?',
          ta: 'வெவ்வேறு A/L பிரிவுகளின் பட்டங்களை ஒப்பிடலாமா?',
        },
        a: {
          en: 'Yes—enable Cross-Stream Mode above (useful for O/L students deciding their A/L stream). Note that Z-Scores are only mathematically comparable within the same A/L stream.',
          si: 'ඔව් — ඉහත Cross-Stream Mode සක්‍රීය කිරීමෙන් (O/L සිසුන්ට විෂය ධාරාව තෝරාගැනීමට) වෙනස් ධාරාවල උපාධිවල රැකියා හා විෂයයන් සසඳා බැලිය හැකිය.',
          ta: 'ஆம் — Cross-Stream Mode-ஐ இயக்கி வெவ்வேறு பிரிவுகளின் பாடங்கள் மற்றும் தொழில் வாய்ப்புகளை ஒப்பிடலாம்.',
        },
      },
    ],
  },
  builder: {
    title: {
      en: 'UGC Uni-Code Preference Order & Boat Rule FAQ',
      si: 'UGC Uni-Code පිළිවෙළ සහ Boat Rule පිළිබඳ ප්‍රශ්න',
      ta: 'UGC Uni-Code வரிசை & Boat Rule கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'How does the UGC "Boat Rule" (vacancy filling) work when ordering Uni-Codes?',
          si: 'Uni-Code ලැයිස්තුව සැකසීමේදී UGC "Boat Rule" (පුරප්පාඩු පිරවීම) ක්‍රියාත්මක වන්නේ කෙසේද?',
          ta: 'Uni-Code வரிசைப்படுத்தலில் UGC "Boat Rule" எவ்வாறு செயல்படுகிறது?',
        },
        a: {
          en: 'Always place your dream (Stretch) courses at the top, followed by Target and Safe courses below. If you are initially selected for #8, the UGC can automatically upgrade you to #1–#7 when vacancies open—but it will NEVER move you downward to #9 or lower.',
          si: 'සෑම විටම ඔබ වඩාත් කැමති (Stretch) උපාධි ඉහළින්ම ද, ආරක්ෂිත (Safe) උපාධි පහළින් ද තබන්න. පුරප්පාඩු ඇති වූ විට ඔබව ඉහළ අංකයකට උසස් කරන නමුත් කිසිදා පහළ අංකයකට මාරු නොකෙරේ.',
          ta: 'எப்போதும் விருப்பமான (Stretch) பட்டங்களை மேலேயும், பாதுகாப்பான (Safe) பட்டங்களை கீழேயும் வரிசைப்படுத்தவும். வெற்றிடங்கள் வரும்போது மேலே உயர்த்தப்படுவீர்கள்; கீழே மாற்றப்பட மாட்டீர்கள்.',
        },
      },
      {
        q: {
          en: 'How many Uni-Codes can I include in my official UGC online application?',
          si: 'නිල UGC මාර්ගගත අයදුම්පතට Uni-Codes කීයක් ඇතුළත් කළ හැකිද?',
          ta: 'அதிகாரப்பூர்வ UGC இணைய விண்ணப்பத்தில் எத்தனை Uni-Codes சேர்க்கலாம்?',
        },
        a: {
          en: 'You can list up to 125 Uni-Codes in order of preference. Use the "Export / Print A4 Sheet" button above to keep a clean printed copy beside you when submitting on ugc.ac.lk.',
          si: 'ඔබට කැමැත්තේ පිළිවෙළට Uni-Codes 125ක් දක්වා ඇතුළත් කළ හැකිය. ugc.ac.lk හි අයදුම් කිරීමට පෙර ඉහත "A4 පත්‍රිකාව මුද්‍රණය" බොත්තමෙන් පිටපතක් ලබාගන්න.',
          ta: 'விருப்ப வரிசையில் 125 Uni-Codes வரை சேர்க்கலாம். ugc.ac.lk-இல் விண்ணப்பிக்கும் முன் A4 தாளை அச்சிட்டு வைத்துக்கொள்ளுங்கள்.',
        },
      },
    ],
  },
  resources: {
    title: {
      en: 'UGC Handbook, Checklists & Official Portals FAQ',
      si: 'UGC අත්පොත, ලේඛන පිරික්සුම සහ නිල වෙබ් අඩවි ප්‍රශ්න',
      ta: 'UGC கையேடு & அதிகாரப்பூர்வ இணையதளக் கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'What documents must be certified before submitting the UGC application?',
          si: 'UGC අයදුම්පත ඉදිරිපත් කිරීමට පෙර සහතික කරගත යුතු ලේඛන මොනවාද?',
          ta: 'UGC விண்ணப்பத்திற்கு முன் அத்தாட்சிப்படுத்த வேண்டிய ஆவணங்கள் எவை?',
        },
        a: {
          en: 'School candidates must have their application and 3-year attendance dates certified by the School Principal; private candidates certify via a Justice of the Peace (JP). Keep copies of NIC, Birth Certificate, A/L result sheet, and O/L certificate ready.',
          si: 'පාසල් අයදුම්කරුවන් විදුහල්පතිගෙන් ද, පෞද්ගලික අයදුම්කරුවන් JP මගින් ද සහතික කරගත යුතුය. NIC, උප්පැන්නය, A/L ප්‍රතිඵල සහ O/L සහතික පිටපත් සූදානම් කරගන්න.',
          ta: 'பாடசாலை விண்ணப்பதாரர்கள் அதிபரிடமும், தனிப்பட்டவர்கள் JP இடமும் அத்தாட்சி பெற வேண்டும். NIC, பிறப்புச் சான்றிதழ், A/L மற்றும் O/L நகல்களைத் தயாரிக்கவும்.',
        },
      },
      {
        q: {
          en: 'Where do I apply for Section B pathways like NCoE, SLIATE, DTET, or IFSLS 0% Loan?',
          si: 'NCoE, SLIATE, DTET හෝ 0% IFSLS ශිෂ්‍ය ණය සඳහා අයදුම් කරන්නේ කොතැනින්ද?',
          ta: 'NCoE, SLIATE, DTET அல்லது 0% IFSLS மாணவர் கடனுக்கு எங்கே விண்ணப்பிப்பது?',
        },
        a: {
          en: 'Each Section B institution publishes its own Gazette notice and portal (ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, studentloans.mohe.gov.lk). Use the verified Official Application Portals directory above to visit them directly.',
          si: 'සෑම ආයතනයක්ම තමන්ගේ නිල ගැසට් නිවේදනය සහ වෙබ් අඩවිය හරහා අයදුම්පත් කැඳවයි (ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, studentloans.mohe.gov.lk).',
          ta: 'ஒவ்வொரு நிறுவனமும் தனது அதிகாரப்பூர்வ இணையதளம் மூலம் விண்ணப்பங்களைக் கோரும் (ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, studentloans.mohe.gov.lk).',
        },
      },
    ],
  },
  handbook: {
    title: {
      en: 'UGC Admissions Handbook (2025/2026) FAQ',
      si: 'UGC ප්‍රවේශ අත්පොත (2025/2026) පිළිබඳ ප්‍රශ්න',
      ta: 'UGC அனுமதி கையேடு (2025/2026) கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'What is the minimum baseline requirement in the UGC Handbook to apply for State Universities?',
          si: 'රාජ්‍ය විශ්වවිද්‍යාල ප්‍රවේශය සඳහා UGC අත්පොතේ අවම සුදුසුකම කුමක්ද?',
          ta: 'அரச பல்கலைக்கழக அனுமதிக்கான UGC கையேட்டின் குறைந்தபட்சத் தகுதி என்ன?',
        },
        a: {
          en: 'You must obtain at least 3 "S" passes in one sitting at the GCE A/L examination AND score at least 30% in the Common General Test (within your 3 eligible attempts), plus meet any specific subject or O/L prerequisites for each degree.',
          si: 'එකම වාරයකදී A/L විෂයයන් 3කට අවම වශයෙන් S සාමාර්ථ 3ක් සහ සාමාන්‍ය පොදු පරීක්ෂණයට (CGT) 30% හෝ ඊට වැඩි ලකුණු ලබා තිබිය යුතුය (විභාග වාර 3ක් ඇතුළත).',
          ta: 'ஒரே அமர்வில் A/L-இல் குறைந்தது 3 "S" சித்திகளும், பொதுப் பரீட்சையில் (CGT) 30% அல்லது அதற்கு மேற்பட்ட புள்ளிகளும் (3 முயற்சிகளுக்குள்) பெற்றிருக்க வேண்டும்.',
        },
      },
      {
        q: {
          en: 'Do I need to buy a printed UGC Handbook to apply online?',
          si: 'මාර්ගගතව අයදුම් කිරීමට මුද්‍රිත UGC අත්පොතක් මිලදී ගත යුතුද?',
          ta: 'இணையத்தில் விண்ணப்பிக்க அச்சிடப்பட்ட UGC கையேட்டை வாங்க வேண்டுமா?',
        },
        a: {
          en: 'No. The official UGC Admissions Handbook PDF is available free on ugc.ac.lk, and the entire university admission application is submitted online.',
          si: 'නැත. නිල UGC අත්පොත PDF ආකාරයෙන් ugc.ac.lk වෙතින් නොමිලේ ලබාගත හැකි අතර සම්පූර්ණ අයදුම්පතම මාර්ගගතව ඉදිරිපත් කළ හැකිය.',
          ta: 'இல்லை. அதிகாரப்பூர்வ UGC கையேடு PDF-ஐ ugc.ac.lk-இல் இலவசமாகப் பெறலாம்; முழு விண்ணப்பமும் இணையத்திலேயே சமர்ப்பிக்கப்படுகிறது.',
        },
      },
    ],
  },
};

function buildDegreeFaqs(courseCode: string): ContextualFaqSet {
  const padded = String(courseCode).padStart(3, '0');
  const offerings = (ugcCoursesRaw as any[]).filter(
    (c) => String(c.courseCode).padStart(3, '0') === padded
  );

  if (offerings.length === 0) return PAGE_FAQS.degrees;

  const first = offerings[0];
  const nameEn: string = first.name.en;
  const nameSi = trCourseName(nameEn, 'si');
  const nameTa = trCourseName(nameEn, 'ta');
  const category: string = first.category;
  const duration: number = first.durationYears || 4;
  const brief = getCareerBrief(padded, nameEn, category);

  const uniListEn = offerings
    .slice(0, 6)
    .map((o) => `${o.university.en} (${o.uniCode})`)
    .join(', ');
  const moreCount = offerings.length > 6 ? ` and ${offerings.length - 6} more` : '';

  const uniListSi = offerings
    .slice(0, 5)
    .map((o) => `${trUniversity(o.university.en, 'si')} (${o.uniCode})`)
    .join(', ');

  const anyAptitude = offerings.some((o) => o.requiresAptitudeTest);
  const isArtsMerit = category.toLowerCase().includes('arts');

  // Find lowest & highest 2025 Colombo cutoff across offerings
  const colomboVals: number[] = [];
  for (const o of offerings) {
    const rec = zScoreByUniCode.get(o.uniCode);
    const val = rec?.cutoffs?.['2025']?.COLOMBO ?? rec?.cutoffs?.['2024']?.COLOMBO;
    if (typeof val === 'number') colomboVals.push(val);
  }
  const cutoffHintEn =
    colomboVals.length > 0
      ? ` Recent Colombo district cutoffs ranged from ${Math.min(...colomboVals).toFixed(4)} to ${Math.max(...colomboVals).toFixed(4)}.`
      : '';
  const cutoffHintSi =
    colomboVals.length > 0
      ? ` කොළඹ දිස්ත්‍රික් මෑත කඩඉම් ලකුණු ${Math.min(...colomboVals).toFixed(4)} – ${Math.max(...colomboVals).toFixed(4)} අතර පැවතුණි.`
      : '';

  const topRoles = brief.jobRoles.slice(0, 4).join(', ');

  return {
    title: {
      en: `${nameEn} (Code ${padded}) — Frequently Asked Questions`,
      si: `${nameSi} (කේතය ${padded}) — නිතර අසන ප්‍රශ්න`,
      ta: `${nameTa} (குறியீடு ${padded}) — அடிக்கடி கேட்கப்படும் கேள்விகள்`,
    },
    items: [
      {
        q: {
          en: `Which Sri Lankan State Universities offer ${nameEn} (UGC Code ${padded})?`,
          si: `${nameSi} (කේතය ${padded}) උපාධිය පිරිනමන රාජ්‍ය විශ්වවිද්‍යාල මොනවාද?`,
          ta: `${nameTa} (குறியீடு ${padded}) பட்டத்தை வழங்கும் அரச பல்கலைக்கழகங்கள் எவை?`,
        },
        a: {
          en: `${nameEn} is offered at ${offerings.length} Sri Lankan State ${offerings.length === 1 ? 'University' : 'Universities'}: ${uniListEn}${moreCount}.`,
          si: `${nameSi} උපාධිය ශ්‍රී ලංකාවේ රාජ්‍ය විශ්වවිද්‍යාල ${offerings.length}ක පිරිනැමේ: ${uniListSi}${offerings.length > 5 ? ` ඇතුළු තවත් ${offerings.length - 5}ක්` : ''}.`,
          ta: `${nameTa} பட்டம் இலங்கையின் ${offerings.length} அரச பல்கலைக்கழகங்களில் வழங்கப்படுகிறது: ${uniListEn}${moreCount}.`,
        },
      },
      {
        q: {
          en: `How many years is ${nameEn} and does it include an internship or Year-2 specialization?`,
          si: `${nameSi} උපාධියේ කාලය කොපමණද? එයට Internship හෝ 2වන වසර විශේෂීකරණය ඇතුළත්ද?`,
          ta: `${nameTa} பட்டத்தின் கால அளவு என்ன? இதில் பயிற்சி (Internship) உள்ளதா?`,
        },
        a: {
          en: `${nameEn} is a ${duration}-year UGC degree (${brief.entryType}). Internship / practical training status: ${brief.internship}.`,
          si: `${nameSi} යනු වසර ${duration}ක UGC උපාධියකි (${brief.entryType}). පුහුණු / Internship තත්ත්වය: ${brief.internship}.`,
          ta: `${nameTa} என்பது ${duration} ஆண்டு UGC பட்டப்படிப்பாகும் (${brief.entryType}). பயிற்சி நிலை: ${brief.internship}.`,
        },
      },
      {
        q: {
          en: `What are the main job roles and accreditation for ${nameEn}?`,
          si: `${nameSi} උපාධියෙන් පසු ඇති ප්‍රධාන රැකියා අවස්ථා සහ වෘත්තීය පිළිගැනීම කුමක්ද?`,
          ta: `${nameTa} பட்டத்தின் முக்கிய தொழில் வாய்ப்புகள் மற்றும் அங்கீகாரம் என்ன?`,
        },
        a: {
          en: `Graduates typically work as ${topRoles}. Accreditation & standing: ${brief.accreditation}.`,
          si: `ප්‍රධාන රැකියා අවස්ථා: ${topRoles}. පිළිගැනීම: ${brief.accreditation}.`,
          ta: `முக்கிய தொழில் வாய்ப்புகள்: ${topRoles}. அங்கீகாரம்: ${brief.accreditation}.`,
        },
      },
      {
        q: {
          en: `How does UGC quota selection work for ${nameEn}${anyAptitude ? ' (and is an Aptitude Test required)' : ''}?`,
          si: `${nameSi} සඳහා UGC කෝටා තේරීම සිදුවන්නේ කෙසේද?`,
          ta: `${nameTa} பட்டத்திற்கான UGC ஒதுக்கீடு எவ்வாறு செயல்படுகிறது?`,
        },
        a: {
          en: `${isArtsMerit ? 'This Arts degree is selected primarily on 100% All-Island Merit.' : 'This degree follows the UGC 40% All-Island Merit, 55% District Population, and 5% EDD quota system.'}${cutoffHintEn}${anyAptitude ? ' Note: A separate University Aptitude Test is required for admission.' : ''}`,
          si: `${isArtsMerit ? 'මෙම කලා උපාධිය 100% සමස්ත දිවයින් කුසලතාව මත තෝරා ගැනේ.' : 'මෙම උපාධිය 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටා ක්‍රමය යටතේ තෝරා ගැනේ.'}${cutoffHintSi}${anyAptitude ? ' සැලකිය යුතුයි: විශ්වවිද්‍යාල අභියෝග්‍යතා පරීක්ෂණයකට වෙනම අයදුම් කළ යුතුය.' : ''}`,
          ta: `${isArtsMerit ? 'இந்தக் கலைப் பட்டம் 100% அகில இலங்கை திறமை அடிப்படையில் தெரிவாகும்.' : 'இந்தப் பட்டம் UGC 40% திறமை, 55% மாவட்டம் மற்றும் 5% EDD ஒதுக்கீட்டின் கீழ் தெரிவாகும்.'}${cutoffHintEn}${anyAptitude ? ' குறிப்பு: இதற்கு தனி உளச்சார்புப் பரீட்சை அவசியம்.' : ''}`,
        },
      },
    ],
  };
}

function buildUniversityFaqs(universityNameOrSlug: string): ContextualFaqSet {
  const targetSlug = slugify(universityNameOrSlug);
  const matchedCourses = (ugcCoursesRaw as any[]).filter(
    (c) =>
      c.university.en === universityNameOrSlug ||
      slugify(c.university.en) === targetSlug
  );

  if (matchedCourses.length === 0) return PAGE_FAQS.universities;

  const uniName: string = matchedCourses[0].university.en;
  const uniSi = trUniversity(uniName, 'si');
  const uniTa = trUniversity(uniName, 'ta');
  const loc = getUniversityLocation(uniName);
  const meta = getUniversityMeta(uniName);

  const categories = Array.from(new Set(matchedCourses.map((c) => c.category))).slice(0, 5);
  const sampleDegrees = matchedCourses
    .slice(0, 4)
    .map((c) => `${c.name.en} (${c.uniCode})`)
    .join(', ');
  const aptitudeCourses = matchedCourses.filter((c) => c.requiresAptitudeTest);
  const mediums = Array.from(
    new Set(matchedCourses.flatMap((c) => c.mediums || ['English']))
  ).join(', ');

  return {
    title: {
      en: `${uniName} — Frequently Asked Questions`,
      si: `${uniSi} — නිතර අසන ප්‍රශ්න`,
      ta: `${uniTa} — அடிக்கடி கேட்கப்படும் கேள்விகள்`,
    },
    items: [
      {
        q: {
          en: `Where is ${uniName} located and how many UGC degrees does it offer?`,
          si: `${uniSi} පිහිටා ඇත්තේ කොහේද? එහි UGC උපාධි පාඨමාලා කීයක් තිබේද?`,
          ta: `${uniTa} எங்கே அமைந்துள்ளது மற்றும் எத்தனை UGC பட்டங்களை வழங்குகிறது?`,
        },
        a: {
          en: `${uniName} is located in ${loc.city} (${loc.province} Province), Sri Lanka, and offers ${matchedCourses.length} UGC undergraduate degree programmes across ${categories.length}+ academic fields.`,
          si: `${uniSi} ${loc.city} (${loc.province} පළාත) හි පිහිටා ඇති අතර UGC උපාධි පාඨමාලා ${matchedCourses.length}ක් පිරිනමයි.`,
          ta: `${uniTa} இலங்கையின் ${loc.city} (${loc.province} மாகாணம்) பகுதியில் அமைந்துள்ளது மற்றும் ${matchedCourses.length} UGC பட்டப்படிப்புகளை வழங்குகிறது.`,
        },
      },
      {
        q: {
          en: `What are the main degree fields offered at ${uniName}?`,
          si: `${uniSi} හි ප්‍රධාන උපාධි ක්ෂේත්‍ර මොනවාද?`,
          ta: `${uniTa}-இல் வழங்கப்படும் முக்கிய பட்டப்படிப்புத் துறைகள் எவை?`,
        },
        a: {
          en: `Key fields include ${categories.join(', ')}. Notable Uni-Codes include ${sampleDegrees}.`,
          si: `ප්‍රධාන ක්ෂේත්‍ර: ${categories.join(', ')}. ප්‍රමුඛ Uni-Codes: ${sampleDegrees}.`,
          ta: `முக்கிய துறைகள்: ${categories.join(', ')}. முக்கிய Uni-Codes: ${sampleDegrees}.`,
        },
      },
      {
        q: {
          en: `Do any degrees at ${uniName} require a separate Aptitude Test?`,
          si: `${uniSi} හි අභියෝග්‍යතා පරීක්ෂණ (Aptitude Tests) අවශ්‍ය උපාධි තිබේද?`,
          ta: `${uniTa}-இல் தனி உளச்சார்பு (Aptitude) பரீட்சை தேவைப்படும் பட்டங்கள் உள்ளனவா?`,
        },
        a: {
          en:
            aptitudeCourses.length > 0
              ? `Yes — ${aptitudeCourses.length} ${aptitudeCourses.length === 1 ? 'course requires' : 'courses require'} a separate Aptitude Test (${aptitudeCourses
                  .slice(0, 4)
                  .map((c) => `${c.name.en} — ${c.uniCode}`)
                  .join(', ')}). Apply directly via ${meta.website.replace(/^https?:\/\//, '')} before the closing date.`
              : `No separate university Aptitude Test is required for the standard UGC degrees offered at ${uniName}; selection is based on your A/L Z-Score and subject eligibility.`,
          si:
            aptitudeCourses.length > 0
              ? `ඔව් — පාඨමාලා ${aptitudeCourses.length}ක් සඳහා වෙනම අභියෝග්‍යතා පරීක්ෂණයක් අවශ්‍ය වේ (${aptitudeCourses
                  .slice(0, 3)
                  .map((c) => `${c.name.en} — ${c.uniCode}`)
                  .join(', ')}).`
              : `නැත — ${uniSi} හි සාමාන්‍ය UGC උපාධි සඳහා වෙනම අභියෝග්‍යතා පරීක්ෂණ අවශ්‍ය නොවේ.`,
          ta:
            aptitudeCourses.length > 0
              ? `ஆம் — ${aptitudeCourses.length} பாடநெறிகளுக்கு தனி உளச்சார்புப் பரீட்சை அவசியம் (${aptitudeCourses
                  .slice(0, 3)
                  .map((c) => `${c.name.en} — ${c.uniCode}`)
                  .join(', ')}).`
              : `இல்லை — ${uniTa}-இன் சாதாரண UGC பட்டங்களுக்கு தனி உளச்சார்புப் பரீட்சை தேவையில்லை.`,
        },
      },
      {
        q: {
          en: `What teaching mediums are available at ${uniName} and what is its official website?`,
          si: `${uniSi} හි ඉගැන්වීම් මාධ්‍යයන් සහ නිල වෙබ් අඩවිය කුමක්ද?`,
          ta: `${uniTa}-இன் கற்பித்தல் மொழிகள் மற்றும் அதிகாரப்பூர்வ இணையதளம் என்ன?`,
        },
        a: {
          en: `Degrees at ${uniName} are taught in ${mediums}. Official university portal: ${meta.website}.`,
          si: `${uniSi} හි ඉගැන්වීම් මාධ්‍ය: ${mediums}. නිල වෙබ් අඩවිය: ${meta.website}.`,
          ta: `${uniTa}-இல் கற்பித்தல் மொழிகள்: ${mediums}. அதிகாரப்பூர்வ இணையதளம்: ${meta.website}.`,
        },
      },
    ],
  };
}

export function getContextualFaqs(context: FaqContext): ContextualFaqSet {
  switch (context.kind) {
    case 'home':
      return HOME_FAQS;
    case 'degree':
      return buildDegreeFaqs(context.courseCode);
    case 'university':
      return buildUniversityFaqs(context.university);
    default:
      return PAGE_FAQS[context.kind];
  }
}
