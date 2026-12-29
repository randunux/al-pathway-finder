export type BlogLang = 'en' | 'si' | 'ta';

export type LocalizedText = {
  en: string;
  si: string;
  ta: string;
};

export type BlogCategory =
  | 'UGC Rules'
  | 'Z-Score & Quotas'
  | 'Re-Scrutiny'
  | 'Alternatives';

export interface BlogSection {
  heading: LocalizedText;
  body: LocalizedText;
  bullets?: {
    en: string[];
    si: string[];
    ta: string[];
  };
}

export interface BlogFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface BlogUsefulLink {
  label: LocalizedText;
  href: string;
  external?: boolean;
}

export interface BlogPost {
  slug: string;
  image: string;
  imageAlt?: LocalizedText;
  publishedAt: string;
  readTimeMin: number;
  category: BlogCategory;
  keywords: string[];
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: BlogSection[];
  faq: BlogFaqItem[];
  cta: {
    label: LocalizedText;
    href: string;
  };
  usefulLinks?: BlogUsefulLink[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'best-free-pathways-for-3-s-passes',
    image: '/blog/3-s-passes.jpg',
    imageAlt: {
      en: 'Editorial illustration of four ascending stepping-stone bridges leading to free Sri Lankan government pathways after A/L 3 S passes: teaching, nursing, engineering, and university degrees',
      si: 'A/L S 3කින් පසු නොමිලේ රජයේ පාඨමාලා වන විද්‍යාපීඨ, හෙද, කාර්මික විද්‍යාල සහ උපාධි මාර්ග පෙන්වන චිත්‍ර සටහන',
      ta: 'A/L 3 S சித்திக்குப் பின் இலவச அரச பாடநெறிகளான ஆசிரியர், தாதியர், தொழில்நுட்பக் கல்லூரி மற்றும் பட்டப் பாதைகளைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 6,
    category: 'Alternatives',
    keywords: [
      'after AL 3 S passes Sri Lanka',
      'free government diplomas Sri Lanka',
      'IFSLS 0% student loan',
      'A/L S 3ක් සඳහා රජයේ පාඨමාලා',
      '3 S சித்தி அரச பாடநெறிகள்',
    ],
    title: {
      en: 'After AL 3 S Passes Sri Lanka: 7 Free Government Pathways',
      si: 'A/L S 3ක් සඳහා රජයේ පාඨමාලා 7ක්: NTS, SLIATE, NCoE, DTET සහ 0% ණය',
      ta: '3 S சித்தி அரச பாடநெறிகள் 7: NTS, SLIATE, NCoE, DTET & 0% கடன்',
    },
    excerpt: {
      en: 'Discover 7 top paths after AL 3 S passes Sri Lanka: free government diplomas Sri Lanka (SLIATE, NCoE, DTET NVQ, NTS) and the IFSLS 0% student loan.',
      si: 'A/L S 3ක් සඳහා රජයේ පාඨමාලා 7ක් සරලව බලන්න: NCoE විද්‍යාපීඨ, SLIATE HND, DTET NVQ, NTS හෙද පාඨමාලා, UNIVOTEC සහ 0% IFSLS ශිෂ්‍ය ණය විස්තර මෙහි ඇත.',
      ta: '3 S சித்தி அரச பாடநெறிகள் 7: NCoE, SLIATE HND, DTET NVQ, NTS தாதியர் பயிற்சி, UNIVOTEC மற்றும் IFSLS 0% வட்டியில்லா மாணவர் கடன் பற்றிய முழு விபரம்.',
    },
    sections: [
      {
        heading: {
          en: '1. Top Free Government Diplomas: NCoE, SLIATE & DTET NVQ',
          si: '1. නොමිලේ කරන්න පුළුවන් හොඳම රජයේ ඩිප්ලෝමා: NCoE, SLIATE සහ DTET NVQ',
          ta: '1. சிறந்த இலவச அரச டிப்ளோமாக்கள்: NCoE, SLIATE & DTET NVQ',
        },
        body: {
          en: 'Missing a UGC State University cutoff does not mean your free higher education is over. If you are wondering what to do after AL 3 S passes Sri Lanka, three nationwide government networks offer completely free, job-ready diplomas that lead straight to respected public or private careers.\n\nWhether you want a permanent government teaching appointment, an industry-recognized HND, or a hands-on NVQ qualification that bridges into a free B.Tech degree, these free government diplomas Sri Lanka are open to A/L passers across multiple streams.',
          si: 'Z-Score මදි වෙලා UGC කැම්පස් මිස් වුණා කියලා ඔයාගේ නිදහස් උසස් අධ්‍යාපන ගමන ඉවර නෑ! A/L S 3ක් සඳහා රජයේ පාඨමාලා හොයන ඔයාට, එක රුපියලක්වත් ගෙවන්නේ නැතුව කෙළින්ම හොඳ ජොබ් එකකට යන්න පුළුවන් රජයේ ප්‍රධාන ආයතන 3ක් ලංකාව පුරාම තියෙනවා.\n\nස්ථිර රජයේ ගුරු පත්වීමක් ගන්න, ඕනම කම්පැනියක පිළිගන්න HND එකක් කරන්න, එහෙම නැත්නම් NVQ එකක් කරලා නොමිලේ B.Tech උපාධියකට යන්න—මේ හැම පාරක්ම A/L පාස් වුණ ළමයින්ට ඇරිලා තියෙනවා.',
          ta: 'UGC அரச பல்கலைக்கழக வெட்டுப்புள்ளியைத் தவறவிட்டால் உங்கள் இலவச உயர்கல்வி முடிந்துவிட்டது என்று அர்த்தமல்ல. 3 S சித்தி அரச பாடநெறிகள் தேடும் மாணவர்களுக்கு, நாடளாவிய ரீதியில் மூன்று முக்கிய அரச நிறுவனங்கள் முற்றிலும் இலவசமாகத் தொழில் வாய்ப்புள்ள டிப்ளோமாக்களை வழங்குகின்றன.\n\nநிரந்தர அரச ஆசிரியர் நியமனம், அங்கீகரிக்கப்பட்ட HND தகைமை அல்லது இலவச B.Tech பட்டத்திற்கு வழிகாட்டும் NVQ தகைமை பெற விரும்பும் மாணவர்களுக்கு இவை மிகச்சிறந்த வாய்ப்புகளாகும்.',
        },
        bullets: {
          en: [
            'National Colleges of Education (NCoE / Vidyapeeta): Offers 49 free 3-year residential teaching diplomas (plus internship) leading to government teaching appointments. Apply via ncoe.moe.gov.lk (typically age 25 or under; verify exact Gazette criteria).',
            'SLIATE (Higher National Diplomas): Free full-time HND programmes in IT (HNDIT), Accountancy (HNDA), English (HNDE), Engineering, Management, and Tourism across islandwide ATI centres via sliate.ac.lk.',
            'DTET Technical Colleges (NVQ 4–6): 39 Government Colleges of Technology and Technical Colleges offer free NVQ Level 4 to 6 diplomas via dtet.gov.lk—and NVQ 5/6 graduates can enter free B.Tech degrees at UNIVOTEC.',
          ],
          si: [
            'විද්‍යාපීඨ (NCoE): රජයේ ගුරු පත්වීම ලැබෙන නොමිලේ අවුරුදු 3ක ඩිප්ලෝමා පාඨමාලා 49ක් තියෙනවා. ncoe.moe.gov.lk හරහා ඇප්ලයි කරන්න (සාමාන්‍යයෙන් වයස 25 හෝ ඊට අඩු වෙන්න ඕනේ; නිල ගැසට් එක චෙක් කරන්න).',
            'SLIATE (HND ඩිප්ලෝමා): ලංකාව පුරා ATI වල IT (HNDIT), Accountancy (HNDA), English (HNDE), Engineering, Management සහ Tourism වලට නොමිලේ පූර්ණ කාලීන HND තියෙනවා (sliate.ac.lk).',
            'DTET තාක්ෂණ විද්‍යාල (NVQ 4–6): රජයේ තාක්ෂණ විද්‍යාල 39ක නොමිලේ NVQ 4 සිට 6 දක්වා ඩිප්ලෝමා කරන්න පුළුවන් (dtet.gov.lk). NVQ 5/6 ඉවර කළාම UNIVOTEC එකේ නොමිලේ B.Tech උපාධියටත් යන්න පුළුවන්.',
          ],
          ta: [
            'தேசிய கல்வியியற் கல்லூரிகள் (NCoE): அரச ஆசிரியர் நியமனத்திற்கு வழிகாட்டும் 49 இலவச 3 ஆண்டு கற்பித்தல் டிப்ளோமாக்கள். ncoe.moe.gov.lk மூலம் விண்ணப்பிக்கவும் (பொதுவாக வயது 25 அல்லது அதற்குக் கீழ்; வர்த்தமானியைச் சரிபார்க்கவும்).',
            'SLIATE (HND டிப்ளோமா): நாடளாவிய ATI நிலையங்களில் IT (HNDIT), கணக்கீடு (HNDA), ஆங்கிலம் (HNDE), பொறியியல், முகாமைத்துவம் மற்றும் சுற்றுலாத் துறைகளில் இலவச முழுநேர HND பாடநெறிகள் sliate.ac.lk மூலம் வழங்கப்படுகின்றன.',
            'DTET தொழில்நுட்பக் கல்லூரிகள் (NVQ 4–6): 39 அரச தொழில்நுட்பக் கல்லூரிகளில் இலவச NVQ 4–6 டிப்ளோமாக்களை dtet.gov.lk மூலம் பயிலலாம். NVQ 5/6 முடித்தவர்கள் UNIVOTEC-இல் இலவச B.Tech பட்டப்படிப்பில் சேரலாம்.',
          ],
        },
      },
      {
        heading: {
          en: '2. Healthcare & Engineering Tracks: MOH NTS, ITUM (NDT) & NAITA (NDES)',
          si: '2. සෞඛ්‍ය සහ ඉංජිනේරු ක්ෂේත්‍රයට: MOH NTS හෙද පාඨමාලා, ITUM (NDT) සහ NAITA (NDES)',
          ta: '2. சுகாதாரம் & பொறியியல் பாதைகள்: MOH NTS, ITUM (NDT) & NAITA (NDES)',
        },
        body: {
          en: "For Biology, Physical Science, and Technology stream students with 3 S passes, some of Sri Lanka's highest-employability government diplomas sit outside the standard UGC handbook. These programmes offer strong career stability—and in healthcare, often lead directly to public sector service.\n\nKeep in mind that Ministry of Health (MOH) and engineering diploma intakes enforce strict Gazette eligibility rules beyond a basic 3 S pass, including specific subject grades, age limits, and physical requirements. Always read the official Gazette before applying.",
          si: 'Bio, Maths සහ Tech කරලා S 3ක් ගත්ත ළමයින්ට ලංකාවේ හොඳම ජොබ් තියෙන රජයේ ඩිප්ලෝමා කීපයක් UGC අත්පොතෙන් පිට තියෙනවා. විශේෂයෙන්ම සෞඛ්‍ය අංශයේ කෝස් ඉවර වුණ ගමන්ම වගේ රජයේ ස්ථිර රැකියාවක් ලැබෙනවා.\n\nහැබැයි මතක තියාගන්න—සෞඛ්‍ය අමාත්‍යාංශයේ (MOH) සහ ඉංජිනේරු ඩිප්ලෝමා වලට නිකන් S 3ක් විතරක් මදි. විශේෂිත විෂය සාමාර්ථ, වයස් සීමා සහ උස වගේ ගැසට් කොන්දේසි බලන නිසා ඇප්ලයි කරන්න කලින් ඒ අවුරුද්දේ ගැසට් එක හොඳට කියවන්න.',
          ta: 'உயிரியல், பௌதிக விஞ்ஞானம் மற்றும் தொழில்நுட்பப் பிரிவுகளில் 3 S சித்தி பெற்ற மாணவர்களுக்கு, UGC கையேட்டிற்கு வெளியே அதிக வேலைவாய்ப்புள்ள சில அரச டிப்ளோமாக்கள் உள்ளன. குறிப்பாக சுகாதாரத் துறை பாடநெறிகள் நேரடியாக அரச சேவைக்கு வழிவகுக்கும்.\n\nசுகாதார அமைச்சு (MOH) மற்றும் பொறியியல் டிப்ளோமாக்களுக்கு சாதாரண 3 S சித்தியைத் தாண்டி குறிப்பிட்ட பாடச் சித்திகள், வயது வரம்பு மற்றும் உயரம் போன்ற கடுமையான வர்த்தமானி நிபந்தனைகள் உள்ளன. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ வர்த்தமானியைக் கட்டாயம் படிக்கவும்.',
        },
        bullets: {
          en: [
            'MOH Nurses Training Schools (NTS Nursing): 3-year free nursing diploma under the Ministry of Health with a monthly student allowance. Requires Bio/Science stream passes plus specific O/L, age, and height criteria stated in the annual Gazette.',
            'MOH Paramedical Diplomas: Free training in Pharmacy, Medical Laboratory Technology (MLT), Radiography, Physiotherapy, and Public Health Inspection (PHI)—primarily for Bio/Science candidates meeting specific Gazette grade rules.',
            "ITUM (NDT) & NAITA (NDES): Prestigious free 3–4 year engineering technology diplomas (National Diploma in Technology at University of Moratuwa's ITUM and National Diploma in Engineering Sciences at NAITA) for Physical Science / Engineering Tech students.",
          ],
          si: [
            'හෙද විදුහල් (MOH NTS Nursing): මාසෙට දීමනාවකුත් එක්ක අවුරුදු 3ක නොමිලේ හෙද ඩිප්ලෝමාව. Bio/Science වලින් පාස් වෙලා ගැසට් එකේ තියෙන O/L, වයස සහ උස සුදුසුකම් සපුරන්න ඕනේ.',
            'MOH අතුරු වෛද්‍ය (Paramedical) ඩිප්ලෝමා: Pharmacy, MLT, Radiography, Physiotherapy සහ PHI පුහුණු පාඨමාලා—ප්‍රධාන වශයෙන්ම Bio/Science ළමයින්ටයි.',
            'ITUM (NDT) සහ NAITA (NDES): Maths සහ Engineering Tech ළමයින්ට ලංකාවේ ලොකුම පිළිගැනීමක් තියෙන මොරටුවේ NDT සහ NAITA එකේ NDES නොමිලේ ඉංජිනේරු ඩිප්ලෝමා.',
          ],
          ta: [
            'சுகாதார அமைச்சின் தாதியர் பயிற்சிப் பாடசாலைகள் (NTS Nursing): மாதாந்தக் கொடுப்பனவுடன் கூடிய 3 ஆண்டு இலவசத் தாதியர் டிப்ளோமா. உயிரியல்/விஞ்ஞானப் பிரிவு மற்றும் வர்த்தமானியில் குறிப்பிடப்படும் O/L, வயது, உயரத் தகுதிகள் அவசியம்.',
            'MOH துணை மருத்துவ (Paramedical) டிப்ளோமாக்கள்: மருந்தகம் (Pharmacy), மருத்துவ ஆய்வகத் தொழில்நுட்பம் (MLT), கதிரியக்கவியல் (Radiography) மற்றும் இயன்மருத்துவம் (Physiotherapy)—முக்கியமாக உயிரியல்/விஞ்ஞான மாணவர்களுக்கு.',
            'ITUM (NDT) & NAITA (NDES): பௌதிக விஞ்ஞானம் மற்றும் பொறியியல் தொழில்நுட்ப மாணவர்களுக்கான மிகவும் புகழ்பெற்ற இலவச 3–4 ஆண்டு பொறியியல் தொழில்நுட்ப டிப்ளோமாக்கள்.',
          ],
        },
      },
      {
        heading: {
          en: '3. Free Alternative State Degrees & the IFSLS 0% Student Loan',
          si: '3. වෙනම රජයේ උපාධි සහ 0% IFSLS පොලී රහිත ශිෂ්‍ය ණය ක්‍රමය',
          ta: '3. மாற்று அரச பட்டங்கள் & IFSLS 0% வட்டியில்லா மாணவர் கடன்',
        },
        body: {
          en: "Did you know you can still earn a full bachelor's degree without paying upfront private tuition? Apart from the standard UGC universities, Sri Lanka operates specialized state universities—such as UNIVOTEC and the Ocean University of Sri Lanka—that offer free degree and diploma pathways for students who apply directly through their official portals.\n\nIf you prefer a recognized non-state university degree (in IT, Software Engineering, Business, or Law), the government's Interest-Free Student Loan Scheme (IFSLS) removes the financial barrier for students with 3 S passes who did not receive a UGC State University placement.",
          si: 'ප්‍රයිවට් කැම්පස් වලට ලක්ෂ ගණන් අතින් වියදම් නොකර තවමත් පූර්ණ උපාධියක් (Degree) ගන්න පුළුවන් බව ඔයා දැනන් හිටියද? සාමාන්‍ය UGC කැම්පස් වලට අමතරව, UNIVOTEC සහ සාගර විශ්වවිද්‍යාලය (Ocean University) වගේ රජයේ විශේෂ විශ්වවිද්‍යාල වලින් නොමිලේම උපාධි සහ ඩිප්ලෝමා කරන්න පුළුවන්.\n\nඑහෙම නැත්නම් පිළිගත් රාජ්‍ය නොවන ආයතනයකින් IT, Software Engineering, Business හරි Law උපාධියක් කරන්න ආස නම්, UGC සිලෙක්ට් නොවුණ S 3ක් තියෙන ළමයින්ට රජයෙන් දෙන 0% පොලී රහිත ශිෂ්‍ය ණය ක්‍රමය (IFSLS 0% student loan) ලොකු හයියක් වෙනවා.',
          ta: 'தனியார் பல்கலைக்கழகங்களுக்கு முன்கூட்டியே அதிக கட்டணம் செலுத்தாமல் முழுமையான பட்டத்தைப் பெற முடியும் என்பது உங்களுக்குத் தெரியுமா? வழக்கமான UGC பல்கலைக்கழகங்களைத் தவிர, UNIVOTEC மற்றும் இலங்கை சமுத்திரப் பல்கலைக்கழகம் (Ocean University) ஆகிய சிறப்பு அரச பல்கலைக்கழகங்கள் இலவசப் பட்டப்படிப்புகளையும் டிப்ளோமாக்களையும் வழங்குகின்றன.\n\nUGC வாய்ப்பு கிடைக்காத 3 S சித்தி பெற்ற மாணவர்கள் அங்கீகரிக்கப்பட்ட அரச சார்பற்ற நிறுவனங்களில் பட்டம் பயில விரும்பினால், அரசாங்கத்தின் IFSLS 0% வட்டியில்லா மாணவர் கடன் திட்டம் (IFSLS 0% student loan) சிறந்த தீர்வாகும்.',
        },
        bullets: {
          en: [
            'UNIVOTEC (University of Vocational Technology): Offers free B.Tech degrees via univotec.ac.lk for students with NVQ Level 5/6 qualifications (including DTET & SLIATE graduates) and eligible Technology stream pathways.',
            'Ocean University of Sri Lanka (OCU): Offers free state degrees and diplomas in Marine Engineering, Fisheries, Oceanography, and Maritime Logistics via ocu.ac.lk.',
            "IFSLS 0% Student Loan: Government-backed interest-free loans (via studentloans.mohe.gov.lk) covering tuition at approved non-state institutes for students with 3 S passes who didn't enter a UGC university, with repayment starting after graduation.",
          ],
          si: [
            'UNIVOTEC: NVQ 5/6 තියෙන (DTET, SLIATE ඇතුළුව) සහ සුදුසුකම් තියෙන Tech ළමයින්ට univotec.ac.lk හරහා නොමිලේ B.Tech උපාධි කරන්න පුළුවන්.',
            'සාගර විශ්වවිද්‍යාලය (Ocean University): Marine Engineering, Fisheries සහ Maritime Logistics වගේ ක්ෂේත්‍ර වල නොමිලේ රජයේ උපාධි සහ ඩිප්ලෝමා ocu.ac.lk එකේ තියෙනවා.',
            'IFSLS 0% ශිෂ්‍ය ණය: UGC කැම්පස් සිලෙක්ට් නොවුණ S 3ක් තියෙන ළමයින්ට අනුමත රාජ්‍ය නොවන ආයතනවල උපාධි කරන්න studentloans.mohe.gov.lk හරහා පොලී රහිත ණය ලැබෙනවා; ගෙවන්න පටන් ගන්නේ උපාධිය ඉවර වුණාට පස්සේ.',
          ],
          ta: [
            'UNIVOTEC (தொழில்நுட்பவியல் பல்கலைக்கழகம்): NVQ 5/6 தகுதியுள்ளவர்கள் (DTET & SLIATE உட்பட) மற்றும் தகுதியான தொழில்நுட்பப் பிரிவு மாணவர்களுக்கு univotec.ac.lk மூலம் இலவச B.Tech பட்டங்கள்.',
            'இலங்கை சமுத்திரப் பல்கலைக்கழகம் (Ocean University): கடல் பொறியியல், மீன்பிடி மற்றும் கடல்சார் தளவாடத் துறைகளில் இலவச அரச பட்டங்கள் மற்றும் டிப்ளோமாக்கள் (ocu.ac.lk).',
            'IFSLS 0% மாணவர் கடன்: UGC வாய்ப்பு கிடைக்காத 3 S சித்தி பெற்ற மாணவர்களுக்கு, அங்கீகரிக்கப்பட்ட அரச சார்பற்ற நிறுவனங்களில் பட்டம் பயில studentloans.mohe.gov.lk மூலம் 0% வட்டியில்லா கடன் வழங்கப்படுகிறது; பட்டப்படிப்பு முடிந்த பிறகே திருப்பிச் செலுத்த வேண்டும்.',
          ],
        },
      },
      {
        heading: {
          en: '4. Crucial Warning Before You Register: UGC Section 1.7 (2nd-Shy Rule)',
          si: '4. රෙජිස්ටර් වෙන්න කලින් මේක අමතක කරන්න එපා: UGC 1.7 (2nd-Shy නීතිය)',
          ta: '4. பதிவு செய்யும் முன் முக்கிய எச்சரிக்கை: UGC பிரிவு 1.7 (2nd-Shy விதி)',
        },
        body: {
          en: "Before you sign any registration form for a free government course, ask yourself one critical question: am I planning to sit for a 2nd Shy to try for a UGC State University next year? Under Section 1.7 of the UGC Admissions Handbook, registering as a full-time internal student at NCoE, UNIVOTEC, or Ocean University permanently disqualifies you from future UGC State University admission.\n\nFor SLIATE (HND), ITUM (NDT), and NAITA (NDES) full-time 3+ year diplomas, you must officially cancel your registration within 60 days of the course's final registration date if you want to keep your UGC eligibility alive. Always double-check exact application deadlines and eligibility criteria on the official portals (ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, studentloans.mohe.gov.lk, and ugc.ac.lk) as Gazette dates change every year.",
          si: "මොනම නොමිලේ රජයේ කෝස් එකකටවත් අත්සන් කරන්න කලින් ඔයාගෙන්ම එක ප්‍රශ්නයක් අහන්න: 'මම ලබන අවුරුද්දේ 2nd Shy ලියලා UGC කැම්පස් යන්න හිතන් ඉන්නවද?' මොකද UGC 1.7 වගන්තිය අනුව NCoE, UNIVOTEC හරි Ocean University එකේ පූර්ණ කාලීන අභ්‍යන්තර ශිෂ්‍යයෙක් විදිහට රෙජිස්ටර් වුණොත්, ආයේ කවදාවත් UGC කැම්පස් ඇප්ලයි කරන්න බැරි වෙනවා.\n\nSLIATE (HND), ITUM (NDT) සහ NAITA (NDES) වල අවුරුදු 3+ පූර්ණ කාලීන ඩිප්ලෝමා වලට රෙජිස්ටර් වුණොත්, UGC චාන්ස් එක බේරගන්න අවසන් රෙජිස්ට්‍රේෂන් දවසේ ඉඳන් දින 60ක් ඇතුළත නිල වශයෙන් අයින් වෙන්න ඕනේ. හැම අවුරුද්දෙම ගැසට් දින වෙනස් වෙන නිසා ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, studentloans.mohe.gov.lk සහ ugc.ac.lk නිල වෙබ් අඩවි අනිවාර්යයෙන්ම චෙක් කරන්න.",
          ta: 'எந்தவொரு இலவச அரச பாடநெறியிலும் பதிவு செய்யும் முன் உங்களை நீங்களே ஒரு முக்கிய கேள்வி கேட்டுக்கொள்ளுங்கள்: அடுத்த ஆண்டு 2nd Shy எழுதி UGC அரச பல்கலைக்கழகத்திற்குச் செல்லத் திட்டமிட்டுள்ளேனா? UGC கையேட்டின் பிரிவு 1.7-இன் கீழ், NCoE, UNIVOTEC அல்லது Ocean University-இல் முழுநேர உள்வாரி மாணவராகப் பதிவு செய்தால் எதிர்கால UGC அனுமதி நிரந்தரமாகத் தடைபடும்.\n\nSLIATE (HND), ITUM (NDT) மற்றும் NAITA (NDES) 3+ ஆண்டு முழுநேர டிப்ளோமாக்களில் சேர்ந்தால், UGC தகுதியைத் தக்கவைக்க இறுதிப் பதிவுத் திகதியிலிருந்து 60 நாட்களுக்குள் அதிகாரப்பூர்வமாக விலக வேண்டும். வர்த்தமானித் திகதிகள் ஆண்டுதோறும் மாறுவதால் எப்போதும் அதிகாரப்பூர்வ இணையதளங்களை (ncoe.moe.gov.lk, sliate.ac.lk, dtet.gov.lk, studentloans.mohe.gov.lk, ugc.ac.lk) சரிபார்க்கவும்.',
        },
        bullets: {
          en: [
            'Planning a 2nd Shy? Avoid internal registration at NCoE, UNIVOTEC, or Ocean University until your final A/L decision is made.',
            'Remember the 60-day withdrawal window for SLIATE (HND), ITUM (NDT), and NAITA (NDES) if you later qualify for a UGC degree.',
            'Verify every intake deadline, age limit, and subject requirement directly on official government portals and Gazettes.',
          ],
          si: [
            '2nd Shy ලියන්න හිතන් ඉන්නවද? අන්තිම තීරණේ ගන්නකල් NCoE, UNIVOTEC හරි Ocean University රෙජිස්ටර් වෙන්න එපා.',
            'SLIATE (HND), ITUM (NDT) සහ NAITA (NDES) වලට තියෙන දින 60 ඉවත් වීමේ නීතිය හොඳට මතක තියාගන්න.',
            'හැම කෝස් එකේම අන්තිම දින, වයස් සීමා සහ සුදුසුකම් නිල රජයේ වෙබ් අඩවි සහ ගැසට් වලින්ම තහවුරු කරගන්න.',
          ],
          ta: [
            '2nd Shy எழுதத் திட்டமிட்டுள்ளீர்களா? இறுதி முடிவு எடுக்கும் வரை NCoE, UNIVOTEC அல்லது Ocean University உள்வாரிப் பதிவைத் தவிர்க்கவும்.',
            'SLIATE (HND), ITUM (NDT) மற்றும் NAITA (NDES) ஆகியவற்றுக்கு 60 நாள் விலகல் விதியை நினைவில் கொள்ளவும்.',
            'ஒவ்வொரு பாடநெறியின் இறுதித் திகதி, வயது வரம்பு மற்றும் தகுதிகளை அதிகாரப்பூர்வ அரச இணையதளங்களில் உறுதிப்படுத்தவும்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'What are the best free government diplomas Sri Lanka offers after AL 3 S passes Sri Lanka?',
          si: 'A/L S 3ක් සඳහා රජයේ පාඨමාලා අතරින් හොඳම නොමිලේ ඩිප්ලෝමා මොනවද?',
          ta: '3 S சித்தி அரச பாடநெறிகள் பட்டியலில் சிறந்த இலவச டிப்ளோமாக்கள் எவை?',
        },
        a: {
          en: 'The top free options after AL 3 S passes Sri Lanka include NCoE (49 teaching diplomas via ncoe.moe.gov.lk), SLIATE HND programmes (sliate.ac.lk), DTET NVQ 4–6 diplomas across 39 Technical Colleges (dtet.gov.lk), MOH NTS Nursing & Paramedical diplomas for Science students, and ITUM (NDT) / NAITA (NDES) for engineering pathways.',
          si: 'A/L S 3ක් සඳහා රජයේ පාඨමාලා අතරින් හොඳම ඒවා තමයි NCoE විද්‍යාපීඨ (ncoe.moe.gov.lk), SLIATE HND (sliate.ac.lk), DTET තාක්ෂණ විද්‍යාලවල NVQ 4–6 ඩිප්ලෝමා (dtet.gov.lk), විද්‍යා ළමයින්ට MOH NTS හෙද හා අතුරු වෛද්‍ය කෝස් සහ ITUM (NDT) / NAITA (NDES) ඉංජිනේරු ඩිප්ලෝමා.',
          ta: '3 S சித்தி அரச பாடநெறிகள் பட்டியலில் சிறந்த இலவச வாய்ப்புகள்: NCoE கல்வியியற் கல்லூரிகள் (ncoe.moe.gov.lk), SLIATE HND (sliate.ac.lk), DTET தொழில்நுட்பக் கல்லூரிகளின் NVQ 4–6 (dtet.gov.lk), விஞ்ஞான மாணவர்களுக்கான MOH NTS தாதியர்/துணை மருத்துவப் பாடநெறிகள் மற்றும் ITUM (NDT) / NAITA (NDES).',
        },
      },
      {
        q: {
          en: 'Who is eligible for the IFSLS 0% student loan in Sri Lanka?',
          si: 'ලංකාවේ 0% IFSLS ශිෂ්‍ය ණය ගන්න පුළුවන් කාටද?',
          ta: 'இலங்கையில் IFSLS 0% வட்டியில்லா மாணவர் கடனுக்கு யார் தகுதியானவர்கள்?',
        },
        a: {
          en: "The IFSLS 0% student loan (managed via studentloans.mohe.gov.lk) is designed for Sri Lankan students who obtained at least 3 'S' passes in one sitting at the GCE A/L exam (and passed the Common General Test as required) within the eligible exam years, but were not selected for a UGC State University. Check the latest intake circular on studentloans.mohe.gov.lk for current degree lists and limits.",
          si: 'අදාළ විභාග අවුරුදු වල එක පාර A/L S 3ක් සමත් වෙලා (නියමිත විදිහට Common General Test එකත් පාස් වෙලා) UGC රජයේ කැම්පස් සිලෙක්ට් නොවුණ ළමයින්ට studentloans.mohe.gov.lk හරහා IFSLS 0% ශිෂ්‍ය ණය ගන්න පුළුවන්. අලුත්ම උපාධි ලැයිස්තුව සහ කොන්දේසි ඒ වෙබ් අඩවියෙන් චෙක් කරන්න.',
          ta: "IFSLS 0% வட்டியில்லா மாணவர் கடன் (studentloans.mohe.gov.lk), தகுதியான பரீட்சை ஆண்டுகளில் ஒரே அமர்வில் 3 'S' சித்தி பெற்று (தேவையான Common General Test சித்தியுடன்) UGC பல்கலைக்கழகத்திற்குத் தெரிவாகாத மாணவர்களுக்கானது. சமீபத்திய பட்டங்கள் மற்றும் நிபந்தனைகளை studentloans.mohe.gov.lk-இல் சரிபார்க்கவும்.",
        },
      },
      {
        q: {
          en: 'Can DTET NVQ students enter a free government degree later?',
          si: 'DTET තාක්ෂණ විද්‍යාලයක NVQ කළොත් පස්සේ නොමිලේ රජයේ උපාධියකට යන්න පුළුවන්ද?',
          ta: 'DTET தொழில்நுட்பக் கல்லூரியில் NVQ படித்த மாணவர் பின்னர் இலவச அரச பட்டப்படிப்பில் சேர முடியுமா?',
        },
        a: {
          en: 'Yes. Completing an NVQ Level 5 or Level 6 National Diploma through a DTET College of Technology or Technical College (dtet.gov.lk) creates a direct pathway to apply for free Bachelor of Technology (B.Tech) degrees at the University of Vocational Technology (UNIVOTEC).',
          si: 'ඔව්, අනිවාර්යයෙන්ම! DTET තාක්ෂණ විද්‍යාලයකින් (dtet.gov.lk) NVQ 5 හරි NVQ 6 ඩිප්ලෝමාව ඉවර කළාම, UNIVOTEC එකේ නොමිලේ B.Tech උපාධියකට කෙළින්ම ඇප්ලයි කරන්න පුළුවන්.',
          ta: 'ஆம். DTET தொழில்நுட்பக் கல்லூரியில் (dtet.gov.lk) NVQ மட்டம் 5 அல்லது 6 தேசிய டிப்ளோமாவை முடிப்பதன் மூலம், தொழில்நுட்பவியல் பல்கலைக்கழகத்தில் (UNIVOTEC) இலவச B.Tech பட்டப்படிப்புக்கு நேரடியாக விண்ணப்பிக்கலாம்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Match Your Free NCoE, DTET & Section B Pathways →',
        si: 'ඔයාට ගැලපෙන නොමිලේ NCoE, DTET සහ රජයේ කෝස් බලන්න →',
        ta: 'உங்களுக்குப் பொருந்தும் இலவச NCoE, DTET & Section B வழிகளைப் பார்க்கவும் →',
      },
      href: '/finder',
    },
    usefulLinks: [
      {
        label: {
          en: 'NCoE Official Portal (ncoe.moe.gov.lk)',
          si: 'විද්‍යාපීඨ නිල වෙබ් අඩවිය (ncoe.moe.gov.lk)',
          ta: 'NCoE அதிகாரப்பூர்வ தளம் (ncoe.moe.gov.lk)',
        },
        href: 'https://ncoe.moe.gov.lk',
        external: true,
      },
      {
        label: {
          en: 'SLIATE HND Portal (sliate.ac.lk)',
          si: 'SLIATE HND වෙබ් අඩවිය (sliate.ac.lk)',
          ta: 'SLIATE HND தளம் (sliate.ac.lk)',
        },
        href: 'https://www.sliate.ac.lk',
        external: true,
      },
      {
        label: {
          en: 'DTET Technical Colleges (dtet.gov.lk)',
          si: 'DTET තාක්ෂණ විද්‍යාල (dtet.gov.lk)',
          ta: 'DTET தொழில்நுட்பக் கல்லூரிகள் (dtet.gov.lk)',
        },
        href: 'https://www.dtet.gov.lk',
        external: true,
      },
      {
        label: {
          en: 'IFSLS 0% Student Loan (studentloans.mohe.gov.lk)',
          si: 'IFSLS 0% ශිෂ්‍ය ණය (studentloans.mohe.gov.lk)',
          ta: 'IFSLS 0% மாணவர் கடன் (studentloans.mohe.gov.lk)',
        },
        href: 'https://studentloans.mohe.gov.lk',
        external: true,
      },
    ],
  },
  {
    slug: 'how-to-order-ugc-uni-codes-boat-rule',
    image: '/blog/uni-code-order.jpg',
    imageAlt: {
      en: 'Editorial illustration of ascending Uni-Code preference cards and an origami boat riding an upward wave toward a top dream university choice',
      si: 'UGC Uni-Code මනාප පිළිවෙළ සහ බෝට්ටු (Boat) උසස්වීම් ක්‍රමය නිරූපණය කරන ඉහළට ගමන් කරන ඔරුවක චිත්‍ර සටහන',
      ta: 'UGC Uni-Code விருப்ப ஒழுங்கு அட்டைகளும் Boat உயர்வு அலையும் மேலே செல்வதைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'UGC Rules',
    keywords: [
      'UGC uni-code order guide',
      'UGC handbook 2025/2026',
      'how to apply UGC online',
      'UGC මනාප පිළිවෙළ',
      'UGC விருப்ப ஒழுங்கு',
    ],
    title: {
      en: 'UGC Uni-Code Order Guide: Master Stretch, Safe & Boat Rule',
      si: 'UGC මනාප පිළිවෙළ හරියටම හදන හැටි: Stretch, Safe සහ බෝට්ටු (Boat) නීතිය',
      ta: 'UGC விருப்ப ஒழுங்கு வழிகாட்டி: Stretch, Safe & Boat விதி',
    },
    excerpt: {
      en: 'Master how to apply UGC online with our UGC uni-code order guide. Learn the UGC handbook 2025/2026 Stretch-to-Safe strategy and Boat upgrade rule.',
      si: 'කැම්පස් ආසනේ නැති නොවී UGC මනාප පිළිවෙළ හදන හැටි සරලව දැනගන්න. UGC handbook 2025/2026 අනුව Stretch සිට Safe දක්වා Uni-Code දාන හැටි සහ Boat නීතිය මෙහි ඇත.',
      ta: 'UGC விருப்ப ஒழுங்கு அமைக்கும் சரியான முறையை அறிக. UGC handbook 2025/2026 படி Stretch, Safe Uni-Code வரிசை மற்றும் Boat விதியை எளிதாகப் புரிந்துகொள்ளுங்கள்.',
    },
    sections: [
      {
        heading: {
          en: '1. How the UGC Computer Algorithm Actually Picks Your Course',
          si: '1. UGC කම්පියුටර් සිස්ටම් එක ඇත්තටම ඔයාගේ කෝස් එක තෝරන්නේ කොහොමද?',
          ta: '1. UGC கணினி அமைப்பு உங்கள் பாடநெறியை எவ்வாறு தெரிவு செய்கிறது?',
        },
        body: {
          en: "When figuring out how to apply UGC online, the single most important rule in the UGC handbook 2025/2026 is how the selection algorithm reads your Uni-Code list. The UGC computer checks your preferences strictly from top to bottom—Preference #1, then #2, then #3—and immediately locks you into the VERY FIRST Uni-Code whose Z-Score cutoff and subject criteria you meet.\n\nThis means putting a 'Safe' course above your 'Dream' or 'Stretch' course is a costly trap. Once the computer offers you Preference #1, it stops checking the rest of your list. You will NEVER be offered Preference #2 or #3, even if your Z-Score beats their cutoffs by a huge margin.",
          si: "UGC online ඇප්ලයි කරන්න කලින් ඔයා අනිවාර්යයෙන්ම තේරුම් ගන්න ඕනේ දේ තමයි UGC කම්පියුටර් සිස්ටම් එක ඔයාගේ UGC මනාප පිළිවෙළ කියවන විදිහ. සරලවම කිව්වොත්, සිස්ටම් එක ඔයාගේ ලැයිස්තුව බලන්නේ උඩ ඉඳන් පහළට—අංක 1, ඊට පස්සේ 2, ඊට පස්සේ 3 විදිහට. ඔයාගේ Z-Score එකයි විෂය සුදුසුකම් ටිකයි ගැළපෙන පළවෙනිම Uni-Code එකට ඔයාව කෙළින්ම සිලෙක්ට් කරලා දානවා.\n\nඒ නිසා 'ලේසියෙන් සිලෙක්ට් වෙයි' කියලා හිතලා Safe කෝස් එකක් ඔයාගේ සිහින (Stretch) කෝස් එකට උඩින් දාන එක ලොකු වැරැද්දක්! මොකද අංක 1ට ඔයාව සිලෙක්ට් වුණ ගමන් සිස්ටම් එක ලැයිස්තුවේ පහළ ටික බලන එක නවත්තනවා. ඔයාගේ Z-Score එක කොච්චර වැඩි වුණත්, අංක 2 හරි 3 හරි තියෙන ඔයාගේ සිහින කෝස් එක ආයේ කවදාවත් හම්බවෙන්නේ නෑ.",
          ta: 'UGC இணையவழியாக விண்ணப்பிக்கும்போது (how to apply UGC online), UGC handbook 2025/2026-இல் உள்ள மிக முக்கியமான விதி கணினி உங்கள் UGC விருப்ப ஒழுங்கு பட்டியலை எவ்வாறு பரிசீலிக்கிறது என்பதாகும். கணினி உங்கள் பட்டியலை மேலிருந்து கீழாக—விருப்பம் 1, 2, 3 என—சரிபார்த்து, உங்கள் Z-Score மற்றும் பாடத் தகுதிகள் பொருந்தும் முதல் Uni-Code-க்கு உங்களை உடனடியாகத் தெரிவு செய்யும்.\n\nஎனவே, உங்கள் கனவுப் (Stretch) பாடநெறிக்கு மேலே ஒரு பாதுகாப்பான (Safe) பாடநெறியை வைப்பது பெரிய தவறாகும். விருப்பம் 1 கிடைத்தவுடன் கணினி கீழே உள்ளவற்றைச் சரிபார்ப்பதை நிறுத்திவிடும். உங்கள் Z-Score அதிகமாக இருந்தாலும் விருப்பம் 2 அல்லது 3 உங்களுக்கு ஒருபோதும் வழங்கப்படாது.',
        },
        bullets: {
          en: [
            "Always rank Uni-Codes strictly by what you genuinely want most—never by which one you think is 'easier' to enter.",
            'Missing the cutoff on Preference #1 carries zero penalty; the algorithm immediately evaluates Preference #2 at full Z-Score strength.',
            'Every Uni-Code represents a specific Course + University combination, so order both the degree and the university campus carefully.',
          ],
          si: [
            'හැමවෙලේම Uni-Codes පෙළගස්වන්න ඕනේ යන්න ලේසි පිළිවෙළට නෙවෙයි, ඔයා ඇත්තටම වැඩියෙන්ම ආස පිළිවෙළටයි.',
            'අංක 1ට Z-Score මදි වුණා කියලා කිසිම පාඩුවක් වෙන්නේ නෑ; කම්පියුටර් එක ඊළඟ තත්පරේම ඔයාගේ සම්පූර්ණ Z-Score එකෙන් අංක 2 බලනවා.',
            'එක Uni-Code එකක් කියන්නේ නිශ්චිත උපාධිය + නිශ්චිත කැම්පස් එක. ඒ නිසා උපාධිය වගේම ඔයා කැමති කැම්පස් එකත් හිතලා පෙළගස්වන්න.',
          ],
          ta: [
            'எப்போதும் எளிதில் கிடைக்கும் பாடநெறியை அல்ல, நீங்கள் உண்மையாகவே மிகவும் விரும்பும் பாடநெறியையே முதலில் வையுங்கள்.',
            'விருப்பம் 1-இல் வெட்டுப்புள்ளி கிடைக்காவிட்டால் எந்த இழப்பும் இல்லை; கணினி அதே Z-Score-உடன் உடனடியாக விருப்பம் 2-ஐப் பரிசீலிக்கும்.',
            'ஒவ்வொரு Uni-Code-உம் குறிப்பிட்ட பாடநெறி + பல்கலைக்கழகத்தைக் குறிப்பதால், இரண்டையும் கவனமாக வரிசைப்படுத்துங்கள்.',
          ],
        },
      },
      {
        heading: {
          en: "2. The 'Stretch → Target → Safe' Uni-Code Ordering Strategy",
          si: "2. 'Stretch → Target → Safe' විදිහට Uni-Codes පෙළගස්වන සුපිරි ක්‍රමය",
          ta: "2. 'Stretch → Target → Safe' Uni-Code வரிசைப்படுத்தும் உத்தி",
        },
        body: {
          en: "The smartest approach in any UGC uni-code order guide is dividing your list into three clear tiers based on multi-year Z-Score cutoff trends. Because district cutoffs fluctuate every year depending on exam difficulty and applicant numbers, relying on a single year's cutoff is risky.\n\nBy layering Stretch choices at the top, Target choices in the middle, and proven Safe backups at the bottom, you maximize your ceiling without risking walking away empty-handed.",
          si: 'UGC මනාප පිළිවෙළ හදන බුද්ධිමත්ම ක්‍රමය තමයි ගිය අවුරුදු කීපයේ Z-Score කඩඉම් ලකුණු බලලා ඔයාගේ ලැයිස්තුව කොටස් 3කට බෙදාගන්න එක. පේපර් එකේ අමාරුකම සහ ඇප්ලයි කරන ළමයි ගාණ අනුව හැම අවුරුද්දෙම කඩඉම් ලකුණු පොඩ්ඩක් එහා මෙහා වෙන නිසා ගිය අවුරුද්දේ ලකුණ විතරක් බලලා තීරණ ගන්න එක අවදානම්.\n\nඋඩින්ම Stretch (සිහින) කෝස්, මැදින් Target (සිලෙක්ට් වෙයි කියලා හිතෙන) කෝස්, සහ පහළින් Safe (අනිවාර්යයෙන්ම ලැබෙන) කෝස් දාන එකෙන් හොඳම උපාධියට යන්න ට්‍රයි කරන ගමන් කැම්පස් ආසනේ මිස් නොවී බේරගන්න පුළුවන්.',
          ta: 'எந்தவொரு UGC விருப்ப ஒழுங்கு வழிகாட்டியிலும் மிகச்சிறந்த அணுகுமுறை, கடந்த பல ஆண்டுகளின் Z-Score வெட்டுப்புள்ளிகளை அடிப்படையாகக் கொண்டு உங்கள் பட்டியலை மூன்று அடுக்குகளாகப் பிரிப்பதாகும். பரீட்சையின் கடினத்தன்மைக்கு ஏற்ப ஆண்டுதோறும் வெட்டுப்புள்ளிகள் மாறுவதால், ஒரு ஆண்டின் புள்ளியை மட்டும் நம்புவது ஆபத்தானது.\n\nமேலே Stretch (கனவு), நடுவில் Target (இலக்கு), கீழே Safe (பாதுகாப்பு) என வரிசைப்படுத்துவதன் மூலம் சிறந்த வாய்ப்பைப் பெறுவதோடு, பல்கலைக்கழக ஆசனத்தை இழக்கும் அபாயத்தையும் தவிர்க்கலாம்.',
        },
        bullets: {
          en: [
            'Top Tier — Stretch (Dream Courses): Place your top dream Uni-Codes whose previous cutoffs are up to ~0.15 above your Z-Score. If cutoffs drop or vacancies open, you are first in line.',
            'Middle Tier — Target (Solid Matches): List courses where your Z-Score sits right around or slightly above recent district cutoffs—the degrees you realistically expect to enter.',
            'Bottom Tier — Safe (4/4-Year Backups): Add reliable courses where your Z-Score comfortably beat the cutoff across the last 4 years, ensuring you never lose your State University seat.',
          ],
          si: [
            'උඩ කොටස — Stretch (සිහින කෝස්): ගිය අවුරුද්දේ කඩඉම් ලකුණ ඔයාගේ Z-Score එකට වඩා ~0.15ක් විතර වැඩි ඔයාගේ සිහින Uni-Codes උඩින්ම දාන්න. මේ පාර කඩඉම් ටිකක් බැස්සොත් හරි පුරප්පාඩු ආවොත් හරි ඔයා තමයි පෝලිමේ මුල!',
            'මැද කොටස — Target (ඉලක්කගත කෝස්): ඔයාගේ Z-Score එක ගිය අවුරුදු වල දිස්ත්‍රික් කඩඉම් ලකුණට ළඟින්ම හරි පොඩ්ඩක් උඩින් හරි තියෙන, යන්න පුළුවන් කෝස් ටික මැදට දාන්න.',
            'පහළ කොටස — Safe (ආරක්ෂිත කෝස්): ගිය අවුරුදු 4ම ඔයාගේ Z-Score එක ලේසියෙන්ම කඩඉම් ලකුණ පැනපු කෝස් කීපයක් පහළින් දාලා තියන්න—එතකොට කැම්පස් ආසනේ කොහොමත් ෂුවර්.',
          ],
          ta: [
            'மேல் அடுக்கு — Stretch (கனவுப் பாடநெறிகள்): கடந்த வெட்டுப்புள்ளி உங்கள் Z-Score-ஐ விட ~0.15 வரை அதிகமாக உள்ள கனவு Uni-Codes-ஐ முதலில் வையுங்கள்.',
            'நடு அடுக்கு — Target (இலக்குப் பாடநெறிகள்): உங்கள் Z-Score சமீபத்திய மாவட்ட வெட்டுப்புள்ளிக்கு மிக அருகில் அல்லது சற்று மேலே உள்ள பாடநெறிகளைச் சேர்க்கவும்.',
            'கீழ் அடுக்கு — Safe (பாதுகாப்பான பாடநெறிகள்): கடந்த 4 ஆண்டுகளிலும் உங்கள் Z-Score எளிதாக வெட்டுப்புள்ளியைத் தாண்டிய பாதுகாப்பான பாடநெறிகளைக் கீழே சேர்த்து ஆசனத்தை உறுதி செய்யுங்கள்.',
          ],
        },
      },
      {
        heading: {
          en: "3. The 'Boat' (Upgrade) Rule: Why You Only Ever Move UP Your List",
          si: "3. 'බෝට්ටු' (Boat / Upgrade) නීතිය: ඇයි ඔයාට යන්න පුළුවන් උඩට විතරක්?",
          ta: "3. 'Boat' (Upgrade) விதி: ஏன் எப்போதும் பட்டியலில் மேலே மட்டுமே செல்ல முடியும்?",
        },
        body: {
          en: "Every year, after the first UGC selection round, hundreds of seats become vacant because selected students decide to sit a 2nd Shy, go abroad, or choose not to register. In Sri Lankan student slang, the UGC's vacancy-filling upgrade round is famously called the 'Boat' (බෝට්ටුව).\n\nUnder the UGC handbook 2025/2026 vacancy-filling rules, if you are selected for Preference #8 and a seat opens up in Preference #4, the UGC automatically upgrades ('boats') you UP to #4. Crucially, the system ONLY ever moves you UP toward #1—it will never move you DOWN to #9 or #10. That is why placing your Stretch courses at the very top is essential: you cannot catch a Boat to a course that sits below your current offer!",
          si: "හැම අවුරුද්දෙම පළවෙනි කැම්පස් සිලෙක්ෂන් එකෙන් පස්සේ, සමහර ළමයි 2nd Shy ලියන්න හරි රට යන්න හරි තීරණය කරලා රෙජිස්ටර් නොවී ඉන්න නිසා කැම්පස් වල ආසන සිය ගාණක් හිස් වෙනවා. ඒ හිස් වෙන ආසන වලට ඊළඟට ඉන්න ළමයින්ව උඩ කෝස් වලට ගන්න එකට තමයි අපේ ළමයි 'බෝට්ටුව' (Boat / Upgrade) කියලා කියන්නේ.\n\nUGC handbook 2025/2026 නීති අනුව, ඔයා මුලින් අංක 8ට සිලෙක්ට් වෙලා ඉද්දී අංක 4 හිස් වුණොත්, UGC එකෙන් ඔයාව ඉබේම අංක 4ට අප්ග්‍රේඩ් කරනවා. වැදගත්ම දේ තමයි බෝට්ටුව හැමවෙලේම යන්නේ අංක 1 පැත්තට උඩට විතරයි—කවදාවත් අංක 9ට හරි 10ට හරි පහළට යන්නේ නෑ! ඒ නිසා තමයි Stretch කෝස් උඩින්ම දාන්න ඕනේ; ඔයා දැන් සිලෙක්ට් වෙලා ඉන්න තැනට පහළින් තියෙන කෝස් එකකට කවදාවත් බෝට්ටුවක් එන්නේ නෑ.",
          ta: "ஒவ்வொரு ஆண்டும் முதல் UGC தெரிவுக்குப் பிறகு, சில மாணவர்கள் 2nd Shy எழுதவோ அல்லது வெளிநாடு செல்லவோ முடிவெடுத்துப் பதிவு செய்யாததால் நூற்றுக்கணக்கான வெற்றிடங்கள் ஏற்படும். இந்த வெற்றிடங்களை நிரப்பி மாணவர்களை மேம்பட்ட பாடநெறிக்கு மாற்றும் நடைமுறையே 'Boat' (Upgrade) என அழைக்கப்படுகிறது.\n\nUGC handbook 2025/2026 விதிகளின்படி, நீங்கள் விருப்பம் #8-க்குத் தெரிவான நிலையில் விருப்பம் #4-இல் வெற்றிடம் ஏற்பட்டால், UGC உங்களைத் தானாகவே #4-க்கு உயர்த்தும். முக்கியமாக, இந்த அமைப்பு உங்களை எப்போதும் #1 நோக்கி மேலே மட்டுமே நகர்த்தும்—ஒருபோதும் #9 அல்லது #10 எனக் கீழே நகர்த்தாது. எனவேதான் Stretch பாடநெறிகளை மேலே வைப்பது மிக அவசியம்.",
        },
        bullets: {
          en: [
            'If you register for your initial offer (e.g., #8), you stay eligible for automatic Boat upgrades to #1 through #7 unless you explicitly opt out.',
            'If you decline your first offer without registering, check ugc.ac.lk carefully—rules on staying in the vacancy pool can be strict.',
            'Never put a course you dislike above a course you love, or a Boat upgrade could unexpectedly pull you into the wrong degree.',
          ],
          si: [
            'මුලින් හම්බවුණ කෝස් එකට (උදා: අංක 8) රෙජිස්ටර් වුණාට පස්සේ, ඔයා එපා කිව්වේ නැත්නම් අංක 1 ඉඳන් 7 දක්වා එන බෝට්ටු වලට ඔයා ඉබේම සුදුසුකම් ලබනවා.',
            'මුල් කෝස් එකට රෙජිස්ටර් නොවී අතෑරියොත් බෝට්ටු ලැයිස්තුවේ ඉන්න පුළුවන්ද කියන නීති හරිම තද නිසා ugc.ac.lk එකෙන් හරියටම චෙක් කරන්න.',
            'ඔයා අකමැති කෝස් එකක් කැමති කෝස් එකකට උඩින් දාන්න එපා—නැත්නම් හිතපු නැති වෙලාවක බෝට්ටුවකින් අකමැති කෝස් එකට වැටෙන්න පුළුවන්.',
          ],
          ta: [
            'முதலில் கிடைத்த பாடநெறிக்கு (எ.கா: #8) பதிவு செய்தால், நீங்கள் மறுக்காத வரை #1 முதல் #7 வரையிலான Boat வாய்ப்புகளுக்குத் தகுதியுடன் இருப்பீர்கள்.',
            'முதல் வாய்ப்பைப் பதிவு செய்யாமல் நிராகரித்தால், வெற்றிடப் பட்டியலில் தொடர்வதற்கான விதிகளை ugc.ac.lk-இல் கவனமாகச் சரிபார்க்கவும்.',
            'விரும்பாத பாடநெறியை விரும்பும் பாடநெறிக்கு மேலே வைக்க வேண்டாம்—இல்லையெனில் Boat உங்களை விரும்பாத பாடநெறிக்கு மாற்றிவிடும்.',
          ],
        },
      },
      {
        heading: {
          en: '4. 3 Costly Mistakes to Avoid When Applying UGC Online',
          si: '4. UGC online ඇප්ලයි කරද්දී කවදාවත් කරන්න එපා මේ වැරදි 3!',
          ta: '4. UGC இணையவழி விண்ணப்பத்தில் தவிர்க்க வேண்டிய 3 பெரிய தவறுகள்',
        },
        body: {
          en: 'Even students with strong Z-Scores lose State University seats every year due to preventable application errors. The UGC online portal allows you to list a large number of Uni-Codes (check the exact maximum limit in the current UGC handbook 2025/2026 on ugc.ac.lk), yet many applicants stop after entering just 5 or 10 choices.\n\nBefore you click final submit on ugc.ac.lk, double-check your Uni-Code numbers, verify whether any of your chosen degrees require a separate university Aptitude Test, and confirm all closing dates directly from official UGC notices.',
          si: 'හොඳ Z-Score අරන් තිබ්බත් පොඩි අතපසුවීම් නිසා හැම අවුරුද්දෙම ළමයි කැම්පස් ආසන නැති කරගන්නවා. UGC online සිස්ටම් එකේ Uni-Codes ගොඩක් දාන්න ඉඩ දීලා තියෙද්දිත් (හරියටම දාන්න පුළුවන් උපරිම ගාණ ugc.ac.lk එකේ UGC handbook 2025/2026 බලන්න), සමහර ළමයි මනාප 5ක් 10ක් විතරක් දාලා නවත්තනවා.\n\nugc.ac.lk එකේ අන්තිම Submit බටන් එක ඔබන්න කලින්, ඔයාගේ Uni-Code අංක ටික, වෙනම Aptitude Test තියෙන කෝස් මොනවද කියලා, සහ අන්තිම දින ටික ආයේ පාරක් හොඳට චෙක් කරගන්න.',
          ta: 'சிறந்த Z-Score எடுத்த மாணவர்கள் கூடத் தவிர்க்கக்கூடிய விண்ணப்பப் பிழைகளால் ஒவ்வொரு ஆண்டும் அரச பல்கலைக்கழக ஆசனங்களை இழக்கின்றனர். UGC இணையதளத்தில் அதிக எண்ணிக்கையிலான Uni-Codes-ஐச் சேர்க்க முடியும் என்றாலும் (சரியான உச்ச வரம்பை ugc.ac.lk-இல் உள்ள UGC handbook 2025/2026-இல் பார்க்கவும்), பலர் 5 அல்லது 10 தெரிவுகளுடன் நிறுத்திவிடுகின்றனர்.\n\nugc.ac.lk-இல் இறுதியாகச் சமர்ப்பிக்கும் முன் உங்கள் Uni-Code எண்கள், உளச்சார்புப் பரீட்சை (Aptitude Test) தேவைகள் மற்றும் இறுதித் திகதிகளை அதிகாரப்பூர்வ அறிவித்தல்களில் உறுதிப்படுத்தவும்.',
        },
        bullets: {
          en: [
            'Listing too few Uni-Codes: Always include enough Stretch, Target, and Safe Uni-Codes that you would genuinely attend—never leave easy backup seats off your list.',
            'Forgetting separate Aptitude Test applications: For the 24 UGC Aptitude Test courses (such as Architecture, Design, IT & Management, or Sports Science), listing the Uni-Code on ugc.ac.lk is NOT enough—you must ALSO apply directly to each university for its Aptitude Test before its deadline.',
            "Skipping courses you'd actually attend (or adding ones you won't): Never add a Uni-Code you refuse to attend above a course you like, and always verify final rules and deadlines on ugc.ac.lk.",
          ],
          si: [
            'Uni-Codes පොඩ්ඩක් විතරක් දාන එක: ඔයා යන්න කැමති Stretch, Target සහ Safe කෝස් ඇති තරම් දාන්න—ලේසියෙන් ගන්න පුළුවන් Safe ආසන මඟහරින්න එපා.',
            'වෙනම Aptitude Test ඇප්ලයි කරන්න අමතක වෙන එක: Architecture, Design, IT & Management, Sports Science වගේ Aptitude Test තියෙන කෝස් 24ට ugc.ac.lk එකේ Uni-Code දැම්මා විතරක් මදි—ඒ ඒ කැම්පස් වලට වෙනම Aptitude Test ඇප්ලිකේෂන් එකත් ඩෙඩ්ලයින් එකට කලින් දාන්න ඕනේ!',
            'යන්න අකමැති කෝස් උඩින් දාන්න එපා, සහ අන්තිම නීති හා දින හැමවෙලේම ugc.ac.lk එකෙන් තහවුරු කරගන්න.',
          ],
          ta: [
            'மிகக் குறைவான Uni-Codes சேர்ப்பது: நீங்கள் உண்மையாகவே படிக்க விரும்பும் Stretch, Target மற்றும் Safe பாடநெறிகளைப் போதுமான அளவு பட்டியலில் சேர்க்கவும்.',
            'தனித்தனி Aptitude Test விண்ணப்பங்களை மறப்பது: 24 உளச்சார்புப் பரீட்சைப் பாடநெறிகளுக்கு ugc.ac.lk-இல் Uni-Code சேர்ப்பது மட்டும் போதாது—அந்தந்தப் பல்கலைக்கழகங்களின் Aptitude Test-க்கும் இறுதித் திகதிக்குள் தனியாக விண்ணப்பிக்க வேண்டும்.',
            'படிக்க விரும்பாத பாடநெறிகளை மேலே சேர்ப்பதைத் தவிர்த்து, அனைத்து இறுதி விதிகள் மற்றும் திகதிகளை ugc.ac.lk-இல் உறுதிப்படுத்தவும்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'If I put a Stretch course at #1 in my UGC uni-code order guide and miss its Z-Score, does it hurt my chance for #2?',
          si: 'UGC මනාප පිළිවෙළ අංක 1ට Stretch කෝස් එකක් දාලා Z-Score මදි වුණොත්, අංක 2 හම්බවෙන එකට අවාසියක් වෙනවද?',
          ta: 'எனது UGC விருப்ப ஒழுங்கு பட்டியலில் #1-இல் Stretch பாடநெறியை வைத்து அதன் Z-Score கிடைக்காவிட்டால், #2 கிடைப்பதில் பாதிப்பு ஏற்படுமா?',
        },
        a: {
          en: "No, not at all. The UGC selection algorithm checks your list strictly in order with zero penalty for missing a higher choice. If you don't meet the cutoff for #1, the computer evaluates #2 as if it were your first choice.",
          si: 'කොහෙත්ම නෑ! UGC කම්පියුටර් සිස්ටම් එක ඔයාගේ ලැයිස්තුව පිළිවෙළට චෙක් කරනවා. අංක 1ට Z-Score මදි වුණාට කිසිම පාඩුවක් නෑ—ඒක නැති වුණ ගමන් අංක 2 ඔයාගේ පළවෙනි මනාපේ වගේම සලකනවා.',
          ta: 'இல்லை, சிறிதும் பாதிப்பு இல்லை. UGC கணினி அமைப்பு எந்தத் தண்டனையும் இன்றி வரிசையாகச் சரிபார்க்கும்; #1 கிடைக்காவிட்டால் #2 உங்கள் முதல் விருப்பத்தைப் போலவே முழுமையாகப் பரிசீலிக்கப்படும்.',
        },
      },
      {
        q: {
          en: "How does the UGC 'Boat' (Upgrade) rule work according to the UGC handbook 2025/2026?",
          si: "UGC handbook 2025/2026 අනුව UGC 'බෝට්ටු' (Boat) නීතිය වැඩ කරන්නේ කොහොමද?",
          ta: "UGC handbook 2025/2026-இன் படி UGC 'Boat' (Upgrade) விதி எவ்வாறு செயல்படுகிறது?",
        },
        a: {
          en: 'When vacancies open after initial selections, the UGC automatically upgrades eligible students UP their Uni-Code preference list to a higher-ranked choice (e.g., from #7 to #3). You can only ever move UP your preference list—never down to a lower-numbered preference.',
          si: 'පළවෙනි තෝරාගැනීමෙන් පස්සේ කැම්පස් වල ආසන හිස් වුණාම, සුදුසුකම් තියෙන ළමයින්ව එයාලගේ මනාප ලැයිස්තුවේ උඩින් තියෙන කෝස් එකකට (උදා: අංක 7 ඉඳන් අංක 3ට) ඉබේම උසස් කරනවා. මේක හැමවෙලේම යන්නේ උඩට විතරයි, කවදාවත් පහළට යන්නේ නෑ.',
          ta: 'முதல் தெரிவுக்குப் பிறகு வெற்றிடங்கள் ஏற்படும்போது, தகுதியான மாணவர்களை UGC அவர்களின் விருப்பப் பட்டியலில் மேலே உள்ள பாடநெறிக்கு (எ.கா: #7 இலிருந்து #3-க்கு) தானாகவே உயர்த்தும். இது எப்போதும் மேலே மட்டுமே நகரும், கீழே செல்லாது.',
        },
      },
      {
        q: {
          en: 'When learning how to apply UGC online, do I need separate applications for the 24 Aptitude Test courses?',
          si: 'UGC online ඇප්ලයි කරද්දී Aptitude Test තියෙන කෝස් 24ට වෙනම ඇප්ලයි කරන්න ඕනෙද?',
          ta: 'UGC இணையவழியாக விண்ணப்பிக்கும்போது (how to apply UGC online), 24 Aptitude Test பாடநெறிகளுக்குத் தனியாக விண்ணப்பிக்க வேண்டுமா?',
        },
        a: {
          en: "Yes. Simply adding an Aptitude Test course's Uni-Code to your UGC online application does NOT register you for the exam. You must also monitor each university's official website and Gazette notices to submit a separate Aptitude Test application before their deadline, and confirm all rules on ugc.ac.lk.",
          si: 'ඔව්, අනිවාර්යයෙන්ම! UGC ඇප්ලිකේෂන් එකේ Uni-Code එක දැම්මා කියලා ඔයා Aptitude Test එකට රෙජිස්ටර් වෙන්නේ නෑ. ඒ ඒ කැම්පස් වල නිල වෙබ් අඩවි බලලා, ඩෙඩ්ලයින් එකට කලින් ඒ විභාගෙට වෙනම ඇප්ලයි කරන්න ඕනේ. අලුත්ම නීති ugc.ac.lk එකෙන් චෙක් කරන්න.',
          ta: 'ஆம். UGC விண்ணப்பத்தில் அந்த Uni-Code-ஐச் சேர்ப்பது மட்டும் போதாது. அந்தந்தப் பல்கலைக்கழகங்களின் அதிகாரப்பூர்வ இணையதளங்களைப் பார்த்து, இறுதித் திகதிக்குள் Aptitude Test-க்குத் தனியாக விண்ணப்பிக்க வேண்டும்; அனைத்து விதிகளையும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Build & Reorder Your UGC Uni-Code Table →',
        si: 'ඔයාගේ UGC Uni-Code මනාප ලැයිස්තුව හදාගන්න →',
        ta: 'உங்கள் UGC Uni-Code பட்டியலை உருவாக்கவும் →',
      },
      href: '/finder',
    },
    usefulLinks: [
      {
        label: {
          en: 'Browse UGC Degrees & 2022–2025 Cutoffs',
          si: 'UGC උපාධි සහ 2022–2025 කඩඉම් ලකුණු බලන්න',
          ta: 'UGC பட்டங்கள் & 2022–2025 வெட்டுப்புள்ளிகள்',
        },
        href: '/degrees',
      },
      {
        label: {
          en: 'UGC Online Application Portal (ugc.ac.lk)',
          si: 'UGC නිල Online අයදුම්පත (ugc.ac.lk)',
          ta: 'UGC இணையவழி விண்ணப்பம் (ugc.ac.lk)',
        },
        href: 'https://www.ugc.ac.lk',
        external: true,
      },
    ],
  },
  {
    slug: 'al-re-scrutiny-worth-it-2026',
    image: '/blog/re-scrutiny.jpg',
    imageAlt: {
      en: 'Editorial illustration of a magnifying glass inspecting an A/L exam script with rising grade steps and a golden key unlocking university admission',
      si: 'A/L නැවත සමීක්ෂණය (Re-Scrutiny) මගින් උත්තර පත්‍ර පරීක්ෂා කර සාමාර්ථ ඉහළ යාම නිරූපණය කරන චිත්‍ර සටහන',
      ta: 'A/L மீள்பரிசீலனை (Re-Scrutiny) மூலம் விடைத்தாள் சரிபார்ப்பையும் தரநிலை உயர்வையும் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'Re-Scrutiny',
    keywords: [
      '2026 AL re-scrutiny Sri Lanka',
      'onlineexams.gov.lk re-correction',
      'Common General Test 30%',
      'නැවත සමීක්ෂණ 2026',
      'A/L மீள்பரிசீலனை 2026',
    ],
    title: {
      en: 'Is 2026 AL Re-Scrutiny Sri Lanka Worth It? Fees & Key Risks',
      si: 'නැවත සමීක්ෂණ 2026 වටිනවද? ගාස්තු, අවදානම් සහ උපාධි අවස්ථා',
      ta: 'A/L மீள்பரிசீலனை 2026 பயனுள்ளதா? கட்டணம், அபாயங்கள் & வாய்ப்புகள்',
    },
    excerpt: {
      en: 'Is 2026 AL re-scrutiny Sri Lanka worth applying for? Learn onlineexams.gov.lk re-correction rules, Common General Test 30% fixes, and UGC Z-Score updates.',
      si: 'නැවත සමීක්ෂණ 2026 දාන්න වටිනවද? onlineexams.gov.lk ක්‍රමය, Common General Test 30% ප්‍රශ්නේ සහ 1 සාමාර්ථයකින් කැම්පස් යන්න පුළුවන් අවස්ථා සරලව බලන්න.',
      ta: 'A/L மீள்பரிசீலனை 2026 விண்ணப்பிப்பது பயனுள்ளதா? onlineexams.gov.lk முறை, Common General Test 30% மற்றும் 1 சித்தி மாற்றத்தால் கிடைக்கும் UGC வாய்ப்புகளை அறிக.',
    },
    sections: [
      {
        heading: {
          en: 'What Does 2026 A/L Re-Scrutiny Actually Check?',
          si: 'නැවත සමීක්ෂණ 2026 (Re-Scrutiny) වලදී ඇත්තටම බලන්නේ මොනවද?',
          ta: 'A/L மீள்பரிசீலனை 2026 (Re-Scrutiny) உண்மையில் எதைச் சரிபார்க்கிறது?',
        },
        body: {
          en: 'Many Sri Lankan students and parents assume that applying for 2026 AL re-scrutiny Sri Lanka means a brand-new examiner will re-mark your entire answer script from scratch. That is not how the Department of Examinations (DoE) process works.\n\nInstead, Re-Scrutiny is a strict administrative and marking audit. Examiners check whether any question or answer page was accidentally left unmarked, re-total every mark across Paper I and Paper II, and verify that your final score was accurately entered into the computer system and converted to the correct grade.',
          si: 'ගොඩක් ළමයි වගේම දෙමාපියොත් හිතාගෙන ඉන්නේ නැවත සමීක්ෂණ 2026 (Re-Scrutiny) දැම්මම අලුත් සර් කෙනෙක් මුල ඉඳන් අගට පේපර් එක ආයේ බලලා ලකුණු දෙනවා කියලා. හැබැයි විභාග දෙපාර්තමේන්තුවේ (DoE) වැඩේ වෙන්නේ එහෙම නෙවෙයි.\n\nඇත්තටම Re-Scrutiny කියන්නේ හරිම සූක්ෂම චෙක් කිරීමක්. ඒකෙදි බලන්නේ ලකුණු නොදී මඟහැරුණු ප්‍රශ්න හරි පිටු හරි තියෙනවද කියලා, Paper I සහ Paper II වල ලකුණු ආයේ එකතු කරනවා, ඒ වගේම ඔයාගේ අන්තිම ලකුණ කම්පියුටර් සිස්ටම් එකට හරියට දාලා හරි සාමාර්ථය (Grade) දීලා තියෙනවද කියලා තහවුරු කරනවා.',
          ta: 'A/L மீள்பரிசீலனை 2026-க்கு விண்ணப்பித்தால், புதிய பரீட்சகர் ஒருவர் உங்கள் விடைத்தாளை ஆரம்பத்திலிருந்து மீண்டும் திருத்துவார் எனப் பல மாணவர்களும் பெற்றோர்களும் நினைக்கின்றனர். ஆனால் பரீட்சைத் திணைக்களத்தின் (DoE) Re-Scrutiny நடைமுறை அப்படி அல்ல.\n\nஇது ஒரு துல்லியமான மதிப்பீட்டுச் சரிபார்ப்பாகும். எந்தவொரு கேள்வியோ அல்லது பக்கமோ திருத்தப்படாமல் விடுபட்டுள்ளதா என்பதைப் பார்த்தல், பகுதி I மற்றும் II புள்ளிகளை மீண்டும் கூட்டுதல், மற்றும் இறுதிப் புள்ளிகள் கணினி அமைப்பில் சரியாகப் பதிவு செய்யப்பட்டு தரநிலை (Grade) வழங்கப்பட்டுள்ளதா என்பதை உறுதி செய்தல் ஆகியவையே இங்கு நடைபெறும்.',
        },
        bullets: {
          en: [
            'Checks for unmarked answers, skipped sub-questions, or overlooked extra continuation sheets.',
            'Re-calculates all sub-totals and final combined marks across MCQ and structured/essay papers.',
            'Verifies accurate data entry and grade conversion—it does not re-evaluate subjective essay opinions from scratch.',
          ],
          si: [
            'ලකුණු නොදී මඟහැරුණු උත්තර, පොඩි කොටස් හෝ අමතර කොළ (continuation sheets) තියෙනවද කියලා බලනවා.',
            'MCQ සහ රචනා පේපර් දෙකේම ලකුණු එකතු කිරීම් ආයේ මුල ඉඳන් ගණන් හදනවා.',
            'කම්පියුටර් එකට ලකුණු දාද්දී වුණ වැරදි හදනවා—හැබැයි රචනා උත්තර වලට අලුතින් ලකුණු දෙන්නේ නෑ.',
          ],
          ta: [
            'திருத்தப்படாமல் விடுபட்ட விடைகள், உப கேள்விகள் அல்லது மேலதிக விடைத்தாள்கள் உள்ளதா எனச் சரிபார்க்கப்படும்.',
            'பல்வினாத் தாள் (MCQ) மற்றும் கட்டுரைத் தாள்களின் அனைத்துப் புள்ளிகளும் மீண்டும் கூட்டப்படும்.',
            'கணினித் தரவுப் பதிவில் ஏற்பட்ட பிழைகள் திருத்தப்படும்—கட்டுரை விடைகளுக்குப் புதிதாகப் புள்ளிகள் வழங்கப்படாது.',
          ],
        },
      },
      {
        heading: {
          en: 'When Is Re-Scrutiny Worth It? 4 Cases Where 1 Grade Unlocks a Degree',
          si: 'Re-Scrutiny දාන්න ඇත්තටම වටින්නේ කාටද? 1 සාමාර්ථයකින් ගේම වෙනස් වෙන අවස්ථා 4ක්',
          ta: 'மீள்பரிசீலனை எப்போது பயனுள்ளதாகும்? 1 சித்தி மாற்றத்தால் பட்டம் கிடைக்கும் 4 சந்தர்ப்பங்கள்',
        },
        body: {
          en: 'Even though most grades remain unchanged after re-scrutiny, applying is a high-value move whenever a single grade boundary is blocking your entire university or career pathway. Under the UGC Admissions Handbook (2025/2026), missing a single subject requirement can lock you out of dozens of degrees regardless of how strong your other grades are.\n\nIf you fall into any of the four situations below—and you genuinely expected a higher mark in that paper—applying through onlineexams.gov.lk re-correction is usually well worth the small administrative fee.',
          si: 'ඇත්ත කතාව නම් Re-Scrutiny දැම්මට ගොඩක් වෙලාවට රිසල්ට් වෙනස් වෙන්නේ නෑ. හැබැයි එකම එක සාමාර්ථයක් නිසා ඔයාගේ මුළු කැම්පස් ගමනම හිර වෙලා නම්, ඒ පොඩි ගාණ වියදම් කරලා ට්‍රයි එකක් දෙන එක 100%ක් වටිනවා. මොකද UGC නීති අනුව අනිත් විෂයන් කොච්චර හොඳ වුණත්, අනිවාර්ය සාමාර්ථයක් මිස් වුණොත් උපාධි ගොඩක් අහිමි වෙනවා.\n\nඔයාත් පහළ තියෙන අවස්ථා හතරෙන් එකක ඉන්නවා නම්, ඒ වගේම ඒ පේපර් එකට මීට වඩා ලකුණු එයි කියලා විශ්වාසයක් තිබ්බා නම්, අනිවාර්යයෙන්ම onlineexams.gov.lk හරහා නැවත සමීක්ෂණ දාන්න.',
          ta: 'மீள்பரிசீலனைக்குப் பிறகு பெரும்பாலான பெறுபேறுகள் மாறாவிட்டாலும், ஒரு பாடத்தின் சித்தி மாற்றம் உங்கள் முழுப் பல்கலைக்கழக அல்லது தொழிற்துறை வாய்ப்பையும் தீர்மானிக்கும் என்றால் விண்ணப்பிப்பது மிகவும் பயனுள்ளது. UGC அனுமதி கையேட்டின் (2025/2026) படி, ஏனைய பாடங்களில் சிறந்த சித்தி பெற்றிருந்தாலும் ஒரு கட்டாயத் தகுதியைத் தவறவிட்டால் பல பட்டங்களை இழக்க நேரிடும்.\n\nகீழே உள்ள நான்கு நிலைகளில் ஏதேனும் ஒன்றில் நீங்கள் இருந்தால், மேலும் அந்தத் தாளில் அதிக புள்ளிகளை எதிர்பார்த்திருந்தால், onlineexams.gov.lk மூலம் விண்ணப்பிப்பது சிறந்த முடிவாகும்.',
        },
        bullets: {
          en: [
            "Common General Test under 30%: Scoring below the Common General Test 30% threshold disqualifies you from ALL UGC State Universities—even with 3 A's. Re-scrutinizing a borderline score (e.g., 27–29%) is critical.",
            "Missing a Mandatory 'C' Pass: Many courses—including Medicine, Engineering, Pharmacy, and Ministry of Health (MOH) diplomas—require at least a 'C' in Chemistry, Physics, Biology, or Combined Maths. Upgrading an 'S' to a 'C' unlocks those courses.",
            "2S + 1F on the Edge of 3S: You need at least 3 'S' passes in one sitting to qualify for UGC admission. Turning one 'F' into an 'S' unlocks State University eligibility.",
            "Borderline Z-Score: If your Z-Score is just a fraction below last year's district cutoff for your dream degree, a 1-grade jump (like B to A) can push you over the line.",
          ],
          si: [
            "Common General Test 30% ට අඩු වීම: ඔයා 3 A's ගත්තත් සාමාන්‍ය පොදු පරීක්ෂණයට 30% නැත්නම් එකම UGC කැම්පස් එකකටවත් යන්න බෑ. 27–29 වගේ ළඟ ලකුණක් නම් අනිවාර්යයෙන්ම Re-Scrutiny දාන්න.",
            "අනිවාර්ය 'C' එකක් මිස් වීම: Medicine, Engineering, Pharmacy සහ MOH ඩිප්ලෝමා වලට Chemistry, Physics, Bio හරි Maths වලට 'C' එකක් ඕනේ. 'S' එකක් 'C' වුණොත් ඒ ඔක්කොම දොරවල් ඇරෙනවා.",
            "2S + 1F සිට 3S වෙන්න ළඟ නම්: කැම්පස් ඇප්ලයි කරන්න එක පාර S 3ක් ඕනේ. ඒ එක 'F' එක 'S' වුණොත් ඔයාට කැම්පස් සුදුසුකම හම්බවෙනවා.",
            'කඩඉම් Z-Score එකට ගොඩක් ළඟ නම්: ඔයාගේ සිහින උපාධියේ ගිය අවුරුද්දේ කඩඉම් ලකුණට දශම ගාණකින් මදි නම්, B එකක් A වෙන එකෙන් කැම්පස් සිලෙක්ට් වෙන්න පුළුවන්.',
          ],
          ta: [
            "Common General Test 30%-க்குக் குறைவு: நீங்கள் 3 A's எடுத்தாலும் பொதுச் சாதாரணப் பரீட்சையில் 30%-க்குக் குறைவாக எடுத்தால் அனைத்து UGC பல்கலைக்கழக வாய்ப்புகளும் தடைபடும். 27–29% போன்ற எல்லைப் புள்ளிகளுக்கு மீள்பரிசீலனை அவசியம்.",
            "கட்டாய 'C' சித்தியைத் தவறவிடுதல்: மருத்துவம், பொறியியல், மருந்தகம் மற்றும் சுகாதார அமைச்சின் (MOH) டிப்ளோமாக்களுக்கு இரசாயனவியல், பௌதிகவியல், உயிரியல் அல்லது இணைந்த கணிதத்தில் 'C' அவசியம். 'S' என்பது 'C' ஆக உயர்ந்தால் அந்த வாய்ப்புகள் திறக்கும்.",
            "2S + 1F இலிருந்து 3S ஆகுதல்: UGC தகுதிக்கு ஒரே அமர்வில் 3 'S' சித்திகள் அவசியம். ஒரு 'F' சித்தி 'S' ஆக மாறினால் பல்கலைக்கழகத் தகுதி கிடைக்கும்.",
            'எல்லைக்கோட்டு Z-Score: உங்கள் Z-Score உங்கள் மாவட்ட வெட்டுப்புள்ளிக்கு மிக அருகில் இருந்தால், ஒரு தரநிலை உயர்வு (B இலிருந்து A) உங்களைத் தெரிவு செய்ய உதவும்.',
          ],
        },
      },
      {
        heading: {
          en: 'Fees, Deadlines & Risks: Can Your A/L Grade Drop?',
          si: 'ගාස්තු, අවසන් දින සහ ලොකුම බය: Re-Scrutiny දැම්මම රිසල්ට් අඩු වෙන්න පුළුවන්ද?',
          ta: 'கட்டணம், இறுதித் திகதி & அபாயங்கள்: உங்கள் A/L சித்தி குறைய வாய்ப்புள்ளதா?',
        },
        body: {
          en: "All applications for 2026 AL re-scrutiny Sri Lanka are handled online by the Department of Examinations via onlineexams.gov.lk (with official notices published on doenets.lk). Because subject fees, payment channels, and exact closing dates are announced separately for each exam cycle, never rely on social media rumors—always check the official 2026 DoE circular on doenets.lk before paying.\n\nStudents often worry: 'Can my grade actually drop after re-scrutiny?' To be candid, yes—technically it is possible. Re-scrutiny establishes the true, verified mark on your script, and the DoE's revised result is final. However, downward revisions are rare and typically occur only if a serious clerical or addition mistake originally gave you extra marks you did not earn.",
          si: "නැවත සමීක්ෂණ 2026 ඇප්ලිකේෂන් ඔක්කොම දාන්න ඕනේ විභාග දෙපාර්තමේන්තුවේ onlineexams.gov.lk වෙබ් අඩවියෙන් (නිල නිවේදන doenets.lk එකේ දානවා). එක විෂයකට ගාණ කීයද, සල්ලි ගෙවන හැටි සහ අන්තිම දවස හැම විභාගයටම වෙනම කියන නිසා Facebook/WhatsApp කටකතා විශ්වාස කරන්නේ නැතුව doenets.lk එකේ නිල නිවේදනයම බලන්න.\n\nගොඩක් ළමයි බයෙන් අහන ප්‍රශ්නේ තමයි 'Re-Scrutiny දැම්මම තියෙන රිසල්ට් එකත් අඩු වෙයිද?' කියන එක. ඇත්තම කිව්වොත්, තාක්ෂණිකව එහෙම වෙන්න පුළුවන්—මොකද චෙක් කළාම එන හරිම ලකුණ තමයි අන්තිමට පිළිගන්නේ. හැබැයි එහෙම රිසල්ට් අඩු වෙන්නේ හරිම කලාතුරකින්; කලින් ලකුණු එකතු කරද්දී ලොකු වැරැද්දක් වෙලා වැඩිපුර ලකුණු හම්බවෙලා තිබ්බොත් විතරයි.",
          ta: "A/L மீள்பரிசீலனை 2026 விண்ணப்பங்கள் அனைத்தும் பரீட்சைத் திணைக்களத்தின் onlineexams.gov.lk இணையதளம் மூலம் இணையவழியாகவே (online) ஏற்றுக்கொள்ளப்படும். பாடத்திற்கான கட்டணம், பணம் செலுத்தும் முறை மற்றும் இறுதித் திகதி ஆகியவை ஒவ்வொரு பரீட்சைக்கும் தனியாக அறிவிக்கப்படும் என்பதால், சமூக வலைத்தள வதந்திகளை நம்பாமல் doenets.lk-இல் உள்ள அதிகாரப்பூர்வ அறிவித்தலைச் சரிபார்க்கவும்.\n\n'மீள்பரிசீலனையில் எனது சித்தி குறையுமா?' என்ற அச்சம் பலருக்கு உள்ளது. வெளிப்படையாகச் சொன்னால், தொழில்நுட்ப ரீதியாக அதற்கு வாய்ப்புள்ளது. மீள்பரிசீலனையில் உறுதி செய்யப்படும் உண்மையான புள்ளியே இறுதியானதாகும். இருப்பினும், சித்தி குறைவது மிகவும் அரிதானது; முன்பு கூட்டல் அல்லது தரவுப் பதிவுப் பிழையால் தவறுதலாக அதிக புள்ளிகள் வழங்கப்பட்டிருந்தால் மட்டுமே அவ்வாறு நிகழும்.",
        },
        bullets: {
          en: [
            'Verify the exact per-subject fee and closing deadline directly on doenets.lk or onlineexams.gov.lk.',
            'Keep your payment receipt and online application confirmation PDF safely until final re-scrutiny results are released.',
            "Only apply for subjects where you have a realistic reason to suspect a discrepancy—don't blindly apply for papers where you struggled.",
          ],
          si: [
            'එක විෂයකට ගාස්තුව සහ අවසන් දිනය කෙළින්ම doenets.lk හරි onlineexams.gov.lk හරි ගිහින් චෙක් කරන්න.',
            'සල්ලි ගෙව්ව රිසිට් එකයි online ඇප්ලිකේෂන් PDF එකයි රිසල්ට් එනකල් පරිස්සමට තියාගන්න.',
            'ඔයාට ඇත්තටම ලකුණු මදි වුණා කියලා සාධාරණ සැකයක් තියෙන විෂයන් වලට විතරක් දාන්න—හරියට ලියාගන්න බැරි වුණ පේපර් වලට නිකන් සල්ලි නාස්ති කරන්න එපා.',
          ],
          ta: [
            'ஒரு பாடத்திற்கான சரியான கட்டணம் மற்றும் இறுதித் திகதியை doenets.lk அல்லது onlineexams.gov.lk இணையதளத்தில் நேரடியாக உறுதிப்படுத்தவும்.',
            'மீள்பரிசீலனைப் பெறுபேறுகள் வெளிவரும் வரை பணம் செலுத்திய பற்றுச்சீட்டு மற்றும் விண்ணப்ப உறுதிப்படுத்தல் PDF-ஐப் பாதுகாப்பாக வைத்திருக்கவும்.',
            'புள்ளிகளில் முரண்பாடு இருப்பதாக நியாயமான சந்தேகம் உள்ள பாடங்களுக்கு மட்டுமே விண்ணப்பிக்கவும்.',
          ],
        },
      },
      {
        heading: {
          en: 'How UGC Handles Updated Z-Scores After Re-Scrutiny Results',
          si: 'Re-Scrutiny රිසල්ට් ආවට පස්සේ UGC එක අලුත් Z-Score එක සලකන්නේ කොහොමද?',
          ta: 'மீள்பரிசீலனைக்குப் பிறகு புதிய Z-Score-ஐ UGC எவ்வாறு கையாள்கிறது?',
        },
        body: {
          en: "One of the costliest mistakes students make is waiting for re-scrutiny results before submitting their UGC University Admission application. Never wait! If you already have the minimum 3 'S' passes and at least 30% on the Common General Test, submit your UGC application with your full Uni-Code preference list before the standard UGC closing date.\n\nOnce the Department of Examinations releases revised re-scrutiny results, it transmits updated grades and recalculated Z-Scores directly to the UGC. The UGC then re-evaluates your Uni-Code preferences using your higher Z-Score. If your re-scrutiny result newly makes you eligible (for example, upgrading from 2S+1F to 3S, or passing the Common General Test 30% requirement), monitor ugc.ac.lk immediately for the special instructions issued for newly qualified re-scrutiny candidates.",
          si: 'ළමයි කරන ලොකුම වැරැද්දක් තමයි Re-Scrutiny රිසල්ට් එනකල් බලන් ඉඳලා UGC කැම්පස් ඇප්ලිකේෂන් එක නොදා ඉන්න එක. කවදාවත් එහෙම කරන්න එපා! ඔයාට දැනටමත් S 3ක් සහ Common General Test 30% තියෙනවා නම්, නියමිත අන්තිම දවසට කලින් ඔයාගේ සම්පූර්ණ Uni-Code ලැයිස්තුව දාලා UGC ඇප්ලයි කරන්න.\n\nවිභාග දෙපාර්තමේන්තුවෙන් නැවත සමීක්ෂණ රිසල්ට් ආවම, එයාලා අලුත් සාමාර්ථ සහ අලුත් Z-Score කෙළින්ම UGC එකට යවනවා. එතකොට UGC එක ඔයාගේ අලුත් Z-Score එකෙන් ඔයා දාපු මනාප ලැයිස්තුව ආයේ බලනවා. හැබැයි ඔයා 2S+1F ඉඳන් 3S වෙලා හරි Common General Test 30% පාස් වෙලා හරි අලුතින් සුදුසුකම් ලැබුවොත්, ඒ වෙලාවට ugc.ac.lk එකේ දාන විශේෂ උපදෙස් වහාම බලන්න.',
          ta: "மாணவர்கள் செய்யும் மிகப்பெரிய தவறு, மீள்பரிசீலனைப் பெறுபேறுகள் வரும் வரை UGC பல்கலைக்கழக விண்ணப்பத்தைச் சமர்ப்பிக்காமல் காத்திருப்பதாகும். ஒருபோதும் காத்திருக்க வேண்டாம்! உங்களிடம் ஏற்கனவே 3 'S' சித்திகளும் Common General Test 30%-உம் இருந்தால், வழக்கமான இறுதித் திகதிக்குள் உங்கள் முழு Uni-Code விருப்பப் பட்டியலுடன் UGC-க்கு விண்ணப்பித்து விடுங்கள்.\n\nபரீட்சைத் திணைக்களம் திருத்தப்பட்ட பெறுபேறுகளை வெளியிட்டதும், புதிய சித்திகளும் மீள்க்கணிக்கப்பட்ட Z-Score மதிப்புகளும் நேரடியாக UGC-க்கு அனுப்பப்படும். பின்னர் UGC உங்கள் புதிய Z-Score-க்கு ஏற்ப உங்கள் Uni-Code தெரிவுகளை மீண்டும் பரிசீலிக்கும். மீள்பரிசீலனை மூலம் நீங்கள் புதிதாகத் தகுதி பெற்றால் (எ.கா: 2S+1F இலிருந்து 3S அல்லது Common General Test 30% சித்தி), ugc.ac.lk இணையதளத்தில் வெளியிடப்படும் சிறப்பு அறிவித்தல்களை உடனடியாகப் பின்பற்றவும்.",
        },
        bullets: {
          en: [
            'Already eligible? Submit your UGC application before the deadline and include higher dream Uni-Codes at the top in case your Z-Score rises.',
            'Newly eligible after re-scrutiny? Check ugc.ac.lk immediately after DoE releases re-scrutiny results for the official submission procedure.',
            'Always verify final admission policies and appeal rules in the latest UGC Admissions Handbook on ugc.ac.lk.',
          ],
          si: [
            'දැනටමත් සුදුසුකම් තියෙනවා නම්: ඩෙඩ්ලයින් එකට කලින් UGC ඇප්ලයි කරලා, Z-Score වැඩි වුණොත් යන්න පුළුවන් ඔයාගේ සිහින Uni-Codes උඩින්ම දාන්න.',
            'Re-Scrutiny එකෙන් අලුතින් පාස් වුණා නම්: රිසල්ට් ආපු ගමන් ugc.ac.lk එකේ අලුත් නිවේදන බලලා ඇප්ලයි කරන විදිහ දැනගන්න.',
            'අන්තිම නීති රීති සහ අභියාචනා විස්තර හැමවෙලේම ugc.ac.lk එකේ අලුත්ම අත්පොතෙන් චෙක් කරන්න.',
          ],
          ta: [
            'ஏற்கனவே தகுதியுள்ளவரா? இறுதித் திகதிக்குள் UGC விண்ணப்பித்து, Z-Score உயர்ந்தால் பயன்படும் வகையில் உங்கள் உயர்ந்த கனவு Uni-Codes-ஐ மேலே சேர்க்கவும்.',
            'மீள்பரிசீலனைக்குப் பின் புதிதாகத் தகுதி பெற்றவரா? பெறுபேறுகள் வெளியானவுடன் ugc.ac.lk-இல் உள்ள அதிகாரப்பூர்வ நடைமுறையைச் சரிபார்க்கவும்.',
            'இறுதி அனுமதி விதிகள் மற்றும் மேன்முறையீட்டு விதிகளை எப்போதும் ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'Can I apply for 2026 AL re-scrutiny Sri Lanka if I failed the Common General Test below 30%?',
          si: 'Common General Test 30% ට අඩු වුණොත් නැවත සමීක්ෂණ 2026 දාන්න පුළුවන්ද?',
          ta: 'Common General Test 30%-க்குக் குறைவாக எடுத்திருந்தால் A/L மீள்பரிசீலனை 2026-க்கு விண்ணப்பிக்கலாமா?',
        },
        a: {
          en: 'Yes. You can apply to re-scrutinize the Common General Test through onlineexams.gov.lk just like your three main subjects. Because scoring under the Common General Test 30% mark blocks all UGC State University admissions, applying for re-scrutiny is highly recommended if you are just a few marks short.',
          si: 'ඔව්, පුළුවන්. ප්‍රධාන විෂයන් 3ට වගේම Common General Test එකටත් onlineexams.gov.lk හරහා නැවත සමීක්ෂණ දාන්න පුළුවන්. 30% නැති වුණොත් මුළු UGC කැම්පස් චාන්ස් එකම නැති වෙන නිසා ලකුණු කීපයකින් මිස් වෙලා නම් අනිවාර්යයෙන්ම දාන්න.',
          ta: 'ஆம். உங்கள் மூன்று பிரதான பாடங்களைப் போலவே பொதுச் சாதாரணப் பரீட்சைக்கும் (Common General Test) onlineexams.gov.lk மூலம் விண்ணப்பிக்கலாம். Common General Test 30% எடுக்காவிட்டால் அனைத்து அரச பல்கலைக்கழக வாய்ப்புகளும் தடைபடும் என்பதால், சில புள்ளிகளில் தவறியிருந்தால் கட்டாயம் விண்ணப்பிக்கவும்.',
        },
      },
      {
        q: {
          en: 'Should I wait for onlineexams.gov.lk re-correction results before applying to the UGC?',
          si: 'UGC ඇප්ලයි කරන්න කලින් onlineexams.gov.lk Re-Scrutiny රිසල්ට් එනකල් බලන් ඉන්න ඕනෙද?',
          ta: 'UGC-க்கு விண்ணப்பிக்கும் முன் onlineexams.gov.lk மீள்பரிசீலனைப் பெறுபேறுகளுக்காகக் காத்திருக்க வேண்டுமா?',
        },
        a: {
          en: "No. If you already meet the minimum UGC requirements (3 'S' passes and 30% in the Common General Test), submit your UGC application before the closing date. Put your higher dream courses at the top of your Uni-Code list so that if your Z-Score increases after re-scrutiny, the UGC can automatically upgrade your selection.",
          si: 'එපා! ඔයාට දැනටමත් S 3යි Common General Test 30%යි තියෙනවා නම් අවසන් දවසට කලින් UGC ඇප්ලයි කරන්න. Z-Score වැඩි වුණොත් සිලෙක්ට් වෙන්න ඔයාගේ සිහින Uni-Codes ලැයිස්තුවේ උඩින්ම දාලා තියන්න.',
          ta: "இல்லை. உங்களிடம் ஏற்கனவே குறைந்தபட்ச UGC தகுதிகள் (3 'S' மற்றும் Common General Test 30%) இருந்தால், இறுதித் திகதிக்குள் விண்ணப்பித்து விடுங்கள். மீள்பரிசீலனையில் Z-Score உயர்ந்தால் தானாகவே மேம்பட்ட பாடநெறிக்குத் தெரிவாக உங்கள் கனவு Uni-Codes-ஐ பட்டியலின் மேலே வையுங்கள்.",
        },
      },
      {
        q: {
          en: 'Can my A/L grade actually go down after re-scrutiny?',
          si: 'Re-Scrutiny දැම්මම මගේ A/L රිසල්ට් එක පහළ යන්න පුළුවන්ද?',
          ta: 'மீள்பரிசீலனைக்குப் பிறகு எனது A/L சித்தி குறைய வாய்ப்புள்ளதா?',
        },
        a: {
          en: 'While rare, a grade can technically drop if the re-scrutiny discovers a clerical or addition error that had previously inflated your score, because the verified result is final. Always check the official terms in the 2026 DoE circular on doenets.lk before applying.',
          si: 'හරිම කලාතුරකින් වුණත් තාක්ෂණිකව එහෙම වෙන්න පුළුවන්—කලින් ලකුණු එකතු කරද්දී වැරදිලා වැඩිපුර ලකුණු දීලා තිබ්බොත් හරි ලකුණට මාරු වෙනවා. ඇප්ලයි කරන්න කලින් doenets.lk එකේ 2026 නිල නිවේදනය කියවලා බලන්න.',
          ta: 'மிகவும் அரிதானாலும், முன்பு கூட்டல் அல்லது பதிவுப் பிழையால் தவறுதலாக அதிக புள்ளிகள் வழங்கப்பட்டிருந்தால், சரிபார்க்கப்பட்ட இறுதிப் புள்ளிக்கு ஏற்ப சித்தி குறைய தொழில்நுட்ப ரீதியாக வாய்ப்புள்ளது. விண்ணப்பிக்கும் முன் doenets.lk-இல் உள்ள 2026 அதிகாரப்பூர்வ அறிவித்தலைப் படிக்கவும்.',
        },
      },
    ],
    cta: {
      label: {
        en: "Check Your 'Missed by 1 Grade' Re-Scrutiny Hints →",
        si: 'ඔයාට 1 සාමාර්ථයකින් මිස් වුණ උපාධි මොනවද බලන්න →',
        ta: '1 சித்தியில் தவறிய பட்டங்களைப் பரிசோதிக்கவும் →',
      },
      href: '/finder',
    },
    usefulLinks: [
      {
        label: {
          en: 'DoE Re-Scrutiny Portal (onlineexams.gov.lk)',
          si: 'නැවත සමීක්ෂණ වෙබ් අඩවිය (onlineexams.gov.lk)',
          ta: 'மீள்பரிசீலனை தளம் (onlineexams.gov.lk)',
        },
        href: 'https://onlineexams.gov.lk',
        external: true,
      },
      {
        label: {
          en: 'Department of Examinations Notices (doenets.lk)',
          si: 'විභාග දෙපාර්තමේන්තු නිවේදන (doenets.lk)',
          ta: 'பரீட்சைத் திணைக்கள அறிவிப்புகள் (doenets.lk)',
        },
        href: 'https://www.doenets.lk',
        external: true,
      },
    ],
  },
  {
    slug: 'ugc-2nd-shy-trap-section-1-7',
    image: '/blog/2nd-shy.jpg',
    imageAlt: {
      en: 'Editorial illustration of a Sri Lankan A/L student at a crossroads avoiding a locked dead-end door and choosing an open path to a state university',
      si: '2nd Shy සිසුවෙකු UGC 1.7 වගන්තියේ තහනම් මාර්ගය මඟහැර රජයේ විශ්වවිද්‍යාලයට යන නිවැරදි මග තෝරාගන්නා චිත්‍ර සටහන',
      ta: '2nd Shy மாணவர் UGC பிரிவு 1.7 தடையைத் தவிர்த்து அரச பல்கலைக்கழகத்திற்கான திறந்த பாதையைத் தேர்ந்தெடுக்கும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'UGC Rules',
    keywords: [
      'UGC 2nd shy rules Sri Lanka',
      'SLIATE 60 day rule',
      'NCoE 2nd shy UGC',
      'දෙවන වර A/L UGC නීති',
      'இரண்டாம் தடவை UGC விதி',
    ],
    title: {
      en: 'The 2nd-Shy Trap: UGC Section 1.7 & Free Courses That Ban You',
      si: 'දෙවන වර A/L UGC නීති (1.7): කැම්පස් චාන්ස් එක නැති කරන නොමිලේ කෝස්',
      ta: 'இரண்டாம் தடவை UGC விதி (பிரிவு 1.7): பல்கலைக்கழக வாய்ப்பை இழக்கும் பாடநெறிகள்',
    },
    excerpt: {
      en: 'Learn UGC 2nd shy rules Sri Lanka under Section 1.7. See how NCoE, UNIVOTEC, and the SLIATE 60 day rule affect State University admission next year.',
      si: 'දෙවන වර A/L UGC නීති (1.7 වගන්තිය) සරලව දැනගන්න. NCoE, UNIVOTEC සහ SLIATE දින 60 නීතිය නිසා ඔයාගේ රජයේ කැම්පස් අවස්ථාව නැති නොවෙන්න මේක කියවන්න.',
      ta: 'இரண்டாம் தடவை UGC விதி (பிரிவு 1.7) பற்றி அறிக. NCoE, UNIVOTEC மற்றும் SLIATE 60 நாள் விதி உங்கள் அரச பல்கலைக்கழக அனுமதியை எவ்வாறு பாதிக்கும்?',
    },
    sections: [
      {
        heading: {
          en: "What Is the UGC Section 1.7 'Free Education Once' Rule?",
          si: "මොකක්ද මේ UGC 1.7 'නිදහස් අධ්‍යාපනය එක පාරයි' නීතිය?",
          ta: "UGC பிரிவு 1.7 'ஒருமுறை மட்டுமே இலவசக் கல்வி' விதி என்றால் என்ன?",
        },
        body: {
          en: "Every year, thousands of Sri Lankan students sit for a 2nd Shy at the GCE A/L exam hoping to boost their Z-Score and enter a dream degree like Medicine, Engineering, or Management. While waiting for results, many students register for a free government diploma or degree as a 'backup'—unaware that this single step can permanently disqualify them from State Universities.\n\nUnder Section 1.7 of the official UGC Admissions Handbook (2025/2026), Sri Lanka's free higher education policy generally grants you only ONE full-time, state-funded internal placement. Even if you score 3 A's on your 2nd Shy and beat the cut-off Z-Score, the UGC will reject your Uni-Code application if you are already registered in a restricted free course.",
          si: "හැම අවුරුද්දකම ලංකාවේ දහස් ගාණක් A/L සිසුන් හොඳ Z-Score එකක් අරන් Medicine, Engineering, Management වගේ තමන්ගේ සිහින උපාධියට යන්න 2nd Shy ලියනවා. හැබැයි රිසල්ට් එනකල් ගෙදරට වෙලා ඉන්න බැරි නිසා, ගොඩක් අය 'ආරක්ෂාවට' කියලා රජයේ නොමිලේ දෙන ඩිප්ලෝමාවකට හරි උපාධියකට හරි රෙජිස්ටර් වෙනවා. අන්න එතන තමයි ලොකුම උගුල තියෙන්නේ!\n\nනිල UGC අත්පොතේ (2025/2026) 1.7 වගන්තියේ තියෙන නීතිය සරලවම කිව්වොත්, රජයෙන් නොමිලේ දෙන පූර්ණ කාලීන උසස් අධ්‍යාපන අවස්ථාවක් ලැබෙන්නේ ජීවිතේටම එක පාරයි. ඔයා 2nd Shy එකෙන් 3 A's දාලා ඉහළම Z-Score එකක් ගත්තත්, කලින් ඒ වගේ තහනම් කෝස් එකකට රෙජිස්ටර් වෙලා හිටියා නම් UGC එකෙන් ඔයාගේ Uni-Code අයදුම්පත කෙළින්ම ප්‍රතික්ෂේප වෙනවා.",
          ta: "ஒவ்வொரு ஆண்டும் இலங்கையில் ஆயிரக்கணக்கான மாணவர்கள் மருத்துவம், பொறியியல் அல்லது முகாமைத்துவம் போன்ற தமது கனவுப் பட்டங்களைப் பெற சிறந்த Z-Score எடுப்பதற்காக இரண்டாம் தடவை (2nd Shy) உயர்தரப் பரீட்சைக்குத் தோற்றுகின்றனர். பெறுபேறுகளுக்காகக் காத்திருக்கும்போது பலர் ஒரு 'பாதுகாப்பான மாற்றாக' அரசாங்கத்தின் இலவச டிப்ளோமா அல்லது பட்டப்படிப்பில் பதிவு செய்கின்றனர்—ஆனால் இந்த ஒரு முடிவு அவர்களை அரச பல்கலைக்கழகங்களிலிருந்து நிரந்தரமாகத் தகுதியிழக்கச் செய்யும் என்பதை அவர்கள் அறிவதில்லை.\n\nஅதிகாரப்பூர்வ UGC பல்கலைக்கழக அனுமதி கையேட்டின் (2025/2026) பிரிவு 1.7-இன் கீழ், இலங்கையின் இலவச உயர்கல்விக் கொள்கை ஒரு மாணவருக்கு ஒரு முழுநேர உள்வாரி வாய்ப்பை மட்டுமே வழங்குகிறது. உங்கள் 2nd Shy பரீட்சையில் 3 A's பெற்று வெட்டுப்புள்ளி Z-Score-ஐத் தாண்டினாலும், தடைசெய்யப்பட்ட இலவசப் பாடநெறியில் பதிவு செய்திருந்தால் உங்கள் Uni-Code விண்ணப்பம் நிராகரிக்கப்படும்.",
        },
        bullets: {
          en: [
            'The UGC 2nd shy rules Sri Lanka apply strictly from the moment you officially register—not just when you graduate.',
            'Applying for a course does not disqualify you; completing internal registration does.',
            'Always verify the latest Section 1.7 clauses directly in the official handbook on ugc.ac.lk before signing any registration form.',
          ],
          si: [
            'මේ දෙවන වර A/L UGC නීති බලපාන්නේ කෝස් එක ඉවර කළාම නෙවෙයි, ඔයා ඒකට නිල වශයෙන් රෙජිස්ටර් වුණ දවසේ ඉඳලමයි.',
            'නිකන් ඇප්ලයි කළාට ප්‍රශ්නයක් නෑ; ප්‍රශ්නේ වෙන්නේ ඇතුළත් වෙලා රෙජිස්ටර් වුණොත් විතරයි.',
            'මොනම රජයේ කෝස් එකකටවත් අත්සන් කරන්න කලින් ugc.ac.lk එකේ අලුත්ම 1.7 වගන්තිය පොඩ්ඩක් බලලා ඉන්න.',
          ],
          ta: [
            'இரண்டாம் தடவை UGC விதி நீங்கள் பட்டம் பெறும்போது அல்ல, அதிகாரப்பூர்வமாகப் பதிவு செய்யும் கணத்திலிருந்தே அமுலுக்கு வரும்.',
            'பாடநெறிக்கு விண்ணப்பிப்பது உங்களைத் தகுதியிழக்கச் செய்யாது; உள்வாரி மாணவராகப் பதிவு செய்வதே தகுதியிழப்புக்குக் காரணம்.',
            'எந்தவொரு பதிவுப் படிவத்திலும் கையொப்பமிடும் முன் ugc.ac.lk இணையதளத்தில் உள்ள சமீபத்திய பிரிவு 1.7 விதிகளைச் சரிபார்க்கவும்.',
          ],
        },
      },
      {
        heading: {
          en: 'Courses That Permanently Disqualify You from UGC Universities',
          si: 'රජයේ කැම්පස් යන පාර සදහටම වහන කෝස් මොනවද?',
          ta: 'UGC பல்கலைக்கழக வாய்ப்பை நிரந்தரமாகத் தடுக்கும் பாடநெறிகள்',
        },
        body: {
          en: 'If you register as an internal, free-education student in any of the institutions listed under UGC Section 1.7, you immediately lose eligibility to apply for State Universities in the future—even if you drop out later. This catches many students off guard, especially with NCoE 2nd shy UGC rules.\n\nMake sure you and your parents understand this list before accepting any offer letter from a state-funded higher education institute.',
          si: 'UGC 1.7 වගන්තියේ තියෙන පහළ ආයතනවල නොමිලේ දෙන අභ්‍යන්තර (internal) කෝස් එකකට රෙජිස්ටර් වුණොත්, ඔයාට ආයෙත් කවදාවත් රජයේ කැම්පස් එකකට ඇප්ලයි කරන්න බැරි වෙනවා. පස්සේ ඒ කෝස් එක අතෑරලා ගෙදර ආවත් වැඩක් නෑ. ගොඩක් ළමයි නොදැනුවත්වම මේ උගුලට අහුවෙන්නේ විද්‍යාපීඨ (NCoE) වලට රෙජිස්ටර් වෙලා.\n\nඒ නිසා මොනම රජයේ ආයතනයකින් හරි සිලෙක්ට් වුණා කියලා ලියුමක් ආවොත්, රෙජිස්ටර් වෙන්න කලින් ඔයයි දෙමාපියොයි මේ ලැයිස්තුව හොඳට බලන්න.',
          ta: 'UGC பிரிவு 1.7-இன் கீழ் பட்டியலிடப்பட்டுள்ள நிறுவனங்களில் இலவசக் கல்வியின் கீழ் உள்வாரி மாணவராகப் பதிவு செய்தால், பின்னர் படிப்பை இடைநிறுத்தினாலும் எதிர்காலத்தில் அரச பல்கலைக்கழகங்களுக்கு விண்ணப்பிக்கும் தகுதியை இழப்பீர்கள். குறிப்பாக கல்வியியற் கல்லூரிகளில் (NCoE) சேரும் மாணவர்கள் இந்த விதியால் அதிகம் பாதிக்கப்படுகின்றனர்.\n\nஎந்தவொரு அரச உயர்கல்வி நிறுவனத்தின் அனுமதிக் கடிதத்தையும் ஏற்றுக்கொள்ளும் முன் இந்தப் பட்டியலைத் தெளிவாகப் புரிந்து கொள்ளுங்கள்.',
        },
        bullets: {
          en: [
            'Any UGC State University or Higher Educational Institute (HEI) established under the Universities Act No. 16 of 1978.',
            'National Colleges of Education (NCoE / Vidyapeeta) — registering as an internal trainee disqualifies you under NCoE 2nd shy UGC rules.',
            'Free-education internal first-degree programmes at UNIVOTEC, Ocean University of Sri Lanka, Kotelawala Defence University (KDU — as Enlisted Officer Cadets), Bhiksu University, and Buddhist & Pali University.',
            '3-year full-time free diploma programmes at University Colleges under UNIVOTEC.',
          ],
          si: [
            'ඕනෑම UGC රජයේ විශ්වවිද්‍යාලයක් හෝ උසස් අධ්‍යාපන ආයතනයක් (HEI).',
            'විද්‍යාපීඨ (NCoE) — අභ්‍යන්තර ශිෂ්‍යයෙක් විදිහට රෙජිස්ටර් වුණ ගමන් 2nd Shy එකෙන් UGC කැම්පස් යන චාන්ස් එක නැති වෙනවා.',
            'UNIVOTEC, Ocean University, KDU (කැඩෙට් නිලධාරීන් විදිහට), භික්ෂු විශ්වවිද්‍යාලය සහ බෞද්ධ හා පාලි විශ්වවිද්‍යාලයේ නොමිලේ දෙන අභ්‍යන්තර පළමු උපාධි.',
            'UNIVOTEC යටතේ තියෙන University Colleges වල අවුරුදු 3ක පූර්ණ කාලීන නොමිලේ ඩිප්ලෝමා.',
          ],
          ta: [
            '1978 ஆம் ஆண்டின் 16 ஆம் இலக்க பல்கலைக்கழகங்கள் சட்டத்தின் கீழ் நிறுவப்பட்ட எந்தவொரு UGC அரச பல்கலைக்கழகம் அல்லது உயர்கல்வி நிறுவனம் (HEI).',
            'தேசிய கல்வியியற் கல்லூரிகள் (NCoE) — உள்வாரி மாணவராகப் பதிவு செய்தால் மீண்டும் UGC பல்கலைக்கழக அனுமதி கிடைக்காது.',
            'UNIVOTEC, இலங்கை சமுத்திரப் பல்கலைக்கழகம் (Ocean University), கொத்தலாவல பாதுகாப்புப் பல்கலைக்கழகம் (KDU - இராணுவக் கேடட் மாணவர்கள்), பிக்கு பல்கலைக்கழகம் மற்றும் பௌத்த, பாலி பல்கலைக்கழகத்தின் இலவச உள்வாரிப் பட்டப்படிப்புகள்.',
            'UNIVOTEC கீழ் உள்ள பல்கலைக்கழகக் கல்லூரிகளின் (University Colleges) 3 ஆண்டு முழுநேர இலவச டிப்ளோமா பாடநெறிகள்.',
          ],
        },
      },
      {
        heading: {
          en: 'The SLIATE & ITUM 60-Day Withdrawal Rule Explained',
          si: "SLIATE සහ ITUM වලට තියෙන 'දින 60 සහනය' (60-Day Rule)",
          ta: "SLIATE மற்றும் ITUM '60 நாள் விலகல் விதி' (60-Day Rule) விளக்கம்",
        },
        body: {
          en: 'There is one major exception in Section 1.7 that every technical and commerce student must know: the SLIATE 60 day rule. If you register for a 3-year (or longer) full-time diploma at SLIATE (Higher National Diploma - HND), ITUM (National Diploma in Technology - NDT), or NAITA (NDES), you are generally disqualified from State Universities—UNLESS you cancel your registration within 60 days.\n\nThat 60-day clock starts from the last date given for registration for that specific course. If you cross day 60, your UGC eligibility is gone for good, even if you never attend a single lecture after that.',
          si: 'හැබැයි 1.7 වගන්තියේ එක වැදගත් සහනයක් තියෙනවා. ඒ තමයි SLIATE දින 60 නීතිය (SLIATE 60 day rule). ඔයා SLIATE එකේ HND එකකට, මොරටුවේ ITUM (NDT) එකට, එහෙම නැත්නම් NAITA (NDES) එකේ අවුරුදු 3ක හෝ ඊට වැඩි පූර්ණ කාලීන ඩිප්ලෝමාවකට රෙජිස්ටර් වුණොත්, දින 60ක් ඇතුළත අයින් වුණොත් විතරක් ඔයාගේ කැම්පස් චාන්ස් එක බේරගන්න පුළුවන්.\n\nමේ දින 60 ගණන් කරන්නේ ඒ කෝස් එකට රෙජිස්ටර් වෙන්න දීපු අන්තිම දවසේ ඉඳලයි. දවස් 60 පැන්නොත්, ඔයා එක දවසක්වත් ලෙක්චර්ස් ගියේ නැතත් ආයේ UGC කැම්පස් ඇප්ලයි කරන්න බැරි වෙනවා.',
          ta: 'பிரிவு 1.7-இல் தொழில்நுட்பம் மற்றும் வர்த்தக மாணவர்கள் அவசியம் தெரிந்து கொள்ள வேண்டிய ஒரு முக்கிய விதிவிலக்கு உள்ளது: அதுவே SLIATE 60 நாள் விதி (SLIATE 60 day rule). நீங்கள் SLIATE (HND), ITUM (NDT) அல்லது NAITA (NDES) ஆகியவற்றில் 3 ஆண்டு அல்லது அதற்கு மேற்பட்ட முழுநேர டிப்ளோமா பாடநெறியில் பதிவு செய்தால், 60 நாட்களுக்குள் பதிவை இரத்து செய்யாவிட்டால் அரச பல்கலைக்கழகத் தகுதியை இழப்பீர்கள்.\n\nஇந்த 60 நாட்கள் அந்தப் பாடநெறிக்குப் பதிவு செய்வதற்காக வழங்கப்பட்ட இறுதித் திகதியிலிருந்து கணக்கிடப்படும். 60 நாட்களைத் தாண்டிவிட்டால், நீங்கள் ஒரு விரிவுரைக்குக் கூட செல்லாவிட்டாலும் உங்கள் UGC தகுதி நிரந்தரமாகப் போய்விடும்.',
        },
        bullets: {
          en: [
            'The 60-day concession applies to full-time 3+ year diplomas at SLIATE (HND), ITUM (NDT), and NAITA (NDES).',
            'You MUST obtain an official written cancellation letter from the institute confirming withdrawal within the 60-day window.',
            'Submit a copy of this cancellation letter to the UGC when applying with your new Z-Score, and double-check current rules on ugc.ac.lk.',
          ],
          si: [
            'මේ දින 60 සහනය තියෙන්නේ SLIATE (HND), ITUM (NDT) සහ NAITA (NDES) වල අවුරුදු 3+ පූර්ණ කාලීන ඩිප්ලෝමා වලටයි.',
            'දවස් 60 ඇතුළත අයින් වෙනවා නම්, රෙජිස්ට්‍රේෂන් එක කැන්සල් කළා කියලා ඒ ආයතනයෙන් අනිවාර්යයෙන්ම නිල ලියුමක් (cancellation letter) ගන්න.',
            'ඊළඟ පාර අලුත් Z-Score එකෙන් UGC ඇප්ලයි කරද්දී ඒ ලියුමේ කොපියක් දෙන්න ඕනේ. අලුත්ම නීති ugc.ac.lk එකෙන් චෙක් කරන්න අමතක කරන්න එපා.',
          ],
          ta: [
            'இந்த 60 நாள் சலுகை SLIATE (HND), ITUM (NDT) மற்றும் NAITA (NDES) ஆகியவற்றின் 3+ ஆண்டு முழுநேர டிப்ளோமாக்களுக்குப் பொருந்தும்.',
            '60 நாட்களுக்குள் பதிவை இரத்து செய்ததற்கான அதிகாரப்பூர்வ எழுத்துமூலக் கடிதத்தை (cancellation letter) அந்த நிறுவனத்திடமிருந்து பெறுவது கட்டாயம்.',
            'புதிய Z-Score உடன் UGC-க்கு விண்ணப்பிக்கும்போது அந்தக் கடிதத்தின் பிரதியைச் சமர்ப்பிக்கவும்; மேலும் ugc.ac.lk-இல் சமீபத்திய விதிகளை உறுதிப்படுத்தவும்.',
          ],
        },
      },
      {
        heading: {
          en: 'Safe Backup Options While Preparing for Your 2nd Shy',
          si: '2nd Shy කරන ගමන් බය නැතුව කරන්න පුළුවන් කෝස් මොනවද?',
          ta: '2nd Shy தயாராகும் போது தேர்ந்தெடுக்கக்கூடிய பாதுகாப்பான மாற்று வழிகள்',
        },
        body: {
          en: 'Want to keep learning or have a safety net without risking your UGC eligibility? You do have completely safe pathways. Because UGC Section 1.7 targets free, full-time internal state placements, fee-levying and distance-learning programmes do not block your future State University admission.\n\nIf you are unsure whether a specific course is safe, never guess—always check the latest UGC Admissions Handbook at ugc.ac.lk before paying or signing registration documents.',
          si: '2nd Shy පාඩම් කරන ගමන් නිකන් ඉන්නේ නැතුව මොනවා හරි ඉගෙනගන්න ආසද? බය වෙන්න එපා, ඔයාගේ UGC කැම්පස් චාන්ස් එකට කිසිම හානියක් නොවෙන සම්පූර්ණයෙන්ම ආරක්ෂිත කෝස් ඕන තරම් තියෙනවා. UGC 1.7 නීතිය බලපාන්නේ රජයෙන් නොමිලේ දෙන පූර්ණ කාලීන අභ්‍යන්තර කෝස් වලට විතරයි. ඒ නිසා සල්ලි ගෙවලා කරන කෝස් සහ බාහිර උපාධි වලට මේ නීතිය අදාළ නෑ.\n\nහැබැයි මොනවා හරි කෝස් එකක් ගැන පොඩි හරි සැකයක් තියෙනවා නම් අනුමාන කරන්න යන්න එපා—සල්ලි ගෙවන්න හරි අත්සන් කරන්න හරි කලින් ugc.ac.lk එකේ අලුත්ම අත්පොත බලලා තහවුරු කරගන්න.',
          ta: 'உங்கள் UGC தகுதிக்கு எந்தப் பாதிப்பும் இன்றி தொடர்ந்து படிக்க அல்லது ஒரு பாதுகாப்பான மாற்று வழியை வைத்திருக்க விரும்புகிறீர்களா? உங்களுக்கு முற்றிலும் பாதுகாப்பான வழிகள் உள்ளன. UGC பிரிவு 1.7 இலவச முழுநேர உள்வாரி அரச இடங்களுக்கு மட்டுமே பொருந்தும் என்பதால், கட்டணப் பாடநெறிகள் மற்றும் தொலைநிலைக் கல்வி உங்கள் எதிர்கால பல்கலைக்கழக அனுமதியைத் தடுக்காது.\n\nஒரு குறிப்பிட்ட பாடநெறி பாதுகாப்பானதா என்பதில் சந்தேகம் இருந்தால் யூகிக்க வேண்டாம்—பதிவு செய்வதற்கு முன் ugc.ac.lk-இல் உள்ள சமீபத்திய UGC கையேட்டை எப்போதும் சரிபார்க்கவும்.',
        },
        bullets: {
          en: [
            'Open University of Sri Lanka (OUSL): Fee-levying open and distance degrees (like LLB, Engineering, or BSc) are completely safe.',
            'External Degrees (e.g., BIT at UCSC or External BA/BCom at State Universities): Studying as an external candidate does not disqualify you.',
            'Private Universities & Professional Qualifications (e.g., CIMA, AAT, CA, or private IT/Business diplomas): Zero impact on your UGC 2nd Shy eligibility.',
          ],
          si: [
            'විවෘත විශ්වවිද්‍යාලය (OUSL): සල්ලි ගෙවලා කරන LLB, Engineering, BSc වගේ උපාධි 100%ක් ආරක්ෂිතයි.',
            'බාහිර උපාධි (External Degrees): UCSC එකේ BIT එක හරි, රජයේ කැම්පස් වල බාහිර BA/BCom හරි කළාට කිසිම ප්‍රශ්නයක් නෑ.',
            'පෞද්ගලික කැම්පස් සහ වෘත්තීය කෝස් (CIMA, AAT, CA, පෞද්ගලික IT/Business ඩිප්ලෝමා): මේවා කළාට ඔයාගේ UGC 2nd Shy චාන්ස් එකට කිසිම බලපෑමක් නෑ.',
          ],
          ta: [
            'இலங்கை திறந்த பல்கலைக்கழகம் (OUSL): கட்டணம் செலுத்திப் படிக்கும் திறந்த மற்றும் தொலைநிலைப் பட்டங்கள் (LLB, பொறியியல், BSc போன்றவை) முற்றிலும் பாதுகாப்பானவை.',
            'வெளிவாரிப் பட்டங்கள் (External Degrees - எ.கா: UCSC-இன் BIT அல்லது அரச பல்கலைக்கழகங்களின் வெளிவாரி BA/BCom): வெளிவாரி மாணவராகப் படிப்பது தகுதியிழப்பை ஏற்படுத்தாது.',
            'தனியார் பல்கலைக்கழகங்கள் மற்றும் தொழிற்சார் தகைமைகள் (எ.கா: CIMA, AAT, CA அல்லது தனியார் IT/வணிக டிப்ளோமாக்கள்): உங்கள் UGC 2nd Shy தகுதியில் எந்தப் பாதிப்பும் இல்லை.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: "If I apply for a State University on my 1st Shy but don't register, can I apply again on my 2nd Shy?",
          si: '1st Shy එකෙන් කැම්පස් සිලෙක්ට් වෙලා රෙජිස්ටර් නොවී හිටියොත්, 2nd Shy එකෙන් ආයේ ඇප්ලයි කරන්න පුළුවන්ද?',
          ta: 'எனது 1st Shy-இல் அரச பல்கலைக்கழகத்திற்கு விண்ணப்பித்துத் தெரிவானாலும் பதிவு செய்யாவிட்டால், 2nd Shy-இல் மீண்டும் விண்ணப்பிக்கலாமா?',
        },
        a: {
          en: 'Yes. Under UGC 2nd shy rules Sri Lanka, simply applying or being selected does not disqualify you. You only lose eligibility if you complete official registration for the selected course.',
          si: 'ඔව්, කිසිම ප්‍රශ්නයක් නෑ. දෙවන වර A/L UGC නීති අනුව ඇප්ලයි කළාට හරි සිලෙක්ට් වුණාට හරි චාන්ස් එක නැති වෙන්නේ නෑ. ප්‍රශ්නේ වෙන්නේ නිල වශයෙන් රෙජිස්ටර් වුණොත් විතරයි.',
          ta: 'ஆம். இரண்டாம் தடவை UGC விதிகளின்படி, விண்ணப்பிப்பது அல்லது தெரிவு செய்யப்படுவது மட்டும் உங்களைத் தகுதியிழக்கச் செய்யாது. தெரிவான பாடநெறிக்கு அதிகாரப்பூர்வமாகப் பதிவு செய்தால் மட்டுமே தகுதியை இழப்பீர்கள்.',
        },
      },
      {
        q: {
          en: 'Does registering at NCoE (Vidyapeeta) disqualify me from State Universities on my 2nd Shy?',
          si: 'විද්‍යාපීඨයකට (NCoE) රෙජිස්ටර් වුණොත් 2nd Shy එකෙන් රජයේ කැම්පස් යන්න බැරි වෙනවද?',
          ta: 'தேசிய கல்வியியற் கல்லூரியில் (NCoE) பதிவு செய்தால் 2nd Shy-இல் அரச பல்கலைக்கழகத்திற்குச் செல்லும் வாய்ப்பு போய்விடுமா?',
        },
        a: {
          en: 'Yes. Under NCoE 2nd shy UGC rules (Section 1.7), once you register as an internal student at a National College of Education, you are no longer eligible for internal admission to a UGC State University.',
          si: 'ඔව්. UGC 1.7 වගන්තිය අනුව විද්‍යාපීඨයක (NCoE) අභ්‍යන්තර ශිෂ්‍යයෙක් විදිහට රෙජිස්ටර් වුණාට පස්සේ, ආයෙත් UGC රජයේ විශ්වවිද්‍යාලයකට ඇතුළත් වෙන්න බැරි වෙනවා.',
          ta: 'ஆம். UGC பிரிவு 1.7 (NCoE 2nd shy UGC) விதியின்படி, நீங்கள் தேசிய கல்வியியற் கல்லூரியில் உள்வாரி மாணவராகப் பதிவு செய்தவுடன், மீண்டும் UGC அரச பல்கலைக்கழக உள்வாரி அனுமதிக்குத் தகுதியற்றவராவீர்கள்.',
        },
      },
      {
        q: {
          en: 'How does the SLIATE 60 day rule work if I want to cancel my HND registration?',
          si: 'SLIATE HND එකෙන් අයින් වෙන්න ඕනේ නම් දින 60 නීතිය ක්‍රියාත්මක වෙන්නේ කොහොමද?',
          ta: 'எனது SLIATE HND பதிவை இரத்து செய்ய விரும்பினால், SLIATE 60 நாள் விதி எவ்வாறு செயல்படும்?',
        },
        a: {
          en: 'You must formally withdraw from your SLIATE HND course within 60 days from the final registration date given for that intake, and keep the official cancellation letter from SLIATE to submit with your future UGC application.',
          si: 'ඒ කෝස් එකට රෙජිස්ටර් වෙන්න දීපු අන්තිම දවසේ ඉඳන් දවස් 60ක් ඇතුළත නිල වශයෙන් අයින් වෙන්න ඕනේ. අනිවාර්යයෙන්ම SLIATE එකෙන් දෙන නිල අවලංගු කිරීමේ ලියුම (cancellation letter) පරිස්සමට තියාගෙන ඊළඟ UGC ඇප්ලිකේෂන් එකට දෙන්න.',
          ta: 'அந்தப் பாடநெறிக்குப் பதிவு செய்ய வழங்கப்பட்ட இறுதித் திகதியிலிருந்து 60 நாட்களுக்குள் உங்கள் SLIATE HND பதிவை அதிகாரப்பூர்வமாக இரத்து செய்ய வேண்டும். எதிர்கால UGC விண்ணப்பத்துடன் சமர்ப்பிக்க SLIATE வழங்கும் அதிகாரப்பூர்வ இரத்து செய்தல் கடிதத்தைப் பாதுகாப்பாக வைத்திருக்க வேண்டும்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Check Your Safe 2nd-Shy & UGC Options →',
        si: 'ඔයාට ආරක්ෂිත 2nd-Shy සහ UGC විකල්ප බලන්න →',
        ta: 'உங்கள் பாதுகாப்பான 2nd-Shy & UGC வாய்ப்புகளைப் பார்க்கவும் →',
      },
      href: '/finder',
    },
    usefulLinks: [
      {
        label: {
          en: 'Official UGC Handbook & Notices (ugc.ac.lk)',
          si: 'නිල UGC අත්පොත සහ නිවේදන (ugc.ac.lk)',
          ta: 'அதிகாரப்பூர்வ UGC கையேடு (ugc.ac.lk)',
        },
        href: 'https://www.ugc.ac.lk',
        external: true,
      },
      {
        label: {
          en: '9-Step Visual UGC Application Guide',
          si: 'පියවර 9 UGC මාර්ගෝපදේශය',
          ta: '9-படி காட்சி UGC வழிகாட்டி',
        },
        href: '/how-to',
      },
    ],
  },
  {
    slug: 'ugc-40-55-5-quota-explained',
    image: '/blog/quota-40-55-5.jpg',
    imageAlt: {
      en: 'Editorial illustration of a Sri Lanka map with district nodes balanced beside a graduation cap and a three-part 40/55/5 UGC quota pie chart',
      si: 'ශ්‍රී ලංකා සිතියම, දිස්ත්‍රික් ලක්ෂ්‍ය සහ UGC 40/55/5 කෝටා බෙදීම නිරූපණය කරන චිත්‍ර සටහන',
      ta: 'இலங்கை வரைபடம், மாவட்டப் புள்ளிகள் மற்றும் UGC 40/55/5 ஒதுக்கீட்டுப் பிரிவைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'Z-Score & Quotas',
    keywords: [
      'UGC 40 55 5 quota Sri Lanka',
      'EDD districts Sri Lanka',
      'Z score district quota',
      'Z-Score දිස්ත්‍රික් කෝටාව',
      'மாவட்ட ஒதுக்கீடு Z-Score',
    ],
    title: {
      en: 'UGC 40 55 5 Quota Sri Lanka: Z-Score District Cutoffs Guide',
      si: 'UGC 40/55/5 සහ Z-Score දිස්ත්‍රික් කෝටාව: කඩඉම් ලකුණු වෙනස් වෙන්නේ ඇයි?',
      ta: 'UGC 40/55/5 & மாவட்ட ஒதுக்கீடு Z-Score: வெட்டுப்புள்ளி வேறுபாடு ஏன்?',
    },
    excerpt: {
      en: 'Understand the UGC 40 55 5 quota Sri Lanka system. Learn how All-Island Merit, Z score district quota, and the 16 EDD districts Sri Lanka shape cutoffs.',
      si: 'UGC 40% කුසලතා, 55% Z-Score දිස්ත්‍රික් කෝටාව සහ 5% EDD දිස්ත්‍රික්ක 16 වැඩ කරන හැටි සරලව දැනගන්න. දිස්ත්‍රික්කයෙන් දිස්ත්‍රික්කයට කඩඉම් වෙනස් වෙන්නේ ඇයි?',
      ta: 'UGC 40% திறமை, 55% மாவட்ட ஒதுக்கீடு Z-Score மற்றும் 16 EDD மாவட்டங்களுக்கான 5% ஒதுக்கீடு எவ்வாறு செயல்படுகிறது? வெட்டுப்புள்ளி வேறுபாட்டை அறிக.',
    },
    sections: [
      {
        heading: {
          en: 'How the UGC 40% Merit, 55% District & 5% EDD Quota Works',
          si: 'මොකක්ද මේ UGC 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටාව?',
          ta: 'UGC 40% திறமை, 55% மாவட்ட மற்றும் 5% EDD ஒதுக்கீடு எவ்வாறு செயல்படுகிறது?',
        },
        body: {
          en: 'Every year after GCE A/L results are released, students and parents ask the same question: why does a student in one district enter Medicine or Engineering with a lower Z-Score than a student in Colombo? The answer lies in Section 1.1 of the official UGC Admissions Handbook (2025/2026), which establishes the UGC 40 55 5 quota Sri Lanka policy.\n\nInstead of selecting all students purely from a single national list, the UGC divides available seats for most degree programmes (including Medicine, Engineering, Science, Commerce, and Technology) into three tiers: 40% All-Island Merit, 55% District Quota, and 5% reserved for Educationally Disadvantaged Districts (EDD). This balances academic excellence with fair regional access across Sri Lanka.',
          si: "හැම අවුරුද්දකම A/L රිසල්ට් ආවට පස්සේ ළමයි වගේම දෙමාපියොත් අහන පොදු ප්‍රශ්නයක් තියෙනවා: 'කොළඹ ළමයෙක්ට වඩා අඩු Z-Score එකකින් වෙන දිස්ත්‍රික්කයක ළමයෙක් Medicine, Engineering යන්නේ කොහොමද?' ඒකට උත්තරේ තියෙන්නේ UGC අත්පොතේ (2025/2026) 1.1 වගන්තියේ තියෙන 40/55/5 කෝටා ක්‍රමය ඇතුළෙයි.\n\nසරලවම කිව්වොත්, Medicine, Engineering, Science, Commerce සහ Technology වගේ ගොඩක් උපාධි වලට ළමයි ගනිද්දී, UGC එක මුළු ආසන ගාණ කොටස් තුනකට බෙදනවා: 40%ක් All-Island Merit (ලංකාවෙන්ම වැඩිම ලකුණු ගත් අයට), 55%ක් Z-Score දිස්ත්‍රික් කෝටාව (District Quota), සහ 5%ක් අධ්‍යාපන පහසුකම් අඩු දිස්ත්‍රික්ක (EDD) වලට. මේකෙන් දක්ෂම අයට වගේම දුෂ්කර පළාත්වල ළමයින්ටත් කැම්පස් යන්න සාධාරණ චාන්ස් එකක් ලැබෙනවා.",
          ta: 'ஒவ்வொரு ஆண்டும் உயர்தரப் பரீட்சை பெறுபேறுகள் வெளியானதும் மாணவர்களும் பெற்றோர்களும் கேட்கும் பொதுவான கேள்வி: கொழும்பு மாணவரை விடக் குறைந்த Z-Score எடுத்த வேறொரு மாவட்ட மாணவர் மருத்துவம் அல்லது பொறியியல் பீடத்திற்குத் தெரிவாவது எப்படி? இதற்கான பதில் அதிகாரப்பூர்வ UGC பல்கலைக்கழக அனுமதி கையேட்டின் (2025/2026) பிரிவு 1.1-இல் உள்ள 40/55/5 ஒதுக்கீட்டுக் கொள்கையில் உள்ளது.\n\nமருத்துவம், பொறியியல், விஞ்ஞானம், வர்த்தகம் மற்றும் தொழில்நுட்பம் போன்ற பெரும்பாலான பட்டப்படிப்புகளுக்கு மாணவர்களைத் தெரிவு செய்யும்போது, UGC மொத்த ஆசனங்களை மூன்று பிரிவுகளாகப் பிரிக்கிறது: 40% அகில இலங்கை திறமை (All-Island Merit), 55% மாவட்ட ஒதுக்கீடு (District Quota) மற்றும் 5% கல்வி ரீதியாகப் பின்தங்கிய மாவட்டங்களுக்கான (EDD) ஒதுக்கீடு. இது திறமையையும் பிராந்திய சமத்துவத்தையும் சமநிலைப்படுத்துகிறது.',
        },
        bullets: {
          en: [
            '40% All-Island Merit: Filled first by the highest Z-Scores nationwide, regardless of which district the student comes from.',
            "55% District Quota: Distributed across all 25 administrative districts strictly in proportion to each district's total population.",
            '5% EDD Quota: Reserved exclusively for the 16 Educationally Disadvantaged Districts, distributed among them by population ratio.',
          ],
          si: [
            '40% All-Island Merit: මොන දිස්ත්‍රික්කයේ හිටියත් කමක් නෑ, ලංකාවෙන්ම වැඩිම Z-Score ගත්ත අයගෙන් මේ ආසන ටික මුලින්ම පුරවනවා.',
            '55% Z-Score දිස්ත්‍රික් කෝටාව (District Quota): ලංකාවේ දිස්ත්‍රික්ක 25 අතරේ ඒ ඒ දිස්ත්‍රික්කයේ මුළු ජනගහනයේ අනුපාතයට මේ ආසන බෙදලා දෙනවා.',
            '5% EDD කෝටාව: අධ්‍යාපන පහසුකම් අඩු දිස්ත්‍රික්ක 16ට විතරක් වෙන් කරලා, ඒ දිස්ත්‍රික්ක අතරේ ජනගහන අනුපාතයට බෙදනවා.',
          ],
          ta: [
            '40% அகில இலங்கை திறமை (All-Island Merit): மாவட்டம் பார்க்காமல் நாடளாவிய ரீதியில் அதிக Z-Score பெற்ற மாணவர்களால் முதலில் நிரப்பப்படும்.',
            '55% மாவட்ட ஒதுக்கீடு Z-Score (District Quota): நாட்டின் 25 மாவட்டங்களுக்கும் அவற்றின் மொத்த சனத்தொகை விகிதத்திற்கு ஏற்பப் பகிர்ந்தளிக்கப்படும்.',
            '5% EDD ஒதுக்கீடு: கல்வி ரீதியாகப் பின்தங்கிய 16 மாவட்டங்களுக்கு மட்டும் ஒதுக்கப்பட்டு, அவற்றின் சனத்தொகை விகிதப்படி பகிரப்படும்.',
          ],
        },
      },
      {
        heading: {
          en: "Why Z-Score Cutoffs Vary Across Sri Lanka's 25 Districts",
          si: 'දිස්ත්‍රික්ක 25 අතරේ Z-Score කඩඉම් ලකුණු මෙච්චර වෙනස් වෙන්නේ ඇයි?',
          ta: 'இலங்கையின் 25 மாவட்டங்களுக்கு இடையே Z-Score வெட்டுப்புள்ளிகள் ஏன் வேறுபடுகின்றன?',
        },
        body: {
          en: "The UGC does not pre-set a fixed Z-Score cutoff for any district before selections begin. Instead, the cutoff is simply the Z-Score of the very last student who fills a district's allocated seats for a given course. Because the Z score district quota is tied to total district population rather than the number of A/L candidates sitting in a specific stream, competition levels vary widely.\n\nIn districts with large numbers of high-performing science or commerce students—such as Colombo, Gampaha, Kandy, Matara, or Galle—far more students compete for that district's 55% share after the 40% Merit seats are filled. That naturally pushes the district cutoff higher, whereas districts with fewer high-scoring applicants in that stream see lower cutoffs.",
          si: 'ගොඩක් අය හිතන්නේ UGC එක කලින්ම හැම දිස්ත්‍රික්කයකටම කඩඉම් ලකුණක් (cutoff) තීරණය කරනවා කියලා. ඇත්තටම එහෙම නෑ! කඩඉම් ලකුණ කියන්නේ ඒ දිස්ත්‍රික්කයට හම්බවෙන අන්තිම ආසනයට සිලෙක්ට් වෙන ළමයාගේ Z-Score එකයි. Z-Score දිස්ත්‍රික් කෝටාව බෙදන්නේ A/L ලියන ළමයි ගාණ අනුව නෙවෙයි, දිස්ත්‍රික්කයේ මුළු ජනගහනය අනුවයි.\n\nකොළඹ, ගම්පහ, මහනුවර, මාතර, ගාල්ල වගේ දිස්ත්‍රික්කවල විද්‍යා සහ වාණිජ අංශවලින් හොඳට ලකුණු ගන්න ළමයි හරිම වැඩියි. ඉතින් 40% Merit ආසන පිරුණාට පස්සේ, ඉතුරු 55% දිස්ත්‍රික් ආසන ටිකට ලොකු තරගයක් ඇති වෙනවා. ඒ නිසා තමයි ඒ දිස්ත්‍රික්කවල කඩඉම් ලකුණු ඉහළ යන්නේ.',
          ta: 'தெரிவுகள் ஆரம்பிக்கும் முன் எந்தவொரு மாவட்டத்திற்கும் UGC முன்கூட்டியே நிலையான Z-Score வெட்டுப்புள்ளியை நிர்ணயிப்பதில்லை. ஒரு குறிப்பிட்ட பாடநெறிக்கு அந்த மாவட்டத்திற்கு ஒதுக்கப்பட்ட கடைசி ஆசனத்தைப் பெறும் மாணவரின் Z-Score மதிப்பே வெட்டுப்புள்ளியாக மாறுகிறது. மாவட்ட ஒதுக்கீடு Z-Score என்பது பரீட்சை எழுதும் மாணவர்களின் எண்ணிக்கையில் அல்லாமல், மாவட்டத்தின் மொத்த சனத்தொகையை அடிப்படையாகக் கொண்டிருப்பதால் போட்டித்தன்மை மாறுபடுகிறது.\n\nகொழும்பு, கம்பஹா, கண்டி, மாத்தறை அல்லது காலி போன்ற மாவட்டங்களில் விஞ்ஞானம் மற்றும் வர்த்தகப் பிரிவுகளில் அதிக புள்ளிகள் பெறும் மாணவர்கள் அதிகம் உள்ளனர். 40% திறமை ஆசனங்கள் நிரம்பிய பின், மீதமுள்ள 55% மாவட்ட ஆசனங்களுக்குக் கடும் போட்டி நிலவுவதால் அங்கு வெட்டுப்புள்ளிகள் இயல்பாகவே உயர்கின்றன.',
        },
        bullets: {
          en: [
            "Merit seats are filled first: if your district's top scorers enter via the 40% All-Island Merit list, they do NOT use up your district's 55% quota.",
            'Cutoffs shift every year depending on exam difficulty, total applicants in your stream, and how many students apply for each Uni-Code.',
            'Always check the official UGC Handbook at ugc.ac.lk for exact rules on how your eligible district is determined.',
          ],
          si: [
            'මුලින්ම පුරවන්නේ 40% Merit ආසන: ඔයාගේ දිස්ත්‍රික්කයේ ටොප් රෑන්ක් ගත්ත අය Merit එකෙන් ගියාම, එයාලා දිස්ත්‍රික් කෝටාවෙන් ආසන අඩු කරන්නේ නෑ.',
            'පේපර් එකේ අමාරුකම සහ ඇප්ලයි කරන ළමයි ගාණ අනුව හැම අවුරුද්දකම කඩඉම් ලකුණු පොඩ්ඩක් එහා මෙහා වෙනවා.',
            'ඔයා අයිති වෙන දිස්ත්‍රික්කය තීරණය වෙන හරියටම නීති ugc.ac.lk එකේ නිල අත්පොතෙන් බලලා තහවුරු කරගන්න.',
          ],
          ta: [
            'திறமை ஆசனங்கள் முதலில் நிரப்பப்படும்: உங்கள் மாவட்டத்தின் முன்னணி மாணவர்கள் 40% அகில இலங்கை திறமையில் தெரிவானால், அவர்கள் உங்கள் 55% மாவட்ட ஒதுக்கீட்டைப் பயன்படுத்த மாட்டார்கள்.',
            'பரீட்சையின் கடினத்தன்மை மற்றும் விண்ணப்பதாரர்களின் எண்ணிக்கையைப் பொறுத்து ஒவ்வொரு ஆண்டும் வெட்டுப்புள்ளிகள் மாறும்.',
            'உங்கள் தகுதியான மாவட்டம் எவ்வாறு தீர்மானிக்கப்படுகிறது என்பதை ugc.ac.lk-இல் உள்ள அதிகாரப்பூர்வ கையேட்டில் எப்போதும் சரிபார்க்கவும்.',
          ],
        },
      },
      {
        heading: {
          en: 'The 16 Educationally Disadvantaged Districts (EDD) in Sri Lanka',
          si: 'අධ්‍යාපන පහසුකම් අඩු (EDD) දිස්ත්‍රික්ක 16 මොනවද?',
          ta: 'இலங்கையின் கல்வி ரீதியாகப் பின்தங்கிய 16 மாவட்டங்கள் (EDD)',
        },
        body: {
          en: "To support students studying in areas with fewer school laboratory facilities, specialist teachers, and academic resources, Section 1.1 of the UGC Admissions Handbook reserves an additional 5% seat pool exclusively for 16 designated EDD districts Sri Lanka.\n\nIf you sit for the A/L exam from one of these 16 districts, you actually have three consecutive chances to be selected for a 40/55/5 course: first under the 40% All-Island Merit pool, second under your district's 55% share, and third under your district's portion of the 5% EDD pool.",
          si: 'ඉස්කෝලවල ලැබ් පහසුකම්, ගුරුවරුන් සහ අධ්‍යාපන සම්පත් සාපේක්ෂව අඩු පළාත්වල ළමයින්ට උදව්වක් විදිහට තමයි UGC 1.1 වගන්තියෙන් අමතර 5%ක කෝටාවක් EDD දිස්ත්‍රික්ක 16කට වෙන් කරලා තියෙන්නේ.\n\nඔයා මේ දිස්ත්‍රික්ක 16න් එකකින් A/L ලිව්වා නම්, 40/55/5 කෝස් එකකට සිලෙක්ට් වෙන්න ඔයාට අවස්ථා තුනක්ම තියෙනවා: පළවෙනි එක 40% Merit එකෙන්, දෙවෙනි එක 55% දිස්ත්‍රික් කෝටාවෙන්, තුන්වෙනි එක 5% EDD කෝටාවෙන්!',
          ta: 'பாடசாலை ஆய்வக வசதிகள், சிறப்பு ஆசிரியர்கள் மற்றும் கல்வி வளங்கள் குறைவாக உள்ள பகுதிகளில் படிக்கும் மாணவர்களுக்கு உதவுவதற்காக, UGC கையேட்டின் பிரிவு 1.1-இன் கீழ் 16 EDD மாவட்டங்களுக்கு (EDD districts Sri Lanka) மேலதிகமாக 5% ஆசனங்கள் ஒதுக்கப்பட்டுள்ளன.\n\nநீங்கள் இந்த 16 மாவட்டங்களில் ஒன்றிலிருந்து உயர்தரப் பரீட்சை எழுதினால், 40/55/5 பாடநெறிக்குத் தெரிவாக உங்களுக்கு மூன்று வாய்ப்புகள் கிடைக்கும்: முதலில் 40% அகில இலங்கை திறமை, இரண்டாவதாக உங்கள் மாவட்டத்தின் 55% ஒதுக்கீடு, மூன்றாவதாக 5% EDD ஒதுக்கீடு.',
        },
        bullets: {
          en: [
            'Northern & Eastern EDD Districts (8): Jaffna, Kilinochchi, Mannar, Mullaitivu, Vavuniya, Trincomalee, Batticaloa, and Ampara.',
            'Central, Southern, Uva, Sabaragamuwa & North-Central/Western EDD Districts (8): Nuwara Eliya, Hambantota, Puttalam, Anuradhapura, Polonnaruwa, Badulla, Monaragala, and Ratnapura.',
            'Non-EDD Districts (9): Colombo, Gampaha, Kalutara, Kandy, Matale, Galle, Matara, Kurunegala, and Kegalle compete under the 40% Merit and 55% District quotas only.',
          ],
          si: [
            'උතුරු සහ නැගෙනහිර EDD දිස්ත්‍රික්ක (8): යාපනය, කිලිනොච්චිය, මන්නාරම, මුලතිව්, වවුනියාව, ත්‍රිකුණාමලය, මඩකලපුව සහ අම්පාර.',
            'අනිත් EDD දිස්ත්‍රික්ක (8): නුවරඑළිය, හම්බන්තොට, පුත්තලම, අනුරාධපුරය, පොළොන්නරුව, බදුල්ල, මොණරාගල සහ රත්නපුරය.',
            'EDD නොවන දිස්ත්‍රික්ක (9): කොළඹ, ගම්පහ, කළුතර, මහනුවර, මාතලේ, ගාල්ල, මාතර, කුරුණෑගල සහ කෑගල්ල තරග කරන්නේ 40% Merit සහ 55% දිස්ත්‍රික් කෝටාවට විතරයි.',
          ],
          ta: [
            'வடக்கு மற்றும் கிழக்கு EDD மாவட்டங்கள் (8): யாழ்ப்பாணம், கிளிநொச்சி, மன்னார், முல்லைத்தீவு, வவுனியா, திருகோணமலை, மட்டக்களப்பு மற்றும் அம்பாறை.',
            'ஏனைய EDD மாவட்டங்கள் (8): நுவரெலியா, ஹம்பாந்தோட்டை, புத்தளம், அனுராதபுரம், பொலன்னறுவை, பதுளை, மொனராகலை மற்றும் இரத்தினபுரி.',
            'EDD அல்லாத மாவட்டங்கள் (9): கொழும்பு, கம்பஹா, களுத்துறை, கண்டி, மாத்தளை, காலி, மாத்தறை, குருநாகல் மற்றும் கேகாலை ஆகியவை 40% திறமை மற்றும் 55% மாவட்ட ஒதுக்கீட்டின் கீழ் மட்டுமே போட்டியிடும்.',
          ],
        },
      },
      {
        heading: {
          en: 'The Key Exception: 100% All-Island Merit Courses (Arts & Special Degrees)',
          si: 'වැදගත් වෙනසක්: දිස්ත්‍රික් කෝටාව නැති 100% Merit පාඨමාලා (Arts සහ විශේෂ උපාධි)',
          ta: 'முக்கிய விதிவிலக்கு: 100% அகில இலங்கை திறமைப் பாடநெறிகள் (கலை & சிறப்புப் பட்டங்கள்)',
        },
        body: {
          en: 'A common misconception is that the 40/55/5 formula applies to every single UGC degree programme. Under Section 1.1 of the UGC Admissions Handbook, standard Arts courses are selected strictly on 100% All-Island Merit—meaning there is NO district quota and NO EDD quota for standard Arts admissions.\n\nIn addition, certain specialized degree programmes (including several degrees that require an Aptitude Test or have small national intakes) also select students on 100% All-Island Merit. Before finalizing your Uni-Code preference list, always verify the selection basis of each course in the official handbook on ugc.ac.lk.',
          si: 'ගොඩක් අය හිතාගෙන ඉන්නේ හැම කැම්පස් කෝස් එකටම 40/55/5 කෝටාව තියෙනවා කියලා. හැබැයි එහෙම නෑ! UGC අත්පොතේ 1.1 වගන්තිය අනුව, සාමාන්‍ය කලා (Arts) උපාධි වලට ළමයි ගන්නේ 100% All-Island Merit එකෙන් විතරයි. ඒ කියන්නේ සාමාන්‍ය Arts කෝස් වලට දිස්ත්‍රික් කෝටාවක්වත්, EDD කෝටාවක්වත් නෑ.\n\nඒ වගේම Aptitude Test තියෙන සහ ආසන ගාණ අඩු සමහර විශේෂ උපාධි වලටත් ගන්නේ 100% All-Island Merit එකෙන්. ඔයාගේ Uni-Code ලැයිස්තුව හදන්න කලින් ugc.ac.lk අත්පොතෙන් ඒ ඒ කෝස් එක තෝරන විදිහ බලලා ඉන්න.',
          ta: '40/55/5 ஒதுக்கீட்டு முறை அனைத்து UGC பட்டப்படிப்புகளுக்கும் பொருந்தும் என்ற தவறான புரிதல் பலரிடம் உள்ளது. ஆனால் UGC கையேட்டின் பிரிவு 1.1-இன் கீழ், சாதாரண கலைப் (Arts) பட்டப்படிப்புகளுக்கு மாணவர்கள் 100% அகில இலங்கை திறமை (All-Island Merit) அடிப்படையில் மட்டுமே தெரிவு செய்யப்படுகிறார்கள்—அதாவது அவற்றுக்கு மாவட்ட ஒதுக்கீடோ அல்லது EDD ஒதுக்கீடோ கிடையாது.\n\nமேலும், உளச்சார்புப் பரீட்சை (Aptitude Test) தேவைப்படும் அல்லது குறைந்த ஆசனங்களைக் கொண்ட சில சிறப்புப் பட்டப்படிப்புகளும் 100% அகில இலங்கை திறமை அடிப்படையில் தெரிவு செய்யப்படுகின்றன. உங்கள் Uni-Code பட்டியலை இறுதி செய்வதற்கு முன் ugc.ac.lk-இல் ஒவ்வொரு பாடநெறியின் தெரிவு முறையையும் உறுதிப்படுத்தவும்.',
        },
        bullets: {
          en: [
            'Standard Arts Courses: 100% All-Island Merit — the minimum Z-Score cutoff is identical across all 25 districts.',
            'Special & Aptitude-Test Courses: Check the UGC Handbook to see whether a degree uses 100% Merit or the 40/55/5 quota.',
            'Strategic Tip: If you are from a high-cutoff district, also look at 100% All-Island Merit courses where your Z-Score competes on a level national playing field.',
          ],
          si: [
            'සාමාන්‍ය කලා (Arts) කෝස්: 100% All-Island Merit — දිස්ත්‍රික්ක 25ටම එකම Z-Score කඩඉම් ලකුණයි තියෙන්නේ.',
            'විශේෂ සහ Aptitude Test කෝස්: ඒක 100% Merit ද, නැත්නම් 40/55/5 ද කියලා UGC අත්පොතෙන් බලන්න.',
            'පොඩි ටිප් එකක්: ඔයා ඉන්නේ කඩඉම් ලකුණු ගොඩක් වැඩි දිස්ත්‍රික්කයක නම්, 100% All-Island Merit තියෙන කෝස් ගැනත් අවධානය දෙන්න—එතන හැමෝටම එකම තරගයක් තියෙන්නේ.',
          ],
          ta: [
            'சாதாரண கலைப் (Arts) பாடநெறிகள்: 100% அகில இலங்கை திறமை — 25 மாவட்டங்களுக்கும் குறைந்தபட்ச Z-Score வெட்டுப்புள்ளி ஒரே மாதிரியாக இருக்கும்.',
            'சிறப்பு & உளச்சார்புப் பரீட்சை பாடநெறிகள்: அவை 100% திறமையா அல்லது 40/55/5 ஒதுக்கீடா என்பதை UGC கையேட்டில் சரிபார்க்கவும்.',
            'தந்திரோபாய குறிப்பு: நீங்கள் அதிக வெட்டுப்புள்ளி கொண்ட மாவட்ட மாணவராக இருந்தால், 100% அகில இலங்கை திறமைப் பாடநெறிகளிலும் கவனம் செலுத்துங்கள்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'If a top student from an EDD district gets selected under 40% Merit, do they take up a District Quota seat?',
          si: 'EDD දිස්ත්‍රික්කයක ටොප් රෑන්ක් ගත්ත ළමයෙක් 40% Merit එකෙන් ගියොත්, දිස්ත්‍රික් කෝටාවෙන් ආසනයක් අඩු වෙනවද?',
          ta: 'EDD மாவட்டத்தைச் சேர்ந்த முன்னணி மாணவர் 40% திறமையில் தெரிவானால், அது மாவட்ட ஒதுக்கீட்டு ஆசனத்தைக் குறைக்குமா?',
        },
        a: {
          en: 'No. Under the UGC 40 55 5 quota Sri Lanka rules, the 40% All-Island Merit seats are filled first. Any student selected on Merit leaves the full 55% District Quota and 5% EDD Quota open for the next highest-scoring students in their district.',
          si: 'නෑ! 40% All-Island Merit ආසන තමයි මුලින්ම පුරවන්නේ. ඒ නිසා Merit එකෙන් යන ළමයි දිස්ත්‍රික් කෝටාවෙන්වත්, EDD කෝටාවෙන්වත් ආසන අඩු කරන්නේ නෑ. ඒ ආසන ටික දිස්ත්‍රික්කයේ ඊළඟට වැඩිම Z-Score ගත්ත ළමයින්ට ඉතුරු වෙනවා.',
          ta: 'இல்லை. UGC 40/55/5 விதியின்படி, 40% அகில இலங்கை திறமை ஆசனங்கள் முதலில் நிரப்பப்படும். திறமையில் தெரிவாகும் மாணவர்கள் மாவட்ட மற்றும் EDD ஒதுக்கீட்டைப் பயன்படுத்தாததால், அந்த ஆசனங்கள் மாவட்டத்தின் அடுத்த மாணவர்களுக்குக் கிடைக்கும்.',
        },
      },
      {
        q: {
          en: 'Do Arts stream students get the 55% Z score district quota or 5% EDD quota?',
          si: 'Arts කරන ළමයින්ට 55% Z-Score දිස්ත්‍රික් කෝටාව හරි 5% EDD කෝටාව හරි හම්බවෙනවද?',
          ta: 'கலைப் பிரிவு (Arts) மாணவர்களுக்கு 55% மாவட்ட ஒதுக்கீடு Z-Score அல்லது 5% EDD ஒதுக்கீடு கிடைக்குமா?',
        },
        a: {
          en: 'No. Standard Arts courses are selected on 100% All-Island Merit with no district or EDD quota. However, certain specialized courses open to Arts students may have specific rules—always confirm in the UGC Handbook on ugc.ac.lk.',
          si: 'නෑ. සාමාන්‍ය Arts කෝස් වලට දිස්ත්‍රික් කෝටාවක් හරි EDD කෝටාවක් හරි නෑ; ඒවා ගන්නේ 100% All-Island Merit එකෙන් විතරයි. හැබැයි Arts අයට ඇප්ලයි කරන්න පුළුවන් සමහර විශේෂ කෝස් වලට වෙනස් නීති තියෙන්න පුළුවන් නිසා ugc.ac.lk අත්පොත බලලා ඉන්න.',
          ta: 'இல்லை. சாதாரண கலைப் (Arts) பாடநெறிகள் 100% அகில இலங்கை திறமை அடிப்படையில் மட்டுமே தெரிவு செய்யப்படுகின்றன; இவற்றுக்கு மாவட்ட அல்லது EDD ஒதுக்கீடு இல்லை. சிறப்புப் பாடநெறிகளுக்கு ugc.ac.lk கையேட்டைச் சரிபார்க்கவும்.',
        },
      },
      {
        q: {
          en: 'How does the UGC decide which district I belong to for the Z-Score district quota?',
          si: 'Z-Score දිස්ත්‍රික් කෝටාවට මාව අයිති වෙන දිස්ත්‍රික්කය UGC එකෙන් තීරණය කරන්නේ කොහොමද?',
          ta: 'மாவட்ட ஒதுக்கீடு Z-Score-க்கு நான் எந்த மாவட்டத்தைச் சேர்ந்தவன் என்பதை UGC எவ்வாறு தீர்மானிக்கிறது?',
        },
        a: {
          en: 'For school candidates, your district is determined by the district of the school where you studied for the longest period during the 3 years prior to sitting the A/L exam (not simply where you live). Private candidates are generally assigned based on permanent residence—verify the exact criteria in Section 1.1 on ugc.ac.lk.',
          si: 'පාසල් අයදුම්කරුවෙක් නම් ඔයා පදිංචි දිස්ත්‍රික්කය නෙවෙයි බලන්නේ; A/L ලියන්න කලින් අවුරුදු 3 ඇතුළත ඔයා වැඩිම කාලයක් ඉගෙනගත්ත ඉස්කෝලේ තියෙන දිස්ත්‍රික්කයයි. ප්‍රයිවට් අයදුම්කරුවන්ට සාමාන්‍යයෙන් ස්ථිර පදිංචිය බලනවා—හරියටම විස්තර ugc.ac.lk එකේ 1.1 වගන්තියෙන් චෙක් කරන්න.',
          ta: 'பாடசாலை விண்ணப்பதாரர்களுக்கு, வசிப்பிடத்தை அல்லாமல் உயர்தரப் பரீட்சைக்கு முந்தைய 3 ஆண்டுகளில் அதிக காலம் படித்த பாடசாலை அமைந்துள்ள மாவட்டமே கணக்கில் எடுக்கப்படும். தனிப்பட்ட விண்ணப்பதாரர்களுக்கு பொதுவாக நிரந்தர வசிப்பிட மாவட்டம் கருதப்படும்—சரியான விதிகளை ugc.ac.lk பிரிவு 1.1-இல் சரிபார்க்கவும்.',
        },
      },
    ],
    cta: {
      label: {
        en: "See Your District's 40/55/5 Seat Split →",
        si: 'ඔයාගේ දිස්ත්‍රික්කයේ 40/55/5 ආසන බෙදෙන හැටි බලන්න →',
        ta: 'உங்கள் மாவட்டத்தின் 40/55/5 ஆசனப் பகிர்வைப் பார்க்கவும் →',
      },
      href: '/finder',
    },
    usefulLinks: [
      {
        label: {
          en: 'Browse All UGC Degrees & 2025 Cutoffs',
          si: 'සියලුම UGC උපාධි සහ 2025 කඩඉම් බලන්න',
          ta: 'அனைத்து UGC பட்டங்கள் & 2025 வெட்டுப்புள்ளிகள்',
        },
        href: '/degrees',
      },
      {
        label: {
          en: 'Explore All Sri Lankan State Universities',
          si: 'ශ්‍රී ලංකාවේ සියලුම රාජ්‍ය විශ්වවිද්‍යාල',
          ta: 'இலங்கையின் அனைத்து அரச பல்கலைக்கழகங்கள்',
        },
        href: '/universities',
      },
    ],
  },
  {
    slug: 'mixed-al-subjects-common-stream-guide',
    image: '/blog/mixed-subjects-ict.jpg',
    imageAlt: {
      en: 'Editorial illustration of three glowing prisms for Maths, Physics, and ICT merging into a bridge toward a modern computing university dome',
      si: 'ගණිතය, භෞතික විද්‍යාව සහ ICT විෂයයන් එක්වී පරිගණක හා තාක්ෂණ උපාධි වෙත යන මග නිරූපණය කරන චිත්‍ර සටහන',
      ta: 'கணிதம், பௌதிகவியல் மற்றும் ICT பாடங்கள் இணைந்து கணினி மற்றும் தொழில்நுட்பப் பட்டங்களுக்குச் செல்லும் பாலத்தைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'Z-Score & Quotas',
    keywords: [
      'Maths Physics ICT degrees Sri Lanka',
      'UGC Common stream degrees',
      'A/L ICT university courses',
      'ගණිතය භෞතික විද්‍යාව ICT උපාධි',
      'கணிதம் பௌதிகவியல் ICT பட்டங்கள்',
    ],
    title: {
      en: 'Maths Physics ICT Degrees Sri Lanka: UGC Common Stream Guide',
      si: 'ගණිතය භෞතික විද්‍යාව ICT උපාධි: UGC Common Stream මාර්ගෝපදේශය',
      ta: 'கணிதம் பௌதிகவியல் ICT பட்டங்கள்: UGC Common Stream வழிகாட்டி',
    },
    excerpt: {
      en: 'Explore Maths Physics ICT degrees Sri Lanka and UGC Common stream degrees. Discover top A/L ICT university courses like Computer Science, IT, AI & QS.',
      si: 'ගණිතය, භෞතික විද්‍යාව සහ ICT කළාද? ඔබට හිමි UGC Common stream උපාධි, Computer Science, IT, Data Science සහ Z-Score කඩඉම් ලකුණු ගැන දැනගන්න.',
      ta: 'கணிதம், பௌதிகவியல் மற்றும் ICT படித்தீர்களா? உங்களுக்குக் கிடைக்கும் UGC Common stream பட்டங்கள், Computer Science, IT, AI & Z-Score விதிகளை அறிக.',
    },
    sections: [
      {
        heading: {
          en: '1. What Is the UGC Common Stream (and Mixed A/L Combinations)?',
          si: '1. මොකක්ද මේ UGC Common Stream (මිශ්‍ර විෂය සංයෝජන) කියන්නේ?',
          ta: '1. UGC Common Stream (கலப்புப் பாடச் சேர்க்கை) என்றால் என்ன?',
        },
        body: {
          en: "In Sri Lanka, many students today choose smart, modern A/L subject combinations—like replacing Chemistry with ICT (Combined Maths + Physics + ICT) or taking cross-stream commerce/arts combos such as Accounting + Economics + ICT. When your results arrive, you'll notice your stream is often treated differently from traditional Physical Science or Commerce.\n\nUnder the official Sri Lanka UGC Admissions Handbook (2025/2026), replacing Chemistry with ICT places you in the Physical Science-ICT / Common Stream bracket rather than the traditional Engineering stream. The same applies to cross-stream combinations that mix ICT with Commerce or Arts subjects—unlocking a specific set of UGC Common stream degrees tailored to your exact three subjects.",
          si: "අද කාලේ ගොඩක් සිසුන් Chemistry වෙනුවට ICT තෝරගෙන (Combined Maths + Physics + ICT), එහෙම නැත්නම් වාණිජ හෝ කලා විෂයයන් එක්ක ICT මිශ්‍ර කරලා (උදා: Accounting + Economics + ICT) A/L කරනවා. හැබැයි ප්‍රතිඵල ආවම ගොඩක් දෙනෙක්ට පැටලෙන දෙයක් තමයි 'මම අයිති මොන විෂය ධාරාවටද? මට කැම්පස් යන්න පුළුවන්ද?' කියන එක.\n\nනිල UGC අත්පොත (2025/2026) අනුව, ඔයා Chemistry වෙනුවට ICT කළාම ඔයාව වැටෙන්නේ සාම්ප්‍රදායික ඉංජිනේරු කාණ්ඩයට නෙවෙයි, Physical Science-ICT / Common Stream කියන කාණ්ඩයටයි. ඒ වගේම වාණිජ හෝ කලා විෂයයන් එක්ක ICT කළත් ඔයාට අදාළ විෂය සංයෝජනයට ගැලපෙන විශේෂ UGC Common stream උපාධි ගණනාවකට දොරටු විවෘත වෙනවා.",
          ta: 'இன்று இலங்கையில் பல மாணவர்கள் இரசாயனவியலுக்குப் (Chemistry) பதிலாக ICT-ஐத் தேர்ந்தெடுத்து (Combined Maths + Physics + ICT) அல்லது வர்த்தகம்/கலைப் பாடங்களுடன் ICT-ஐ இணைத்து (எ.கா: Accounting + Economics + ICT) A/L படிக்கின்றனர். பெறுபேறுகள் வந்ததும் தாங்கள் எந்தப் பிரிவைச் சேர்ந்தவர்கள் என்ற குழப்பம் பலருக்கு ஏற்படுகிறது.\n\nஅதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, Chemistry-க்குப் பதிலாக ICT படிப்பது உங்களைப் பாரம்பரிய பொறியியல் பிரிவிற்குப் பதிலாக Physical Science-ICT / Common Stream பிரிவில் சேர்க்கிறது. அதேபோல வர்த்தகம் அல்லது கலையுடன் ICT இணைக்கும்போதும், உங்கள் மூன்று பாடங்களுக்குப் பொருந்தும் பல UGC Common stream பட்டங்களுக்குத் தகுதி பெறுவீர்கள்.',
        },
        bullets: {
          en: [
            "Not a disadvantage: Skipping Chemistry doesn't close university doors—it shifts your focus toward Sri Lanka's fastest-growing tech and computing degrees.",
            'Exact subject matching: UGC evaluates your eligibility strictly based on the exact three A/L subjects on your results sheet.',
            'Cross-stream ICT combos: Students doing Accounting/Economics + ICT or Logic/Geography + ICT also unlock dedicated IT, Management & IT, and Information Systems degrees.',
          ],
          si: [
            'කිසිම අවාසියක් නැහැ: Chemistry නොකළා කියලා කැම්පස් අවස්ථා අඩු වෙන්නේ නැහැ—ඒකෙන් ඔයාව යොමු කරන්නේ අද ලෝකේ වැඩිම ඉල්ලුමක් තියෙන IT සහ තාක්ෂණ උපාධි පැත්තටයි.',
            'විෂයයන් 3 හරියටම බලනවා: UGC එකෙන් ඔයාට සුදුසුකම් තියෙන උපාධි තීරණය කරන්නේ ඔයා ලියපු නිවැරදි විෂයයන් 3 අනුවයි.',
            'මිශ්‍ර ICT විෂයයන්: Accounting/Economics + ICT වගේ විෂයයන් කරපු සිසුන්ටත් IT, Management & IT සහ Information Systems වගේ ඉහළ ඉල්ලුමක් ඇති උපාධි තියෙනවා.',
          ],
          ta: [
            'எந்தப் பின்னடைவும் இல்லை: Chemistry படிக்காவிட்டாலும், இன்று அதிக தேவை உள்ள தொழில்நுட்பம் மற்றும் கணினிப் பட்டங்களுக்கான வாய்ப்புகள் உங்களுக்குத் திறக்கின்றன.',
            'துல்லியமான பாடப் பொருத்தம்: உங்கள் பெறுபேற்றுத் தாளில் உள்ள 3 பாடங்களின் அடிப்படையிலேயே UGC உங்கள் தகுதியைத் தீர்மானிக்கிறது.',
            'கலப்பு ICT பாடங்கள்: Accounting/Economics + ICT போன்ற பாடங்களைப் படித்தவர்களுக்கும் IT, Management & IT மற்றும் Information Systems பட்டங்கள் உள்ளன.',
          ],
        },
      },
      {
        heading: {
          en: '2. The Crucial Rule: No Traditional Engineering (008), But Huge Tech Options',
          si: '2. වැදගත්ම වෙනස: සාමාන්‍ය Engineering (008) නැති වුණාට, සුපිරි Tech උපාධි ගොඩක් තියෙනවා!',
          ta: '2. முக்கிய வேறுபாடு: பாரம்பரிய Engineering (008) இல்லை, ஆனால் சிறந்த Tech பட்டங்கள் உண்டு!',
        },
        body: {
          en: "Let's clear up the #1 myth about Maths Physics ICT degrees Sri Lanka: because traditional Engineering (Uni-Code 008) strictly requires passes in Combined Maths, Physics, AND Chemistry, taking ICT instead of Chemistry means you CANNOT apply for traditional Engineering (008).\n\nHowever, what you gain in return is massive. Maths + Physics + ICT qualifies you for Sri Lanka's highest-demand computing and tech degrees—including Computer Science (012 at UCSC, Peradeniya, Jaffna, Ruhuna, Kelaniya, Sri Jayewardenepura), Software Engineering, Physical Science - ICT (108), Information Technology (026 at University of Moratuwa), Artificial Intelligence, Data Science, Management & IT, and Quantity Surveying (always verify exact subject prerequisites per degree in the UGC Handbook on ugc.ac.lk).",
          si: "ගණිතය, භෞතික විද්‍යාව සහ ICT කරපු ගොඩක් සිසුන් අහන පළවෙනි ප්‍රශ්නය තමයි 'මට Engineering යන්න පුළුවන්ද?' කියන එක. ඇත්තම කතාව නම්, සාම්ප්‍රදායික ඉංජිනේරු උපාධියට (Uni-Code 008) අනිවාර්යයෙන්ම Chemistry තියෙන්න ඕනෙ නිසා Maths + Physics + ICT කළාම 008 Engineering වලට අයදුම් කරන්න බැහැ.\n\nහැබැයි ඒ ගැන පොඩ්ඩක්වත් දුක් වෙන්න එපා! ඒ වෙනුවට ඔයාට ලංකාවේ ඉහළම වැටුප් සහ ඉල්ලුමක් තියෙන සුපිරි උපාධි ගොඩක් විවෘත වෙනවා. Computer Science (012 - UCSC, පේරාදෙණිය, කැලණිය, ජ'පුර, රුහුණ, යාපනය), Software Engineering, Physical Science - ICT (108), මොරටුව විශ්වවිද්‍යාලයේ Information Technology (026), Artificial Intelligence (AI), Data Science, Management & IT සහ Quantity Surveying (QS) වගේ උපාධි මේ අතරින් ප්‍රධානයි. හැබැයි එක් එක් උපාධියේ විෂය සුදුසුකම් හරියටම ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න.",
          ta: "கணிதம், பௌதிகவியல் மற்றும் ICT படிக்கும் மாணவர்கள் கேட்கும் முதல் கேள்வி: 'எனக்கு Engineering (008) கிடைக்குமா?' பாரம்பரிய பொறியியல் (008) பட்டத்திற்கு இரசாயனவியல் (Chemistry) கட்டாயம் என்பதால், Maths + Physics + ICT படித்தவர்கள் பாரம்பரிய Engineering (008)-க்கு விண்ணப்பிக்க முடியாது.\n\nஆனால், அதற்குப் பதிலாக உங்களுக்குக் கிடைக்கும் வாய்ப்புகள் மிகப் பெரியவை! Computer Science (012 - UCSC, பேராதனை, யாழ்ப்பாணம், ருஹுண, களனி, ஸ்ரீ ஜயவர்தனபுர), Software Engineering, Physical Science - ICT (108), மொரட்டுவை பல்கலைக்கழகத்தின் Information Technology (026), Artificial Intelligence, Data Science, Management & IT மற்றும் Quantity Surveying (QS) போன்ற அதிக தேவை உள்ள பட்டங்களுக்கு நீங்கள் தகுதி பெறுவீர்கள் (ஒவ்வொரு பட்டத்தின் துல்லியமான நிபந்தனைகளை ugc.ac.lk கையேட்டில் சரிபார்க்கவும்).",
        },
        bullets: {
          en: [
            'Computer Science (012) & Software Engineering: Directly open to Maths + Physics + ICT students across top Sri Lankan State Universities.',
            'Information Technology (026 at Moratuwa) & Physical Science - ICT (108): Two of the most sought-after A/L ICT university courses with strong industry placement.',
            'Emerging & Hybrid Degrees: Artificial Intelligence, Data Science, Management & IT, Information Systems, and Quantity Surveying (check individual O/L and Aptitude Test rules on ugc.ac.lk).',
          ],
          si: [
            'Computer Science (012) සහ Software Engineering: ප්‍රධාන රජයේ විශ්වවිද්‍යාලවල මේ උපාධි Maths + Physics + ICT සිසුන්ට කෙළින්ම විවෘතයි.',
            'මොරටුව IT (026) සහ Physical Science - ICT (108): රැකියා වෙළඳපොළේ ඉහළම පිළිගැනීමක් තියෙන ප්‍රධාන A/L ICT උපාධි දෙකක්.',
            'නවීන සහ මිශ්‍ර උපාධි: Artificial Intelligence, Data Science, Management & IT, Information Systems සහ Quantity Surveying (අවශ්‍ය O/L සහ Aptitude Test නීති ugc.ac.lk එකෙන් බලන්න).',
          ],
          ta: [
            'Computer Science (012) & Software Engineering: இலங்கையின் முன்னணி அரச பல்கலைக்கழகங்களில் Maths + Physics + ICT மாணவர்களுக்கு நேரடியாகத் திறந்துள்ளது.',
            'மொரட்டுவை IT (026) & Physical Science - ICT (108): அதிக வேலைவாய்ப்பு கொண்ட மிகச்சிறந்த A/L ICT பல்கலைக்கழகப் பாடநெறிகள்.',
            'நவீன பட்டங்கள்: Artificial Intelligence, Data Science, Management & IT, Information Systems & Quantity Surveying (O/L மற்றும் Aptitude Test விதிகளை ugc.ac.lk-இல் சரிபார்க்கவும்).',
          ],
        },
      },
      {
        heading: {
          en: '3. How Z-Score Cutoffs Work for Common Stream & ICT Combinations',
          si: '3. Common Stream සහ ICT විෂයයන්ට Z-Score කඩඉම් ලකුණු හැදෙන්නේ කොහොමද?',
          ta: '3. Common Stream & ICT சேர்க்கைகளுக்கு Z-Score வெட்டுப்புள்ளிகள் எவ்வாறு செயல்படுகின்றன?',
        },
        body: {
          en: "Many parents worry that taking ICT instead of Chemistry will hurt their child's Z-Score. In reality, your Z-Score is calculated relative to all candidates who sat each individual subject nationwide (so your ICT mark is standardized against all A/L ICT students, your Physics mark against all Physics students, and your Combined Maths mark against all Maths students).\n\nWhen applying for UGC Common stream degrees (like IT 026, Computer Science 012, or Information Systems), you compete fairly using your Z-Score under the standard 40% Merit / 55% District / 5% EDD quota—or 100% All-Island Merit for specialized courses. Note that for courses open to multiple streams (such as Moratuwa IT 026 or Management & IT), the UGC allocates seats across eligible streams or selects on merit/district cutoffs as published in the annual UGC cutoff book.",
          si: "ගොඩක් දෙමාපියන්ට තියෙන ලොකු සැකයක් තමයි 'Chemistry වෙනුවට ICT කළාම Z-Score එක අඩු වෙනවද?' කියන එක. ඇත්තටම එහෙම අසාධාරණයක් වෙන්නේ නැහැ. ඔයාගේ Z-Score එක ගණනය වෙන්නේ එක් එක් විෂයට මුළු ලංකාවෙන්ම පෙනී හිටපු සිසුන්ගේ සාමාන්‍යයට සාපේක්ෂවයි (ICT ලකුණු බලන්නේ අනිත් ICT සිසුන් එක්ක, Maths සහ Physics බලන්නේ ඒ විෂයයන් කරපු සිසුන් එක්ක).\n\nComputer Science (012), මොරටුව IT (026) හෝ Physical Science - ICT (108) වගේ උපාධිවලට සිසුන් තෝරාගන්නෙත් සාමාන්‍ය 40/55/5 කෝටා ක්‍රමයට (හෝ ඇතැම් විශේෂ උපාධි සඳහා 100% All-Island Merit ක්‍රමයට) අනුවයි. විෂය ධාරා කිහිපයකටම විවෘත උපාධිවලදී (උදා: IT, Information Systems), සෑම වසරකම UGC කඩඉම් ලකුණු පොතේ සඳහන් පරිදි ඔයාගේ Z-Score එක සාධාරණව සලකා බැලෙනවා.",
          ta: 'Chemistry-க்குப் பதிலாக ICT படித்தால் Z-Score குறையுமா என்று பல பெற்றோர்கள் கவலைப்படுகிறார்கள். உண்மையில், உங்கள் Z-Score ஒவ்வொரு பாடத்தையும் நாடளாவிய ரீதியில் எழுதிய அனைத்து மாணவர்களுடனும் ஒப்பிட்டே கணக்கிடப்படுகிறது (ICT புள்ளி ஏனைய ICT மாணவர்களுடனும், Maths மற்றும் Physics அந்தந்தப் பாட மாணவர்களுடனும் ஒப்பிடப்படும்).\n\nComputer Science (012), மொரட்டுவை IT (026) அல்லது Physical Science - ICT (108) போன்ற பட்டங்களுக்கும் வழக்கமான 40/55/5 ஒதுக்கீடு (அல்லது சிறப்புப் பட்டங்களுக்கு 100% அகில இலங்கை திறமை) முறையிலேயே தெரிவு நடைபெறும். பல பிரிவுகளுக்குத் திறந்திருக்கும் பாடநெறிகளுக்கு UGC வெட்டுப்புள்ளிப் புத்தகத்தின்படி உங்கள் Z-Score நியாயமாகப் பரிசீலிக்கப்படும்.',
        },
        bullets: {
          en: [
            'Same Z-Score formula: Each subject is standardized independently before averaging your 3 subject Z-Scores.',
            'Check Aptitude Tests: Several popular A/L ICT university courses—like Information Systems (UCSC) or IT & Management (Moratuwa)—also require passing a separate university Aptitude Test!',
            "Don't forget O/L rules: Most IT and Computing degrees require at least an 'S' or 'C' in O/L English and O/L Mathematics.",
          ],
          si: [
            'එකම Z-Score ක්‍රමය: විෂයයන් 3ම වෙන වෙනම ප්‍රමිතිගත කරලා තමයි ඔයාගේ අවසන් Z-Score එක හැදෙන්නේ.',
            'Aptitude Test අමතක කරන්න එපා: UCSC හි Information Systems හෝ මොරටුවේ IT & Management වගේ ජනප්‍රිය උපාධි කිහිපයකට වෙනම අභියෝග්‍යතා පරීක්ෂණයක් (Aptitude Test) තියෙනවා!',
            "O/L සුදුසුකම් බලන්න: බොහෝ IT සහ Computer Science උපාධිවලට O/L English සහ O/L Maths වලට 'S' හෝ 'C' සාමාර්ථයක් අවශ්‍යයි.",
          ],
          ta: [
            'ஒரே Z-Score முறை: 3 பாடங்களும் தனித்தனியாகத் தரப்படுத்தப்பட்டு உங்கள் இறுதி Z-Score கணக்கிடப்படும்.',
            'Aptitude Test மறக்காதீர்கள்: UCSC Information Systems அல்லது மொரட்டுவை IT & Management போன்ற சில பிரபல பட்டங்களுக்குத் தனியான உளச்சார்புப் பரீட்சை அவசியம்!',
            "O/L விதிகளைச் சரிபார்க்கவும்: பெரும்பாலான IT மற்றும் கணினிப் பட்டங்களுக்கு O/L English மற்றும் O/L Maths-இல் 'S' அல்லது 'C' சித்தி தேவை.",
          ],
        },
      },
      {
        heading: {
          en: '4. How to Build Your Uni-Code List for Mixed A/L Subjects',
          si: '4. මිශ්‍ර A/L විෂයයන් කරපු ඔයා Uni-Code ලැයිස්තුව හදාගන්නේ කොහොමද?',
          ta: '4. கலப்பு A/L பாடங்களுக்கு உங்கள் Uni-Code பட்டியலை எவ்வாறு அமைப்பது?',
        },
        body: {
          en: "Because mixed combinations don't fit neatly into one traditional table in the UGC Handbook, many Maths + Physics + ICT and Commerce + ICT students accidentally miss eligible degrees—or waste slots on degrees that strictly require Chemistry.\n\nBefore submitting your application on ugc.ac.lk, check every single Uni-Code's exact subject combination requirement. Our free A/L Pathway Finder on zcore.randunu.com automatically switches to the exact UGC rules the moment you select Combined Maths + Physics + ICT (or your exact mixed combo), showing only the degrees you truly qualify for.",
          si: 'මිශ්‍ර විෂය සංයෝජන UGC අත්පොතේ එකම තැනකින් බලාගන්න ටිකක් අමාරු නිසා, ගොඩක් Maths + Physics + ICT සහ Commerce + ICT සිසුන් තමන්ට යන්න පුළුවන් හොඳ උපාධි මඟහැරගන්නවා—නැත්නම් Chemistry අනිවාර්ය උපාධි ලැයිස්තුවට දාලා අවස්ථා නාස්ති කරගන්නවා.\n\nugc.ac.lk හරහා අයදුම්පත දාන්න කලින් හැම Uni-Code එකකම විෂය සුදුසුකම් හරියටම බලන්න. ඔයාට මේක ලේසියෙන්ම කරගන්න අපේ zcore.randunu.com වෙබ් අඩවියේ Combined Maths + Physics + ICT (හෝ ඔයාගේ මිශ්‍ර විෂයයන් 3) තේරුවම, ඔයාට සැබවින්ම සුදුසුකම් තියෙන උපාධි ටික විතරක් ස්වයංක්‍රීයව පෙන්නනවා.',
          ta: 'கலப்புப் பாடச் சேர்க்கைகள் UGC கையேட்டில் ஒரே அட்டவணையில் வராததால், பல Maths + Physics + ICT மற்றும் Commerce + ICT மாணவர்கள் தமக்குத் தகுதியான நல்ல பட்டங்களைத் தவறவிடுகின்றனர்—அல்லது Chemistry கட்டாயமான பட்டங்களைப் பட்டியலில் சேர்த்து வாய்ப்புகளை வீணாக்குகின்றனர்.\n\nugc.ac.lk-இல் விண்ணப்பிக்கும் முன் ஒவ்வொரு Uni-Code-இன் பாட நிபந்தனையையும் சரிபார்க்கவும். zcore.randunu.com-இல் உங்கள் Combined Maths + Physics + ICT (அல்லது உங்கள் சரியான பாடச் சேர்க்கையை) தேர்ந்தெடுத்தவுடன், உங்களுக்கு உண்மையாகவே தகுதியுள்ள பட்டங்கள் மட்டும் தானாகவே காட்டப்படும்.',
        },
        bullets: {
          en: [
            'Double-check Chemistry prerequisites: Never waste top preferences on courses like Engineering (008) or traditional Physical Science courses that strictly demand Chemistry.',
            'Include Physical Science - ICT (108) & regional CS/IT degrees: Always layer Stretch, Target, and Safe IT/CS Uni-Codes across multiple universities.',
            'Verify everything on ugc.ac.lk: Confirm final subject eligibility and Aptitude Test deadlines in the 2025/2026 UGC Admissions Handbook.',
          ],
          si: [
            'Chemistry අනිවාර්ය උපාධි අයින් කරන්න: Engineering (008) වගේ Chemistry අනිවාර්යයෙන්ම ඉල්ලන උපාධි ලැයිස්තුවට දාලා වැඩක් නැහැ.',
            'Stretch සිට Safe දක්වා දාන්න: Computer Science (012), IT (026), Physical Science - ICT (108) සහ අනෙකුත් විශ්වවිද්‍යාලවල IT උපාධි පිළිවෙළට ඇතුළත් කරන්න.',
            'ugc.ac.lk හරහා තහවුරු කරගන්න: අවසන් විෂය සුදුසුකම් සහ Aptitude Test අවසන් දින 2025/2026 UGC අත්පොතෙන් අනිවාර්යයෙන්ම පරීක්ෂා කරන්න.',
          ],
          ta: [
            'Chemistry கட்டாயப் பட்டங்களைத் தவிர்க்கவும்: Engineering (008) போன்ற Chemistry கட்டாயமான பாடநெறிகளை உங்கள் விருப்பப் பட்டியலில் சேர்க்க வேண்டாம்.',
            'Stretch முதல் Safe வரை வரிசைப்படுத்தவும்: Computer Science (012), IT (026), Physical Science - ICT (108) மற்றும் ஏனைய பல்கலைக்கழக IT பட்டங்களை முறையாகச் சேர்க்கவும்.',
            'ugc.ac.lk-இல் உறுதிப்படுத்தவும்: இறுதிப் பாடத் தகுதிகள் மற்றும் Aptitude Test திகதிகளை 2025/2026 UGC கையேட்டில் சரிபார்க்கவும்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'Can I apply for Engineering (008) with Maths Physics ICT degrees Sri Lanka?',
          si: 'ගණිතය, භෞතික විද්‍යාව සහ ICT කළොත් Engineering (008) යන්න පුළුවන්ද?',
          ta: 'கணிதம், பௌதிகவியல் மற்றும் ICT படித்தால் Engineering (008) செல்ல முடியுமா?',
        },
        a: {
          en: 'No. Under the UGC Admissions Handbook (2025/2026), traditional Engineering (008) strictly requires passes in Combined Mathematics, Physics, and Chemistry. However, Maths + Physics + ICT qualifies you for top tech degrees like Computer Science (012), Software Engineering, Information Technology (026 at Moratuwa), Physical Science - ICT (108), AI, and Data Science.',
          si: 'බැහැ. UGC අත්පොත (2025/2026) අනුව සාමාන්‍ය Engineering (008) වලට Chemistry අනිවාර්යයි. හැබැයි Maths + Physics + ICT කළාම Computer Science (012), Software Engineering, මොරටුව IT (026), Physical Science - ICT (108), AI සහ Data Science වගේ ඉහළ ඉල්ලුමක් ඇති උපාධි ගොඩකට යන්න පුළුවන්.',
          ta: 'முடியாது. UGC கையேட்டின் (2025/2026) படி பாரம்பரிய பொறியியல் (008)-க்கு Chemistry கட்டாயம். ஆனால் Maths + Physics + ICT மூலம் Computer Science (012), Software Engineering, மொரட்டுவை IT (026), Physical Science - ICT (108), AI மற்றும் Data Science போன்ற சிறந்த பட்டங்களுக்கு விண்ணப்பிக்கலாம்.',
        },
      },
      {
        q: {
          en: 'What are the best UGC Common stream degrees for A/L ICT students?',
          si: 'A/L ICT කරපු සිසුන්ට තියෙන හොඳම UGC Common stream උපාධි මොනවද?',
          ta: 'A/L ICT மாணவர்களுக்குக் கிடைக்கும் சிறந்த UGC Common stream பட்டங்கள் எவை?',
        },
        a: {
          en: "Top A/L ICT university courses include Computer Science (012), Information Technology (026 at Moratuwa), Software Engineering, Physical Science - ICT (108), Artificial Intelligence, Data Science, Information Systems (UCSC / Sabaragamuwa), Management & IT (Kelaniya / SEUSL), and Business Information Systems. Always check each degree's exact subject rules on ugc.ac.lk.",
          si: 'A/L ICT සිසුන්ට තියෙන ප්‍රධාන උපාධි තමයි Computer Science (012), මොරටුව IT (026), Software Engineering, Physical Science - ICT (108), Artificial Intelligence, Data Science, Information Systems, සහ Management & IT. එක් එක් උපාධියේ විෂය කොන්දේසි ugc.ac.lk අත්පොතෙන් හරියටම බලන්න.',
          ta: 'Computer Science (012), மொரட்டுவை IT (026), Software Engineering, Physical Science - ICT (108), Artificial Intelligence, Data Science, Information Systems மற்றும் Management & IT ஆகியவை மிகச்சிறந்த A/L ICT பட்டங்களாகும். ஒவ்வொரு பட்டத்தின் நிபந்தனையையும் ugc.ac.lk-இல் சரிபார்க்கவும்.',
        },
      },
      {
        q: {
          en: 'Can Commerce + ICT (e.g., Accounting + Economics + ICT) students enter IT degrees?',
          si: 'Accounting + Economics + ICT වගේ වාණිජ හා ICT මිශ්‍ර විෂයයන් කරපු අයට IT උපාධිවලට යන්න පුළුවන්ද?',
          ta: 'Accounting + Economics + ICT போன்ற வர்த்தக + ICT மாணவர்கள் IT பட்டங்களுக்குச் செல்ல முடியுமா?',
        },
        a: {
          en: 'Yes! Depending on your exact 3 subjects and O/L Maths/English grades, Commerce + ICT students can qualify for several UGC Common stream degrees such as Information Systems, Information Technology (026 at Moratuwa—check stream/subject criteria), Management & IT, and Business Information Systems, plus selected Aptitude Test IT courses. Verify exact eligibility in the UGC Handbook on ugc.ac.lk.',
          si: 'ඔව්, පුළුවන්! ඔයාගේ විෂයයන් 3 සහ O/L Maths/English ප්‍රතිඵල අනුව Information Systems, Management & IT, Business Information Systems සහ මොරටුව IT (විෂය කොන්දේසි පරීක්ෂා කරන්න) වගේ උපාධි කිහිපයකටම අයදුම් කරන්න පුළුවන්. නිවැරදි සුදුසුකම් ugc.ac.lk අත්පොතෙන් බලාගන්න.',
          ta: 'ஆம், முடியும்! உங்கள் 3 பாடங்கள் மற்றும் O/L Maths/English சித்திகளின் அடிப்படையில் Information Systems, Management & IT, Business Information Systems மற்றும் மொரட்டுவை IT (பாட நிபந்தனைகளைச் சரிபார்க்கவும்) போன்ற பட்டங்களுக்கு விண்ணப்பிக்கலாம். துல்லியமான தகுதியை ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Match Your Exact A/L Subject Combination →',
        si: 'ඔබේ නිවැරදි A/L විෂය සංයෝජනයට ගැලපෙන උපාධි බලන්න →',
        ta: 'உங்கள் A/L பாடச் சேர்க்கைக்குப் பொருந்தும் பட்டங்களைப் பார்க்கவும் →',
      },
      href: '/finder',
    },
  },
  {
    slug: 'ol-english-maths-requirements-ugc-degrees',
    image: '/blog/ol-requirements.jpg',
    imageAlt: {
      en: 'Editorial illustration of an O/L certificate with three green checkmarks unlocking arches for Law, Nursing, and IT or Management degrees',
      si: 'O/L ඉංග්‍රීසි, ගණිතය සහ විද්‍යාව සාමාර්ථ මගින් නීතිය, හෙද සහ IT/කළමනාකරණ උපාධි විවෘත වන ආකාරය පෙන්වන චිත්‍ර සටහන',
      ta: 'O/L ஆங்கிலம், கணிதம் மற்றும் விஞ்ஞான சித்திகள் சட்டம், தாதியர் மற்றும் IT/முகாமைத்துவப் பட்டங்களைத் திறப்பதைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'UGC Rules',
    keywords: [
      'O/L requirements for UGC degrees',
      'O/L English for Law Sri Lanka',
      'O/L Maths for Nursing NTS',
      'UGC උපාධි සඳහා O/L සුදුසුකම්',
      'UGC பட்டங்களுக்கு O/L தகுதி',
    ],
    title: {
      en: 'O/L Requirements for UGC Degrees, Law & Nursing (Sri Lanka)',
      si: 'UGC උපාධි සඳහා O/L සුදුසුකම්: Law, IT සහ Nursing වලට බලපාන හැටි',
      ta: 'UGC பட்டங்களுக்கு O/L தகுதி: Law, IT & Nursing நிபந்தனைகள்',
    },
    excerpt: {
      en: 'Check O/L requirements for UGC degrees before applying. Learn O/L English for Law Sri Lanka, O/L Maths for Nursing NTS, NCoE, IT & Management rules.',
      si: 'A/L පාස් වුණත් O/L English සහ O/L Maths නිසා කැම්පස් නැති වෙන්න පුළුවන්! UGC උපාධි සඳහා O/L සුදුසුකම්, LLB, NTS Nursing සහ NCoE නීති බලන්න.',
      ta: 'A/L சித்தியடைந்தாலும் O/L English, O/L Maths காரணமாக UGC பட்டங்களை இழக்காதீர்கள். Law (LLB), Nursing (NTS), NCoE மற்றும் IT தகுதிகளை அறிக.',
    },
    sections: [
      {
        heading: {
          en: '1. Why Your O/L Grades Still Matter After Acing A/Ls',
          si: '1. A/L හොඳට පාස් වුණාට පස්සෙත් O/L ප්‍රතිඵල බලන්නේ ඇයි?',
          ta: '1. A/L சிறப்பாக சித்தியடைந்த பிறகும் O/L பெறுபேறுகள் ஏன் முக்கியம்?',
        },
        body: {
          en: "Many students breathe a sigh of relief once they finish O/Ls and focus 100% on their A/L Z-Score. It comes as a huge shock during university applications to discover that O/L requirements for UGC degrees can still disqualify you—even if your Z-Score is well above your district's cutoff.\n\nUnder the official Sri Lanka UGC Admissions Handbook (2025/2026), several degree programmes enforce strict Ordinary ('S') or Credit ('C') pass prerequisites in O/L English, O/L Mathematics, or O/L Science. The UGC computer system checks these automatically; if you don't meet a course's O/L rule, it simply skips that Uni-Code.",
          si: "බොහෝ සිසුන් හිතන්නේ A/L වලින් හොඳ Z-Score එකක් ගත්තම O/L ප්‍රතිඵල ගැන ආයෙත් හිතන්න ඕනෙ නැහැ කියලා. හැබැයි කැම්පස් අයදුම් කරන්න ගියාම තමයි ගොඩක් දෙනෙක්ට තේරෙන්නේ, O/L English හරි O/L Maths හරි මදි නිසා තමන්ගේ සිහින උපාධිය මඟහැරෙන්න පුළුවන් කියලා!\n\nනිල UGC අත්පොත (2025/2026) අනුව, ගොඩක් UGC උපාධි සඳහා O/L සුදුසුකම් අනිවාර්ය කරලා තියෙනවා. විශේෂයෙන්ම O/L English, O/L Maths හෝ Science වලට 'C' හෝ 'S' සාමාර්ථයක් නැත්නම්, ඔයාගේ Z-Score එක කොච්චර ඉහළ වුණත් UGC පරිගණක පද්ධතිය ඒ Uni-Code එක ස්වයංක්‍රීයවම අයින් කරනවා.",
          ta: "பல மாணவர்கள் A/L-இல் சிறந்த Z-Score எடுத்தால் போதும், O/L பெறுபேறுகள் இனித் தேவையில்லை என்று நினைக்கிறார்கள். ஆனால் பல்கலைக்கழக விண்ணப்பத்தின்போது, O/L தகுதிகள் இல்லாததால் தமது கனவுப் பட்டத்தை இழக்கும் நிலை பலருக்கு ஏற்படுகிறது.\n\nஅதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, பல பட்டப்படிப்புகளுக்கு O/L English, O/L Maths அல்லது விஞ்ஞானத்தில் சாதாரண ('S') அல்லது திறமைச் ('C') சித்தி கட்டாயமாக்கப்பட்டுள்ளது. உங்கள் Z-Score எவ்வளவு அதிகமாக இருந்தாலும், அந்த O/L நிபந்தனை பூர்த்தியாகாவிட்டால் UGC கணினி அமைப்பு அந்த Uni-Code-ஐத் தவிர்த்துவிடும்.",
        },
        bullets: {
          en: [
            "Automatic screening: Missing a required O/L 'C' or 'S' pass disqualifies you from that specific Uni-Code, regardless of how high your A/L Z-Score is.",
            'Check before ordering Uni-Codes: Never waste top preference slots on degrees whose O/L prerequisites you do not meet.',
            'Applies beyond UGC too: Ministry of Health (MOH) diplomas and National Colleges of Education (NCoE) also have strict O/L rules.',
          ],
          si: [
            "ස්වයංක්‍රීයවම ප්‍රතික්ෂේප වෙනවා: අවශ්‍ය O/L 'C' හෝ 'S' සාමාර්ථය නැත්නම්, Z-Score එක කොච්චර වැඩි වුණත් ඒ Uni-Code එකට ඔයාව ගන්නේ නැහැ.",
            'Uni-Code ලැයිස්තුව හදන්න කලින් බලන්න: ඔයාට O/L සුදුසුකම් නැති උපාධි ලැයිස්තුවේ උඩින්ම දාලා කාලය නාස්ති කරගන්න එපා.',
            'රජයේ අනිත් පාඨමාලාවලටත් බලපානවා: කැම්පස් විතරක් නෙවෙයි, NTS Nursing සහ NCoE (විද්‍යාපීඨ) වලටත් O/L ප්‍රතිඵල හරිම වැදගත්.',
          ],
          ta: [
            "தானியங்கி நிராகரிப்பு: தேவையான O/L 'C' அல்லது 'S' சித்தி இல்லாவிட்டால், Z-Score அதிகமாக இருந்தாலும் அந்த Uni-Code கிடைக்காது.",
            'Uni-Code பட்டியலுக்கு முன் சரிபார்க்கவும்: O/L தகுதி இல்லாத பட்டங்களை உங்கள் விருப்பப் பட்டியலில் சேர்க்க வேண்டாம்.',
            'அரச டிப்ளோமாக்களுக்கும் பொருந்தும்: UGC மட்டுமன்றி MOH NTS Nursing மற்றும் NCoE பாடநெறிகளுக்கும் கடுமையான O/L விதிகள் உள்ளன.',
          ],
        },
      },
      {
        heading: {
          en: '2. Key UGC Degrees With Strict O/L Rules: Law (LLB), IT, Management & QS',
          si: '2. O/L සුදුසුකම් තදින්ම බලන ප්‍රධාන UGC උපාධි: Law (LLB), IT, Management සහ QS',
          ta: '2. கடுமையான O/L விதிகள் உள்ள முக்கிய UGC பட்டங்கள்: Law (LLB), IT, Management & QS',
        },
        body: {
          en: "While many general Arts or Science degrees don't ask for special O/L grades, high-demand professional UGC degrees do. A classic example is O/L English for Law Sri Lanka: to enter the Bachelor of Laws (LLB) at Colombo, Peradeniya, or Jaffna, the UGC Handbook typically requires a Credit ('C') pass in O/L English (or a specific alternative such as an 'S' pass in A/L General English—always verify the exact wording in the current handbook on ugc.ac.lk).\n\nSimilarly, Management, Commerce, Information Technology (IT), Computer Science, Engineering, and Quantity Surveying (QS) degrees commonly require at least a 'C' or 'S' pass in O/L Mathematics and O/L English. Even if you did Arts or Commerce for A/Ls, missing O/L Maths can block you from popular Management and IT pathways.",
          si: "සාමාන්‍ය කලා හෝ විද්‍යා උපාධි ගොඩකට විශේෂ O/L සුදුසුකම් නැති වුණාට, ඉහළ ඉල්ලුමක් තියෙන වෘත්තීය උපාධිවලට මේ නීති හරිම තදයි. හොඳම උදාහරණය තමයි නීති පීඨය (LLB): කොළඹ, පේරාදෙණිය හෝ යාපනය විශ්වවිද්‍යාලවල Law (LLB) උපාධියට යන්න නම් සාමාන්‍යයෙන් O/L English වලට 'C' සාමාර්ථයක් (හෝ A/L General English වලට 'S' වගේ විකල්ප සුදුසුකමක්) අවශ්‍ය වෙනවා—හරියටම මේ අවුරුද්දේ නීතිය ugc.ac.lk අත්පොතෙන් බලලා තහවුරු කරගන්න.\n\nඒ වගේම Management, Commerce, IT, Computer Science, ඉංජිනේරු සහ Quantity Surveying (QS) වගේ උපාධි ගොඩකට O/L Maths වලට 'C' හෝ 'S' එකක් සහ O/L English වලට 'C' හෝ 'S' එකක් ඉල්ලනවා. විශේෂයෙන්ම කලා හෝ වාණිජ අංශයෙන් A/L කරපු සිසුන්ට O/L Maths නැති වුණොත් Management සහ IT උපාධි ගොඩක් මඟහැරෙන්න පුළුවන්.",
          ta: "பொதுவான கலை அல்லது விஞ்ஞானப் பட்டங்களுக்குச் சிறப்பு O/L விதிகள் இல்லாவிட்டாலும், அதிக தேவை உள்ள தொழிற்சார் UGC பட்டங்களுக்கு அவை கட்டாயம். இதற்கு மிகச்சிறந்த உதாரணம் சட்டப் பட்டம் (LLB): கொழும்பு, பேராதனை அல்லது யாழ்ப்பாணப் பல்கலைக்கழகங்களில் LLB படிக்க பொதுவாக O/L English-இல் 'C' சித்தி (அல்லது A/L General English-இல் 'S' போன்ற மாற்றுத் தகுதி) தேவைப்படும்—சரியான நிபந்தனையை ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்.\n\nஅதேபோல Management, Commerce, IT, Computer Science, பொறியியல் மற்றும் Quantity Surveying (QS) போன்ற பட்டங்களுக்கு O/L Maths மற்றும் O/L English-இல் 'C' அல்லது 'S' சித்தி பொதுவாகக் கேட்கப்படுகிறது. கலை அல்லது வர்த்தகப் பிரிவில் A/L செய்திருந்தாலும், O/L Maths இல்லாவிட்டால் பல Management மற்றும் IT பட்டங்களை இழக்க நேரிடும்.",
        },
        bullets: {
          en: [
            "Law (LLB): Typically requires a 'C' pass in O/L English (or qualifying A/L English/General English criteria as specified in the UGC Handbook).",
            "Management, Commerce & IT / CS: Many programmes require an 'S' or 'C' pass in O/L Maths and O/L English—especially for non-Maths stream students.",
            "Engineering, Architecture & Quantity Surveying (QS): Often enforce O/L English ('C' or 'S') and O/L Maths prerequisites alongside A/L stream subjects.",
          ],
          si: [
            "නීති උපාධිය (LLB): සාමාන්‍යයෙන් O/L English වලට 'C' සාමාර්ථයක් (හෝ අත්පොතේ සඳහන් A/L General English විකල්ප සුදුසුකම) අනිවාර්යයි.",
            "Management, Commerce සහ IT / CS: බොහෝ පාඨමාලාවලට O/L Maths සහ O/L English වලට 'S' හෝ 'C' සාමාර්ථයක් ඉල්ලනවා.",
            "ඉංජිනේරු, Architecture සහ Quantity Surveying (QS): A/L විෂයයන්ට අමතරව O/L English ('C' හෝ 'S') සහ O/L Maths සුදුසුකම් පරීක්ෂා කෙරෙනවා.",
          ],
          ta: [
            "சட்டப் பட்டம் (LLB): பொதுவாக O/L English-இல் 'C' சித்தி (அல்லது UGC கையேட்டில் உள்ள மாற்று A/L English தகுதி) கட்டாயம்.",
            "Management, Commerce & IT / CS: பல பட்டங்களுக்கு O/L Maths மற்றும் O/L English-இல் 'S' அல்லது 'C' சித்தி அவசியம்.",
            'பொறியியல், Architecture & Quantity Surveying (QS): A/L பாடங்களுடன் O/L English மற்றும் O/L Maths தகுதிகளும் சரிபார்க்கப்படும்.',
          ],
        },
      },
      {
        heading: {
          en: '3. MOH NTS Nursing & NCoE (Vidyapeeta) O/L Requirements',
          si: '3. හෙද පුහුණු පාසල් (NTS Nursing) සහ විද්‍යාපීඨ (NCoE) වලට ඉල්ලන O/L සුදුසුකම්',
          ta: '3. MOH NTS Nursing & NCoE (கல்வியியற் கல்லூரி) O/L நிபந்தனைகள்',
        },
        body: {
          en: "If you are applying for free government diplomas outside the UGC—especially Ministry of Health (MOH) Nurses Training Schools (NTS) or National Colleges of Education (NCoE)—your O/L certificate is examined just as closely as your A/L results.\n\nFor O/L Maths for Nursing NTS and MOH Paramedical courses, the annual Ministry of Health Gazette strictly requires passing O/L in not more than two sittings with 6 subjects including Credit passes, specifically requiring passes in O/L Mathematics, Science, English, and First Language (Sinhala/Tamil). Likewise, NCoE teaching diplomas require O/L First Language and Mathematics passes, plus an O/L English Credit ('C') or higher for English-medium courses.",
          si: "ඔයා UGC කැම්පස් වලට අමතරව සෞඛ්‍ය අමාත්‍යාංශයේ හෙද පුහුණු පාසල් (NTS Nursing) හෝ ජාතික අධ්‍යාපන විද්‍යාපීඨ (NCoE) වලට අයදුම් කරනවා නම්, A/L ප්‍රතිඵල වගේම O/L සහතිකයත් හරිම තදින් පරීක්ෂා කරනවා.\n\nNTS Nursing සහ අතුරු වෛද්‍ය (Paramedical) පාඨමාලා සඳහා, ගැසට් නිවේදනයේ සඳහන් විදියට දෙවරකට නොවැඩි වාර ගණනකදී O/L විෂයයන් 6ක් සමත් වී තිබීම අනිවාර්යයි. එතනදී O/L Maths, විද්‍යාව (Science), ඉංග්‍රීසි (English) සහ මව්බස (සිංහල/දෙමළ) අනිවාර්යයෙන්ම සමත් වී තිබිය යුතුයි. ඒ වගේම NCoE විද්‍යාපීඨවලටත් O/L ගණිතය සහ මව්බස අනිවාර්ය වන අතර, ඉංග්‍රීසි මාධ්‍ය පාඨමාලාවලට O/L English 'C' හෝ ඊට වැඩි සාමාර්ථයක් අවශ්‍ය වෙනවා.",
          ta: "UGC பல்கலைக்கழகங்களுக்கு வெளியே உள்ள இலவச அரச டிப்ளோமாக்களுக்கு—குறிப்பாக சுகாதார அமைச்சின் தாதியர் பயிற்சிப் பாடசாலைகள் (NTS Nursing) அல்லது தேசிய கல்வியியற் கல்லூரிகளுக்கு (NCoE)—விண்ணப்பிக்கும்போது உங்கள் O/L சான்றிதழ் மிகக் கவனமாகப் பரிசீலிக்கப்படும்.\n\nNTS Nursing மற்றும் துணை மருத்துவப் பாடநெறிகளுக்கான சுகாதார அமைச்சின் வர்த்தமானியின்படி, இரண்டு அமர்வுகளுக்கு மிகாமல் 6 பாடங்களில் சித்தியடைந்து, அதில் O/L Maths, விஞ்ஞானம், English மற்றும் தாய்மொழி (தமிழ்/சிங்களம்) சித்திகள் கட்டாயம். அதேபோல NCoE பாடநெறிகளுக்கும் O/L Maths மற்றும் தாய்மொழி கட்டாயம்; ஆங்கில மொழிமூலப் பாடநெறிகளுக்கு O/L English-இல் 'C' அல்லது அதற்கு மேற்பட்ட சித்தி தேவை.",
        },
        bullets: {
          en: [
            'MOH NTS Nursing & Paramedical: Requires 6 O/L passes (usually within 2 sittings) including O/L Maths, Science, English, and First Language—check the exact Gazette each year.',
            'NCoE (Vidyapeeta): Requires O/L Mathematics and First Language passes across almost all courses, plus O/L English Credit/Distinction for English-medium or English teaching diplomas.',
            "Always read the official Gazette: Exact credit ('C') counts and sitting limits can be updated in each annual MOH or Ministry of Education Gazette.",
          ],
          si: [
            'MOH NTS Nursing සහ අතුරු වෛද්‍ය: O/L Maths, Science, English සහ මව්බස ඇතුළුව විෂයයන් 6ක් (සාමාන්‍යයෙන් දෙවරකට නොවැඩිව) සමත් වීම අනිවාර්යයි—වාර්ෂික ගැසට් එක පරීක්ෂා කරන්න.',
            "NCoE (විද්‍යාපීඨ): හැම පාඨමාලාවකටම වගේ O/L Maths සහ මව්බස අවශ්‍යයි; ඉංග්‍රීසි මාධ්‍ය හෝ ඉංග්‍රීසි ගුරු පාඨමාලාවලට O/L English 'C' හෝ ඊට වැඩි සාමාර්ථයක් ඕනෙ.",
            "නිල ගැසට් එක බලන්න: අවශ්‍ය 'C' ගණන සහ වාර සීමාවන් වාර්ෂික MOH හෝ අධ්‍යාපන අමාත්‍යාංශ ගැසට් එකේ හරියටම සඳහන් වෙනවා.",
          ],
          ta: [
            'MOH NTS Nursing & துணை மருத்துவம்: O/L Maths, விஞ்ஞானம், English மற்றும் தாய்மொழி உட்பட 6 பாடங்களில் சித்தி (பொதுவாக 2 அமர்வுகளுக்குள்) அவசியம்.',
            "NCoE (கல்வியியற் கல்லூரிகள்): பெரும்பாலான பாடநெறிகளுக்கு O/L Maths & தாய்மொழி கட்டாயம்; ஆங்கில மொழிமூலப் பாடநெறிகளுக்கு O/L English 'C' அல்லது அதற்கு மேல் தேவை.",
            "அதிகாரப்பூர்வ வர்த்தமானியைப் பார்க்கவும்: தேவையான 'C' சித்திகளின் எண்ணிக்கை மற்றும் நிபந்தனைகளை ஆண்டுதோறும் வெளிவரும் வர்த்தமானியில் உறுதிப்படுத்தவும்.",
          ],
        },
      },
      {
        heading: {
          en: '4. Can You Re-Sit O/L English or Maths as a Private Candidate?',
          si: '4. O/L English හෝ O/L Maths නැත්නම්, ආයෙත් පෞද්ගලිකව ලියලා සුදුසුකම් හදාගන්න පුළුවන්ද?',
          ta: '4. O/L English அல்லது O/L Maths-ஐத் தனிப்பட்ட விண்ணப்பதாரராக மீண்டும் எழுதலாமா?',
        },
        body: {
          en: 'Yes! If you missed a required O/L English or O/L Maths grade, you are allowed to sit those individual subjects again as a private candidate through the Department of Examinations (doenets.lk). Many A/L students actually re-sit O/L English or Maths while they are in Grade 12 or 13 so the passing certificate is ready before university applications open.\n\nOne crucial catch: to qualify for a specific UGC intake, your new O/L result must generally be officially released BEFORE the closing date of that UGC online application (or meet the exact eligibility cutoff date stated in the handbook). Always verify the latest rules on combining O/L sittings directly on ugc.ac.lk.',
          si: 'ඔව්, අනිවාර්යයෙන්ම පුළුවන්! ඔයාට අවශ්‍ය O/L English හෝ O/L Maths සාමාර්ථය මඟහැරිලා නම්, විභාග දෙපාර්තමේන්තුව (doenets.lk) හරහා පෞද්ගලික අයදුම්කරුවෙක් විදියට ඒ විෂයයන් විතරක් ආයෙත් ලියන්න පුළුවන්. ගොඩක් සිසුන් A/L කරන අතරතුරේම (12 හෝ 13 වසරේදී) ආයෙත් O/L ලියලා ඒ සාමාර්ථය කලින්ම හදාගන්නවා.\n\nහැබැයි එක වැදගත් කාරණයක් මතක තියාගන්න: UGC කැම්පස් අයදුම්පත භාරගන්නා අවසන් දිනයට කලින් ඔයාගේ අලුත් O/L ප්‍රතිඵල නිල වශයෙන් නිකුත් වෙලා තියෙන්න ඕනෙ. ඒ වගේම O/L වාර දෙකක ප්‍රතිඵල එකතු කිරීමේ නීති හරියටම ugc.ac.lk වෙබ් අඩවියේ නවතම අත්පොතෙන් බලලා තහවුරු කරගන්න.',
          ta: 'ஆம், நிச்சயமாக முடியும்! உங்களுக்குத் தேவையான O/L English அல்லது O/L Maths சித்தி இல்லாவிட்டால், பரீட்சைத் திணைக்களம் (doenets.lk) மூலம் தனிப்பட்ட விண்ணப்பதாரராக அந்தப் பாடங்களை மட்டும் மீண்டும் எழுதலாம். பல மாணவர்கள் A/L படிக்கும்போதே மீண்டும் O/L எழுதித் தகுதியைப் பூர்த்தி செய்து கொள்கின்றனர்.\n\nஒரு முக்கிய குறிப்பு: குறிப்பிட்ட UGC பல்கலைக்கழக விண்ணப்பத்தின் இறுதித் திகதிக்கு முன்னதாக உங்கள் புதிய O/L பெறுபேறுகள் அதிகாரப்பூர்வமாக வெளியாகியிருக்க வேண்டும். இரண்டு O/L அமர்வுகளின் பெறுபேறுகளை இணைப்பதற்கான சரியான விதிகளை எப்போதும் ugc.ac.lk-இல் சரிபார்க்கவும்.',
        },
        bullets: {
          en: [
            'Re-sit early: If you are still studying for A/Ls or planning a 2nd Shy, apply as a private candidate on doenets.lk to clear O/L English or Maths.',
            'Watch the UGC deadline: Your updated O/L pass must be officially released in time to be included in your UGC online application.',
            "Filter smartly today: Use our O/L grade toggle on zcore.randunu.com to instantly hide degrees you aren't eligible for and spot all safe matches.",
          ],
          si: [
            'කලින්ම ලියලා ඉවර කරගන්න: ඔයා තාම A/L කරනවා නම් හෝ 2nd Shy ලියන්න ඉන්නවා නම්, doenets.lk හරහා පෞද්ගලිකව O/L English/Maths ලියලා පාස් කරගන්න.',
            'අවසන් දිනය ගැන සැලකිලිමත් වෙන්න: UGC අයදුම්පත දාන කොට අලුත් O/L ප්‍රතිඵල නිකුත් වෙලා තිබීම වැදගත්.',
            'දැන්ම පරීක්ෂා කරන්න: අපේ zcore.randunu.com වෙබ් අඩවියේ තියෙන O/L ප්‍රතිඵල ෆිල්ටරය පාවිච්චි කරලා ඔයාට සුදුසුකම් තියෙන උපාධි මොනවද කියලා ලේසියෙන්ම බලාගන්න.',
          ],
          ta: [
            'முன்கூட்டியே எழுதுங்கள்: நீங்கள் இன்னும் A/L படிக்கிறீர்கள் அல்லது 2nd Shy திட்டமிடுகிறீர்கள் என்றால், doenets.lk மூலம் O/L English/Maths-ஐத் தனிப்பட்ட முறையில் எழுதிச் சித்தியடையுங்கள்.',
            'UGC இறுதித் திகதியைக் கவனியுங்கள்: UGC விண்ணப்ப இறுதித் திகதிக்குள் புதிய O/L பெறுபேறுகள் வெளியாகியிருக்க வேண்டும்.',
            'இப்போதே வடிகட்டிப் பார்க்கவும்: zcore.randunu.com-இல் உள்ள O/L சித்தி வடிப்பானைப் (filter) பயன்படுத்தி உங்களுக்குத் தகுதியான பட்டங்களை உடனடியாகப் பார்க்கவும்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'What is the exact O/L English for Law Sri Lanka (LLB) requirement?',
          si: 'නීති පීඨයට (LLB) යන්න O/L English සුදුසුකම හරියටම කොහොමද?',
          ta: 'இலங்கையில் சட்டப் பட்டத்திற்கு (LLB) தேவையான O/L English தகுதி என்ன?',
        },
        a: {
          en: "Under the UGC Admissions Handbook (2025/2026), Law (LLB) typically requires at least a Credit ('C') pass in O/L English, or an approved alternative such as an 'S' pass in A/L General English (or English subject at A/L). Because exact alternative clauses can vary slightly by intake, always confirm the latest Law prerequisites on ugc.ac.lk.",
          si: "UGC අත්පොත (2025/2026) අනුව, Law (LLB) උපාධියට සාමාන්‍යයෙන් O/L English වලට 'C' සාමාර්ථයක් හෝ A/L General English වලට 'S' සාමාර්ථයක් (වැනි අනුමත විකල්පයක්) අවශ්‍ය වෙනවා. අයදුම් කරන්න කලින් නවතම නීති ugc.ac.lk අත්පොතෙන් හරියටම තහවුරු කරගන්න.",
          ta: "UGC கையேட்டின் (2025/2026) படி, சட்டப் பட்டத்திற்கு (LLB) பொதுவாக O/L English-இல் 'C' சித்தி அல்லது A/L General English-இல் 'S' போன்ற அங்கீகரிக்கப்பட்ட மாற்றுத் தகுதி தேவை. விண்ணப்பிக்கும் முன் ugc.ac.lk-இல் சமீபத்திய நிபந்தனைகளை உறுதிப்படுத்தவும்.",
        },
      },
      {
        q: {
          en: 'Can I enter MOH NTS Nursing if I failed O/L Maths?',
          si: 'O/L Maths ෆේල් නම් මට රජයේ හෙද පුහුණු පාසලට (NTS Nursing) යන්න පුළුවන්ද?',
          ta: 'O/L Maths தோல்வியடைந்திருந்தால் MOH NTS Nursing செல்ல முடியுமா?',
        },
        a: {
          en: 'No. Under the Ministry of Health Gazette for O/L Maths for Nursing NTS, passing O/L Mathematics—alongside Science, English, and First Language within the permitted number of sittings—is mandatory. If you failed O/L Maths, you would need to re-sit and pass it before applying to an eligible Gazette intake.',
          si: 'බැහැ. සෞඛ්‍ය අමාත්‍යාංශයේ NTS Nursing ගැසට් නිවේදනයට අනුව O/L Maths, Science, English සහ මව්බස අනිවාර්යයෙන්ම සමත් වී තිබිය යුතුයි. ඔයාට O/L Maths නැත්නම්, ඊළඟ ගැසට් එකට කලින් පෞද්ගලිකව ලියලා ඒක සමත් වෙන්න වෙනවා.',
          ta: 'முடியாது. சுகாதார அமைச்சின் NTS Nursing வர்த்தமானியின்படி O/L Maths, விஞ்ஞானம், English மற்றும் தாய்மொழி ஆகியவற்றில் சித்தியடைவது கட்டாயம். O/L Maths இல்லாவிட்டால் மீண்டும் எழுதிச் சித்தியடைந்த பிறகே விண்ணப்பிக்க முடியும்.',
        },
      },
      {
        q: {
          en: 'Do all UGC Management and IT degrees have O/L requirements for UGC degrees?',
          si: 'හැම UGC Management සහ IT උපාධියකටම O/L Maths සහ O/L English අනිවාර්යද?',
          ta: 'அனைத்து UGC Management மற்றும் IT பட்டங்களுக்கும் O/L Maths & English கட்டாயமா?',
        },
        a: {
          en: "Most UGC Management, Commerce, Information Technology, and Computer Science degrees require at least an 'S' or 'C' pass in O/L Mathematics and O/L English, though exact grades differ by university and degree. Check each course's exact O/L criteria in the UGC Handbook on ugc.ac.lk or use our O/L filter on zcore.randunu.com.",
          si: "බොහෝ Management, Commerce, IT සහ Computer Science උපාධිවලට O/L Maths සහ O/L English වලට අඩුම ගානේ 'S' හෝ 'C' සාමාර්ථයක් ඉල්ලනවා. හැබැයි එක් එක් උපාධිය අනුව මේක ටිකක් වෙනස් වෙන නිසා ugc.ac.lk අත්පොතෙන් හෝ zcore.randunu.com හි O/L ෆිල්ටරයෙන් හරියටම බලාගන්න.",
          ta: "பெரும்பாலான UGC Management, Commerce, IT மற்றும் Computer Science பட்டங்களுக்கு O/L Maths மற்றும் O/L English-இல் குறைந்தது 'S' அல்லது 'C' சித்தி தேவைப்படும். பல்கலைக்கழகத்திற்கு ஏற்ப இது மாறுபடும் என்பதால் ugc.ac.lk கையேடு அல்லது zcore.randunu.com-இல் சரிபார்க்கவும்.",
        },
      },
    ],
    cta: {
      label: {
        en: 'Filter UGC Degrees Using Your O/L Grades →',
        si: 'ඔබේ O/L ප්‍රතිඵල අනුව UGC උපාධි පරීක්ෂා කරන්න →',
        ta: 'உங்கள் O/L சித்திகளுடன் UGC பட்டங்களைப் பார்க்கவும் →',
      },
      href: '/finder',
    },
  },
  {
    slug: 'common-general-test-30-percent-rule',
    image: '/blog/common-general-test.jpg',
    imageAlt: {
      en: 'Editorial illustration of a green progress gauge and three stepping-stone arches helping a student pass the 30 percent Common General Test barrier into university',
      si: 'සාමාන්‍ය පොදු පරීක්ෂණයේ 30% සීමාව සහ අවස්ථා 3 නීතිය හරහා විශ්වවිද්‍යාලයට පිවිසෙන ආකාරය පෙන්වන චිත්‍ර සටහන',
      ta: 'பொதுச் சாதாரணப் பரீட்சையின் 30% அளவுகோல் மற்றும் 3 முயற்சிகள் மூலம் பல்கலைக்கழகத்திற்குள் செல்லும் வழியைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'UGC Rules',
    keywords: [
      'Common General Test 30% rule Sri Lanka',
      'failed Common General Test UGC',
      'CGT 3 attempts rule',
      'සාමාන්‍ය පොදු පරීක්ෂණය 30%',
      'பொதுச் சாதாரணப் பரீட்சை 30%',
    ],
    title: {
      en: 'Failed Common General Test (<30%)? UGC Rules & 3-Attempt Fix',
      si: 'සාමාන්‍ය පොදු පරීක්ෂණය 30% අඩු වුණාද? UGC නීති සහ ගොඩයන විදිය',
      ta: 'பொதுச் சாதாரணப் பரீட்சை 30%-க்குக் குறைவா? UGC விதிகள் & தீர்வு',
    },
    excerpt: {
      en: 'Failed Common General Test UGC under 30%? Learn the Common General Test 30% rule Sri Lanka, CGT 3 attempts rule, re-scrutiny, and how to save your Z-Score.',
      si: 'සාමාන්‍ය පොදු පරීක්ෂණය 30% අඩු වෙලා බය වෙලාද? UGC නීති, අවස්ථා 3 නීතිය, Re-Scrutiny සහ ඔබේ Z-Score එක බේරගෙන කැම්පස් යන විදිය මෙතනින් බලන්න.',
      ta: 'பொதுச் சாதாரணப் பரீட்சை 30%-க்குக் குறைவாக எடுத்தீர்களா? UGC 30% விதி, 3 முயற்சிகள் விதி, Re-Scrutiny மற்றும் உங்கள் Z-Score-ஐப் பாதுகாக்கும் வழிகளை அறிக.',
    },
    sections: [
      {
        heading: {
          en: '1. The Strict Common General Test 30% Rule in Sri Lanka',
          si: '1. මොකක්ද මේ සාමාන්‍ය පොදු පරීක්ෂණය 30% නීතිය?',
          ta: '1. இலங்கையின் பொதுச் சாதாரணப் பரீட்சை 30% விதி என்றால் என்ன?',
        },
        body: {
          en: "Seeing a strong Z-Score on your A/L results sheet—only to spot a mark below 30% for the Common General Test—can feel heartbreaking. Under the official UGC Admissions Handbook (2025/2026), the Common General Test 30% rule Sri Lanka is completely strict: you MUST score at least 30 marks (30%) to be selected for ANY UGC State University degree.\n\nEven if you scored 3 A's and topped your district, failing the Common General Test blocks your UGC admission for that intake. However, don't panic—this mark is strictly a pass/fail gate and does NOT affect or lower your Z-Score calculation in any way.",
          si: "A/L ප්‍රතිඵල ආවම හොඳ Z-Score එකක් තිබිලත්, Common General Test (සාමාන්‍ය පොදු පරීක්ෂණය) ලකුණු 30ට අඩු වෙලා තියෙනවා දැක්කම ඕනෙම කෙනෙක්ට ලොකු කනගාටුවක් වගේම බයක් දැනෙනවා. UGC අත්පොතේ (2025/2026) තියෙන විදියට මේ සාමාන්‍ය පොදු පරීක්ෂණය 30% නීතිය හරිම තදයි—ඔයාට 3 A's තිබුණත්, දිස්ත්‍රික්කෙන්ම පළවෙනියා වුණත් ලකුණු 30% නැත්නම් කිසිම රජයේ විශ්වවිද්‍යාලයකට තේරෙන්න බැහැ.\n\nහැබැයි කලබල වෙන්න එපා! මේ පේපර් එකේ ලකුණු ඔයාගේ Z-Score එක හදන්න කිසිම විදියකින් එකතු කරන්නේ නැහැ. ඒ කියන්නේ ලකුණු 30 ගත්තත් 80 ගත්තත් Z-Score එකට කිසිම වෙනසක් නැහැ; මේක නිකම්ම 'පාස් ද, ෆේල් ද' කියලා බලන ගේට්ටුවක් විතරයි.",
          ta: "உங்கள் A/L பெறுபேறுகளில் சிறந்த Z-Score இருந்தும், Common General Test (பொதுச் சாதாரணப் பரீட்சை) புள்ளி 30%-க்குக் குறைவாக இருப்பதைப் பார்ப்பது மிகுந்த கவலையைத் தரும். அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, பொதுச் சாதாரணப் பரீட்சை 30% விதி மிகவும் கண்டிப்பானது: எந்தவொரு UGC அரச பல்கலைக்கழகப் பட்டப்படிப்புக்கும் தெரிவாக குறைந்தது 30 புள்ளிகள் (30%) எடுப்பது கட்டாயம்.\n\nநீங்கள் 3 A's பெற்று மாவட்டத்தில் முதலிடம் பிடித்திருந்தாலும், Common General Test-இல் 30% இல்லாவிட்டால் அந்த ஆண்டுக்கான UGC அனுமதி கிடைக்காது. ஆனால் பயப்பட வேண்டாம்—இந்தப் புள்ளி உங்கள் Z-Score கணக்கீட்டில் எந்தப் பாதிப்பையும் ஏற்படுத்தாது; இது வெறுமனே சித்தி/தோல்வி (Pass/Fail) அளவுகோல் மட்டுமே.",
        },
        bullets: {
          en: [
            'Minimum requirement: At least 30 marks (30%) in the Common General Test is mandatory for all UGC State Universities.',
            'Zero impact on Z-Score: Scoring 30% or 90% gives the exact same Z-Score—your Z-Score depends only on your 3 main A/L subjects.',
            "Don't give up your university dream: There are official ways to fix a failed Common General Test UGC result without losing your hard-earned grades.",
          ],
          si: [
            'අනිවාර්ය සීමාව: ඕනෙම UGC රජයේ කැම්පස් එකකට යන්න නම් Common General Test එකට අඩුම ගානේ ලකුණු 30% ක් තියෙන්නම ඕනෙ.',
            'Z-Score එකට බලපෑමක් නැහැ: ලකුණු 30 ගත්තත් 90 ගත්තත් Z-Score එක එකමයි—ඒක තීරණය වෙන්නේ ඔයාගේ ප්‍රධාන විෂයයන් 3න් විතරයි.',
            'බලාපොරොත්තු අතහරින්න එපා: මේක ෆේල් වුණා කියලා ඔයාගේ මහන්සිය අපතේ යන්නේ නැහැ, මේක හදාගන්න නිල ක්‍රම තියෙනවා.',
          ],
          ta: [
            'கட்டாயத் தேவை: அனைத்து UGC அரச பல்கலைக்கழகங்களுக்கும் பொதுச் சாதாரணப் பரீட்சை 30% (30 புள்ளிகள்) அவசியம்.',
            'Z-Score-இல் பாதிப்பு இல்லை: 30% எடுத்தாலும் 90% எடுத்தாலும் Z-Score மாறாது—அது உங்கள் 3 பிரதான A/L பாடங்களை மட்டுமே சார்ந்தது.',
            'நம்பிக்கையை இழக்காதீர்கள்: உங்கள் A/L சித்திகளை வீணாக்காமல் இதனைச் சரிசெய்ய அதிகாரப்பூர்வ வழிகள் உள்ளன.',
          ],
        },
      },
      {
        heading: {
          en: '2. The Saving Grace: How the CGT 3 Attempts Rule Protects Your Z-Score',
          si: "2. හොඳම ආරංචිය: ඔයාගේ Z-Score එක බේරගන්න 'අවස්ථා 3' නීතිය (CGT 3 Attempts)",
          ta: '2. ஆறுதலான செய்தி: உங்கள் Z-Score-ஐப் பாதுகாக்கும் 3 முயற்சிகள் விதி',
        },
        body: {
          en: "Here is the biggest relief for students and parents: you do NOT have to pass the Common General Test in the exact same sitting as your 3 main A/L subjects. Under the CGT 3 attempts rule in the UGC Admissions Handbook (2025/2026), if you already scored 30% or more in a previous A/L sitting (for example, your 1st Shy), you can combine that pass with your new 2nd Shy or 3rd Shy Z-Score to apply immediately.\n\nWhat if this was your 1st Shy (or you haven't scored 30% yet)? You don't necessarily have to re-sit all 3 main A/L subjects if you are happy with your current Z-Score. Subject to the UGC's 3-attempt limit, you can sit ONLY the Common General Test in a subsequent year as a private candidate and then apply for university admission using your earlier A/L Z-Score. Always verify exact intake eligibility and closing dates on ugc.ac.lk.",
          si: "සිසුන්ටත් දෙමාපියන්ටත් තියෙන ලොකුම අස්වැසිල්ල තමයි මේක: ඔයා ප්‍රධාන විෂයයන් 3 පාස් වුණු වාරයේදීම Common General Test එකත් 30% ගන්න ඕනෙ කියලා නීතියක් නැහැ! උදාහරණයක් විදියට, ඔයා 1st Shy එකේදී Common General Test එක 30% පාස් වෙලා, 2nd Shy එකේදී හොඳ Z-Score එකක් ගත්තත් Common General Test එක 30ට අඩු වුණා කියලා හිතන්න—එහෙම වුණොත් 1st Shy එකේ පාස් එක පාවිච්චි කරලා මේ පාරම UGC අයදුම් කරන්න පුළුවන්.\n\nහැබැයි මේක ඔයාගේ 1st Shy එක නම්, නැත්නම් කලින් කවදාවත් 30% අරන් නැත්නම් මොකද කරන්නේ? ඔයාගේ දැනට තියෙන Z-Score එක ගැන ඔයා සෑහීමකට පත් වෙනවා නම්, ආයෙත් ප්‍රධාන විෂයයන් 3ම ලියන්න ඕනෙ නැහැ. අනුමත අවස්ථා 3 ඇතුළත, ලබන අවුරුද්දේ පෞද්ගලික අයදුම්කරුවෙක් විදියට 'Common General Test එක විතරක්' ලියලා 30% අරන්, කලින් ගත්ත හොඳ Z-Score එකෙන් කැම්පස් අයදුම් කරන්න පුළුවන්. හැබැයි ඒ ඒ අවුරුද්දේ ප්‍රවේශ කොන්දේසි හරියටම ugc.ac.lk වෙබ් අඩවියෙන් බලලා තහවුරු කරගන්න මතක තියාගන්න.",
          ta: 'மாணவர்களுக்கும் பெற்றோருக்கும் உள்ள மிகப்பெரிய ஆறுதல் இதுதான்: உங்கள் 3 பிரதான A/L பாடங்களில் சித்தியடைந்த அதே அமர்விலேயே Common General Test-இலும் 30% எடுக்க வேண்டும் என்ற கட்டாயம் இல்லை. UGC அனுமதி கையேட்டின் (2025/2026) CGT 3 attempts rule-இன் கீழ், முந்தைய அமர்வில் (எ.கா: 1st Shy) ஏற்கனவே 30% அல்லது அதற்கு மேல் எடுத்திருந்தால், அதனை உங்கள் புதிய 2nd Shy அல்லது 3rd Shy Z-Score உடன் இணைத்து உடனடியாக விண்ணப்பிக்கலாம்.\n\nஇது உங்கள் 1st Shy ஆக இருந்தால் அல்லது இன்னும் 30% எடுக்கவில்லை என்றால் என்ன செய்வது? உங்கள் தற்போதைய Z-Score திருப்தியாக இருந்தால், மீண்டும் 3 பிரதான பாடங்களையும் எழுத வேண்டியதில்லை. அனுமதிக்கப்பட்ட 3 முயற்சிகளுக்குள், அடுத்த ஆண்டு தனிப்பட்ட விண்ணப்பதாரராக Common General Test மட்டும் எழுதி 30% பெற்று, உங்கள் முந்தைய Z-Score-ஐப் பயன்படுத்தி பல்கலைக்கழகத்திற்கு விண்ணப்பிக்கலாம். துல்லியமான அனுமதி விதிகளை எப்போதும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்.',
        },
        bullets: {
          en: [
            'Passed CGT earlier? Your previous 30%+ Common General Test result remains valid for your 2nd or 3rd Shy Z-Score application.',
            'Sit CGT only next year: Within your permitted 3 attempts, you can sit just the Common General Test as a private candidate to unlock your existing Z-Score.',
            'Verify intake rules: When applying in a later year with an earlier Z-Score, check the exact UGC Admissions Handbook clause on ugc.ac.lk.',
          ],
          si: [
            'කලින් පාර 30% අරන් තියෙනවද? එහෙනම් බය වෙන්න දෙයක් නැහැ—ඒ පාස් එක පාවිච්චි කරලා මේ පාර Z-Score එකෙන් කෙළින්ම අයදුම් කරන්න පුළුවන්.',
            'ලබන පාර CGT විතරක් ලියන්න පුළුවන්: ඔයාට අවස්ථා 3 ඇතුළත තව චාන්ස් තියෙනවා නම්, ලබන පාර Common General Test එක විතරක් ලියලා කලින් Z-Score එක බේරගන්න පුළුවන්.',
            'නිල නීති පරීක්ෂා කරන්න: පහුවෙනි අවුරුද්දේ කලින් Z-Score එකෙන් අයදුම් කරන කොට තියෙන විශේෂ කොන්දේසි ugc.ac.lk හරහා අනිවාර්යයෙන්ම බලන්න.',
          ],
          ta: [
            'முன்பே 30% எடுத்திருந்தால்: உங்கள் முந்தைய 30%+ சித்தி, 2nd அல்லது 3rd Shy Z-Score விண்ணப்பத்திற்குச் செல்லுபடியாகும்.',
            'அடுத்த ஆண்டு CGT மட்டும் எழுதலாம்: அனுமதிக்கப்பட்ட 3 முயற்சிகளுக்குள், தனிப்பட்ட விண்ணப்பதாரராக Common General Test மட்டும் எழுதி உங்கள் பழைய Z-Score-ஐப் பயன்படுத்தலாம்.',
            'விதிகளைச் சரிபார்க்கவும்: அடுத்த ஆண்டில் முந்தைய Z-Score-உடன் விண்ணப்பிக்கும்போது ugc.ac.lk-இல் உள்ள சமீபத்திய விதிகளை உறுதிப்படுத்தவும்.',
          ],
        },
      },
      {
        heading: {
          en: '3. Scored 27% to 29%? Apply for Re-Scrutiny Immediately',
          si: '3. ඔයාට ආවේ ලකුණු 27, 28 හෝ 29 ද? වහාම Re-Scrutiny දාන්න!',
          ta: '3. 27% முதல் 29% வரை எடுத்தீர்களா? உடனே Re-Scrutiny விண்ணப்பிக்கவும்',
        },
        body: {
          en: 'If your Common General Test mark sits right below the pass line—especially between 27 and 29 marks—your very first move should be applying for Re-Scrutiny through the Department of Examinations online portal (onlineexams.gov.lk).\n\nBecause the Common General Test is a multiple-choice / objective-style paper, even a single scanning or totalling correction of 1 to 3 marks can lift you to 30% and save you an entire year of waiting. Check doenets.lk immediately for the official re-scrutiny closing date and fee.',
          si: 'ඔයාගේ Common General Test ලකුණු තියෙන්නේ 27, 28, 29 වගේ 30ට පොඩ්ඩක් පහළින් නම්, මුලින්ම කරන්න ඕනෙ දේ තමයි විභාග දෙපාර්තමේන්තුවේ onlineexams.gov.lk වෙබ් අඩවිය හරහා Re-Scrutiny (නැවත සමීක්ෂණය) දාන එක.\n\nලකුණු 1ක් 2ක් හරි එකතු වෙලා 30% හැදුණොත්, ඔයාගේ අවුරුද්දක්ම නාස්ති නොවී මේ පාරම කැම්පස් යන්න පුළුවන් වෙනවා. ඒ නිසා ප්‍රමාද නොවී doenets.lk වෙබ් අඩවියෙන් Re-Scrutiny අවසන් දිනය සහ ගාස්තු බලලා අයදුම් කරන්න.',
          ta: 'உங்கள் Common General Test புள்ளி 30%-க்கு மிக அருகில்—குறிப்பாக 27 முதல் 29 புள்ளிகளுக்கு இடையே—இருந்தால், நீங்கள் செய்ய வேண்டிய முதல் வேலை பரீட்சைத் திணைக்களத்தின் onlineexams.gov.lk இணையதளம் மூலம் Re-Scrutiny (மீள்பரிசீலனை) விண்ணப்பிப்பதாகும்.\n\n1 முதல் 3 புள்ளிகள் மட்டுமே உயர்ந்து 30%-ஐ எட்டினாலும், உங்கள் ஒரு முழு ஆண்டு வீணாகாமல் இந்த ஆண்டே பல்கலைக்கழகம் செல்ல முடியும். எனவே doenets.lk இணையதளத்தில் இறுதித் திகதி மற்றும் கட்டணத்தை உடனடியாகச் சரிபார்க்கவும்.',
        },
        bullets: {
          en: [
            'Apply via onlineexams.gov.lk: You can request re-scrutiny for the Common General Test just like your 3 main A/L subjects.',
            'Watch UGC notices: If re-scrutiny upgrades your mark to 30%+, check ugc.ac.lk right away for the special application window for newly qualified students.',
            'Keep your payment receipt and confirmation PDF safely until the Department of Examinations releases final re-scrutiny results.',
          ],
          si: [
            'onlineexams.gov.lk හරහා අයදුම් කරන්න: ප්‍රධාන විෂයයන් 3ට වගේම Common General Test එකටත් Re-Scrutiny දාන්න පුළුවන්.',
            'UGC නිවේදන ගැන අවධානයෙන් ඉන්න: Re-Scrutiny වලින් ලකුණු 30% හැදුණොත්, අලුතින් සුදුසුකම් ලබපු සිසුන්ට අයදුම් කරන්න දෙන විශේෂ කාලය ugc.ac.lk එකෙන් බලන්න.',
            'රිසිට්පත ළඟ තියාගන්න: අවසන් ප්‍රතිඵල එනකම් ඔයා ගෙවීම් කරපු රිසිට්පත සහ PDF එක පරිස්සමින් තියාගන්න.',
          ],
          ta: [
            'onlineexams.gov.lk மூலம் விண்ணப்பிக்கவும்: 3 பிரதான பாடங்களைப் போலவே Common General Test-க்கும் Re-Scrutiny கோரலாம்.',
            'UGC அறிவித்தல்களைக் கவனிக்கவும்: Re-Scrutiny மூலம் 30%+ கிடைத்தால், புதிதாகத் தகுதி பெற்ற மாணவர்களுக்கான சிறப்பு விண்ணப்ப நடைமுறையை ugc.ac.lk-இல் உடனே பார்க்கவும்.',
            'பற்றுச்சீட்டைப் பாதுகாக்கவும்: இறுதிப் பெறுபேறுகள் வரும் வரை பணம் செலுத்திய ரசீது மற்றும் PDF-ஐப் பத்திரமாக வைத்திருக்கவும்.',
          ],
        },
      },
      {
        heading: {
          en: '4. Smart Next Steps While You Wait (Without Falling Into the 2nd-Shy Trap)',
          si: '4. ඊළඟ අවස්ථාව එනකම් කාලය අපතේ නොයවා මොකද කරන්නේ? (වැදගත් අවවාදයක්!)',
          ta: '4. காத்திருக்கும் காலத்தில் செய்ய வேண்டியவை (Section 1.7 எச்சரிக்கை)',
        },
        body: {
          en: "If re-scrutiny doesn't raise your score and you need to sit the Common General Test next year, don't let the waiting year go to waste—and more importantly, don't accidentally disqualify yourself from UGC State Universities!\n\nRemember UGC Section 1.7: while waiting to pass the Common General Test, do NOT register for a restricted free full-time government course (like NCoE, UNIVOTEC, or Ocean University). Instead, stick to completely safe options—like English/IT skill courses, CIMA/AAT/CA, OUSL, or external courses—while practicing past Common General Test papers so you breeze past 30% next time.",
          si: 'Re-Scrutiny වලින් වෙනසක් නොවී ලබන අවුරුද්දේ ආයෙත් Common General Test එක ලියන්න වුණොත්, ඒ අවුරුද්ද නිකම්ම ගෙදරට වෙලා අපතේ යවන්න එපා. හැබැයි ඊටත් වඩා වැදගත් දෙයක් තියෙනවා—නොදැනුවත්කමින් ඔයාගේ කැම්පස් වරම නැති කරගන්න එපා!\n\nUGC 1.7 වගන්තිය මතක තියාගන්න: ලබන පාර කැම්පස් යන්න බලාගෙන ඉන්න අතරේ, NCoE (විද්‍යාපීඨ), UNIVOTEC හෝ Ocean University වගේ රජයේ නොමිලේ දෙන පූර්ණ කාලීන පාඨමාලාවල ලියාපදිංචි වෙන්න එපා. ඒ වෙනුවට ඉංග්‍රීසි/IT කෝස් එකක්, CIMA/AAT වගේ වෘත්තීය පාඨමාලාවක්, හෝ OUSL වගේ ආරක්ෂිත දෙයක් කරන ගමන් පසුගිය CGT පේපර්ස් ටිකක් කරන්න. එතකොට ලබන පාර කිසිම අමාරුවක් නැතුව 30% පන්නලා කැම්පස් යන්න පුළුවන්.',
          ta: 'Re-Scrutiny மூலம் புள்ளி உயராமல் அடுத்த ஆண்டு மீண்டும் Common General Test எழுத வேண்டியிருந்தால், அந்த ஆண்டை வீணாக்க வேண்டாம்—அதைவிட முக்கியமாக, தவறுதலாக உங்கள் UGC தகுதியை இழந்துவிடாதீர்கள்!\n\nUGC பிரிவு 1.7-ஐ நினைவில் கொள்ளுங்கள்: அடுத்த ஆண்டு பல்கலைக்கழகம் செல்லக் காத்திருக்கும்போது NCoE, UNIVOTEC அல்லது Ocean University போன்ற இலவச முழுநேர அரச பாடநெறிகளில் பதிவு செய்ய வேண்டாம். அதற்குப் பதிலாக ஆங்கிலம்/IT திறன் பாடநெறிகள், CIMA/AAT/CA அல்லது OUSL போன்ற பாதுகாப்பான வழிகளைத் தேர்ந்தெடுத்து, கடந்தகால Common General Test வினாத்தாள்களைப் பயிற்சி செய்யுங்கள்.',
        },
        bullets: {
          en: [
            'Practice past CGT papers: The exam tests IQ, general knowledge, and basic reasoning—doing 5–10 past papers makes scoring 40–60% very achievable.',
            'Protect your UGC eligibility: Avoid registering for restricted free full-time state courses (Section 1.7) while waiting to clear your CGT.',
            'Check your future degrees now: Use your current Z-Score on zcore.randunu.com to see which UGC degrees you already qualify for once your 30% CGT pass is in hand.',
          ],
          si: [
            'පසුගිය පේපර්ස් කරන්න: Common General Test එකේ එන්නේ සාමාන්‍ය දැනීම සහ බුද්ධි පරීක්ෂණ ප්‍රශ්න—පසුගිය පේපර්ස් 5–10ක් කළොත් ලකුණු 40–60ක් ගන්න එක හරිම ලේසියි.',
            'කැම්පස් වරම පරිස්සම් කරගන්න: ලබන පාර අයදුම් කරන්න ඉන්න නිසා UGC 1.7 වගන්තියට අහුවෙන නොමිලේ රජයේ පාඨමාලාවල ලියාපදිංචි වෙන්න එපා.',
            'ඔයාට ලැබෙන උපාධි දැන්ම බලන්න: ලකුණු 30% ගත්ත ගමන් ඔයාගේ දැනට තියෙන Z-Score එකෙන් යන්න පුළුවන් කැම්පස් මොනවද කියලා දැන්ම බලාගෙන ඉලක්කයක් හදාගන්න.',
          ],
          ta: [
            'கடந்தகால வினாத்தாள்களைப் பயிற்சி செய்யுங்கள்: பொது அறிவு மற்றும் நுண்ணறிவு சார்ந்த இந்தப் பரீட்சையில் 5–10 கடந்தகால வினாத்தாள்களைச் செய்தாலே 40–60% எளிதாக எடுக்கலாம்.',
            'UGC தகுதியைப் பாதுகாக்கவும்: காத்திருக்கும் காலத்தில் பிரிவு 1.7-இன் கீழ் தடைசெய்யப்பட்ட இலவச முழுநேர அரச பாடநெறிகளில் பதிவு செய்ய வேண்டாம்.',
            'உங்கள் பட்டங்களை இப்போதே பார்க்கவும்: 30% பெற்றவுடன் உங்கள் தற்போதைய Z-Score-க்கு எந்தெந்த UGC பட்டங்கள் கிடைக்கும் என்பதை இப்போதே சரிபார்த்துக் கொள்ளுங்கள்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'If I failed Common General Test UGC with 28%, can I still enter a State University this year?',
          si: 'මට සාමාන්‍ය පොදු පරීක්ෂණය 30% ට අඩුවෙන් (උදා: 28%) ආවොත්, මේ අවුරුද්දේ කැම්පස් යන්න කිසිම විදියක් නැද්ද?',
          ta: 'பொதுச் சாதாரணப் பரீட்சை 30%-க்குக் குறைவாக (எ.கா: 28%) எடுத்திருந்தால், இந்த ஆண்டு அரச பல்கலைக்கழகம் செல்ல முடியாதா?',
        },
        a: {
          en: 'You can only enter this year if (1) you already scored 30% or more in a previous A/L sitting within your 3 attempts, OR (2) you apply for Re-Scrutiny via onlineexams.gov.lk and your mark is upgraded to at least 30%. Otherwise, you will need to sit and pass the Common General Test in a subsequent sitting (verify exact intake rules on ugc.ac.lk).',
          si: 'මේ අවුරුද්දේ කැම්පස් යන්න පුළුවන් ක්‍රම දෙකයි තියෙන්නේ: (1) ඔයා කලින් A/L වාරයකදී දැනටමත් Common General Test එක 30% පාස් වෙලා තියෙනවා නම්, නැත්නම් (2) onlineexams.gov.lk හරහා Re-Scrutiny දාලා ඔයාගේ ලකුණු 30% හෝ ඊට වැඩි වුණොත් විතරයි. එහෙම නැත්නම් ලබන අවුරුද්දේ ආයෙත් ලියලා 30% ගන්න වෙනවා (නිවැරදි නීති ugc.ac.lk වෙතින් බලන්න).',
          ta: 'இந்த ஆண்டு பல்கலைக்கழகம் செல்ல இரண்டு வழிகள் மட்டுமே உள்ளன: (1) முந்தைய A/L அமர்வில் ஏற்கனவே 30% அல்லது அதற்கு மேல் எடுத்திருந்தால், அல்லது (2) onlineexams.gov.lk மூலம் Re-Scrutiny விண்ணப்பித்து உங்கள் புள்ளி 30%+ ஆக உயர்ந்தால் மட்டுமே. இல்லையெனில் அடுத்த அமர்வில் எழுதி 30% பெற வேண்டும் (சரியான விதிகளை ugc.ac.lk-இல் சரிபார்க்கவும்).',
        },
      },
      {
        q: {
          en: 'Does my Common General Test mark affect my Z-Score?',
          si: 'Common General Test එකේ ලකුණු මගේ Z-Score එකට බලපානවද?',
          ta: 'Common General Test புள்ளி எனது Z-Score-ஐப் பாதிக்குமா?',
        },
        a: {
          en: 'No. Under the Common General Test 30% rule Sri Lanka, your CGT score has zero effect on your Z-Score calculation. Your Z-Score is calculated strictly from your 3 main A/L subjects—the CGT is purely a 30% pass/fail eligibility gate.',
          si: 'කොහෙත්ම නැහැ. Common General Test එකේ ලකුණු Z-Score එක හදන්න ගන්නේ නැහැ. Z-Score එක හැදෙන්නේ ඔයාගේ ප්‍රධාන විෂයයන් 3න් විතරයි. ලකුණු 30% තියෙනවද නැද්ද කියලා බලන එක විතරයි මෙතනදී වෙන්නේ.',
          ta: 'இல்லை. உங்கள் Common General Test புள்ளி Z-Score கணக்கீட்டில் எந்தப் பாதிப்பையும் ஏற்படுத்தாது. Z-Score உங்கள் 3 பிரதான A/L பாடங்களிலிருந்து மட்டுமே கணக்கிடப்படுகிறது; CGT வெறுமனே 30% தகுதி அளவுகோல் மட்டுமே.',
        },
      },
      {
        q: {
          en: 'How does the CGT 3 attempts rule work if I only want to re-sit the Common General Test?',
          si: "මට ආයෙත් Common General Test එක විතරක් ලියන්න ඕනෙ නම් 'අවස්ථා 3 නීතිය' (CGT 3 attempts rule) වැඩ කරන්නේ කොහොමද?",
          ta: 'Common General Test மட்டும் மீண்டும் எழுத விரும்பினால் CGT 3 attempts rule எவ்வாறு செயல்படும்?',
        },
        a: {
          en: 'Under UGC rules, you are allowed up to 3 attempts to qualify for university admission. If you still have an attempt left and are happy with your existing 3-subject A/L Z-Score, you can register as a private candidate to sit ONLY the Common General Test next year and then apply to the UGC once you score 30%+—always confirm exact intake eligibility on ugc.ac.lk.',
          si: 'UGC නීති අනුව විශ්වවිද්‍යාල ප්‍රවේශය සඳහා ඔයාට උපරිම අවස්ථා 3ක් ලැබෙනවා. ඔයාට තව අවස්ථාවක් ඉතුරු වෙලා තියෙනවා නම් සහ කලින් ගත්ත Z-Score එක හොඳටම ඇති නම්, ලබන අවුරුද්දේ පෞද්ගලික අයදුම්කරුවෙක් විදියට Common General Test එක විතරක් ලියලා 30% අරන් කැම්පස් අයදුම් කරන්න පුළුවන්. හැබැයි අදාළ අවුරුද්දේ නීති ugc.ac.lk එකෙන් අනිවාර්යයෙන්ම බලන්න.',
          ta: 'UGC விதிகளின்படி, பல்கலைக்கழக அனுமதிக்கு அதிகபட்சம் 3 முயற்சிகள் அனுமதிக்கப்படுகின்றன. உங்களுக்கு இன்னும் முயற்சி மீதமிருந்து, தற்போதைய Z-Score திருப்தியாக இருந்தால், அடுத்த ஆண்டு தனிப்பட்ட விண்ணப்பதாரராக Common General Test மட்டும் எழுதி 30%+ பெற்ற பின் UGC-க்கு விண்ணப்பிக்கலாம்—எப்போதும் ugc.ac.lk-இல் இறுதி விதிகளை உறுதிப்படுத்தவும்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Check Your Z-Score & UGC Eligibility →',
        si: 'ඔබේ Z-Score සහ UGC සුදුසුකම් පරීක්ෂා කරන්න →',
        ta: 'உங்கள் Z-Score & UGC தகுதியைச் சரிபார்க்கவும் →',
      },
      href: '/finder',
    },
  },
  {
    slug: 'ugc-aptitude-tests-2026-guide',
    image: '/blog/aptitude-tests.jpg',
    imageAlt: {
      en: 'Editorial illustration of a compass rose surrounded by architecture, design, computing, film, and sports icons representing Sri Lanka UGC Aptitude Test degrees',
      si: 'වාස්තු විද්‍යාව, නිර්මාණකරණය, IT, සිනමා සහ ක්‍රීඩා ඇතුළු UGC අභියෝග්‍යතා පරීක්ෂණ උපාධි නිරූපණය කරන චිත්‍ර සටහන',
      ta: 'கட்டிடக்கலை, வடிவமைப்பு, கணினி, திரைப்படம் மற்றும் விளையாட்டு ஆகிய UGC உளச்சார்புப் பரீட்சைப் பட்டங்களைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'UGC Rules',
    keywords: [
      'UGC aptitude test 2026 Sri Lanka',
      'Moratuwa architecture aptitude test',
      'UCSC aptitude test',
      'UGC අභියෝග්‍යතා පරීක්ෂණ',
      'UGC உளச்சார்புப் பரீட்சை',
    ],
    title: {
      en: 'UGC Aptitude Test 2026 Sri Lanka: 24 Degrees Needing an Exam',
      si: 'UGC අභියෝග්‍යතා පරීක්ෂණ 2026: වෙනම විභාගයක් ඕනේ කැම්පස් උපාධි 24',
      ta: 'UGC உளச்சார்புப் பரீட்சை 2026: தனிப் பரீட்சை உள்ள 24 பட்டங்கள்',
    },
    excerpt: {
      en: 'Complete UGC aptitude test 2026 Sri Lanka guide: learn how the Moratuwa architecture aptitude test, UCSC aptitude test & 24 UGC exam degrees work.',
      si: 'UGC අභියෝග්‍යතා පරීක්ෂණ 2026 ගැන සරලව දැනගන්න. Moratuwa Architecture, UCSC ඇතුළු වෙනම විභාගයක් ලියන්න ඕනේ කැම්පස් උපාධි 24ට ඇප්ලයි කරන හැටි මෙහි ඇත.',
      ta: 'UGC உளச்சார்புப் பரீட்சை 2026 வழிகாட்டி: Moratuwa Architecture, UCSC aptitude test உட்பட தனிப் பரீட்சை தேவைப்படும் 24 UGC பட்டங்களுக்கு விண்ணப்பிக்கும் முறை.',
    },
    sections: [
      {
        heading: {
          en: '1. The #1 Mistake: Why Adding the Uni-Code on ugc.ac.lk Is NOT Enough',
          si: '1. ගොඩක් අය කරන ලොකුම වැරැද්ද: ugc.ac.lk එකේ Uni-Code දැම්මා විතරක් මදි!',
          ta: '1. மிகப்பெரிய தவறு: ugc.ac.lk-இல் Uni-Code சேர்ப்பது மட்டும் போதாது!',
        },
        body: {
          en: "Every year, hundreds of students with great Z-Scores miss out on dream degrees like Architecture, Design, or Information Systems because of one simple misunderstanding about the UGC aptitude test 2026 Sri Lanka process.\n\nUnder the official UGC Admissions Handbook (2025/2026), listing an Aptitude Test degree's Uni-Code on your online UGC application does NOT automatically register you for its exam. You must complete TWO separate steps: (1) include the Uni-Code in your UGC preference list on ugc.ac.lk, AND (2) submit a separate Aptitude Test application directly to each university conducting that exam before its own closing date.",
          si: 'හැම අවුරුද්දකම හොඳ Z-Score ගත්ත ළමයි සිය ගාණකට Architecture, Design, Information Systems වගේ සුපිරි කැම්පස් උපාධි මිස් වෙන්නේ එකම එක පොඩි අතපසුවීමක් නිසා.\n\nසරලවම කිව්වොත්, UGC අභියෝග්‍යතා පරීක්ෂණ (Aptitude Test) තියෙන උපාධියක Uni-Code එක ඔයාගේ UGC online ඇප්ලිකේෂන් එකේ දැම්මා කියලා ඔයා ඒ විභාගෙට රෙජිස්ටර් වෙන්නේ නෑ! UGC අත්පොත (2025/2026) අනුව ඔයා වැඩ දෙකක්ම කරන්න ඕනේ: පළවෙනි එක ugc.ac.lk එකේ මනාප ලැයිස්තුවට Uni-Code එක දාන එක; දෙවෙනි එක ඒ විභාගය තියන ඒ ඒ කැම්පස් එකට වෙනම Aptitude Test ඇප්ලිකේෂන් එකක් ඩෙඩ්ලයින් එකට කලින් දාන එකයි.',
          ta: 'ஒவ்வொரு ஆண்டும் சிறந்த Z-Score பெற்ற நூற்றுக்கணக்கான மாணவர்கள், UGC உளச்சார்புப் பரீட்சை (UGC aptitude test 2026 Sri Lanka) நடைமுறையைத் தவறாகப் புரிந்துகொண்டதால் Architecture, Design அல்லது Information Systems போன்ற கனவுப் பட்டங்களை இழக்கின்றனர்.\n\nஅதிகாரப்பூர்வ UGC கையேட்டின் (2025/2026) படி, ugc.ac.lk இணையதளத்தில் Uni-Code-ஐச் சேர்ப்பது உங்களைத் தானாகவே பரீட்சைக்குப் பதிவு செய்யாது. நீங்கள் இரண்டு படிகளைச் செய்ய வேண்டும்: (1) ugc.ac.lk விருப்பப் பட்டியலில் Uni-Code சேர்ப்பது, மற்றும் (2) அந்தப் பரீட்சையை நடத்தும் பல்கலைக்கழகத்திற்கு அதன் இறுதித் திகதிக்குள் தனியாக Aptitude Test விண்ணப்பம் சமர்ப்பிப்பது.',
        },
        bullets: {
          en: [
            "Two-step rule: Apply on ugc.ac.lk for the Uni-Code AND apply directly on the relevant university's website for the Aptitude Test.",
            'University deadlines are independent—some open and close before or shortly after the main UGC closing date.',
            "If you miss the university's Aptitude Test or fail it, the UGC computer simply skips that Uni-Code and moves to your next preference.",
          ],
          si: [
            'පියවර දෙකම අනිවාර්යයි: ugc.ac.lk එකේ Uni-Code දාන්න + අදාළ කැම්පස් එකේ වෙබ් අඩවියෙන් වෙනම Aptitude Test ඇප්ලයි කරන්න.',
            'එක එක කැම්පස් වල ඩෙඩ්ලයින් වෙනස්—සමහර ඒවා UGC අවසන් දවසට කලින් හරි පොඩ්ඩක් පස්සේ හරි වහනවා.',
            'Aptitude Test එක මිස් වුණොත් හරි ෆේල් වුණොත් හරි, UGC සිස්ටම් එක ඒ Uni-Code එක අතෑරලා ඔයාගේ ඊළඟ මනාපය බලනවා.',
          ],
          ta: [
            'இரு படி விதி: ugc.ac.lk-இல் Uni-Code சேர்க்கவும் + சம்பந்தப்பட்ட பல்கலைக்கழக இணையதளத்தில் Aptitude Test-க்குத் தனியாக விண்ணப்பிக்கவும்.',
            'பல்கலைக்கழகங்களின் இறுதித் திகதிகள் தனித்தனியானவை—சில UGC இறுதித் திகதிக்கு முன்னரோ அல்லது உடனடியாகப் பின்னரோ மூடப்படலாம்.',
            'Aptitude Test-ஐத் தவறவிட்டாலோ அல்லது சித்தியடையாவிட்டாலோ, UGC கணினி அந்த Uni-Code-ஐத் தவிர்த்து உங்கள் அடுத்த விருப்பத்தைச் சரிபார்க்கும்.',
          ],
        },
      },
      {
        heading: {
          en: '2. Major Degrees Requiring an Aptitude Test (Moratuwa, UCSC & More)',
          si: '2. Aptitude Test ලියන්න ඕනේ ප්‍රධානම කැම්පස් උපාධි මොනවද? (Moratuwa, UCSC සහ තවත්)',
          ta: '2. Aptitude Test தேவைப்படும் முக்கிய பட்டங்கள் (Moratuwa, UCSC & பிற)',
        },
        body: {
          en: "Across Sri Lanka's state universities, roughly 24 degree programmes / Uni-Codes require passing an Aptitude Test, practical exam, or interview. These tests are designed to measure specialized skills—like spatial creativity, logical problem-solving, physical fitness, or language fluency—that standard A/L papers don't always capture.\n\nDepending on the university, a single test may cover multiple campuses (for instance, the joint UCSC aptitude test covers Information Systems at UCSC, Sri Jayewardenepura, and Sabaragamuwa), while other universities conduct their own exams.",
          si: 'ලංකාවේ රජයේ කැම්පස් වල උපාධි / Uni-Codes 24ක් විතර තියෙනවා Aptitude Test එකක්, ප්‍රායෝගික පරීක්ෂණයක් හරි ඉන්ටර්වීව් එකක් හරි පාස් වෙන්න ඕනේ. සාමාන්‍ය A/L පේපර් එකකින් මනින්න බැරි නිර්මාණශීලී හැකියාව, තර්කන හැකියාව, ශාරීරික යෝග්‍යතාව හෝ භාෂා දැනුම තමයි මේවයින් බලන්නේ.\n\nසමහර වෙලාවට එකම විභාගයෙන් කැම්පස් කීපයක්ම ආවරණය වෙනවා (උදාහරණයක් විදිහට UCSC aptitude test එකෙන් UCSC, ජපුර සහ සබරගමුවේ Information Systems කෝස් වලට බලනවා). හැබැයි අනිත් ගොඩක් කැම්පස් වෙන වෙනම විභාග තියනවා.',
          ta: 'இலங்கையின் அரச பல்கலைக்கழகங்களில் சுமார் 24 பட்டப்படிப்புகள் / Uni-Codes-க்கு Aptitude Test, செய்முறைப் பரீட்சை அல்லது நேர்முகத் தேர்வு அவசியம். சாதாரண A/L பரீட்சைகளில் அளவிட முடியாத படைப்பாற்றல், தர்க்கரீதியான சிந்தனை, உடற்தகுதி அல்லது மொழித் திறனை இவை பரிசோதிக்கின்றன.\n\nசில சமயங்களில் ஒரு பரீட்சை பல பல்கலைக்கழகங்களை உள்ளடக்கும் (எ.கா: UCSC aptitude test மூலம் UCSC, ஸ்ரீ ஜயவர்தனபுர மற்றும் சபரகமுவ Information Systems பாடநெறிகள்). ஏனைய பல்கலைக்கழகங்கள் தனித்தனியாகப் பரீட்சை நடத்துகின்றன.',
        },
        bullets: {
          en: [
            'University of Moratuwa: Architecture (Moratuwa architecture aptitude test), Landscape Architecture, Fashion Design & Product Development, Design, and Facilities Management.',
            'Computing & IT: Information Systems (joint UCSC aptitude test for UCSC, USJ & Sabaragamuwa) and Information Technology & Management (IT & M at Moratuwa, where applicable—verify current handbook).',
            'Sports, Media, Languages & Arts: Sports Science & Management (Sabaragamuwa, USJ, Kelaniya), Film & Television Studies (Kelaniya), Translation Studies, and Performing Arts / Visual Arts (UVPA & Eastern/Jaffna).',
          ],
          si: [
            'මොරටුව විශ්වවිද්‍යාලය: Architecture (Moratuwa architecture aptitude test), Landscape Architecture, Fashion Design & Product Development, Design සහ Facilities Management.',
            'IT සහ පරිගණක අංශය: Information Systems (UCSC, ජපුර සහ සබරගමුව සඳහා UCSC aptitude test එක) සහ අදාළ වන IT & Management පාඨමාලා (අලුත්ම අත්පොතෙන් චෙක් කරන්න).',
            'ක්‍රීඩා, මාධ්‍ය, භාෂා සහ කලා: Sports Science & Management (සබරගමුව, ජපුර, කැලණිය), Film & Television Studies (කැලණිය), Translation Studies සහ සෞන්දර්ය / රංග කලා (UVPA, නැගෙනහිර සහ යාපනය).',
          ],
          ta: [
            'மொறட்டுவ பல்கலைக்கழகம்: Architecture (Moratuwa architecture aptitude test), Landscape Architecture, Fashion Design & Product Development, Design மற்றும் Facilities Management.',
            'கணினி & IT: Information Systems (UCSC, USJ & சபரகமுவ ஆகியவற்றுக்கான UCSC aptitude test) மற்றும் பொருந்தக்கூடிய IT & Management பாடநெறிகள்.',
            'விளையாட்டு, ஊடகம், மொழி & கலை: Sports Science & Management (சபரகமுவ, USJ, களனி), Film & Television Studies (களனி), Translation Studies மற்றும் நிகழ்த்து கலைகள் / காட்சிக் கலைகள் (UVPA & கிழக்கு/யாழ்ப்பாணம்).',
          ],
        },
      },
      {
        heading: {
          en: '3. How Final Selection Works: Aptitude Test Pass + Z-Score',
          si: '3. කැම්පස් සිලෙක්ට් වෙන්නේ කොහොමද? Aptitude Test පාස් + Z-Score',
          ta: '3. இறுதித் தெரிவு எவ்வாறு நடக்கும்? Aptitude Test சித்தி + Z-Score',
        },
        body: {
          en: "Passing the Aptitude Test does not automatically guarantee a seat, and having a high Z-Score does not excuse you from the test. Think of the Aptitude Test as a mandatory 'entry gate'—once the university confirms you passed, it sends your qualified status directly to the UGC.\n\nFrom there, the UGC selects students from the passed pool based on Z-Score merit. Importantly, many Aptitude Test degrees select students on 100% All-Island Merit (meaning no district quota applies), which makes them an especially valuable opportunity for students in high-cutoff districts!",
          si: "Aptitude Test එක පාස් වුණ පමණින්ම කැම්පස් ආසනේ ෂුවර් වෙන්නේ නෑ; ඒ වගේම Z-Score එක කොච්චර වැඩි වුණත් විභාගය පාස් නොවී යන්නත් බෑ. සරලවම හිතන්න Aptitude Test එක කියන්නේ 'ඇතුළු වෙන ගේට්ටුව' වගේ. ඔයා විභාගය පාස් වුණාම, කැම්පස් එකෙන් ඒ ලැයිස්තුව කෙළින්ම UGC එකට යවනවා.\n\nඊට පස්සේ UGC එක කරන්නේ විභාගය පාස් වුණ අය අතරින් Z-Score එක වැඩිම අයව තෝරගන්න එකයි. මෙතන තියෙන ලොකුම වාසිය තමයි ගොඩක් Aptitude Test උපාධි තෝරන්නේ 100% All-Island Merit එකෙන් (දිස්ත්‍රික් කෝටාවක් නැතුව). ඒ නිසා කඩඉම් ලකුණු ගොඩක් වැඩි දිස්ත්‍රික්ක වල ඉන්න ළමයින්ට මේක සුපිරිම චාන්ස් එකක්!",
          ta: "Aptitude Test-இல் சித்தியடைவது மட்டும் ஆசனத்தை உறுதி செய்யாது; அதேபோல் அதிக Z-Score இருந்தாலும் பரீட்சையில் சித்தியடையாமல் சேர முடியாது. Aptitude Test என்பது ஒரு கட்டாய 'நுழைவாயில்' போன்றது—நீங்கள் சித்தியடைந்ததும் பல்கலைக்கழகம் அந்தப் பட்டியலை நேரடியாக UGC-க்கு அனுப்பும்.\n\nஅதன்பிறகு, சித்தியடைந்தவர்களிடையே Z-Score திறமை அடிப்படையில் UGC மாணவர்களைத் தெரிவு செய்யும். பல Aptitude Test பட்டங்கள் 100% அகில இலங்கை திறமை (All-Island Merit) அடிப்படையில் தெரிவு செய்யப்படுவதால், அதிக வெட்டுப்புள்ளி கொண்ட மாவட்ட மாணவர்களுக்கு இது மிகச்சிறந்த வாய்ப்பாகும்!",
        },
        bullets: {
          en: [
            "Step 1 (Gate): Pass the university's Aptitude Test, practical exam, or interview.",
            'Step 2 (Ranking): Compete among passed candidates using your A/L Z-Score (and minimum subject/O/L requirements).',
            "Many Aptitude Test courses use 100% All-Island Merit—check each course's exact quota rule in the UGC Handbook on ugc.ac.lk.",
          ],
          si: [
            'පියවර 1: කැම්පස් එකෙන් තියන Aptitude Test එක, ප්‍රායෝගික පරීක්ෂණය හරි ඉන්ටර්වීව් එක හරි පාස් වෙන්න.',
            'පියවර 2: පාස් වුණ අය අතරේ ඔයාගේ A/L Z-Score එකෙන් (සහ අවම විෂය/O/L සුදුසුකම් එක්ක) තරග කරන්න.',
            'ගොඩක් Aptitude Test කෝස් 100% All-Island Merit නිසා ඒ ඒ උපාධියේ නීති ugc.ac.lk අත්පොතෙන් චෙක් කරන්න.',
          ],
          ta: [
            'படி 1: பல்கலைக்கழகம் நடத்தும் Aptitude Test, செய்முறை அல்லது நேர்முகத் தேர்வில் சித்தியடையுங்கள்.',
            'படி 2: சித்தியடைந்தவர்களிடையே உங்கள் A/L Z-Score (மற்றும் குறைந்தபட்ச பாட/O/L தகுதிகள்) மூலம் போட்டியிடுங்கள்.',
            'பல Aptitude Test பாடநெறிகள் 100% All-Island Merit அடிப்படையிலானவை—ஒவ்வொரு பாடநெறியின் விதிகளையும் ugc.ac.lk-இல் சரிபார்க்கவும்.',
          ],
        },
      },
      {
        heading: {
          en: '4. How to Stay Updated & Never Miss a University Deadline',
          si: '4. කැම්පස් ඩෙඩ්ලයින් මිස් නොවී හරියටම අප්ඩේට් වෙලා ඉන්නේ කොහොමද?',
          ta: '4. பல்கலைக்கழக இறுதித் திகதிகளைத் தவறவிடாமல் இருப்பது எப்படி?',
        },
        body: {
          en: 'Because each state university announces its own Aptitude Test application window, exam fees, and test dates separately, there is no single closing date for all 24 courses. Never rely on forwarded WhatsApp messages or outdated dates from last year.\n\nAs soon as A/L results and the UGC Handbook are released, start checking ugc.ac.lk, the official Sunday newspaper Gazette notices, and the admissions pages of universities you are targeting (like uom.lk, ucsc.cmb.ac.lk, sjp.ac.lk, and kln.ac.lk) at least twice a week.',
          si: 'එක එක රජයේ කැම්පස් එක තමන්ගේ Aptitude Test ඇප්ලිකේෂන් කැඳවන දින, විභාග ගාස්තු සහ විභාග දින වෙන වෙනම නිවේදනය කරන නිසා, මේ උපාධි 24ටම එකම අන්තිම දවසක් නෑ. ඒ නිසා WhatsApp වල ෂෙයාර් වෙන පරණ පෝස්ට් විශ්වාස කරන්න යන්න එපා!\n\nA/L රිසල්ට් සහ UGC අත්පොත ආපු ගමන්ම, ugc.ac.lk වෙබ් අඩවිය, ඉරිදා පත්තර වල නිල දැන්වීම් සහ ඔයා ටාගට් කරන කැම්පස් වල වෙබ් අඩවි (uom.lk, ucsc.cmb.ac.lk, sjp.ac.lk, kln.ac.lk වගේ) සතියට දෙපාරක්වත් චෙක් කරන්න පුරුදු වෙන්න.',
          ta: 'ஒவ்வொரு அரச பல்கலைக்கழகமும் தனது Aptitude Test விண்ணப்பத் திகதி, கட்டணம் மற்றும் பரீட்சைத் திகதியைத் தனியாக அறிவிப்பதால், 24 பாடநெறிகளுக்கும் ஒரே இறுதித் திகதி கிடையாது. கடந்த ஆண்டின் பழைய திகதிகளையோ அல்லது WhatsApp வதந்திகளையோ நம்ப வேண்டாம்.\n\nA/L பெறுபேறுகள் மற்றும் UGC கையேடு வெளியானவுடன், ugc.ac.lk, ஞாயிறு பத்திரிகை அறிவித்தல்கள் மற்றும் நீங்கள் இலக்கு வைக்கும் பல்கலைக்கழக இணையதளங்களை (uom.lk, ucsc.cmb.ac.lk, sjp.ac.lk, kln.ac.lk) வாரத்திற்கு இருமுறையாவது சரிபார்க்கவும்.',
        },
        bullets: {
          en: [
            'Bookmark the official admissions pages of your target universities and check ugc.ac.lk regularly for consolidated Aptitude Test notices.',
            "Verify exact exam fees, payment slip instructions, and required documents (NIC, A/L results sheet, O/L certificate) directly from each university's notice.",
            'If two Aptitude Tests fall on different dates, you are free to sit for multiple exams to maximize your university options.',
          ],
          si: [
            'ඔයා යන්න ආස කැම්පස් වල නිල වෙබ් අඩවි බුක්මාක් කරගෙන තියාගන්න; ugc.ac.lk එකේ Aptitude Test නිවේදනත් නිතර බලන්න.',
            'විභාග ගාස්තු, බැංකු රිසිට් විස්තර සහ අවශ්‍ය ලියකියවිලි (NIC, A/L රිසල්ට් ෂීට්, O/L සහතික) ඒ ඒ කැම්පස් එකේ නිල දැන්වීමෙන්ම තහවුරු කරගන්න.',
            'විභාග දින ගැටෙන්නේ නැත්නම්, ඔයාට කැම්පස් අවස්ථා වැඩි කරගන්න Aptitude Tests කීපයකට වුණත් ලියන්න පුළුවන්.',
          ],
          ta: [
            'நீங்கள் விரும்பும் பல்கலைக்கழக இணையதளங்களை bookmark செய்து, ugc.ac.lk-இல் வெளியாகும் Aptitude Test அறிவிப்புகளைத் தொடர்ந்து பாருங்கள்.',
            'பரீட்சைக் கட்டணம், வங்கிப் பற்றுச்சீட்டு மற்றும் தேவையான ஆவணங்களை (NIC, A/L பெறுபேறு, O/L சான்றிதழ்) அந்தந்தப் பல்கலைக்கழக அறிவிப்பில் உறுதிப்படுத்தவும்.',
            'பரீட்சைத் திகதிகள் மோதாமல் இருந்தால், உங்கள் வாய்ப்புகளை அதிகரிக்கப் பல Aptitude Test-களுக்குத் தோற்றலாம்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'How do I apply for the Moratuwa architecture aptitude test and other UGC aptitude test 2026 Sri Lanka exams?',
          si: 'Moratuwa architecture aptitude test එකට සහ අනිත් UGC අභියෝග්‍යතා පරීක්ෂණ වලට ඇප්ලයි කරන්නේ කොහොමද?',
          ta: 'Moratuwa architecture aptitude test மற்றும் ஏனைய UGC உளச்சார்புப் பரீட்சை 2026-க்கு எவ்வாறு விண்ணப்பிப்பது?',
        },
        a: {
          en: "You must apply twice: first include the course's Uni-Code in your online UGC application at ugc.ac.lk, and second submit a separate online Aptitude Test application directly on the university's portal (such as uom.lk for Moratuwa Architecture) before its specific deadline.",
          si: 'දෙතැනකට ඇප්ලයි කරන්න ඕනේ: පළවෙනි එක ugc.ac.lk එකේ ඔයාගේ UGC මනාප ලැයිස්තුවට ඒ Uni-Code එක දාන එක; දෙවෙනි එක ඒ කැම්පස් එකේ වෙබ් අඩවියට ගිහින් (උදා: Moratuwa Architecture සඳහා uom.lk) නියමිත ඩෙඩ්ලයින් එකට කලින් වෙනම Aptitude Test ඇප්ලිකේෂන් එක දාන එකයි.',
          ta: 'நீங்கள் இருமுறை விண்ணப்பிக்க வேண்டும்: முதலில் ugc.ac.lk-இல் உங்கள் UGC விண்ணப்பத்தில் அந்த Uni-Code-ஐச் சேர்க்கவும்; இரண்டாவதாக அந்தப் பல்கலைக்கழக இணையதளத்தில் (எ.கா: Moratuwa Architecture-க்கு uom.lk) அதன் இறுதித் திகதிக்குள் தனியாக Aptitude Test-க்கு விண்ணப்பிக்கவும்.',
        },
      },
      {
        q: {
          en: 'Does the UCSC aptitude test cover Information Systems at other universities too?',
          si: 'UCSC aptitude test එකෙන් අනිත් කැම්පස් වල Information Systems උපාධිත් ආවරණය වෙනවද?',
          ta: 'UCSC aptitude test ஏனைய பல்கலைக்கழகங்களின் Information Systems பட்டங்களையும் உள்ளடக்குமா?',
        },
        a: {
          en: 'Historically, the Information Systems Aptitude Test has been jointly conducted for UCSC, the University of Sri Jayewardenepura, and Sabaragamuwa University—meaning one test can qualify you for those campuses if you list their Uni-Codes. Always verify the exact arrangement for 2026 on ugc.ac.lk and ucsc.cmb.ac.lk.',
          si: 'සාමාන්‍යයෙන් Information Systems Aptitude Test එක UCSC, ශ්‍රී ජයවර්ධනපුර සහ සබරගමුව කැම්පස් තුනටම එකට තමයි තියන්නේ. ඒ නිසා ඔයා ඒ Uni-Codes ඔක්කොම දැම්මොත් එක විභාගයෙන්ම තුනටම සුදුසුකම් ලැබෙනවා. හැබැයි 2026 අලුත්ම ක්‍රමය ugc.ac.lk සහ ucsc.cmb.ac.lk එකෙන් තහවුරු කරගන්න.',
          ta: 'பொதுவாக Information Systems உளச்சார்புப் பரீட்சை UCSC, ஸ்ரீ ஜயவர்தனபுர மற்றும் சபரகமுவ பல்கலைக்கழகங்களுக்கு இணைந்து நடத்தப்படுகிறது—எனவே அவற்றின் Uni-Codes-ஐச் சேர்த்திருந்தால் ஒரு பரீட்சை மூலம் அனைத்திற்கும் தகுதி பெறலாம். 2026 விதிகளை ugc.ac.lk மற்றும் ucsc.cmb.ac.lk-இல் உறுதிப்படுத்தவும்.',
        },
      },
      {
        q: {
          en: 'What happens if I fail an Aptitude Test after putting it as Preference #1 on my UGC list?',
          si: 'මගේ UGC මනාප ලැයිස්තුවේ අංක 1ට දාපු කෝස් එකේ Aptitude Test එක ෆේල් වුණොත් මොකද වෙන්නේ?',
          ta: 'எனது UGC பட்டியலில் #1-இல் வைத்த பாடநெறியின் Aptitude Test-இல் சித்தியடையாவிட்டால் என்ன நடக்கும்?',
        },
        a: {
          en: 'There is zero penalty to the rest of your UGC application. The UGC computer simply skips Preference #1 and evaluates Preference #2, #3, and so on using your full Z-Score.',
          si: 'කිසිම ප්‍රශ්නයක් හරි පාඩුවක් හරි වෙන්නේ නෑ! UGC කම්පියුටර් සිස්ටම් එක අංක 1 අතෑරලා, ඊළඟ තත්පරේම ඔයාගේ සම්පූර්ණ Z-Score එකෙන් අංක 2, 3 පිළිවෙළට චෙක් කරනවා.',
          ta: 'உங்கள் ஏனைய UGC தெரிவுகளுக்கு எந்தப் பாதிப்பும் இல்லை. UGC கணினி #1-ஐத் தவிர்த்து, உங்கள் முழு Z-Score-உடன் #2, #3 என அடுத்தடுத்த விருப்பங்களைச் சரிபார்க்கும்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Browse All UGC Degrees & Aptitude Requirements →',
        si: 'සියලුම UGC උපාධි සහ Aptitude Test විස්තර බලන්න →',
        ta: 'அனைத்து UGC பட்டங்கள் & உளச்சார்புத் தேவைகளைப் பார்க்கவும் →',
      },
      href: '/degrees',
    },
  },
  {
    slug: 'ugc-appeals-and-sports-quota-guide',
    image: '/blog/ugc-appeals-sports.jpg',
    imageAlt: {
      en: 'Editorial illustration pairing an official appeal envelope and shield with a golden sports laurel medal and graduation cap rising toward a campus archway',
      si: 'නිල UGC අභියාචනා ක්‍රියාවලිය සහ ජාතික ක්‍රීඩා කෝටා පදක්කම හරහා විශ්වවිද්‍යාල ප්‍රවේශය නිරූපණය කරන චිත්‍ර සටහන',
      ta: 'அதிகாரப்பூர்வ UGC மேன்முறையீடு மற்றும் விளையாட்டு ஒதுக்கீட்டுப் பதக்கத்தின் மூலம் பல்கலைக்கழக அனுமதியைக் காட்டும் விளக்கப்படம்',
    },
    publishedAt: '2026-12-28',
    readTimeMin: 5,
    category: 'UGC Rules',
    keywords: [
      'UGC appeal online Sri Lanka',
      'UGC sports quota university admission',
      'how to appeal UGC selection',
      'UGC අභියාචනා ඉදිරිපත් කිරීම',
      'UGC மேன்முறையீடு 2026',
    ],
    title: {
      en: 'UGC Appeal Online Sri Lanka & Sports Quota Admission Guide',
      si: 'UGC අභියාචනා ඉදිරිපත් කිරීම සහ ක්‍රීඩා කෝටාව (Sports Quota) මාර්ගෝපදේශය',
      ta: 'UGC மேன்முறையீடு 2026 & விளையாட்டு ஒதுக்கீடு (Sports Quota) வழிகாட்டி',
    },
    excerpt: {
      en: 'Learn how to appeal UGC selection with UGC appeal online Sri Lanka rules. Explore UGC sports quota university admission, cutoffs & special intakes.',
      si: 'UGC අභියාචනා ඉදිරිපත් කිරීම හරියටම කරන්නේ කොහොමද? UGC Appeal නීති, කඩඉම් ලකුණු, ක්‍රීඩා කෝටාව (Sports Quota) සහ විශේෂ ප්‍රවේශ ගැන මෙතනින් බලන්න.',
      ta: 'UGC மேன்முறையீடு 2026 எவ்வாறு செய்வது? UGC Appeal விதிகள், Z-Score வெட்டுப்புள்ளி மற்றும் விளையாட்டு ஒதுக்கீடு (Sports Quota) அனுமதி பற்றி அறிக.',
    },
    sections: [
      {
        heading: {
          en: '1. What the UGC Appeal Online Sri Lanka Process Actually Allows',
          si: '1. UGC අභියාචනා ඉදිරිපත් කිරීම (UGC Appeal) හරහා සැබවින්ම කරගන්න පුළුවන් මොනවද?',
          ta: '1. UGC மேன்முறையீடு 2026 (UGC Appeal) மூலம் உண்மையில் என்ன செய்ய முடியும்?',
        },
        body: {
          en: "When the UGC releases annual Z-Score cutoffs and university selections, many students realize they made a mistake on their Uni-Code list—like forgetting to include a degree they actually qualify for, or getting selected to a distant university when they have valid grounds for a change. That is exactly what the official UGC appeal online Sri Lanka portal is built for.\n\nUnder the UGC Admissions Handbook (2025/2026), knowing how to appeal UGC selection starts with understanding valid appeal grounds. You can submit an online appeal if your Z-Score is HIGHER than or equal to your district's cutoff for a course you forgot to list, if you need to correct an administrative or data error in your selection, or if you are requesting a university transfer/change of course under approved UGC grounds (such as severe medical reasons or valid vacancies).",
          si: "UGC කඩඉම් ලකුණු සහ කැම්පස් තේරීම් ආවම ගොඩක් සිසුන්ට හිතෙනවා 'අපරාදේ, මට සුදුසුකම් තිබුණු ඒ උපාධිය Uni-Code ලැයිස්තුවට දාන්න අමතක වුණානේ!' කියලා. එහෙම නැත්නම් සාධාරණ හේතුවක් නිසා තේරුණු විශ්වවිද්‍යාලය හෝ පාඨමාලාව මාරු කරගන්න ඕනෙ වෙනවා. අන්න ඒ වගේ වෙලාවට තමයි UGC අභියාචනා ඉදිරිපත් කිරීම (UGC Appeal) කියන අවස්ථාව ලැබෙන්නේ.\n\nනිල UGC අත්පොත (2025/2026) අනුව, ඔයා අමතක වෙලා නොදාපු පාඨමාලාවකට ඔයාගේ Z-Score එක දිස්ත්‍රික් කඩඉම් ලකුණට වඩා වැඩි නම් (හෝ සමාන නම්), ඔයාගේ තේරීමේ පරිපාලනමය දෝෂයක් තියෙනවා නම්, නැත්නම් බරපතල අසනීප තත්ත්වයක් වැනි පිළිගත් හේතුවක් මත විශ්වවිද්‍යාලය මාරු කරගන්න අවශ්‍ය නම් ඔන්ලයින් අභියාචනයක් දාන්න පුළුවන්.",
          ta: 'UGC வெட்டுப்புள்ளிகள் மற்றும் பல்கலைக்கழகத் தெரிவுகள் வெளியானதும், பல மாணவர்கள் தமது Uni-Code பட்டியலில் ஒரு பாடநெறியைச் சேர்க்க மறந்துவிட்டதையோ அல்லது தகுதியான பாடநெறியைத் தவறவிட்டதையோ உணர்கின்றனர். இதற்காகவே அதிகாரப்பூர்வ UGC மேன்முறையீடு 2026 (UGC Appeal) இணையவழி முறை வழங்கப்படுகிறது.\n\nUGC அனுமதி கையேட்டின் (2025/2026) படி, நீங்கள் சேர்க்க மறந்த ஒரு பாடநெறியின் மாவட்ட வெட்டுப்புள்ளியை விட உங்கள் Z-Score அதிகமாகவோ அல்லது சமமாகவோ இருந்தால், நிர்வாகப் பிழை ஏற்பட்டிருந்தால், அல்லது அங்கீகரிக்கப்பட்ட காரணங்களின் கீழ் (எ.கா: மருத்துவக் காரணங்கள்) பல்கலைக்கழக மாற்றம் கோரினால் இணையவழியில் மேன்முறையீடு செய்யலாம்.',
        },
        bullets: {
          en: [
            "Forgotten Uni-Code: You can appeal for a course you left off your list—provided your Z-Score meets or beats your district's cutoff AND you meet all subject/O/L prerequisites.",
            'Administrative errors: Correcting genuine mistakes in your district assignment, subject eligibility, or re-scrutiny Z-Score updates.',
            'Course/University transfers: Only considered under strict UGC appeal committee guidelines and subject to available vacancies.',
          ],
          si: [
            'අමතක වුණු Uni-Codes: ඔයා ලැයිස්තුවට දාන්න අමතක වුණු පාඨමාලාවකට අභියාචනා කරන්න පුළුවන්—හැබැයි ඔයාගේ Z-Score එක ඒ කඩඉම් ලකුණට සමාන හෝ වැඩි වෙන්න ඕනෙ.',
            'පරිපාලනමය දෝෂ: ඔයාගේ දිස්ත්‍රික්කය, විෂය සුදුසුකම් හෝ Re-Scrutiny වලින් වෙනස් වුණු Z-Score එකක් නිවැරදි කරගන්න අභියාචනා කරන්න පුළුවන්.',
            'විශ්වවිද්‍යාල/පාඨමාලා මාරු: මේවා සලකා බලන්නේ UGC අභියාචනා කමිටුවේ දැඩි නිර්ණායක සහ පුරප්පාඩු තිබීම මත විතරයි.',
          ],
          ta: [
            'விடுபட்ட Uni-Code: உங்கள் Z-Score அந்தப் பாடநெறியின் மாவட்ட வெட்டுப்புள்ளிக்குச் சமமாகவோ அதிகமாகவோ இருந்து, அனைத்துப் பாடத் தகுதிகளும் இருந்தால் மேன்முறையீடு செய்யலாம்.',
            'நிர்வாகப் பிழைகள்: மாவட்டம், பாடத் தகுதி அல்லது Re-Scrutiny Z-Score மாற்றங்களில் ஏற்பட்ட பிழைகளைத் திருத்தலாம்.',
            'பல்கலைக்கழக/பாடநெறி மாற்றம்: UGC மேன்முறையீட்டுக் குழுவின் கடுமையான விதிகள் மற்றும் வெற்றிடங்களின் அடிப்படையில் மட்டுமே பரிசீலிக்கப்படும்.',
          ],
        },
      },
      {
        heading: {
          en: '2. What a UGC Appeal CANNOT Do (Avoid Costly Myths & Scams)',
          si: '2. UGC Appeal එකකින් කරන්න බැරි දේවල් (මුදල් වංචාවලට අහුවෙන්න එපා!)',
          ta: '2. UGC Appeal மூலம் செய்ய முடியாதவை (ஏமாற்றங்களில் சிக்காதீர்கள்!)',
        },
        body: {
          en: "It is important to be completely realistic about how to appeal UGC selection: an appeal will NOT get you into a degree if your Z-Score is below your district's cutoff—even if you missed it by just 0.0001. The UGC strictly enforces Z-Score cutoffs to keep the national selection system fair for everyone.\n\nBecause students and parents feel stressed after cutoffs drop, scammers and unofficial 'agents' sometimes promise guaranteed university seats through special appeals in exchange for money. Never pay any third-party agent! Official UGC appeals are submitted ONLY by the student through ugc.ac.lk within the officially announced appeal window.",
          si: "UGC Appeal ගැන ඇත්තම කතාව කෙළින්ම කියන්න ඕනෙ: ඔයාගේ Z-Score එක දිස්ත්‍රික් කඩඉම් ලකුණට වඩා 0.0001කින් හරි අඩු නම්, අභියාචනයක් දාලා ඒ පාඨමාලාවට යන්න බැහැ. මුළු රටේම සිසුන්ට සාධාරණයක් වෙන්න ඕනෙ නිසා UGC එකෙන් Z-Score කඩඉම් ලකුණු කිසිම වෙලාවක වෙනස් කරන්නේ නැහැ.\n\nකඩඉම් ලකුණු ආවම සිසුන් සහ දෙමාපියන් කලබල වෙලා ඉන්න වෙලාවට සමහර වංචාකරුවන් 'සල්ලි දුන්නොත් Appeal එකකින් කැම්පස් දාලා දෙන්නම්' කියලා බොරු පොරොන්දු දෙනවා. කිසිම කෙනෙක්ට සතයක්වත් දෙන්න එපා! හැම නිල UGC අභියාචනයක්ම දාන්න ඕනෙ ugc.ac.lk වෙබ් අඩවිය හරහා නිල වශයෙන් විතරයි.",
          ta: 'UGC மேன்முறையீடு குறித்து ஒரு உண்மையைத் தெளிவாகப் புரிந்து கொள்ள வேண்டும்: உங்கள் மாவட்ட வெட்டுப்புள்ளியை விட உங்கள் Z-Score வெறும் 0.0001 குறைவாக இருந்தாலும், மேன்முறையீடு மூலம் அந்தப் பாடநெறிக்குத் தெரிவாக முடியாது. அனைவருக்கும் சமநீதி வழங்க UGC வெட்டுப்புள்ளிகளைக் கண்டிப்பாகப் பின்பற்றுகிறது.\n\nவெட்டுப்புள்ளிகள் வெளியானதும் சில போலி முகவர்கள் (agents) பணம் பெற்றுக்கொண்டு சிறப்பு மேன்முறையீடு மூலம் பல்கலைக்கழக ஆசனம் பெற்றுத் தருவதாக ஏமாற்றலாம். எந்தவொரு மூன்றாம் தரப்பு முகவருக்கும் ஒருபோதும் பணம் செலுத்த வேண்டாம்! அதிகாரப்பூர்வ மேன்முறையீடுகள் அனைத்தும் ugc.ac.lk இணையதளம் வழியாக மட்டுமே சமர்ப்பிக்கப்பட வேண்டும்.',
        },
        bullets: {
          en: [
            'Z-Score is non-negotiable: If your Z-Score is below the district cutoff for a course, an appeal cannot override the cutoff.',
            "Never pay third-party 'agents': No external person or agency can influence the UGC Appeals Committee.",
            'Use only ugc.ac.lk: Verify exact appeal opening dates, closing deadlines, and online submission forms exclusively on ugc.ac.lk.',
          ],
          si: [
            'Z-Score එකට පහළින් බැහැ: කඩඉම් ලකුණට වඩා Z-Score අඩු නම්, Appeal එකකින් ඒ පාඨමාලාව ගන්න බැහැ.',
            'වංචාකරුවන්ට සල්ලි දෙන්න එපා: කිසිම බාහිර පුද්ගලයෙක්ට හෝ නියෝජිතයෙක්ට UGC අභියාචනා කමිටුවට බලපෑම් කරන්න බැහැ.',
            'ugc.ac.lk විතරක් විශ්වාස කරන්න: අභියාචනා භාරගන්නා දින සහ පෝරම හරියටම ugc.ac.lk වෙතින් පමණක් බලාගන්න.',
          ],
          ta: [
            'Z-Score மாற்றப்படாது: மாவட்ட வெட்டுப்புள்ளிக்குக் கீழே உள்ள Z-Score-க்கு மேன்முறையீடு மூலம் இடம் கிடைக்காது.',
            'முகவர்களுக்குப் பணம் செலுத்த வேண்டாம்: எந்தவொரு வெளிநபரும் UGC மேன்முறையீட்டுக் குழுவில் செல்வாக்கு செலுத்த முடியாது.',
            'ugc.ac.lk மட்டுமே நம்பகமானது: மேன்முறையீட்டுத் திகதிகள் மற்றும் படிவங்களை ugc.ac.lk-இல் மட்டுமே சரிபார்க்கவும்.',
          ],
        },
      },
      {
        heading: {
          en: '3. UGC Sports Quota University Admission & Other Special Intakes',
          si: '3. ක්‍රීඩා කෝටාව (Sports Quota) සහ අනෙකුත් විශේෂ ප්‍රවේශ අවස්ථා',
          ta: '3. விளையாட்டு ஒதுக்கீடு (Sports Quota) & ஏனைய சிறப்பு அனுமதிகள்',
        },
        body: {
          en: "While standard appeals can't bypass Z-Score cutoffs, the UGC Admissions Handbook (2025/2026) DOES provide official Special Intakes for extraordinary talent and special circumstances. The most well-known pathway is UGC sports quota university admission, which reserves a small percentage of additional seats across State Universities for students with recognized national or international-level sports achievements.\n\nCrucially, even under the Sports / Extra-Curricular Quota, you MUST still meet the minimum UGC eligibility requirements: at least 3 'S' passes in one sitting, 30% on the Common General Test, and all mandatory subject/O/L prerequisites for the degree you apply for. Separate special provisions also exist for differently-abled candidates (e.g., visually or physically impaired students) and students from armed forces/police families under specific UGC categories—always check the exact eligibility clauses on ugc.ac.lk.",
          si: "සාමාන්‍ය අභියාචනාවලින් Z-Score කඩඉම් ලකුණු මඟහරින්න බැරි වුණාට, විශේෂ දක්ෂතා සහ විශේෂ අවශ්‍යතා ඇති සිසුන් වෙනුවෙන් UGC අත්පොතේ (2025/2026) වෙනම විශේෂ ප්‍රවේශ (Special Intakes) ක්‍රමයක් තියෙනවා. ඒ අතරින් ජනප්‍රියම අවස්ථාව තමයි ක්‍රීඩා කෝටාව (Sports Quota). ජාතික හෝ ජාත්‍යන්තර මට්ටමේ පිළිගත් ක්‍රීඩා ජයග්‍රහණ ලබපු සිසුන් වෙනුවෙන් විශ්වවිද්‍යාලවල අමතර ආසන ප්‍රතිශතයක් මේ යටතේ වෙන් කරනවා.\n\nහැබැයි හොඳට මතක තියාගන්න: Sports Quota එකෙන් අයදුම් කරන්නත් ඔයා අවම UGC සුදුසුකම්—ඒ කියන්නේ එකම වර 'S' සාමාර්ථ 3ක්, Common General Test 30%ක් සහ අදාළ උපාධියට ඕනෙ විෂය/O/L සුදුසුකම්—අනිවාර්යයෙන්ම සම්පූර්ණ කරලා තියෙන්න ඕනෙ. ඊට අමතරව විශේෂ අවශ්‍යතා ඇති (differently-abled) සිසුන් සඳහාත් වෙනම විශේෂ ප්‍රවේශ අවස්ථා තියෙනවා. මේ හැම කාණ්ඩයකම නිවැරදි කොන්දේසි ugc.ac.lk වෙතින් පරීක්ෂා කරගන්න.",
          ta: "சாதாரண மேன்முறையீடுகள் வெட்டுப்புள்ளியைத் தாண்ட முடியாது என்றாலும், சிறப்புத் திறமைகள் மற்றும் விசேட தேவைகள் கொண்ட மாணவர்களுக்கு UGC அனுமதி கையேடு (2025/2026) சிறப்பு அனுமதிகளை (Special Intakes) வழங்குகிறது. இதில் மிகவும் பிரபலமானது UGC விளையாட்டு ஒதுக்கீடு (Sports Quota) ஆகும்—தேசிய அல்லது சர்வதேச அளவில் அங்கீகரிக்கப்பட்ட விளையாட்டுச் சாதனைகளைப் பெற்ற மாணவர்களுக்குக் கூடுதல் ஆசனங்கள் ஒதுக்கப்படுகின்றன.\n\nமுக்கியமாக, Sports Quota-வின் கீழ் விண்ணப்பிப்பதற்கும் குறைந்தபட்ச UGC தகுதிகள்—ஒரே அமர்வில் 3 'S' சித்திகள், Common General Test 30% மற்றும் அந்தப் பட்டத்திற்கான கட்டாயப் பாட/O/L தகுதிகள்—பூர்த்தி செய்யப்பட்டிருக்க வேண்டும். மேலும், மாற்றுத்திறனாளி மாணவர்களுக்கும் (differently-abled candidates) சிறப்பு ஒதுக்கீடுகள் உள்ளன. அனைத்து விதிகளையும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்.",
        },
        bullets: {
          en: [
            'Sports / Extra-Curricular Quota: Covers recognized national and international sports achievements (typically within the 3 years prior to the A/L exam) with verified certificates.',
            "Minimum academics still required: You must have 3 'S' passes in one sitting, 30%+ in the Common General Test, and meet the degree's specific subject prerequisites.",
            'Special provisions: Dedicated intake rules also apply for differently-abled candidates and other special UGC categories listed in the official handbook.',
          ],
          si: [
            'ක්‍රීඩා කෝටාව (Sports Quota): පිළිගත් ජාතික සහ ජාත්‍යන්තර මට්ටමේ ක්‍රීඩා ජයග්‍රහණ සහ නිල සහතිකපත් ඇති සිසුන් සඳහා අමතර ආසන වෙන් කෙරේ.',
            'අවම අධ්‍යාපන සුදුසුකම් අනිවාර්යයි: Sports Quota එකටත් එකම වර 3S, Common General Test 30% සහ අදාළ උපාධියේ විෂය සුදුසුකම් තියෙන්නම ඕනෙ.',
            'විශේෂ අවශ්‍යතා ඇති සිසුන්: විශේෂ අවශ්‍යතා (differently-abled) ඇති සිසුන් ඇතුළු අනෙකුත් විශේෂ කාණ්ඩ සඳහාද UGC අත්පොතේ වෙනම ප්‍රතිපාදන ඇත.',
          ],
          ta: [
            'விளையாட்டு ஒதுக்கீடு (Sports Quota): அங்கீகரிக்கப்பட்ட தேசிய மற்றும் சர்வதேச விளையாட்டுச் சாதனைகள் மற்றும் சான்றிதழ்கள் கொண்ட மாணவர்களுக்குக் கூடுதல் ஆசனங்கள்.',
            "குறைந்தபட்ச கல்வித் தகுதி கட்டாயம்: ஒரே அமர்வில் 3 'S', Common General Test 30% மற்றும் பட்டத்திற்கான பாடத் தகுதிகள் அவசியம்.",
            'சிறப்பு ஏற்பாடுகள்: மாற்றுத்திறனாளி மாணவர்கள் மற்றும் UGC கையேட்டில் குறிப்பிடப்பட்டுள்ள ஏனைய சிறப்புப் பிரிவுகளுக்கும் தனி ஒதுக்கீடுகள் உள்ளன.',
          ],
        },
      },
      {
        heading: {
          en: '4. Step-by-Step Checklist for Submitting Your UGC Appeal or Sports Application',
          si: '4. UGC Appeal හෝ Sports Quota අයදුම්පත හරියටම දාන පියවර',
          ta: '4. உங்கள் UGC Appeal அல்லது Sports Quota விண்ணப்பத்திற்கான சரிபார்ப்புப் பட்டியல்',
        },
        body: {
          en: "Timing is everything with UGC appeals and special intakes. Unlike regular university applications, appeal windows and special intake deadlines are short and strictly enforced. Once cutoffs drop, don't delay—prepare your supporting documents immediately.\n\nIf you are applying under the Sports Quota, remember that you normally indicate your special category during the main UGC online application and submit certified sports certificates as instructed by the UGC. For post-cutoff appeals, log into your UGC account at ugc.ac.lk as soon as the appeal portal opens.",
          si: 'UGC අභියාචනා සහ විශේෂ ප්‍රවේශ වලදී කාලය හරිම වැදගත්. මේවාට දෙන කාල සීමාව ටිකක් කෙටියි වගේම, අවසන් දිනය පහු වුණොත් කිසිම අයදුම්පතක් භාරගන්නේ නැහැ. ඒ නිසා කඩඉම් ලකුණු ආපු ගමන්ම අවශ්‍ය ලියකියවිලි ලෑස්ති කරගන්න.\n\nSports Quota එකෙන් යන්න ඉන්නවා නම්, සාමාන්‍ය UGC අයදුම්පත පුරවන කොටම ඒ කොටස සඳහන් කරලා, UGC උපදෙස් අනුව සහතික කරපු ක්‍රීඩා සහතිකපත් ඉදිරිපත් කරන්න ඕනෙ. කඩඉම් ලකුණු ආවට පස්සේ Appeal එකක් දානවා නම්, පද්ධතිය විවෘත වුණු ගමන් ugc.ac.lk හරහා ඔයාගේ ගිණුමෙන් අයදුම් කරන්න.',
          ta: 'UGC மேன்முறையீடுகள் மற்றும் சிறப்பு அனுமதிகளில் நேர நிர்வாகம் மிக முக்கியம். இவற்றுக்கான விண்ணப்பக் கால அவகாசம் மிகவும் குறுகியது; இறுதித் திகதி முடிந்த பிறகு எந்த விண்ணப்பமும் ஏற்றுக்கொள்ளப்படாது.\n\nSports Quota-வுக்கு விண்ணப்பிப்பவர்கள், வழக்கமான UGC இணையவழி விண்ணப்பத்தின்போதே சிறப்புப் பிரிவைக் குறிப்பிட்டு, UGC அறிவுறுத்தலின்படி உறுதிப்படுத்தப்பட்ட விளையாட்டுச் சான்றிதழ்களைச் சமர்ப்பிக்க வேண்டும். வெட்டுப்புள்ளிகளுக்குப் பிந்தைய மேன்முறையீடுகளுக்கு ugc.ac.lk-இல் உங்கள் கணக்கில் உள்நுழைந்து விண்ணப்பிக்கவும்.',
        },
        bullets: {
          en: [
            'Double-check your district cutoff first: Confirm your Z-Score is equal to or above the published district cutoff for the course you are appealing for.',
            'Prepare certified proof: Keep official medical reports (for medical transfers) or Ministry of Sports / Education certified sports certificates (for Sports Quota) ready.',
            'Track official notices on ugc.ac.lk: Never rely on forwarded WhatsApp messages for appeal closing dates or special intake interviews.',
          ],
          si: [
            'මුලින්ම කඩඉම් ලකුණ බලන්න: ඔයා අභියාචනා කරන පාඨමාලාවේ දිස්ත්‍රික් කඩඉම් ලකුණට ඔයාගේ Z-Score එක සමාන හෝ වැඩිද කියලා තහවුරු කරගන්න.',
            'සහතික කළ ලියකියවිලි ලෑස්ති කරන්න: වෛද්‍ය වාර්තා හෝ ක්‍රීඩා/අධ්‍යාපන අමාත්‍යාංශය මගින් සහතික කළ ක්‍රීඩා සහතිකපත් සූදානම් කරගන්න.',
            'ugc.ac.lk නිවේදන පමණක් බලන්න: WhatsApp වල යන බොරු දින විශ්වාස නොකර අවසන් දින සහ සම්මුඛ පරීක්ෂණ දින ugc.ac.lk වෙතින්ම බලාගන්න.',
          ],
          ta: [
            'மாவட்ட வெட்டுப்புள்ளியை முதலில் சரிபார்க்கவும்: நீங்கள் மேன்முறையீடு செய்யும் பாடநெறியின் வெட்டுப்புள்ளிக்கு உங்கள் Z-Score சமமாகவோ அதிகமாகவோ உள்ளதா என உறுதிப்படுத்தவும்.',
            'உறுதிப்படுத்தப்பட்ட ஆவணங்களைத் தயாரிக்கவும்: மருத்துவ அறிக்கைகள் அல்லது விளையாட்டு/கல்வி அமைச்சால் உறுதிப்படுத்தப்பட்ட விளையாட்டுச் சான்றிதழ்களைத் தயாராக வைத்திருக்கவும்.',
            'ugc.ac.lk அறிவித்தல்களை மட்டுமே நம்புங்கள்: WhatsApp தகவல்களை நம்பாமல் இறுதித் திகதிகளை ugc.ac.lk-இல் சரிபார்க்கவும்.',
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          en: 'Can I use UGC appeal online Sri Lanka if my Z-Score is slightly below the district cutoff?',
          si: 'මගේ Z-Score එක දිස්ත්‍රික් කඩඉම් ලකුණට වඩා චුට්ටක් අඩු නම්, UGC අභියාචනා ඉදිරිපත් කිරීම (UGC Appeal) හරහා ඒ උපාධිය ගන්න පුළුවන්ද?',
          ta: 'எனது Z-Score மாவட்ட வெட்டுப்புள்ளியை விடச் சற்றுக் குறைவாக இருந்தால், UGC மேன்முறையீடு 2026 மூலம் இடம் கிடைக்குமா?',
        },
        a: {
          en: "No. An online appeal cannot override the published Z-Score cutoff for your district. You can only appeal for a course you missed listing if your Z-Score is equal to or higher than your district's cutoff for that course (and you meet all subject prerequisites), or to correct an administrative error.",
          si: 'බැහැ. අභියාචනයකින් ඔයාගේ දිස්ත්‍රික් කඩඉම් ලකුණට වඩා අඩු Z-Score එකකින් පාඨමාලාවක් ගන්න බැහැ. ඔයාට අමතක වුණු පාඨමාලාවකට අභියාචනා කරන්න පුළුවන් ඔයාගේ Z-Score එක ඒ කඩඉම් ලකුණට සමාන හෝ වැඩි නම් විතරයි.',
          ta: 'முடியாது. மேன்முறையீடு மூலம் உங்கள் மாவட்ட வெட்டுப்புள்ளியை விடக் குறைந்த Z-Score-க்குப் பாடநெறி பெற முடியாது. உங்கள் Z-Score வெட்டுப்புள்ளிக்குச் சமமாகவோ அதிகமாகவோ இருந்து அந்தப் பாடநெறியைச் சேர்க்க மறந்திருந்தால் மட்டுமே மேன்முறையீடு செய்ய முடியும்.',
        },
      },
      {
        q: {
          en: 'How does UGC sports quota university admission work in Sri Lanka?',
          si: 'ලංකාවේ UGC ක්‍රීඩා කෝටාව (Sports Quota) ක්‍රියාත්මක වෙන්නේ කොහොමද?',
          ta: 'இலங்கையில் UGC விளையாட்டு ஒதுக்கீடு (Sports Quota) எவ்வாறு செயல்படுகிறது?',
        },
        a: {
          en: "Under the UGC Admissions Handbook (2025/2026), a small percentage of additional seats are reserved for candidates with recognized national or international sports achievements. Applicants must still have 3 'S' passes in one sitting, at least 30% on the Common General Test, and all required subject/O/L prerequisites, and must submit verified certificates as instructed on ugc.ac.lk.",
          si: 'UGC අත්පොත (2025/2026) අනුව ජාතික හෝ ජාත්‍යන්තර මට්ටමේ පිළිගත් ක්‍රීඩා ජයග්‍රහණ ඇති සිසුන් සඳහා අමතර ආසන ප්‍රතිශතයක් වෙන් කෙරේ. හැබැයි එයටත් එකම වර 3S, Common General Test 30% සහ අදාළ විෂය සුදුසුකම් තිබිය යුතු අතර, ugc.ac.lk උපදෙස් අනුව සහතික කළ ක්‍රීඩා සහතික ඉදිරිපත් කළ යුතුය.',
          ta: "UGC கையேட்டின் (2025/2026) படி, அங்கீகரிக்கப்பட்ட தேசிய அல்லது சர்வதேச விளையாட்டுச் சாதனைகள் கொண்ட மாணவர்களுக்குக் கூடுதல் ஆசனங்கள் ஒதுக்கப்படுகின்றன. இவர்களுக்கும் 3 'S' சித்திகள், Common General Test 30% மற்றும் பாடத் தகுதிகள் கட்டாயம்; மேலும் ugc.ac.lk அறிவுறுத்தலின்படி சான்றிதழ்களைச் சமர்ப்பிக்க வேண்டும்.",
        },
      },
      {
        q: {
          en: 'How to appeal UGC selection without getting scammed?',
          si: 'වංචාවලට අහු නොවී UGC අභියාචනයක් හරියටම දාන්නේ කොහොමද?',
          ta: 'ஏமாற்றங்களில் சிக்காமல் சரியான முறையில் UGC மேன்முறையீடு செய்வது எப்படி?',
        },
        a: {
          en: "Submit your appeal ONLY through the official UGC portal at ugc.ac.lk during the announced appeal period. Never pay any third-party 'agent' or middleman claiming they can secure a seat or transfer—all UGC appeals are processed solely by the official UGC Appeals Committee.",
          si: 'නිල වශයෙන් ප්‍රකාශයට පත් කරන කාලය තුළ ugc.ac.lk වෙබ් අඩවිය හරහා පමණක් ඔයාගේ අභියාචනය යොමු කරන්න. සල්ලි අරගෙන කැම්පස් දාලා දෙනවා කියන කිසිම බාහිර පුද්ගලයෙක්ව විශ්වාස කරන්න එපා.',
          ta: 'அறிவிக்கப்பட்ட காலத்திற்குள் ugc.ac.lk அதிகாரப்பூர்வ இணையதளம் வழியாக மட்டுமே மேன்முறையீடு செய்யுங்கள். பல்கலைக்கழக ஆசனம் பெற்றுத் தருவதாகக் கூறி பணம் கேட்கும் எந்தவொரு முகவருக்கும் பணம் செலுத்த வேண்டாம்.',
        },
      },
    ],
    cta: {
      label: {
        en: 'Check Your Eligibility & Sports Quota Options →',
        si: 'ඔබේ සුදුසුකම් සහ ක්‍රීඩා කෝටා විකල්ප පරීක්ෂා කරන්න →',
        ta: 'உங்கள் தகுதி & விளையாட்டு ஒதுக்கீட்டு வாய்ப்புகளைப் பார்க்கவும் →',
      },
      href: '/finder',
    },
  },
  {
    "slug": "how-z-score-is-calculated-sri-lanka",
    "image": "/blog/z-score-formula.jpg",
    "imageAlt": {
      "en": "Illustration of the Sri Lankan GCE A/L Z-Score bell curve showing national mean, standard deviation, and how raw marks across three subjects combine into a final Z-Score",
      "si": "ශ්‍රී ලංකා උසස් පෙළ Z-Score වක්‍රය, ජාතික මධ්‍යන්‍යය, සම්මත අපගමනය සහ විෂයයන් තුනක ලකුණු අවසන් Z-Score අගයට එකතු වන ආකාරය දැක්වෙන රූපසටහන",
      "ta": "இலங்கை உயர்தர Z-Score மணிக்கோட்டு வரைபடம், தேசிய சராசரி, நியம விலகல் மற்றும் மூன்று பாடங்களின் புள்ளிகள் இறுதி Z-Score ஆக மாறும் விதத்தைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "how Z-Score is calculated Sri Lanka",
      "A/L Z-Score formula",
      "why 3 As different Z-Score",
      "Z-Score ගණනය කරන ආකාරය",
      "Z-Score கணக்கிடும் முறை"
    ],
    "title": {
      "en": "How Z-Score Is Calculated Sri Lanka: Formula & 3 A's Myth",
      "si": "Z-Score ගණනය කරන ආකාරය: 3 A's ගත්තත් Z-Score වෙනස් වෙන්නේ ඇයි?",
      "ta": "Z-Score கணக்கிடும் முறை: 3 A's எடுத்தாலும் Z-Score மாறுவது ஏன்?"
    },
    "excerpt": {
      "en": "Learn how Z-Score is calculated Sri Lanka using the A/L Z-Score formula (Mean & SD). Discover why 3 As different Z-Score results happen every year.",
      "si": "ශ්‍රී ලංකාවේ A/L Z-Score ගණනය කරන ආකාරය සරලව දැනගන්න. මධ්‍යන්‍යය, සම්මත අපගමනය සහ 3 A's ගත් සිසුන් දෙදෙනෙකුගේ Z-Score වෙනස් වන හේතුව මෙතනින් බලන්න.",
      "ta": "இலங்கையில் A/L Z-Score கணக்கிடும் முறையை (சராசரி & நியம விலகல்) எளிதாக அறிக. 3 A's எடுத்த இரு மாணவர்களுக்கு வெவ்வேறு Z-Score வருவதற்கான காரணங்களைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Why Sri Lanka Uses the Z-Score Instead of Raw Marks",
          "si": "1. සාමාන්‍ය ලකුණු වෙනුවට ලංකාවේ Z-Score ක්‍රමය පාවිච්චි කරන්නේ ඇයි?",
          "ta": "1. சாதாரண புள்ளிகளுக்குப் பதிலாக இலங்கையில் Z-Score முறை ஏன் பயன்படுத்தப்படுகிறது?"
        },
        "body": {
          "en": "Every year after GCE A/L results come out, students and parents are puzzled by how Z-Score is calculated Sri Lanka. Back in the old system, university seats were awarded using simple aggregate marks—which was unfair because scoring 80% in an easier subject was much simpler than scoring 80% in a tough subject like Combined Maths or Physics.\n\nTo make university admissions fair across dozens of different A/L subjects and paper difficulties, the Department of Examinations (doenets.lk) and the UGC introduced the Z-Score statistical standardization method. Instead of asking 'What percentage did you score?', the Z-Score asks: 'How far above or below the national average did you perform in each of your three subjects?'",
          "si": "හැම අවුරුද්දකම A/L ප්‍රතිඵල ආවම සිසුන්ටත් දෙමාපියන්ටත් තියෙන ලොකුම ප්‍රශ්නයක් තමයි මේ Z-Score ගණනය කරන ආකාරය. ඉස්සර කාලේ කැම්පස් තේරුවේ විෂයයන් තුනේම මුළු ලකුණු එකතු කරලා. හැබැයි ඒක අසාධාරණයි—මොකද ටිකක් ලේසි ප්‍රශ්න පත්‍රයකට ලකුණු 80ක් ගන්න එක, අමාරු Combined Maths හෝ Physics පේපර් එකකට ලකුණු 80ක් ගන්නවට වඩා ගොඩක් පහසු නිසා.\n\nඅන්න ඒ අසාධාරණය නැති කරන්න තමයි විභාග දෙපාර්තමේන්තුව (doenets.lk) සහ UGC එක එකතු වෙලා Z-Score ක්‍රමය ගෙනාවේ. මෙතනදී බලන්නේ ඔයා ගත්තේ ලකුණු කීයද කියන එක විතරක් නෙවෙයි—ඒ ඒ විෂය ලියපු මුළු ලංකාවේම සිසුන්ගේ සාමාන්‍යයට වඩා ඔයා කොච්චර ඉදිරියෙන් ඉන්නවද කියන එකයි.",
          "ta": "ஒவ்வொரு ஆண்டும் உயர்தரப் பரீட்சை பெறுபேறுகள் வெளியானதும், Z-Score கணக்கிடும் முறை குறித்து மாணவர்களுக்கும் பெற்றோருக்கும் பல சந்தேகங்கள் எழுகின்றன. பழைய முறையில் மூன்று பாடங்களின் மொத்தப் புள்ளிகளைக் கூட்டி பல்கலைக்கழகத் தெரிவு நடைபெற்றது—ஆனால் எளிதான பாடத்தில் 80% எடுப்பதும், கடினமான இணைந்த கணிதம் அல்லது பௌதிகவியலில் 80% எடுப்பதும் சமமல்ல என்பதால் அது நியாயமற்றதாக இருந்தது.\n\nஇதனைச் சரிசெய்து அனைத்துப் பாடங்களுக்கும் சமநீதி வழங்கவே பரீட்சைத் திணைக்களமும் (doenets.lk) UGC-உம் Z-Score தரப்படுத்தல் முறையை அறிமுகப்படுத்தின. நீங்கள் எத்தனை புள்ளிகள் எடுத்தீர்கள் என்பதை விட, உங்கள் மூன்று பாடங்களிலும் நாடளாவிய சராசரியை விட நீங்கள் எவ்வளவு முன்னால் உள்ளீர்கள் என்பதையே Z-Score அளவிடுகிறது."
        },
        "bullets": {
          "en": [
            "Fair across subjects: Automatically adjusts when one subject paper is unusually hard or unusually easy in a given year.",
            "Zero is the national average: A Z-Score of 0.0000 means you performed right at the average; positive Z-Scores are above average and negative Z-Scores are below average.",
            "Main 3 subjects only: Neither the Common General Test nor General English is included in your Z-Score calculation."
          ],
          "si": [
            "හැම විෂයකටම සාධාරණයි: යම් අවුරුද්දක එක පේපර් එකක් හිතුවට වඩා අමාරු වුණත්, Z-Score ක්‍රමයෙන් ඒක ස්වයංක්‍රීයවම සමබර කරනවා.",
            "0.0000 කියන්නේ සාමාන්‍ය මට්ටම: ධන (+) Z-Score එකක් කියන්නේ ජාතික සාමාන්‍යයට වඩා ඉහළින්, සෘණ (-) එකක් කියන්නේ සාමාන්‍යයට වඩා පහළින් ඉන්නවා කියන එකයි.",
            "ප්‍රධාන විෂයයන් 3 විතරයි: Common General Test එකේ හෝ General English වල ලකුණු Z-Score එකට එකතු කරන්නේ නැහැ."
          ],
          "ta": [
            "அனைத்துப் பாடங்களுக்கும் சமநீதி: ஒரு குறிப்பிட்ட ஆண்டில் ஒரு வினாத்தாள் மிகவும் கடினமாகவோ அல்லது எளிதாகவோ இருந்தால் அதனை Z-Score சமநிலைப்படுத்தும்.",
            "0.0000 என்பது தேசிய சராசரி: நேர் (+) Z-Score சராசரிக்கு மேலேயும், எதிர் (-) Z-Score சராசரிக்குக் கீழேயும் இருப்பதைக் குறிக்கும்.",
            "3 பிரதான பாடங்கள் மட்டுமே: Common General Test மற்றும் General English புள்ளிகள் Z-Score கணக்கீட்டில் சேர்க்கப்படுவதில்லை."
          ]
        }
      },
      {
        "heading": {
          "en": "2. The Official A/L Z-Score Formula (Mean & Standard Deviation)",
          "si": "2. නිල A/L Z-Score සූත්‍රය (මධ්‍යන්‍යය සහ සම්මත අපගමනය වැඩ කරන හැටි)",
          "ta": "2. அதிகாரப்பூர்வ A/L Z-Score சூத்திரம் (சராசரி & நியம விலகல்)"
        },
        "body": {
          "en": "The official A/L Z-Score formula used by the Department of Examinations is actually a simple two-step calculation. First, the department calculates an individual Z-Score for each of your 3 main A/L subjects using: Subject Z-Score = (Your Raw Mark - National Subject Mean) / National Subject Standard Deviation (SD).\n\nSecond, your final Z-Score printed on your results sheet is simply the arithmetic average of those three subject Z-Scores: Final Z-Score = (Z1 + Z2 + Z3) / 3. Importantly, this calculation uses your exact raw percentage marks (e.g., 83% or 67%)—NOT your letter grades (A, B, C, S).",
          "si": "විභාග දෙපාර්තමේන්තුව පාවිච්චි කරන A/L Z-Score සූත්‍රය ඇත්තටම පියවර දෙකක සරල ගණනය කිරීමක්. මුලින්ම ඔයා ලියපු ප්‍රධාන විෂයයන් 3ට වෙන වෙනම Z-Score එකක් හදනවා: එක් විෂයක Z-Score = (ඔයාගේ සැබෑ ලකුණ - එම විෂයේ ජාතික මධ්‍යන්‍යය) / එම විෂයේ සම්මත අපගමනය (SD).\n\nඊළඟට කරන්නේ ඒ විෂයයන් 3ට ආපු Z-Score තුන එකතු කරලා 3න් බෙදන එකයි: අවසන් Z-Score = (Z1 + Z2 + Z3) / 3. මෙතනදී හොඳට මතක තියාගන්න ඕනෙ දේ තමයි, මේ ගණනය කිරීම කරන්නේ A, B, C, S අකුරු වලින් නෙවෙයි—ඔයා පේපර් එකට ඇත්තටම ගත්ත සැබෑ ලකුණු (Raw Marks) වලින්!",
          "ta": "பரீட்சைத் திணைக்களம் பயன்படுத்தும் A/L Z-Score சூத்திரம் இரண்டு எளிய படிகளைக் கொண்டது. முதலில், உங்கள் 3 பிரதான பாடங்கள் ஒவ்வொன்றுக்கும் தனித்தனியாக Z-Score கணக்கிடப்படும்: பாட Z-Score = (உங்கள் மூலப் புள்ளி - பாடத்தின் தேசிய சராசரி) / பாடத்தின் நியம விலகல் (SD).\n\nஇரண்டாவதாக, அந்த மூன்று பாடங்களின் Z-Score மதிப்புகளையும் கூட்டி 3-ஆல் வகுப்பதன் மூலம் உங்கள் இறுதி Z-Score பெறப்படும்: இறுதி Z-Score = (Z1 + Z2 + Z3) / 3. முக்கியமாக, இந்தக் கணக்கீடு A, B, C, S போன்ற தரநிலைகளைக் கொண்டு அல்லாமல், உங்கள் துல்லியமான மூலப் புள்ளிகளைக் (Raw Marks) கொண்டே செய்யப்படுகிறது."
        },
        "bullets": {
          "en": [
            "Raw Marks (X): Your exact mark out of 100 in each subject is used, not your A/B/C/S grade.",
            "National Mean: The average mark of every candidate across Sri Lanka who sat that specific subject in that year (including all mediums).",
            "Standard Deviation (SD): Measures how widely marks were spread out; a smaller SD means each extra mark boosts your Z-Score even more."
          ],
          "si": [
            "සැබෑ ලකුණු (Raw Marks): A, B, C අකුරු නෙවෙයි, 100න් ඔයා ඇත්තටම ගත්ත ලකුණු ගාන තමයි සූත්‍රයට දාන්නේ.",
            "ජාතික මධ්‍යන්‍යය (Mean): ඒ අවුරුද්දේ මුළු ලංකාවෙන්ම ඒ විෂය ලියපු හැමෝගේම සාමාන්‍ය ලකුණ.",
            "සම්මත අපගමනය (SD): ලකුණු පැතිරිලා තියෙන විදිය මනින අගය—මේක අඩු වෙන තරමට ඔයා ගන්න හැම වැඩිපුර ලකුණකින්ම Z-Score එක තව ඉහළ යනවා."
          ],
          "ta": [
            "மூலப் புள்ளிகள் (Raw Marks): A, B, C தரநிலைகள் அல்லாமல் 100-க்கு நீங்கள் எடுத்த துல்லியமான புள்ளியே பயன்படுத்தப்படும்.",
            "தேசிய சராசரி (Mean): அந்த ஆண்டில் நாடளாவிய ரீதியில் அந்தப் பாடத்தை எழுதிய அனைவரின் சராசரிப் புள்ளி.",
            "நியம விலகல் (SD): புள்ளிகளின் பரவலை அளவிடும் மதிப்பு; SD குறைவாக இருக்கும்போது ஒவ்வொரு கூடுதல் புள்ளியும் உங்கள் Z-Score-ஐ அதிகமாக உயர்த்தும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Why Two Students With 3 A's Can Get Completely Different Z-Scores",
          "si": "3. 3 A's ගත්ත සිසුන් දෙන්නෙක්ට එකිනෙකට වෙනස් Z-Score එන්නේ ඇයි?",
          "ta": "3. 3 A's எடுத்த இரு மாணவர்களுக்கு ஏன் வெவ்வேறு Z-Score கிடைக்கிறது?"
        },
        "body": {
          "en": "One of the most searched questions every results season is why 3 As different Z-Score outcomes happen—even among classmates in the same stream. For example, Student A with 3 A's might get a Z-Score of 1.8500, while Student B with 3 A's gets 2.3500.\n\nThere are three clear reasons for this. First, an 'A' grade covers a huge raw mark band (typically 75% to 100%). Scoring 76% and scoring 95% both show up as an 'A', yet 95% generates a dramatically higher Z-Score. Second, subject difficulty matters: scoring 85% in a paper where the national mean was 38% gives a much larger Z-Score than scoring 85% in a paper where the mean was 62%. Third, different subject combinations (like ICT instead of Chemistry, or different Arts subjects) have completely different Means and SDs.",
          "si": "ප්‍රතිඵල ආවම හැමෝම අහන ප්‍රශ්නයක් තමයි 'දෙන්නටම 3 A's තිබිලත්, එයාට 2.35ක් ඇවිත් මට 1.85ක් ආවේ ඇයි?' කියන එක. මේකට හරිම පැහැදිලි හේතු තුනක් තියෙනවා.\n\nපළවෙනි හේතුව තමයි 'A' සාමාර්ථයක් කියන්නේ ලොකු ලකුණු පරාසයක් (සාමාන්‍යයෙන් 75 සිට 100 දක්වා). ලකුණු 76 ගත්ත කෙනාටත් 'A', ලකුණු 95 ගත්ත කෙනාටත් 'A'—හැබැයි Z-Score එක හදද්දී 95 ගත්ත කෙනාට ලොකු වාසියක් එනවා. දෙවෙනි හේතුව තමයි පේපර් එකේ අමාරුකම: ගොඩක් අය ලකුණු අඩුවෙන් ගත්ත අමාරු පේපර් එකකට ලකුණු 85ක් ගත්තම එන Z-Score එක, ගොඩක් අය ලකුණු වැඩියෙන් ගත්ත පේපර් එකකට 85ක් ගන්නවට වඩා ගොඩක් ඉහළයි. තුන්වෙනි හේතුව තමයි විෂය සංයෝජනවල වෙනස (උදා: Chemistry වෙනුවට ICT කිරීම හෝ වෙනස් කලා විෂයයන් තෝරා ගැනීම).",
          "ta": "பெறுபேறுகள் வந்ததும் பலரும் கேட்கும் கேள்வி: ஒரே பிரிவில் 3 A's எடுத்த இரு மாணவர்களில் ஒருவருக்கு 1.8500-உம், மற்றவருக்கு 2.3500-உம் Z-Score வருவது ஏன்? இதற்கு மூன்று முக்கிய காரணங்கள் உள்ளன.\n\nமுதலாவதாக, 'A' சித்தி என்பது பெரிய புள்ளி வரம்பைக் கொண்டது (பொதுவாக 75% முதல் 100% வரை). 76% எடுத்தவருக்கும் 'A' தான், 95% எடுத்தவருக்கும் 'A' தான்—ஆனால் Z-Score கணக்கீட்டில் 95% மிக உயர்ந்த மதிப்பைத் தரும். இரண்டாவதாக, பாடத்தின் கடினத்தன்மை: தேசிய சராசரி 38% ஆக உள்ள கடினமான பாடத்தில் 85% எடுப்பது, சராசரி 62% ஆக உள்ள பாடத்தில் 85% எடுப்பதை விட மிக அதிக Z-Score தரும். மூன்றாவதாக, வெவ்வேறு பாடச் சேர்க்கைகள் (எ.கா: Chemistry-க்குப் பதிலாக ICT) வெவ்வேறு சராசரி மற்றும் SD-ஐக் கொண்டிருக்கும்."
        },
        "bullets": {
          "en": [
            "High 'A' vs Low 'A': Pushing your raw mark from 78% to 92% makes a huge difference to your Z-Score, even though the letter grade looks identical.",
            "Tougher papers reward top scorers: Performing strongly on a difficult exam paper yields a higher subject Z-Score.",
            "No online calculator is exact: The Department of Examinations keeps exact national Means and SDs confidential, so treat any third-party Z-Score estimator as a rough guess only."
          ],
          "si": [
            "ඉහළ 'A' එක සහ පහළ 'A' එක: අකුර එකම වුණත්, ලකුණු 78 සිට 92 දක්වා වැඩි කරගැනීමෙන් Z-Score එකට විශාල වෙනසක් වෙනවා.",
            "අමාරු පේපර් වලින් වාසියි: හැමෝටම අමාරු වුණු පේපර් එකකට හොඳට ලිව්වොත් ඒ විෂයෙන් ඉහළ Z-Score එකක් ලැබෙනවා.",
            "නිල නොවන ගණකයන්ත්‍ර විශ්වාස කරන්න එපා: ජාතික මධ්‍යන්‍යය සහ SD රහස්‍ය නිසා, ඔන්ලයින් තියෙන 'Z-Score Calculators' වලින් නිවැරදි අගය කියන්න බැහැ."
          ],
          "ta": [
            "உயர் 'A' vs குறைந்த 'A': தரநிலை ஒரே 'A' ஆக இருந்தாலும், 78% இலிருந்து 92% ஆக உயர்த்துவது Z-Score-இல் பெரிய மாற்றத்தை ஏற்படுத்தும்.",
            "கடினமான தாள்களில் அதிக பலன்: கடினமான வினாத்தாளில் சிறப்பாக எழுதினால் அதிக பாட Z-Score கிடைக்கும்.",
            "கணினி கணிப்பான்கள் துல்லியமானவை அல்ல: தேசிய சராசரி மற்றும் SD இரகசியமாக வைக்கப்படுவதால், இணையத்தில் உள்ள Z-Score கணிப்பான்களைத் துல்லியமானவையாக நம்ப வேண்டாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. How to Use Your Official Z-Score Strategically for UGC Admissions",
          "si": "4. ඔයාගේ නිල Z-Score එකෙන් කැම්පස් තෝරගන්නේ කොහොමද?",
          "ta": "4. UGC அனுமதிக்கு உங்கள் அதிகாரப்பூர்வ Z-Score-ஐ எவ்வாறு பயன்படுத்துவது?"
        },
        "body": {
          "en": "Once the Department of Examinations releases your official Z-Score on doenets.lk, your focus should shift immediately from how the number was calculated to how it compares against your district's multi-year UGC cutoffs.\n\nRemember that Z-Score cutoffs shift slightly every year based on exam difficulty and how many students apply in your district. Always compare your Z-Score against the last 3 to 4 years of UGC cutoff trends—and verify final degree eligibility rules directly in the official UGC Admissions Handbook (2025/2026) on ugc.ac.lk.",
          "si": "විභාග දෙපාර්තමේන්තුව doenets.lk හරහා ඔයාගේ නිල Z-Score එක නිකුත් කළාට පස්සේ, ඊළඟට වැදගත්ම දේ තමයි ඒක ඔයාගේ දිස්ත්‍රික්කයේ පසුගිය කඩඉම් ලකුණු එක්ක සසඳලා බලන එක.\n\nවිභාගයේ ස්වභාවය සහ අයදුම් කරන සිසුන් ගණන අනුව හැම අවුරුද්දකම කඩඉම් ලකුණු ටිකක් එහා මෙහා වෙනවා. ඒ නිසා එක අවුරුද්දක කඩඉම් ලකුණක් විතරක් බලන්නේ නැතුව, පසුගිය අවුරුදු 3–4කම කඩඉම් ලකුණු බලලා ඔයාගේ Uni-Code ලැයිස්තුව හදාගන්න. හැම නිල කොන්දේසියක්ම ugc.ac.lk හරහා තහවුරු කරගන්නත් අමතක කරන්න එපා.",
          "ta": "பரீட்சைத் திணைக்களம் doenets.lk-இல் உங்கள் அதிகாரப்பூர்வ Z-Score-ஐ வெளியிட்டதும், அதனை உங்கள் மாவட்டத்தின் கடந்த பல ஆண்டுகளின் UGC வெட்டுப்புள்ளிகளுடன் ஒப்பிட்டுப் பார்ப்பதே அடுத்த முக்கியப் படியாகும்.\n\nபரீட்சையின் கடினத்தன்மை மற்றும் விண்ணப்பதாரர்களின் எண்ணிக்கையைப் பொறுத்து ஒவ்வொரு ஆண்டும் வெட்டுப்புள்ளிகள் சற்று மாறுபடும். எனவே கடந்த 3–4 ஆண்டுகளின் வெட்டுப்புள்ளிப் போக்குகளை ஆராய்ந்து உங்கள் Uni-Code பட்டியலைத் திட்டமிடுங்கள்; அனைத்து இறுதி விதிகளையும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Check 4-year cutoff trends: Compare your Z-Score against multiple years in your district rather than just last year's cutoff.",
            "Don't miss 100% Merit degrees: If you are from a high-cutoff district, check courses selected on 100% All-Island Merit as well.",
            "Match instantly: Enter your Z-Score, district, and exact 3 subjects on zcore.randunu.com to see Stretch, Target, and Safe UGC degrees in seconds."
          ],
          "si": [
            "අවුරුදු 4ක කඩඉම් බලන්න: ගිය අවුරුද්ද විතරක් නෙවෙයි, පසුගිය අවුරුදු 4කම දිස්ත්‍රික් කඩඉම් ලකුණු එක්ක ඔයාගේ Z-Score එක සසඳන්න.",
            "100% Merit උපාධිත් බලන්න: ඔයා කඩඉම් ලකුණු ඉහළ දිස්ත්‍රික්කයක නම්, දිස්ත්‍රික් කෝටාවක් නැති 100% All-Island Merit උපාධි ගැනත් අවධානය යොමු කරන්න.",
            "තත්පර ගානකින් බලන්න: ඔයාගේ Z-Score එක, දිස්ත්‍රික්කය සහ විෂයයන් 3 zcore.randunu.com එකට දාලා Stretch, Target සහ Safe උපාධි ලැයිස්තුව දැන්ම බලාගන්න."
          ],
          "ta": [
            "4 ஆண்டு வெட்டுப்புள்ளிகளைப் பார்க்கவும்: கடந்த ஆண்டை மட்டும் அல்லாமல், கடந்த 4 ஆண்டுகளின் மாவட்ட வெட்டுப்புள்ளிகளுடன் ஒப்பிடுங்கள்.",
            "100% திறமைப் பட்டங்களைக் கவனிக்கவும்: அதிக வெட்டுப்புள்ளி கொண்ட மாவட்ட மாணவர்கள் 100% அகில இலங்கை திறமைப் பாடநெறிகளையும் பரிசீலிக்கவும்.",
            "உடனடியாகச் சரிபார்க்கவும்: zcore.randunu.com-இல் உங்கள் Z-Score, மாவட்டம் மற்றும் 3 பாடங்களை உள்ளிட்டு Stretch, Target மற்றும் Safe பட்டங்களைப் பார்க்கவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How Z-Score is calculated Sri Lanka if I sit for a 2nd Shy or 3rd Shy?",
          "si": "මම 2nd Shy හෝ 3rd Shy ලිව්වොත් Z-Score ගණනය කරන ආකාරය වෙනස් වෙනවද?",
          "ta": "2nd Shy அல்லது 3rd Shy எழுதினால் Z-Score கணக்கிடும் முறை மாறுமா?"
        },
        "a": {
          "en": "No. The A/L Z-Score formula is identical for 1st Shy, 2nd Shy, and 3rd Shy candidates sitting the same syllabus in that exam year. Everyone sitting the same subject paper is standardized against the exact same national Mean and Standard Deviation.",
          "si": "නැහැ. 1st Shy, 2nd Shy සහ 3rd Shy කියලා වෙනසක් නැහැ. ඒ අවුරුද්දේ එකම විෂය නිර්දේශය යටතේ විභාගය ලියන හැමෝටම එකම ජාතික මධ්‍යන්‍යය සහ සම්මත අපගමනය පාවිච්චි කරලයි Z-Score එක හදන්නේ.",
          "ta": "இல்லை. அந்த ஆண்டில் ஒரே பாடத்திட்டத்தில் பரீட்சை எழுதும் 1st Shy, 2nd Shy மற்றும் 3rd Shy மாணவர்கள் அனைவருக்கும் ஒரே தேசிய சராசரி மற்றும் நியம விலகலைக் கொண்டே Z-Score கணக்கிடப்படும்."
        }
      },
      {
        "q": {
          "en": "Does my General English or Common General Test mark affect the A/L Z-Score formula?",
          "si": "General English හෝ Common General Test ලකුණු A/L Z-Score එකට එකතු වෙනවද?",
          "ta": "General English அல்லது Common General Test புள்ளிகள் Z-Score-ஐப் பாதிக்குமா?"
        },
        "a": {
          "en": "No. Only your three main A/L subjects are used in the A/L Z-Score formula. However, remember that you still must score at least 30% on the Common General Test to be eligible for any UGC State University.",
          "si": "නැහැ. Z-Score එක හදන්නේ ඔයාගේ ප්‍රධාන විෂයයන් 3න් විතරයි. හැබැයි කැම්පස් යන්න නම් Common General Test එකට අවම ලකුණු 30% තියෙන්නම ඕනෙ කියන එක අමතක කරන්න එපා.",
          "ta": "இல்லை. உங்கள் 3 பிரதான A/L பாடங்கள் மட்டுமே Z-Score கணக்கீட்டில் சேர்க்கப்படும். இருப்பினும், UGC பல்கலைக்கழக அனுமதிக்கு Common General Test-இல் குறைந்தது 30% எடுப்பது கட்டாயம்."
        }
      },
      {
        "q": {
          "en": "Why 3 As different Z-Score results happen even for students in the same school?",
          "si": "එකම පාසලේ, එකම විෂයයන් කරලා 3 A's ගත්ත ළමයි දෙන්නෙක්ගේ Z-Score වෙනස් වෙන්නේ ඇයි?",
          "ta": "ஒரே பாடசாலையில் ஒரே பாடங்களில் 3 A's எடுத்த இருவருக்கு ஏன் வெவ்வேறு Z-Score வருகிறது?"
        },
        "a": {
          "en": "Because the Z-Score is calculated from exact raw marks (e.g., 77% vs 94%) rather than letter grades. Even if both students earned 'A' grades in all three subjects, the student with higher raw marks inside the 'A' band will receive a significantly higher Z-Score.",
          "si": "Z-Score එක හදන්නේ 'A' අකුරෙන් නෙවෙයි, 100න් ගත්ත සැබෑ ලකුණෙන් නිසා! දෙන්නටම 'A' තිබුණත්, 77% ගත්ත කෙනාට වඩා 94% ගත්ත කෙනාට ඉතා ඉහළ Z-Score එකක් ලැබෙනවා.",
          "ta": "Z-Score என்பது 'A' தரநிலையைக் கொண்டு அல்லாமல், துல்லியமான மூலப் புள்ளிகளைக் (எ.கா: 77% vs 94%) கொண்டு கணக்கிடப்படுவதால், அதிக மூலப் புள்ளிகள் பெற்ற மாணவருக்கு உயர்ந்த Z-Score கிடைக்கும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Match Your Z-Score to Eligible UGC Degrees →",
        "si": "ඔබේ Z-Score එකට ගැලපෙන UGC උපාධි දැන්ම බලන්න →",
        "ta": "உங்கள் Z-Score-க்குப் பொருந்தும் UGC பட்டங்களைப் பார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "medicine-dental-vet-cutoffs-sri-lanka",
    "image": "/blog/medicine-dental-vet.jpg",
    "imageAlt": {
      "en": "Illustration of medical, dental, and veterinary pathways in Sri Lanka showing a stethoscope, Z-Score district quota chart, and Bio stream university faculties",
      "si": "ශ්‍රී ලංකාවේ වෛද්‍ය, දන්ත වෛද්‍ය සහ පශු වෛද්‍ය පීඨ ප්‍රවේශ මාර්ග, වෙද නළාවක් සහ දිස්ත්‍රික් Z-Score කඩඉම් ප්‍රස්තාරයක් දැක්වෙන රූපසටහන",
      "ta": "இலங்கையின் மருத்துவ, பல் மருத்துவ மற்றும் கால்நடை மருத்துவப் பீட அனுமதி வழிகள், ஸ்டெதஸ்கோப் மற்றும் மாவட்ட Z-Score வெட்டுப்புள்ளி வரைபடத்தைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "Medicine Z-Score cutoffs Sri Lanka",
      "Dental Surgery UGC requirements",
      "Veterinary Science Sri Lanka",
      "වෛද්‍ය පීඨ Z-Score කඩඉම්",
      "மருத்துவ பீட Z-Score வெட்டுப்புள்ளி"
    ],
    "title": {
      "en": "Medicine Z-Score Cutoffs Sri Lanka: Dental, Vet & Bio Rules",
      "si": "වෛද්‍ය පීඨ Z-Score කඩඉම්: Medicine, Dental සහ Vet සුදුසුකම් සහ නීති",
      "ta": "மருத்துவ பீட Z-Score வெட்டுப்புள்ளி: Medicine, Dental & Vet விதிகள்"
    },
    "excerpt": {
      "en": "Check Medicine Z-Score cutoffs Sri Lanka, Dental Surgery UGC requirements, and Veterinary Science Sri Lanka subject rules, quotas & top Bio backups.",
      "si": "වෛද්‍ය පීඨ Z-Score කඩඉම්, Dental Surgery සහ Veterinary Science විෂය නීති, 40/55/5 කෝටාව සහ වෛද්‍ය පීඨය මඟහැරුණොත් තියෙන හොඳම ජීව විද්‍යා විකල්ප බලන්න.",
      "ta": "மருத்துவ பீட Z-Score வெட்டுப்புள்ளி, Dental Surgery மற்றும் Veterinary Science பாட விதிகள், 40/55/5 ஒதுக்கீடு மற்றும் சிறந்த உயிரியல் மாற்றுப் பட்டங்களை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Mandatory Subject & Grade Rules for Medicine, Dental & Vet",
          "si": "1. Medicine, Dental සහ Vet යන්න අනිවාර්ය විෂය සුදුසුකම් මොනවද?",
          "ta": "1. Medicine, Dental & Vet பீடங்களுக்குத் தேவையான கட்டாயப் பாடத் தகுதிகள்"
        },
        "body": {
          "en": "For thousands of Bio stream students across Sri Lanka, entering Medicine (001), Dental Surgery (002), or Veterinary Science (003) is the ultimate A/L dream. However, having a high Z-Score alone is not enough—under the official Sri Lanka UGC Admissions Handbook (2025/2026), all three degrees enforce strict subject-grade prerequisites.\n\nTo meet the Medicine, Dental Surgery UGC requirements, and Veterinary Science Sri Lanka entry rules, you MUST sit for Biology, Chemistry, and Physics in the same sitting and earn at least a Credit ('C') pass in Biology, a Credit ('C') pass in Chemistry, and at least an Ordinary ('S') pass in Physics—plus the mandatory 30% in the Common General Test. Missing even one 'C' (for instance, getting A, A, S where the 'S' is in Chemistry) disqualifies you automatically, no matter how high your Z-Score is.",
          "si": "ලංකාවේ ජීව විද්‍යා (Bio) අංශයෙන් A/L කරන සිසුන් දහස් ගණනකගේ ලොකුම සිහිනය තමයි වෛද්‍ය (Medicine - 001), දන්ත වෛද්‍ය (Dental Surgery - 002) හෝ පශු වෛද්‍ය (Veterinary Science - 003) පීඨයට යන එක. හැබැයි ඉහළ Z-Score එකක් තිබුණා කියලා විතරක් මදි—නිල UGC අත්පොත (2025/2026) අනුව මේ උපාධි තුනටම දැඩි විෂය සාමාර්ථ නීතියක් තියෙනවා.\n\nඒ තමයි: ඔයා එකම වාරයේදී ජීව විද්‍යාව (Biology), රසායන විද්‍යාව (Chemistry) සහ භෞතික විද්‍යාව (Physics) ලියලා, Biology වලට අවම 'C' එකක්, Chemistry වලට අවම 'C' එකක්, සහ Physics වලට අවම 'S' එකක් අරන් තියෙන්නම ඕනෙ (ඊට අමතරව Common General Test 30% අනිවාර්යයි). හිතන්න ඔයාට Biology A, Physics A තිබිලා Chemistry 'S' වුණොත්—Z-Score එක කොච්චර ඉහළ වුණත් මේ පීඨ තුනටම අයදුම් කරන්න බැහැ!",
          "ta": "இலங்கையில் உயிரியல் (Bio) பிரிவில் A/L படிக்கும் ஆயிரக்கணக்கான மாணவர்களின் கனவு மருத்துவம் (Medicine - 001), பல் மருத்துவம் (Dental Surgery - 002) அல்லது கால்நடை மருத்துவம் (Veterinary Science - 003) ஆகும். ஆனால் அதிக Z-Score மட்டும் போதாது—அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, இந்த மூன்று பட்டங்களுக்கும் கடுமையான பாடச் சித்தி விதிகள் உள்ளன.\n\nஒரே அமர்வில் Biology, Chemistry மற்றும் Physics எழுதி, Biology-இல் குறைந்தது 'C', Chemistry-இல் குறைந்தது 'C', மற்றும் Physics-இல் குறைந்தது 'S' சித்தி பெற்றிருக்க வேண்டும் (மேலும் Common General Test 30% கட்டாயம்). உதாரணமாக, Chemistry-இல் 'S' மட்டுமே எடுத்திருந்தால், உங்கள் Z-Score எவ்வளவு அதிகமாக இருந்தாலும் இந்த மூன்று பீடங்களுக்கும் தகுதி பெற முடியாது."
        },
        "bullets": {
          "en": [
            "Exact A/L grades needed: Minimum 'C' in Biology, 'C' in Chemistry, and 'S' in Physics in ONE sitting—no exceptions.",
            "Common General Test: You must pass the 30% threshold (either in the same sitting or a valid previous sitting within 3 attempts).",
            "Check Chemistry/Biology 'S' grades for Re-Scrutiny: If you scored an 'S' in Chemistry or Biology with a strong Z-Score, applying for re-scrutiny via onlineexams.gov.lk is worth considering immediately."
          ],
          "si": [
            "අනිවාර්ය සාමාර්ථ: එකම වාරයේදී Biology 'C', Chemistry 'C' සහ Physics 'S' අවම වශයෙන් තියෙන්නම ඕනෙ.",
            "Common General Test 30%: මේ පාර හෝ කලින් අවස්ථාවක 30% සමත් වෙලා තියෙන්න ඕනෙ.",
            "Re-Scrutiny ගැන හිතන්න: හොඳ Z-Score එකක් තිබිලත් Chemistry හෝ Biology 'S' වුණා නම්, onlineexams.gov.lk හරහා Re-Scrutiny දාන එක ගැන අනිවාර්යයෙන්ම හිතන්න."
          ],
          "ta": [
            "கட்டாய A/L சித்திகள்: ஒரே அமர்வில் Biology 'C', Chemistry 'C' மற்றும் Physics 'S' ஆகியவை குறைந்தபட்சம் இருக்க வேண்டும்.",
            "Common General Test 30%: இந்த அமர்விலோ அல்லது முந்தைய செல்லுபடியாகும் அமர்விலோ 30% சித்தி பெற்றிருக்க வேண்டும்.",
            "Re-Scrutiny வாய்ப்பு: சிறந்த Z-Score இருந்தும் Chemistry அல்லது Biology 'S' ஆக இருந்தால், onlineexams.gov.lk மூலம் Re-Scrutiny விண்ணப்பிப்பது குறித்து உடனே யோசிக்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. How Medicine Z-Score Cutoffs Work Across Sri Lanka's 25 Districts",
          "si": "2. දිස්ත්‍රික්ක 25 අතර වෛද්‍ය පීඨ Z-Score කඩඉම් ලකුණු හැදෙන්නේ කොහොමද?",
          "ta": "2. 25 மாவட்டங்களில் மருத்துவ பீட Z-Score வெட்டுப்புள்ளிகள் எவ்வாறு மாறுபடுகின்றன?"
        },
        "body": {
          "en": "Medicine (001), Dental Surgery (002), and Veterinary Science (003) are all selected under the UGC's 40% All-Island Merit, 55% District Quota, and 5% EDD Quota system. Because of this quota split, Medicine Z-Score cutoffs Sri Lanka differ noticeably from district to district every year—districts with higher competition like Colombo, Gampaha, Kandy, Matara, and Galle naturally see higher cutoffs than Educationally Disadvantaged Districts (EDD).\n\nWhat many students don't realize is that Medical Faculties have expanded significantly in recent years across Sri Lanka—including Colombo, Peradeniya, Sri Jayewardenepura, Kelaniya, Jaffna, Ruhuna, Eastern, Rajarata, Wayamba, Sabaragamuwa, Moratuwa, and Uva Wellassa. Dental Surgery is offered at Peradeniya and Sri Jayewardenepura, while Veterinary Science is offered at Peradeniya. Always verify the latest list of faculties and exact Uni-Codes in the current UGC Handbook on ugc.ac.lk.",
          "si": "Medicine (001), Dental Surgery (002) සහ Veterinary Science (003) කියන උපාධි තුනටම සිසුන් තෝරාගන්නේ UGC 40% සමස්ත දිවයින් කුසලතා (Merit), 55% දිස්ත්‍රික් කෝටාව සහ 5% EDD කෝටාව කියන ක්‍රමයටයි. ඒ නිසා හැම අවුරුද්දකම වෛද්‍ය පීඨ Z-Score කඩඉම් දිස්ත්‍රික්කයෙන් දිස්ත්‍රික්කයට වෙනස් වෙනවා. කොළඹ, ගම්පහ, මහනුවර, මාතර, ගාල්ල වගේ තරඟය වැඩි දිස්ත්‍රික්කවල කඩඉම් ලකුණු සාමාන්‍යයෙන් ඉහළයි.\n\nහොඳ ආරංචියක් තමයි මෑත කාලයේ ලංකාවේ වෛද්‍ය පීඨ සංඛ්‍යාව ගොඩක් වැඩි වුණා—කොළඹ, පේරාදෙණිය, ජයවර්ධනපුර, කැලණිය, යාපනය, රුහුණ, නැගෙනහිර, රජරට, වයඹ, සබරගමුව, මොරටුව සහ ඌව වෙල්ලස්ස විශ්වවිද්‍යාලවල වෛද්‍ය පීඨ තියෙනවා. Dental Surgery පේරාදෙණිය සහ ජයවර්ධනපුර විශ්වවිද්‍යාලවලත්, Veterinary Science පේරාදෙණිය විශ්වවිද්‍යාලයේත් පැවැත්වෙනවා. හැම වසරකම නිවැරදි Uni-Codes සහ ආසන සංඛ්‍යාව ugc.ac.lk අත්පොතෙන් බලාගන්න.",
          "ta": "Medicine (001), Dental Surgery (002) மற்றும் Veterinary Science (003) ஆகிய மூன்றும் UGC-இன் 40% அகில இலங்கை திறமை, 55% மாவட்ட ஒதுக்கீடு மற்றும் 5% EDD ஒதுக்கீட்டின் கீழ் தெரிவு செய்யப்படுகின்றன. இதனால் ஒவ்வொரு ஆண்டும் மாவட்டத்திற்கு மாவட்டம் மருத்துவ பீட Z-Score வெட்டுப்புள்ளிகள் மாறுபடும்—கொழும்பு, கம்பஹா, கண்டி, மாத்தறை, காலி போன்ற மாவட்டங்களில் போட்டி அதிகமாக இருப்பதால் வெட்டுப்புள்ளிகள் உயர்ந்திருக்கும்.\n\nஇலங்கையில் மருத்துவ பீடங்களின் எண்ணிக்கை சமீப ஆண்டுகளில் அதிகரித்துள்ளது—கொழும்பு, பேராதனை, ஸ்ரீ ஜயவர்தனபுர, களனி, யாழ்ப்பாணம், ருஹுண, கிழக்கு, ரஜரட்ட, வயம்ப, சப்ரகமுவ, மொரட்டுவை மற்றும் ஊவா வெல்லஸ்ஸ ஆகிய பல்கலைக்கழகங்களில் மருத்துவ பீடங்கள் உள்ளன. Dental Surgery பேராதனை மற்றும் ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகங்களிலும், Veterinary Science பேராதனையிலும் வழங்கப்படுகிறது. சமீபத்திய Uni-Codes-ஐ ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "List ALL Medical Faculty Uni-Codes: Even if your dream is Colombo or Peradeniya, list newer regional medical faculties below them so you don't miss a Medicine seat entirely.",
            "Cutoffs change annually: Never rely on a single year's cutoff—compare your Z-Score against the last 3 to 4 years of UGC cutoff books for your district.",
            "Dental & Vet order matters: Because Dental Surgery and Veterinary Science have smaller national intakes than Medicine, their cutoffs can sit right below regional Medical Faculties."
          ],
          "si": [
            "හැම වෛද්‍ය පීඨයක්ම ලැයිස්තුවට දාන්න: ඔයාගේ සිහිනය කොළඹ හෝ පේරාදෙණිය වුණත්, අනිත් සියලුම වෛද්‍ය පීඨවල Uni-Codes ඊට පහළින් අනිවාර්යයෙන්ම දාන්න.",
            "අවුරුදු 3–4ක කඩඉම් බලන්න: හැම අවුරුද්දකම කඩඉම් ලකුණු වෙනස් වෙන නිසා පසුගිය වසර කිහිපයකම දිස්ත්‍රික් කඩඉම් බලලා තීරණ ගන්න.",
            "Dental සහ Vet මනාප පිළිවෙළ: Dental සහ Vet වලට තියෙන ආසන ගණන අඩු නිසා ඒවායේ කඩඉම් ලකුණුත් වෛද්‍ය පීඨවලට ඉතා ආසන්නයි—කැමැත්ත අනුව පිළිවෙළට දාන්න."
          ],
          "ta": [
            "அனைத்து மருத்துவ பீடங்களையும் சேர்க்கவும்: கொழும்பு அல்லது பேராதனை உங்கள் கனவாக இருந்தாலும், ஏனைய அனைத்து மருத்துவ பீடங்களின் Uni-Codes-ஐயும் கீழே சேர்க்க மறக்காதீர்கள்.",
            "பல ஆண்டு வெட்டுப்புள்ளிகளைப் பார்க்கவும்: ஆண்டுதோறும் வெட்டுப்புள்ளிகள் மாறுவதால் கடந்த 3–4 ஆண்டுகளின் மாவட்ட வெட்டுப்புள்ளிப் போக்கை ஆராயுங்கள்.",
            "Dental & Vet விருப்ப ஒழுங்கு: இவற்றுக்கு ஆசனங்கள் குறைவு என்பதால் வெட்டுப்புள்ளிகள் மருத்துவ பீடத்திற்கு மிக அருகில் இருக்கும்—உங்கள் உண்மையான விருப்பப்படி வரிசைப்படுத்தவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Choosing Between Dental Surgery (002) & Veterinary Science (003)",
          "si": "3. Dental Surgery (002) ද? Veterinary Science (003) ද? හරියටම තෝරගන්නේ කොහොමද?",
          "ta": "3. Dental Surgery (002) vs Veterinary Science (003): எதைத் தேர்ந்தெடுப்பது?"
        },
        "body": {
          "en": "Students sitting right near the Medicine cutoff often struggle to decide how to rank Dental Surgery (002) and Veterinary Science (003) on their Uni-Code list. Both are prestigious, 5-year clinical professional degrees leading directly to doctor-level titles (BDS for Dental Surgeons and BVSc for Veterinarians), with strong public and private career pathways in Sri Lanka and abroad.\n\nRemember the UGC selection algorithm rule: rank them purely by which career you genuinely want to practice for life—not by which one had a slightly higher cutoff last year. If you prefer human clinical dentistry and private clinic practice, put Dental Surgery above Vet; if you love animal medicine, wildlife, livestock health, or international veterinary pathways, put Veterinary Science higher.",
          "si": "වෛද්‍ය පීඨ කඩඉම් ලකුණට ඉතාම ආසන්නව ඉන්න සිසුන්ට එන ලොකු ප්‍රශ්නයක් තමයි Uni-Code ලැයිස්තුවේ Dental Surgery (002) උඩින් දානවද, Veterinary Science (003) උඩින් දානවද කියන එක. මේ දෙකම වසර 5ක ඉහළ පිළිගැනීමක් ඇති වෘත්තීය වෛද්‍ය උපාධි (BDS සහ BVSc)—ලංකාවේ වගේම විදේශ රටවලත් හොඳ රැකියා අවස්ථා තියෙනවා.\n\nමෙතනදී UGC මනාප පිළිවෙළේ රන් නීතිය මතක තියාගන්න: ගිය අවුරුද්දේ කඩඉම් ලකුණ වැඩි මොකේද කියලා බලලා නෙවෙයි, ඔයා ඇත්තටම ජීවිත කාලෙම කරන්න කැමති රැකියාව අනුව මේ දෙක පෙළගස්වන්න. දන්ත වෛද්‍ය ක්ෂේත්‍රයට කැමති නම් Dental උඩින් දාන්න; සත්ත්ව වෛද්‍ය විද්‍යාවට හා පශු සම්පත් ක්ෂේත්‍රයට ආස නම් Vet උඩින් දාන්න.",
          "ta": "மருத்துவ பீட வெட்டுப்புள்ளிக்கு மிக அருகில் உள்ள மாணவர்களுக்கு Dental Surgery (002) மற்றும் Veterinary Science (003) ஆகியவற்றை எவ்வாறு வரிசைப்படுத்துவது என்ற குழப்பம் ஏற்படும். இரண்டுமே மிகவும் மதிக்கப்படும் 5 ஆண்டு தொழிற்சார் மருத்துவப் பட்டங்கள் (BDS மற்றும் BVSc)—இலங்கையிலும் வெளிநாடுகளிலும் சிறந்த வேலைவாய்ப்புகளைக் கொண்டுள்ளன.\n\nUGC விருப்ப ஒழுங்கு விதியை நினைவில் கொள்ளுங்கள்: கடந்த ஆண்டு எதன் வெட்டுப்புள்ளி அதிகமாக இருந்தது என்பதைப் பார்த்து அல்லாமல், நீங்கள் வாழ்க்கை முழுவதும் செய்ய விரும்பும் தொழிலைப் பொறுத்து வரிசைப்படுத்துங்கள். பல் மருத்துவத்தில் ஆர்வம் இருந்தால் Dental-ஐ மேலேயும், கால்நடை மருத்துவத்தில் ஆர்வம் இருந்தால் Vet-ஐ மேலேயும் வையுங்கள்."
        },
        "bullets": {
          "en": [
            "Dental Surgery (BDS): Offered at Peradeniya and Sri Jayewardenepura; leads to government dental officer appointments, specialist training, and private dental practice.",
            "Veterinary Science (BVSc): Offered at Peradeniya; opens careers as government veterinary surgeons, companion-animal clinicians, wildlife specialists, and international vets.",
            "Never skip both if you plan a 1st-Shy entry: If you wouldn't attend them and strictly plan a 2nd Shy for Medicine, remember UGC Section 1.7—don't register internally for a course you plan to quit."
          ],
          "si": [
            "Dental Surgery (BDS): පේරාදෙණිය සහ ජ'පුර විශ්වවිද්‍යාලවල පැවැත්වේ; රජයේ දන්ත වෛද්‍ය පත්වීම් සහ පෞද්ගලික සායන අවස්ථා විවෘතයි.",
            "Veterinary Science (BVSc): පේරාදෙණිය විශ්වවිද්‍යාලයේ පැවැත්වේ; රජයේ පශු වෛද්‍ය නිලධාරී, සත්ත්ව සායන සහ විදේශීය රැකියා අවස්ථා බහුලයි.",
            "2nd Shy යන්න ඉන්නවා නම් ප්‍රවේශම් වෙන්න: ඔයා කොහොමත් Medicine යන්න 2nd Shy ලියනවා නම්, UGC 1.7 වගන්තිය මතක තියාගෙන අතහරින්න හිතාගෙන කිසිම පාඨමාලාවක ලියාපදිංචි වෙන්න එපා."
          ],
          "ta": [
            "Dental Surgery (BDS): பேராதனை மற்றும் ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகங்களில் வழங்கப்படுகிறது; அரச பல் மருத்துவர் மற்றும் தனியார் மருத்துவ வாய்ப்புகள் உண்டு.",
            "Veterinary Science (BVSc): பேராதனையில் வழங்கப்படுகிறது; அரச கால்நடை மருத்துவர், வனவிலங்கு மற்றும் சர்வதேச வாய்ப்புகள் அதிகம்.",
            "2nd Shy திட்டமிட்டால் கவனம்: Medicine-க்காக 2nd Shy எழுத முடிவெடுத்தால், UGC பிரிவு 1.7-ஐ நினைவில் கொண்டு பாதியில் விடும் எந்தப் பாடநெறியிலும் பதிவு செய்ய வேண்டாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Top Bio Stream Backups If You Narrowly Miss Medicine, Dental & Vet",
          "si": "4. Medicine, Dental සහ Vet චුට්ටෙන් මඟහැරුණොත් තියෙන හොඳම Bio විකල්ප මොනවද?",
          "ta": "4. Medicine, Dental & Vet சிறிது வித்தியாசத்தில் தவறினால் உள்ள சிறந்த உயிரியல் மாற்று வழிகள்"
        },
        "body": {
          "en": "Every year, hundreds of talented Bio students with 3 A's or 2 A's + 1 B miss Medicine by a tiny Z-Score margin. While sitting a 2nd Shy is one option, Sri Lanka's State Universities also offer outstanding healthcare, allied health, and life-science degrees right below the Medicine/Dental/Vet tier.\n\nIf you want a high-employability healthcare degree without waiting another year, explore Allied Health Sciences (Pharmacy, Medical Laboratory Sciences, Physiotherapy, Nursing, Radiography, Speech & Hearing Sciences), Molecular Biology & Biochemistry, and Food Science & Technology. For fee-levying or officer-cadet pathways, you can also check Kotelawala Defence University (KDU) Medicine intakes directly on kdu.ac.lk.",
          "si": "හැම අවුරුද්දකම 3 A's හෝ 2 A's + 1 B අරන් දශම ගානකින් වෛද්‍ය පීඨය මඟහැරෙන දක්ෂ සිසුන් සිය ගණනක් ඉන්නවා. 2nd Shy ලියන එක එක විකල්පයක් වුණාට, වෛද්‍ය පීඨයට පහළින් රජයේ විශ්වවිද්‍යාලවල තියෙන සෞඛ්‍ය සහ ජීව විද්‍යා උපාධිවලටත් අද ඉතා ඉහළ පිළිගැනීමක් සහ රැකියා අවස්ථා තියෙනවා.\n\nතව අවුරුද්දක් බලා නොඉඳ සෞඛ්‍ය ක්ෂේත්‍රයේ ඉහළ උපාධියකට යන්න කැමති නම්, Allied Health උපාධි (Pharmacy, Medical Laboratory Sciences - MLS, Physiotherapy, BSc Nursing, Radiography, Speech & Hearing Sciences), Molecular Biology & Biochemistry සහ Food Science & Technology වගේ උපාධි ලැයිස්තුවට දාන්න. ඊට අමතරව ගාස්තු ගෙවා හෝ කැඩෙට් නිලධාරියෙක් විදියට වෛද්‍ය උපාධිය හැදෑරීමට කැමති නම් kdu.ac.lk හරහා KDU ප්‍රවේශ නීතිත් බලන්න පුළුවන්.",
          "ta": "ஒவ்வொரு ஆண்டும் 3 A's அல்லது 2 A's + 1 B பெற்ற பல திறமையான மாணவர்கள் மிகச்சிறிய Z-Score வித்தியாசத்தில் மருத்துவ பீடத்தைத் தவறவிடுகின்றனர். 2nd Shy எழுதுவது ஒரு வழியானாலும், மருத்துவ பீடத்திற்கு அடுத்தபடியாக அரச பல்கலைக்கழகங்களில் மிகச்சிறந்த சுகாதாரம் மற்றும் உயிரியல் பட்டங்கள் உள்ளன.\n\nமற்றுமொரு ஆண்டு காத்திருக்காமல் சிறந்த சுகாதாரத் துறைப் பட்டத்தைப் பெற விரும்பினால், Allied Health பட்டங்கள் (Pharmacy, Medical Laboratory Sciences - MLS, Physiotherapy, BSc Nursing, Radiography, Speech & Hearing Sciences), Molecular Biology & Biochemistry மற்றும் Food Science & Technology ஆகியவற்றை ஆராயுங்கள். மேலும், KDU மருத்துவ அனுமதி விவரங்களை kdu.ac.lk-இல் சரிபார்க்கலாம்."
        },
        "bullets": {
          "en": [
            "Allied Health Degrees: Pharmacy, MLS, Physiotherapy, BSc Nursing, Radiography, and Speech & Hearing Sciences offer strong hospital and global demand.",
            "Science & Tech Degrees: Molecular Biology & Biochemistry (Colombo), Biological Science, Agriculture, and Food Science & Nutrition.",
            "Alternative Free & Paid Pathways: MOH NTS Nursing & Paramedical diplomas (free with allowance) or KDU Medicine intakes (check kdu.ac.lk for current eligibility and fees)."
          ],
          "si": [
            "Allied Health උපාධි: Pharmacy, MLS, Physiotherapy, BSc Nursing, Radiography සහ Speech & Hearing Sciences සඳහා දේශීය හා විදේශීය ඉහළ ඉල්ලුමක් ඇත.",
            "විද්‍යා හා ආහාර තාක්ෂණ උපාධි: Molecular Biology & Biochemistry (කොළඹ), Biological Science, කෘෂිකර්ම (Agriculture) සහ Food Science.",
            "විකල්ප මාර්ග: සෞඛ්‍ය අමාත්‍යාංශයේ NTS Nursing / අතුරු වෛද්‍ය ඩිප්ලෝමා (නොමිලේ) හෝ KDU වෛද්‍ය පීඨය (නිවැරදි විස්තර kdu.ac.lk වෙතින් බලන්න)."
          ],
          "ta": [
            "Allied Health பட்டங்கள்: Pharmacy, MLS, Physiotherapy, BSc Nursing, Radiography மற்றும் Speech & Hearing Sciences ஆகியவற்றுக்கு உள்நாட்டிலும் வெளிநாட்டிலும் அதிக தேவை உள்ளது.",
            "விஞ்ஞானப் பட்டங்கள்: Molecular Biology & Biochemistry (கொழும்பு), Biological Science, விவசாயம் (Agriculture) மற்றும் Food Science.",
            "மாற்று வழிகள்: சுகாதார அமைச்சின் இலவச NTS Nursing / துணை மருத்துவ டிப்ளோமாக்கள் அல்லது KDU மருத்துவ அனுமதி (விவரங்களுக்கு kdu.ac.lk பார்க்கவும்)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What are the exact Dental Surgery UGC requirements and Medicine subject grades?",
          "si": "Medicine, Dental Surgery සහ Veterinary Science වලට අනිවාර්ය A/L සාමාර්ථ මොනවද?",
          "ta": "Medicine, Dental Surgery மற்றும் Veterinary Science-க்குத் தேவையான கட்டாய A/L சித்திகள் என்ன?"
        },
        "a": {
          "en": "Under the UGC Admissions Handbook (2025/2026), Medicine (001), Dental Surgery (002), and Veterinary Science (003) all require at least a Credit ('C') pass in Biology, a Credit ('C') pass in Chemistry, and an Ordinary ('S') pass in Physics in the same sitting—plus at least 30% in the Common General Test. Always verify final rules on ugc.ac.lk.",
          "si": "UGC අත්පොත (2025/2026) අනුව Medicine (001), Dental Surgery (002) සහ Veterinary Science (003) කියන තුනටම එකම වාරයේදී Biology 'C', Chemistry 'C' සහ Physics 'S' අවම වශයෙන් අවශ්‍යයි (සහ Common General Test 30%). අවසන් නීති ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "UGC கையேட்டின் (2025/2026) படி, Medicine (001), Dental Surgery (002) மற்றும் Veterinary Science (003) ஆகிய மூன்றிற்கும் ஒரே அமர்வில் Biology 'C', Chemistry 'C' மற்றும் Physics 'S' ஆகியவையும், Common General Test 30%-உம் கட்டாயம்."
        }
      },
      {
        "q": {
          "en": "Why do Medicine Z-Score cutoffs Sri Lanka change so much between districts?",
          "si": "ලංකාවේ දිස්ත්‍රික්ක අනුව වෛද්‍ය පීඨ Z-Score කඩඉම් ලකුණු මෙච්චර වෙනස් වෙන්නේ ඇයි?",
          "ta": "இலங்கையில் மாவட்டத்திற்கு மாவட்டம் மருத்துவ பீட Z-Score வெட்டுப்புள்ளிகள் ஏன் இவ்வளவு மாறுபடுகின்றன?"
        },
        "a": {
          "en": "Medicine seats are allocated using the 40% All-Island Merit, 55% District Quota (by total district population), and 5% EDD Quota for 16 Educationally Disadvantaged Districts. Because districts like Colombo, Kandy, and Gampaha have far more high-scoring Bio candidates competing for their district share, their Medicine cutoffs naturally sit higher.",
          "si": "වෛද්‍ය පීඨ ආසන බෙදන්නේ 40% සමස්ත දිවයින් කුසලතා, 55% දිස්ත්‍රික් කෝටාව සහ 5% EDD කෝටාව අනුව නිසයි. කොළඹ, ගම්පහ, මහනුවර වගේ දිස්ත්‍රික්කවල ඉහළ ලකුණු ගන්න Bio සිසුන් ගණන වැඩි නිසා ඒ දිස්ත්‍රික්කවල කඩඉම් ලකුණු ස්වභාවිකවම ඉහළ යනවා.",
          "ta": "மருத்துவ ஆசனங்கள் 40% அகில இலங்கை திறமை, 55% மாவட்ட ஒதுக்கீடு மற்றும் 5% EDD ஒதுக்கீட்டின் கீழ் பகிரப்படுகின்றன. கொழும்பு, கண்டி, கம்பஹா போன்ற மாவட்டங்களில் அதிக புள்ளிகள் பெறும் Bio மாணவர்கள் அதிகம் போட்டியிடுவதால் அங்கு வெட்டுப்புள்ளிகள் அதிகமாக இருக்கும்."
        }
      },
      {
        "q": {
          "en": "How many state universities offer Veterinary Science Sri Lanka and Dental Surgery?",
          "si": "ලංකාවේ Veterinary Science සහ Dental Surgery උපාධි තියෙන රජයේ විශ්වවිද්‍යාල මොනවද?",
          "ta": "இலங்கையில் Veterinary Science மற்றும் Dental Surgery வழங்கும் அரச பல்கலைக்கழகங்கள் எவை?"
        },
        "a": {
          "en": "Veterinary Science (003) is offered exclusively at the University of Peradeniya, while Dental Surgery (002) is offered at the University of Peradeniya and the University of Sri Jayewardenepura. Check the latest UGC Admissions Handbook on ugc.ac.lk for current intake capacities and Uni-Codes.",
          "si": "Veterinary Science (003) පැවැත්වෙන්නේ පේරාදෙණිය විශ්වවිද්‍යාලයේ පමණයි. Dental Surgery (002) පේරාදෙණිය සහ ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලවල පැවැත්වෙනවා. නවතම ආසන සංඛ්‍යාව සහ Uni-Codes ugc.ac.lk අත්පොතෙන් බලන්න.",
          "ta": "Veterinary Science (003) பேராதனைப் பல்கலைக்கழகத்தில் மட்டுமே வழங்கப்படுகிறது. Dental Surgery (002) பேராதனை மற்றும் ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகங்களில் வழங்கப்படுகிறது. சமீபத்திய ஆசன விவரங்களை ugc.ac.lk-இல் சரிபார்க்கவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Explore Medicine (001) Cutoffs & Faculty Details →",
        "si": "වෛද්‍ය පීඨ (001) කඩඉම් ලකුණු සහ විස්තර බලන්න →",
        "ta": "மருத்துவ பீட (001) வெட்டுப்புள்ளிகள் & விவரங்களைப் பார்க்கவும் →"
      },
      "href": "/degrees/001"
    }
  },
  {
    "slug": "engineering-vs-engineering-technology-sri-lanka",
    "image": "/blog/engineering-vs-bet.jpg",
    "imageAlt": {
      "en": "Side-by-side comparison illustration of a traditional Engineering (008) blueprint with gears and a hands-on Engineering Technology (BET) lab setup in Sri Lanka",
      "si": "ශ්‍රී ලංකාවේ සාම්ප්‍රදායික ඉංජිනේරු (008) උපාධිය සහ ප්‍රායෝගික ඉංජිනේරු තාක්ෂණ (BET) උපාධිය අතර වෙනස දැක්වෙන සංසන්දනාත්මක රූපසටහන",
      "ta": "இலங்கையின் பாரம்பரிய பொறியியல் (008) பட்டம் மற்றும் செயல்முறை பொறியியல் தொழில்நுட்ப (BET) பட்டத்திற்கு இடையிலான வேறுபாட்டைக் காட்டும் ஒப்பீட்டு விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "Engineering vs Engineering Technology Sri Lanka",
      "UGC Engineering 008 requirements",
      "BET degree Sri Lanka",
      "ඉංජිනේරු සහ ඉංජිනේරු තාක්ෂණ වෙනස",
      "பொறியியல் மற்றும் பொறியியல் தொழில்நுட்பம்"
    ],
    "title": {
      "en": "Engineering vs Engineering Technology Sri Lanka: 008 vs BET",
      "si": "ඉංජිනේරු (008) සහ ඉංජිනේරු තාක්ෂණ (BET) වෙනස: සුදුසුකම් සහ රැකියා",
      "ta": "பொறியியல் (008) மற்றும் பொறியியல் தொழில்நுட்பம் (BET): விதிகள் & வேலைகள்"
    },
    "excerpt": {
      "en": "Compare Engineering vs Engineering Technology Sri Lanka. Learn UGC Engineering 008 requirements, BET degree Sri Lanka rules, IESL status & career paths.",
      "si": "ඉංජිනේරු සහ ඉංජිනේරු තාක්ෂණ වෙනස සරලව දැනගන්න. UGC Engineering 008 නීති, BET උපාධිය, IESL පිළිගැනීම සහ රැකියා අවස්ථා මෙතනින් සසඳා බලන්න.",
      "ta": "பொறியியல் (008) மற்றும் பொறியியல் தொழில்நுட்பம் (BET) இடையிலான வேறுபாட்டை அறிக. UGC பாட விதிகள், IESL அங்கீகாரம் மற்றும் தொழில் வாய்ப்புகளை ஒப்பிடவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Core Difference: Engineering (008) vs Engineering Technology (BET)",
          "si": "1. මොකක්ද මේ ඉංජිනේරු (008) සහ ඉංජිනේරු තාක්ෂණ (BET) අතර තියෙන ප්‍රධාන වෙනස?",
          "ta": "1. பொறியியல் (008) மற்றும் பொறியியல் தொழில்நுட்பம் (BET) இடையிலான முக்கிய வேறுபாடு"
        },
        "body": {
          "en": "Students and parents in Sri Lanka often confuse Engineering (Uni-Code 008) with Engineering Technology (BET) because both are 4-year honours degrees offered by UGC State Universities. However, when comparing Engineering vs Engineering Technology Sri Lanka, they come from two completely different A/L streams and train you for distinct roles in industry.\n\nEngineering (008) awards a Bachelor of Science of Engineering Honours (BSc Eng Hons) and focuses heavily on advanced mathematics, theoretical design, research, and complex system development. Engineering Technology awards a Bachelor of Engineering Technology Honours (BET Hons) and focuses on applied, hands-on implementation, operations, manufacturing, maintenance, and practical site management.",
          "si": "ලංකාවේ ගොඩක් සිසුන්ටත් දෙමාපියන්ටත් පැටලෙන දෙයක් තමයි රජයේ විශ්වවිද්‍යාලවල තියෙන Engineering (Uni-Code 008) උපාධියයි, Engineering Technology (BET) උපාධියයි අතර වෙනස. මේ දෙකම වසර 4ක ගෞරව උපාධි වුණාට, මේ දෙකටම යන්නේ සම්පූර්ණයෙන්ම වෙනස් A/L විෂය ධාරා දෙකකින් වගේම, රැකියා ලෝකයේ භූමිකාවත් වෙනස්.\n\nඉංජිනේරු සහ ඉංජිනේරු තාක්ෂණ වෙනස සරලවම කිව්වොත්: Engineering (008) කියන්නේ BSc Eng (Hons) උපාධිය—ඒකෙදි වැඩිපුරම උගන්වන්නේ ගැඹුරු ගණිතමය සිද්ධාන්ත, අලුත් සැලසුම් නිර්මාණය (Design) සහ පර්යේෂණ පැත්තයි. Engineering Technology (BET Hons) උපාධියේදී වැඩිපුරම අවධානය දෙන්නේ ඒ සැලසුම් ප්‍රායෝගිකව ක්‍රියාත්මක කිරීම, නිෂ්පාදන ක්‍රියාවලිය, නඩත්තුව සහ ප්‍රායෝගික තාක්ෂණික කළමනාකරණය පැත්තටයි.",
          "ta": "இலங்கையில் உள்ள பல மாணவர்களும் பெற்றோர்களும் பொறியியல் (Engineering - 008) மற்றும் பொறியியல் தொழில்நுட்பம் (BET) ஆகிய இரண்டும் 4 ஆண்டு கௌரவப் பட்டங்கள் என்பதால் இவற்றைக் குழப்பிக் கொள்கின்றனர். ஆனால் இவை இரண்டும் முற்றிலும் வெவ்வேறு A/L பிரிவுகளிலிருந்து வருவதுடன், தொழில்துறையில் வெவ்வேறு பொறுப்புகளுக்காக மாணவர்களைத் தயார்படுத்துகின்றன.\n\nEngineering (008) என்பது BSc Eng (Hons) பட்டமாகும்—இது ஆழமான கணிதம், கோட்பாட்டு வடிவமைப்பு (Design) மற்றும் ஆராய்ச்சியில் கவனம் செலுத்துகிறது. Engineering Technology (BET Hons) என்பது செயல்முறை வடிவமைப்பு, உற்பத்தி, பராமரிப்பு மற்றும் நடைமுறைத் தொழில்நுட்ப நிர்வாகத்தில் அதிக கவனம் செலுத்துகிறது."
        },
        "bullets": {
          "en": [
            "Engineering (008): Theory- and design-intensive BSc Eng (Hons) offered at Moratuwa, Peradeniya, Ruhuna, Jaffna, South Eastern, and Sri Jayewardenepura.",
            "Engineering Technology (BET): Hands-on, application-focused BET (Hons) offered across multiple State Universities including Sri Jayewardenepura, Kelaniya, Ruhuna, Colombo, Rajarata, Jaffna, Wayamba, and Sabaragamuwa.",
            "Both are 4-year UGC Honours degrees: Neither is 'inferior'—they serve complementary roles in modern engineering projects."
          ],
          "si": [
            "Engineering (008): මොරටුව, පේරාදෙණිය, රුහුණ, යාපනය, අග්නිදිග සහ ජ'පුර විශ්වවිද්‍යාලවල පැවැත්වෙන සිද්ධාන්ත හා සැලසුම් මූලික BSc Eng (Hons) උපාධියයි.",
            "Engineering Technology (BET): ජ'පුර, කැලණිය, රුහුණ, කොළඹ, රජරට, යාපනය, වයඹ සහ සබරගමුව ඇතුළු විශ්වවිද්‍යාල ගණනාවක පැවැත්වෙන ප්‍රායෝගික BET (Hons) උපාධියයි.",
            "දෙකම වසර 4ක ගෞරව උපාධි: එකක් අනිකට වඩා පහත් නැහැ—නවීන ඉංජිනේරු ව්‍යාපෘතිවල මේ දෙගොල්ලන්ටම විශේෂ වගකීම් තියෙනවා."
          ],
          "ta": [
            "Engineering (008): மொரட்டுவை, பேராதனை, ருஹுண, யாழ்ப்பாணம், தென்கிழக்கு மற்றும் ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகங்களில் வழங்கப்படும் BSc Eng (Hons) பட்டம்.",
            "Engineering Technology (BET): ஸ்ரீ ஜயவர்தனபுர, களனி, ருஹுண, கொழும்பு, ரஜரட்ட, யாழ்ப்பாணம், வயம்ப மற்றும் சப்ரகமுவ ஆகிய பல்கலைக்கழகங்களில் வழங்கப்படும் BET (Hons) பட்டம்.",
            "இரண்டுமே 4 ஆண்டு கௌரவப் பட்டங்கள்: நவீன பொறியியல் திட்டங்களில் இரண்டு பிரிவினருக்கும் முக்கியமான, தனித்துவமான பொறுப்புகள் உள்ளன."
          ]
        }
      },
      {
        "heading": {
          "en": "2. A/L Subject Rules: UGC Engineering 008 Requirements vs BET Entry",
          "si": "2. A/L විෂය නීති: UGC Engineering (008) සහ BET සුදුසුකම් සංසන්දනය",
          "ta": "2. A/L பாட விதிகள்: UGC Engineering (008) vs BET அனுமதித் தகுதிகள்"
        },
        "body": {
          "en": "You cannot cross over between these two degrees after A/Ls—your A/L stream strictly locks in which one you can apply for under the official UGC Admissions Handbook (2025/2026).\n\nTo meet UGC Engineering 008 requirements, you MUST sit in the Physical Science stream and obtain at least 'S' passes in Combined Mathematics, Physics, and Chemistry in one sitting (remember: replacing Chemistry with ICT disqualifies you from Engineering 008). To enter a BET degree Sri Lanka, you MUST sit in the Engineering Technology (ET) stream and pass Engineering Technology (ET), Science for Technology (SFT), and a third approved subject (such as ICT, Mathematics, Geography, or Business Studies as specified in the handbook). Both require at least 30% in the Common General Test.",
          "si": "A/L ලිව්වට පස්සේ මේ උපාධි දෙක අතර මාරු වෙන්න බැහැ—ඔයා තෝරාගත්ත A/L විෂය ධාරාව අනුව තමයි මේ දෙකෙන් කොයි එකටද අයදුම් කරන්න පුළුවන් කියලා UGC අත්පොත (2025/2026) මගින් තීරණය වෙන්නේ.\n\nEngineering (008) වලට යන්න නම් අනිවාර්යයෙන්ම භෞතික විද්‍යා (Maths) අංශයෙන් Combined Maths, Physics සහ Chemistry කියන විෂයයන් තුනම එකම වාරයේදී අවම 'S' සාමාර්ථ සහිතව සමත් වෙන්න ඕනෙ (Chemistry වෙනුවට ICT කළොත් 008 Engineering යන්න බැහැ). BET උපාධියට යන්න නම් තාක්ෂණ (Technology) අංශයෙන් Engineering Technology (ET), Science for Technology (SFT) සහ අනුමත තුන්වෙනි විෂයයක් (ICT, ගණිතය, භූගෝල විද්‍යාව වැනි) සමත් වෙන්න ඕනෙ. දෙකටම Common General Test 30% අනිවාර්යයි.",
          "ta": "A/L எழுதிய பிறகு இந்த இரண்டு பட்டங்களுக்கு இடையே மாற முடியாது—அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, உங்கள் A/L பிரிவே நீங்கள் எதற்கு விண்ணப்பிக்கலாம் என்பதைத் தீர்மானிக்கிறது.\n\nUGC Engineering (008) பட்டத்திற்கு பௌதிக விஞ்ஞானப் பிரிவில் Combined Mathematics, Physics மற்றும் Chemistry ஆகிய மூன்று பாடங்களிலும் ஒரே அமர்வில் குறைந்தது 'S' சித்தி பெற்றிருக்க வேண்டும் (Chemistry-க்குப் பதிலாக ICT படித்தால் Engineering 008 கிடைக்காது). BET பட்டத்திற்கு தொழில்நுட்பப் பிரிவில் Engineering Technology (ET), Science for Technology (SFT) மற்றும் அனுமதிக்கப்பட்ட மூன்றாவது பாடத்தில் (எ.கா: ICT, கணிதம், புவியியல்) சித்தி பெற்றிருக்க வேண்டும். இரண்டிற்கும் Common General Test 30% கட்டாயம்."
        },
        "bullets": {
          "en": [
            "Engineering (008) stream: Physical Science ONLY — Combined Maths + Physics + Chemistry (3 'S' passes in one sitting).",
            "BET stream: Technology stream ONLY — Engineering Technology (ET) + Science for Technology (SFT) + 3rd approved subject (verify exact approved 3rd subjects on ugc.ac.lk).",
            "Selection quota: Both Engineering (008) and BET use the UGC 40% Merit / 55% District / 5% EDD quota—verify current O/L English/Maths rules in the UGC Handbook."
          ],
          "si": [
            "Engineering (008): භෞතික විද්‍යා අංශයෙන් පමණයි — Combined Maths + Physics + Chemistry (එකම වාරයේ 3S).",
            "BET උපාධිය: තාක්ෂණ අංශයෙන් පමණයි — Engineering Technology (ET) + SFT + අනුමත 3වන විෂය (නිවැරදි 3වන විෂය ලැයිස්තුව ugc.ac.lk අත්පොතෙන් බලන්න).",
            "කෝටා ක්‍රමය: මේ උපාධි දෙකටම සිසුන් තෝරාගන්නේ UGC 40% කුසලතා / 55% දිස්ත්‍රික් / 5% EDD කෝටා ක්‍රමයටයි."
          ],
          "ta": [
            "Engineering (008): பௌதிக விஞ்ஞானப் பிரிவு மட்டுமே — Combined Maths + Physics + Chemistry (ஒரே அமர்வில் 3 'S').",
            "BET பட்டம்: தொழில்நுட்பப் பிரிவு மட்டுமே — Engineering Technology (ET) + SFT + அனுமதிக்கப்பட்ட 3-ஆவது பாடம் (ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்).",
            "ஒதுக்கீட்டு முறை: இரண்டு பட்டங்களுக்கும் 40% திறமை / 55% மாவட்டம் / 5% EDD ஒதுக்கீடு பொருந்தும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Professional Recognition: IESL Chartered Engineer vs Engineering Technologist",
          "si": "3. වෘත්තීය පිළිගැනීම: IESL වරලත් ඉංජිනේරු (Chartered Engineer) සහ තාක්ෂණවේදී (Technologist)",
          "ta": "3. தொழிற்சார் அங்கீகாரம்: IESL பட்டயப் பொறியியலாளர் vs பொறியியல் தொழில்நுட்பவியலாளர்"
        },
        "body": {
          "en": "One of the most important points when evaluating Engineering vs Engineering Technology Sri Lanka is professional registration under the Engineering Council, Sri Lanka (ECSL) and the Institution of Engineers, Sri Lanka (IESL).\n\nGraduates of accredited Engineering (008) programmes follow the Washington Accord academic benchmark, allowing them to register as Associate Engineers and progress toward Chartered Engineer (CEng / MIE(SL)) status with IESL. Graduates of accredited BET degree Sri Lanka programmes follow the Sydney Accord benchmark, qualifying as Engineering Technologists—a globally recognized professional category focused on applied engineering leadership. Always verify the specific accreditation status of each university faculty directly with IESL (iesl.lk) and ECSL.",
          "si": "ඉංජිනේරු සහ ඉංජිනේරු තාක්ෂණ වෙනස බලද්දී සිසුන් සහ දෙමාපියන් අනිවාර්යයෙන්ම දැනගන්න ඕනෙ කාරණයක් තමයි ශ්‍රී ලංකා ඉංජිනේරු ආයතනයේ (IESL) සහ ඉංජිනේරු සභාවේ (ECSL) වෘත්තීය පිළිගැනීම.\n\nපිළිගත් Engineering (008) උපාධිධාරීන්ට Washington Accord ප්‍රමිතිය යටතේ IESL සාමාජිකත්වය ලබාගෙන, පසුව වරලත් ඉංජිනේරුවරයෙක් (Chartered Engineer - CEng) වීමේ මාර්ගය විවෘත වෙනවා. පිළිගත් BET උපාධිධාරීන්ට Sydney Accord ප්‍රමිතිය යටතේ Engineering Technologist (ඉංජිනේරු තාක්ෂණවේදී) කියන ජාත්‍යන්තරව පිළිගත් වෘත්තීය කාණ්ඩය හිමි වෙනවා. එක් එක් විශ්වවිද්‍යාල පීඨයේ පිළිගැනීමේ තත්ත්වය iesl.lk සහ අදාළ විශ්වවිද්‍යාල වෙබ් අඩවි මගින් තහවුරු කරගන්න.",
          "ta": "பொறியியல் மற்றும் பொறியியல் தொழில்நுட்பம் ஆகியவற்றை ஒப்பிடும்போது, இலங்கை பொறியியலாளர்கள் நிறுவனம் (IESL) மற்றும் இலங்கை பொறியியல் சபையின் (ECSL) தொழிற்சார் அங்கீகாரத்தைப் புரிந்து கொள்வது மிகவும் அவசியம்.\n\nஅங்கீகரிக்கப்பட்ட Engineering (008) பட்டதாரிகள் Washington Accord தரநிலையின் கீழ் IESL-இல் இணைந்து பட்டயப் பொறியியலாளர் (Chartered Engineer - CEng) நிலையை அடைய முடியும். அங்கீகரிக்கப்பட்ட BET பட்டதாரிகள் Sydney Accord தரநிலையின் கீழ் பொறியியல் தொழில்நுட்பவியலாளர் (Engineering Technologist) என்ற சர்வதேச அங்கீகாரம் பெற்ற தொழிற்சார் பிரிவில் தகுதி பெறுகின்றனர். ஒவ்வொரு பல்கலைக்கழகப் பீடத்தின் அங்கீகாரத்தையும் iesl.lk மூலம் சரிபார்க்கவும்."
        },
        "bullets": {
          "en": [
            "Engineering (008) pathway: Aligned with the Washington Accord toward Chartered Engineer (CEng) status via IESL.",
            "BET pathway: Aligned with the Sydney Accord toward Engineering Technologist recognition in Sri Lanka and abroad.",
            "Verify accreditation: Because newer engineering and technology faculties regularly update their accreditation, always check iesl.lk and university portals."
          ],
          "si": [
            "Engineering (008) මාර්ගය: Washington Accord යටතේ IESL හරහා වරලත් ඉංජිනේරු (Chartered Engineer) තත්ත්වයට යා හැකිය.",
            "BET මාර්ගය: Sydney Accord යටතේ ලංකාවේ සහ විදේශ රටවල පිළිගත් Engineering Technologist වෘත්තීය මාර්ගය හිමි වේ.",
            "පිළිගැනීම තහවුරු කරන්න: අලුතින් ආරම්භ කළ පීඨවල පිළිගැනීමේ තත්ත්වයන් යාවත්කාලීන වන නිසා iesl.lk සහ විශ්වවිද්‍යාල වෙබ් අඩවි පරීක්ෂා කරන්න."
          ],
          "ta": [
            "Engineering (008) வழி: Washington Accord-இன் கீழ் IESL மூலம் பட்டயப் பொறியியலாளர் (Chartered Engineer) ஆகும் பாதை.",
            "BET வழி: Sydney Accord-இன் கீழ் உள்நாட்டிலும் வெளிநாடுகளிலும் அங்கீகரிக்கப்பட்ட Engineering Technologist தொழிற்சார் பாதை.",
            "அங்கீகாரத்தை உறுதிப்படுத்தவும்: புதிய பீடங்களின் அங்கீகார நிலைகளை எப்போதும் iesl.lk மற்றும் பல்கலைக்கழக இணையதளங்களில் சரிபார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Specializations, Careers & Which Path Suits You Best?",
          "si": "4. විශේෂ ක්ෂේත්‍ර, රැකියා අවස්ථා සහ ඔයාට වඩාත්ම ගැලපෙන්නේ කොයි එකද?",
          "ta": "4. சிறப்புத் துறைகள், வேலைவாய்ப்புகள் & உங்களுக்கு எது சிறந்தது?"
        },
        "body": {
          "en": "Both pathways lead to high-demand careers in Sri Lanka, the Middle East, Australia, Europe, and beyond. Engineering (008) offers specializations such as Civil, Mechanical, Electrical, Electronic & Telecommunication, Computer, Chemical & Process, and Materials Engineering (plus specialized Moratuwa courses like Earth Resources 009 and Textile & Apparel 010).\n\nMeanwhile, a BET degree Sri Lanka offers practical specializations including Mechatronics, Automobile Technology, Construction Technology, Polymer Process Technology, Networking, Energy & Environmental Technology, and Industrial Automation. If you love deep mathematics and theoretical problem-solving, Physical Science → Engineering (008) is ideal; if you prefer hands-on workshop labs, automation, and applied tech systems, Technology Stream → BET is a powerhouse career launchpad.",
          "si": "මේ මාර්ග දෙකෙන්ම ලංකාවේ වගේම මැදපෙරදිග, ඕස්ට්‍රේලියාව සහ යුරෝපය වගේ රටවල ඉහළ වැටුප් සහිත රැකියා අවස්ථා ලබාගන්න පුළුවන්. Engineering (008) යටතේ Civil, Mechanical, Electrical, Electronic & Telecom, Computer, Chemical සහ Materials Engineering වගේ විශේෂ ක්ෂේත්‍ර තියෙනවා (ඊට අමතරව මොරටුවේ Earth Resources 009 සහ Textile 010 වගේ විශේෂ පාඨමාලාත් තියෙනවා).\n\nBET උපාධිය යටතේ Mechatronics, Automobile Technology, Construction Technology, Polymer Technology, Networking සහ Industrial Automation වගේ ඉතා ප්‍රායෝගික ක්ෂේත්‍ර හදාරන්න පුළුවන්. ඔයා ගැඹුරු ගණිතයට හා සිද්ධාන්තවලට කැමති නම් Maths අංශයෙන් Engineering (008) හොඳයි; ප්‍රායෝගික වැඩමුළු, යන්ත්‍රෝපකරණ සහ නවීන තාක්ෂණය අතගාලා ඉගෙනගන්න කැමති නම් Technology අංශයෙන් BET උපාධිය සුපිරිම තේරීමක්!",
          "ta": "இந்த இரண்டு வழிகளுமே இலங்கை, மத்திய கிழக்கு, அவுஸ்திரேலியா மற்றும் ஐரோப்பா போன்ற நாடுகளில் சிறந்த வேலைவாய்ப்புகளை வழங்குகின்றன. Engineering (008) கீழ் Civil, Mechanical, Electrical, Electronic & Telecom, Computer, Chemical மற்றும் Materials Engineering போன்ற சிறப்புத் துறைகள் உள்ளன (மேலும் மொரட்டுவையில் 009, 010 போன்ற சிறப்புப் பட்டங்களும் உள்ளன).\n\nஅதேபோல BET பட்டத்தின் கீழ் Mechatronics, Automobile Technology, Construction Technology, Polymer Technology, Networking மற்றும் Industrial Automation போன்ற நடைமுறைத் துறைகள் உள்ளன. ஆழமான கணிதம் மற்றும் வடிவமைப்பில் ஆர்வம் இருந்தால் Engineering (008) சிறந்தது; செயல்முறை ஆய்வகங்கள் மற்றும் நடைமுறைத் தொழில்நுட்பத்தில் ஆர்வம் இருந்தால் BET சிறந்த தேர்வாகும்."
        },
        "bullets": {
          "en": [
            "Engineering (008) careers: Structural/Civil Engineer, Power/Electrical Engineer, Electronics & Telecom Engineer, Software/Computer Engineer, Process Engineer.",
            "BET careers: Automation & Mechatronics Technologist, Construction/Site Technology Manager, Manufacturing & Quality Technologist, Automotive & Network Systems Specialist.",
            "Alternative engineering paths: If you miss Engineering (008) cutoffs, check ITUM (NDT), NAITA (NDES), OUSL BTech Engineering (ou.ac.lk), or KDU Engineering (kdu.ac.lk)."
          ],
          "si": [
            "Engineering (008) රැකියා: Civil, Electrical, Electronic, Telecom, Computer සහ Process ඉංජිනේරු තනතුරු.",
            "BET රැකියා: Mechatronics & Automation Technologist, Construction Technology Manager, Manufacturing සහ Network Systems විශේෂඥ තනතුරු.",
            "විකල්ප ඉංජිනේරු මාර්ග: Engineering (008) කඩඉම් ලකුණ මඟහැරුණොත් ITUM (NDT), NAITA (NDES), OUSL ඉංජිනේරු (ou.ac.lk) හෝ KDU (kdu.ac.lk) ගැනත් බලන්න."
          ],
          "ta": [
            "Engineering (008) வேலைகள்: Civil, Electrical, Electronic, Telecom, Computer மற்றும் Process பொறியியலாளர் பதவிகள்.",
            "BET வேலைகள்: Automation & Mechatronics Technologist, Construction Manager, Manufacturing மற்றும் Network Systems நிபுணர் பதவிகள்.",
            "மாற்றுப் பொறியியல் வழிகள்: Engineering (008) வெட்டுப்புள்ளி தவறினால் ITUM (NDT), NAITA (NDES), OUSL (ou.ac.lk) அல்லது KDU (kdu.ac.lk) வாய்ப்புகளைப் பார்க்கவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Can a Physical Science (Maths) student apply for a BET degree Sri Lanka?",
          "si": "Maths (භෞතික විද්‍යා) කරපු සිසුවෙක්ට BET උපාධියට අයදුම් කරන්න පුළුවන්ද?",
          "ta": "பௌதிக விஞ்ஞானப் (Maths) பிரிவு மாணவர் BET பட்டத்திற்கு விண்ணப்பிக்க முடியுமா?"
        },
        "a": {
          "en": "No. Under the UGC Admissions Handbook (2025/2026), Engineering Technology (BET) is strictly reserved for Technology stream candidates who sat for Engineering Technology (ET) and Science for Technology (SFT). Physical Science students apply for Engineering (008), Engineering (EM/TM), Computer Science, and Physical Science degrees instead.",
          "si": "බැහැ. UGC අත්පොත (2025/2026) අනුව BET උපාධියට අයදුම් කරන්න පුළුවන් තාක්ෂණ විෂය ධාරාවෙන් Engineering Technology (ET) සහ SFT ලියපු සිසුන්ට විතරයි. භෞතික විද්‍යා සිසුන්ට Engineering (008), Computer Science සහ Physical Science උපාධි විවෘතයි.",
          "ta": "முடியாது. UGC கையேட்டின் (2025/2026) படி, BET பட்டம் தொழில்நுட்பப் பிரிவில் ET மற்றும் SFT எழுதிய மாணவர்களுக்கு மட்டுமே உரியது. பௌதிக விஞ்ஞான மாணவர்கள் Engineering (008), Computer Science மற்றும் Physical Science பட்டங்களுக்கு விண்ணப்பிக்கலாம்."
        }
      },
      {
        "q": {
          "en": "What are the exact UGC Engineering 008 requirements?",
          "si": "UGC Engineering (008) යන්න තියෙන්න ඕනෙ නිවැරදි සුදුසුකම් මොනවද?",
          "ta": "UGC Engineering (008) பட்டத்திற்கான துல்லியமான தகுதிகள் என்ன?"
        },
        "a": {
          "en": "To qualify for Engineering (008), you must obtain at least Ordinary ('S') passes in Combined Mathematics, Physics, and Chemistry in one sitting at the GCE A/L exam, plus at least 30% on the Common General Test. Always check the latest UGC Admissions Handbook on ugc.ac.lk for any O/L English or specific campus updates.",
          "si": "Engineering (008) වලට සුදුසුකම් ලබන්න නම් එකම වාරයේදී Combined Maths, Physics සහ Chemistry වලට අවම 'S' සාමාර්ථ තුනක් සහ Common General Test 30% ක් තියෙන්න ඕනෙ. අමතර කොන්දේසි ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න.",
          "ta": "Engineering (008) தகுதிக்கு ஒரே அமர்வில் Combined Maths, Physics மற்றும் Chemistry ஆகியவற்றில் குறைந்தது 'S' சித்திகளும், Common General Test-இல் 30%-உம் அவசியம். கூடுதல் நிபந்தனைகளை ugc.ac.lk கையேட்டில் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "In Engineering vs Engineering Technology Sri Lanka, can BET graduates become Chartered Engineers with IESL?",
          "si": "BET උපාධිධාරීන්ට IESL හරහා වරලත් ඉංජිනේරුවරයෙක් (Chartered Engineer) වෙන්න පුළුවන්ද?",
          "ta": "BET பட்டதாரிகள் IESL மூலம் பட்டயப் பொறியியலாளராக (Chartered Engineer) முடியுமா?"
        },
        "a": {
          "en": "Standard BET (Hons) degrees are designed for the Engineering Technologist (Sydney Accord) pathway rather than the direct Washington Accord Chartered Engineer (CEng) track reserved for accredited BSc Eng (008) degrees. However, BET graduates hold strong professional recognition as Engineering Technologists under ECSL and can pursue postgraduate engineering studies—verify current registration pathways directly on iesl.lk.",
          "si": "BET (Hons) උපාධිය සකස් කරලා තියෙන්නේ Engineering Technologist (Sydney Accord) වෘත්තීය මාර්ගය සඳහා මිසක් BSc Eng (008) උපාධිධාරීන්ට හිමි සෘජු IESL Chartered Engineer (Washington Accord) මාර්ගය සඳහා නෙවෙයි. හැබැයි BET උපාධිධාරීන්ට ECSL යටතේ Engineering Technologist පිළිගැනීම සහ ඉහළ පශ්චාත් උපාධි අවස්ථා තියෙනවා—නවතම නීති iesl.lk වෙතින් බලන්න.",
          "ta": "BET (Hons) பட்டங்கள் Engineering Technologist (Sydney Accord) பாதைக்காக வடிவமைக்கப்பட்டவை; நேரடி IESL Chartered Engineer (Washington Accord) பாதை அங்கீகரிக்கப்பட்ட BSc Eng (008) பட்டங்களுக்கானது. இருப்பினும் BET பட்டதாரிகள் ECSL-இன் கீழ் Engineering Technologist அங்கீகாரம் மற்றும் முதுநிலைப் படிப்புகளைத் தொடரலாம்—விவரங்களை iesl.lk-இல் சரிபார்க்கவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Explore Engineering (008) Cutoffs & Faculty Details →",
        "si": "ඉංජිනේරු (008) කඩඉම් ලකුණු සහ පීඨ විස්තර බලන්න →",
        "ta": "பொறியியல் (008) வெட்டுப்புள்ளிகள் & பீட விவரங்களைப் பார்க்கவும் →"
      },
      "href": "/degrees/008"
    }
  },
  {
    "slug": "bio-science-degrees-besides-medicine",
    "image": "/blog/bio-science-degrees.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lankan Bio Science university careers besides Medicine, featuring a microscope, pharmacy mortar, DNA helix, and agricultural research leaf",
      "si": "වෛද්‍ය පීඨයට අමතරව ශ්‍රී ලංකාවේ ජීව විද්‍යා උපාධි මාර්ග දැක්වෙන අන්වීක්ෂයක්, ඖෂධවේදය, DNA දාමයක් සහ කෘෂිකාර්මික පර්යේෂණ පත්‍රයක් සහිත රූපසටහන",
      "ta": "மருத்துவத்தைத் தவிர இலங்கையின் உயிரியல் பிரிவு பல்கலைக்கழகப் பட்டங்களைக் காட்டும் நுண்ணோக்கி, மருந்தகம், DNA மற்றும் விவசாய ஆராய்ச்சி விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "Bio stream degrees Sri Lanka",
      "Pharmacy MLS UGC degrees",
      "alternatives to Medicine Sri Lanka",
      "ජීව විද්‍යා උපාධි පාඨමාලා",
      "உயிரியல் பிரிவு பட்டப்படிப்புகள்"
    ],
    "title": {
      "en": "Bio Stream Degrees Sri Lanka: Top 10 UGC Paths Besides Medicine",
      "si": "වෛද්‍ය පීඨයට අමතරව හොඳම ජීව විද්‍යා උපාධි පාඨමාලා 10 (Pharmacy, MLS & Bio)",
      "ta": "மருத்துவத்தைத் தவிர சிறந்த 10 உயிரியல் பிரிவு பட்டப்படிப்புகள் (UGC)"
    },
    "excerpt": {
      "en": "Explore top 10 Bio stream degrees Sri Lanka besides Medicine. Compare Pharmacy MLS UGC degrees, Molecular Biology, Agri & top alternatives to Medicine.",
      "si": "වෛද්‍ය පීඨය මඟහැරුණා කියලා දුක් වෙන්න එපා! Pharmacy, MLS, Molecular Biology සහ කෘෂිකර්මය ඇතුළු හොඳම ජීව විද්‍යා උපාධි පාඨමාලා 10 මෙතනින් බලන්න.",
      "ta": "மருத்துவப் பீடம் தவறினாலும் சிறந்த எதிர்காலம் உண்டு! Pharmacy, MLS, Molecular Biology, விவசாயம் உள்ளிட்ட சிறந்த 10 உயிரியல் பிரிவு பட்டப்படிப்புகளை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Why Bio Stream Degrees Besides Medicine Are Powerhouse Careers",
          "si": "1. වෛද්‍ය පීඨය විතරද? ජීව විද්‍යා අංශයේ අනෙක් උපාධිවලට තියෙන ඉල්ලුම",
          "ta": "1. மருத்துவத்தைத் தவிர ஏனைய உயிரியல் பிரிவு பட்டப்படிப்புகளின் முக்கியத்துவம்"
        },
        "body": {
          "en": "Every year, thousands of bright Sri Lankan Bio students believe that if they miss Medicine, Dental Surgery, or Veterinary Science, their A/L journey has failed. Nothing could be further from the truth. Under the official UGC Admissions Handbook (2025/2026), there are dozens of high-employability Bio stream degrees Sri Lanka offers across healthcare, biotechnology, pharmaceuticals, food science, and agriculture.\n\nIn fact, many graduates from Allied Health Sciences, Molecular Biology, and Food Science enjoy faster graduation timelines (4-year Honours degrees), strong private-sector salaries, and high global migration demand in countries like Australia, the UK, Canada, and Europe—making them outstanding alternatives to Medicine Sri Lanka.",
          "si": "හැම අවුරුද්දකම Bio කරන ගොඩක් සිසුන් සහ දෙමාපියන් හිතන්නේ Medicine, Dental හෝ Vet මඟහැරුණොත් තමන්ගේ A/L ගමන ඉවරයි කියලා. ඇත්තටම ඒක ලොකු වැරදි මතයක්! නිල UGC අත්පොත (2025/2026) බැලුවොත්, සෞඛ්‍ය ක්ෂේත්‍රය, ජෛව තාක්ෂණය, ඖෂධ කර්මාන්තය, ආහාර විද්‍යාව සහ කෘෂිකර්මය පැත්තෙන් ඉහළම රැකියා අවස්ථා තියෙන ජීව විද්‍යා උපාධි පාඨමාලා ගණනාවක් ලංකාවේ රජයේ විශ්වවිද්‍යාලවල තියෙනවා.\n\nවිශේෂයෙන්ම Allied Health උපාධි, Molecular Biology සහ Food Science වගේ වසර 4ක ගෞරව උපාධි අවසන් කරපු සිසුන්ට ඉක්මනින්ම රැකියාවකට යන්න වගේම, ඕස්ට්‍රේලියාව, එංගලන්තය, කැනඩාව වගේ රටවල ඉහළ වැටුප් සහිත රැකියා සහ පශ්චාත් උපාධි අවස්ථා ලබාගන්නත් ලොකු ඉඩක් තියෙනවා.",
          "ta": "ஒவ்வொரு ஆண்டும் உயிரியல் (Bio) பிரிவில் படிக்கும் பல மாணவர்கள் மருத்துவம், பல் மருத்துவம் அல்லது கால்நடை மருத்துவம் கிடைக்காவிட்டால் தமது எதிர்காலமே முடிந்துவிட்டதாக நினைக்கின்றனர். ஆனால் அது முற்றிலும் தவறான எண்ணம்! அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி சுகாதாரம், உயிரித் தொழில்நுட்பம், மருந்துத் துறை, உணவு விஞ்ஞானம் மற்றும் விவசாயம் ஆகிய துறைகளில் சிறந்த வேலைவாய்ப்புகளை வழங்கும் பல உயிரியல் பிரிவு பட்டப்படிப்புகள் இலங்கையில் உள்ளன.\n\nகுறிப்பாக Allied Health, Molecular Biology மற்றும் Food Science போன்ற 4 ஆண்டு கௌரவப் பட்டதாரிகளுக்கு உள்நாட்டிலும், அவுஸ்திரேலியா, பிரித்தானியா, கனடா போன்ற நாடுகளிலும் மிகச்சிறந்த வேலைவாய்ப்புகளும் உயர் கல்வி வாய்ப்புகளும் காத்திருக்கின்றன."
        },
        "bullets": {
          "en": [
            "High global demand: Allied Health (Pharmacy, Nursing, Physiotherapy, MLS) and Molecular Biology graduates are in demand worldwide.",
            "Shorter path to industry: Most honours degrees take 4 years, letting you enter the workforce or pursue an MSc/PhD sooner.",
            "Check exact subject grades: Several Allied Health degrees require a 'C' in Chemistry or Biology—always confirm exact prerequisites on ugc.ac.lk."
          ],
          "si": [
            "ලෝකය පුරාම ඉල්ලුමක්: Pharmacy, Nursing, Physiotherapy, MLS සහ Molecular Biology උපාධිධාරීන්ට විදේශ රටවලත් විශාල ඉල්ලුමක් තියෙනවා.",
            "ඉක්මන් වෘත්තීය ගමන: ගොඩක් උපාධි වසර 4කින් අවසන් වෙන නිසා ඉක්මනින්ම රැකියාවකට හෝ MSc/PhD එකකට යන්න පුළුවන්.",
            "විෂය සාමාර්ථ බලන්න: සමහර Allied Health උපාධිවලට Chemistry හෝ Biology 'C' සාමාර්ථයක් අවශ්‍ය නිසා ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න."
          ],
          "ta": [
            "சர்வதேச தேவை: Pharmacy, Nursing, Physiotherapy, MLS மற்றும் Molecular Biology பட்டதாரிகளுக்கு உலகளவில் அதிக தேவை உள்ளது.",
            "விரைவான தொழில் வாய்ப்பு: பெரும்பாலான கௌரவப் பட்டங்கள் 4 ஆண்டுகளில் முடிவதால் விரைவாக வேலை அல்லது MSc/PhD செல்ல முடியும்.",
            "பாடத் தகுதிகளைச் சரிபார்க்கவும்: சில Allied Health பட்டங்களுக்கு Chemistry அல்லது Biology 'C' சித்தி தேவை—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Top 5 Clinical & Allied Health Degrees (Pharmacy, MLS, Physio, Nursing & Radiography)",
          "si": "2. සෞඛ්‍ය ක්ෂේත්‍රයේ ප්‍රමුඛම උපාධි 5 (Pharmacy, MLS, Physiotherapy, Nursing & Radiography)",
          "ta": "2. சுகாதாரத் துறையின் சிறந்த 5 Allied Health பட்டங்கள் (Pharmacy, MLS, Physio, Nursing & Radiography)"
        },
        "body": {
          "en": "If you still love working in hospitals, diagnostics, and patient care, Sri Lanka's Allied Health Science faculties (at Peradeniya, Sri Jayewardenepura, Colombo, Ruhuna, Jaffna, Kelaniya, and Eastern) offer the strongest clinical alternatives to Medicine Sri Lanka.\n\nAmong these, Pharmacy MLS UGC degrees are consistently the most competitive right below Medicine, Dental, and Vet. All five clinical degrees below lead to respected healthcare professions in both government hospitals and the private healthcare/pharmaceutical sector.",
          "si": "ඔයා තාමත් රෝහල්, රසායනාගාර සහ රෝගී සත්කාර පැත්තට කැමති නම්, පේරාදෙණිය, ජ'පුර, කොළඹ, රුහුණ, යාපනය, කැලණිය සහ නැගෙනහිර විශ්වවිද්‍යාලවල පැවැත්වෙන Allied Health උපාධි තමයි වෛද්‍ය පීඨයට තියෙන හොඳම විකල්ප.\n\nඒ අතරින් Pharmacy (ඖෂධවේදය) සහ MLS (වෛද්‍ය රසායනාගාර විද්‍යාව) උපාධිවලට තමයි Medicine, Dental, Vet වලට පස්සේ වැඩිම තරඟයක් තියෙන්නේ. පහත තියෙන උපාධි 5ම රජයේ රෝහල්වල වගේම පෞද්ගලික සෞඛ්‍ය හා ඖෂධ ක්ෂේත්‍රයේ ඉහළ පිළිගැනීමක් ඇති වෘත්තීන්වලට මග පාදනවා.",
          "ta": "மருத்துவமனைகள், பரிசோதனைக் கூடங்கள் மற்றும் நோயாளர் பராமரிப்புத் துறையில் பணியாற்ற விரும்பினால், பேராதனை, ஸ்ரீ ஜயவர்தனபுர, கொழும்பு, ருஹுண, யாழ்ப்பாணம், களனி மற்றும் கிழக்குப் பல்கலைக்கழகங்களின் Allied Health பட்டங்கள் மிகச்சிறந்த மாற்று வழிகளாகும்.\n\nஇவற்றில் Pharmacy மற்றும் MLS (Medical Laboratory Sciences) பட்டங்களுக்கே மருத்துவ பீடத்திற்கு அடுத்தபடியாக அதிக போட்டி நிலவுகிறது. கீழே உள்ள 5 பட்டங்களும் அரச மற்றும் தனியார் சுகாதாரத் துறைகளில் சிறந்த தொழில் வாய்ப்புகளை வழங்குகின்றன."
        },
        "bullets": {
          "en": [
            "1. Pharmacy (BPharm) & 2. Medical Laboratory Sciences (MLS): Pharmacy opens careers in hospital pharmacy, pharmaceutical manufacturing, and regulation; MLS trains clinical diagnostic scientists for hospital and research labs.",
            "3. Physiotherapy (BSc Hons) & 4. BSc Nursing: High-demand clinical careers in rehabilitation, sports medicine, and hospital nursing with strong international registration pathways.",
            "5. Radiography / Speech & Hearing Sciences (Kelaniya) / Optometry: Specialized clinical degrees in medical imaging (X-ray/MRI/CT) and clinical speech/audiology therapy."
          ],
          "si": [
            "1. Pharmacy (ඖෂධවේදය) සහ 2. Medical Laboratory Sciences (MLS): ඖෂධ නිෂ්පාදන හා රෝහල් ඖෂධවේදී අංශයට Pharmacy ද, රෝග විනිශ්චය රසායනාගාර විද්‍යාඥයින් සඳහා MLS ද මග පාදනවා.",
            "3. Physiotherapy (භෞතචිකිත්සාව) සහ 4. BSc Nursing (හෙද උපාධිය): පුනරුත්ථාපන, ක්‍රීඩා වෛද්‍ය සහ රෝහල් හෙද සේවාවලට දේශීය හා විදේශීය ඉහළ ඉල්ලුමක් ඇත.",
            "5. Radiography සහ Speech & Hearing Sciences (කැලණිය): වෛද්‍ය ප්‍රතිබිම්බකරණ (X-ray/MRI/CT) සහ කථන හා ශ්‍රවණ චිකිත්සක ක්ෂේත්‍රවල විශේෂිත උපාධි වේ."
          ],
          "ta": [
            "1. Pharmacy (BPharm) & 2. Medical Laboratory Sciences (MLS): மருந்து உற்பத்தி மற்றும் மருத்துவமனை மருந்தாளுநர் துறைக்கு Pharmacy-உம், மருத்துவ ஆய்வக விஞ்ஞானி துறைக்கு MLS-உம் வழிவகுக்கும்.",
            "3. Physiotherapy & 4. BSc Nursing: இயன்மருத்துவம் மற்றும் தாதியர் பட்டங்களுக்கு உள்நாட்டிலும் வெளிநாடுகளிலும் மிக அதிக வேலைவாய்ப்பு உள்ளது.",
            "5. Radiography & Speech and Hearing Sciences (களனி): மருத்துவப் படமெடுப்பு (X-ray/MRI/CT) மற்றும் பேச்சு/கேட்டல் சிகிச்சைத் துறைகளில் சிறப்புப் பட்டங்கள்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Top 5 Research, Biotechnology, Food & Agriculture Degrees",
          "si": "3. පර්යේෂණ, ජෛව තාක්ෂණ, ආහාර විද්‍යා සහ කෘෂිකර්ම ප්‍රමුඛ උපාධි 5",
          "ta": "3. ஆராய்ச்சி, உயிரித் தொழில்நுட்பம், உணவு & விவசாயத் துறையின் சிறந்த 5 பட்டங்கள்"
        },
        "body": {
          "en": "If you enjoy laboratory research, genetics, corporate food/export industries, or environmental sustainability, Sri Lanka's Science and Agriculture faculties offer five more top-tier Bio stream degrees Sri Lanka students often overlook when building their Uni-Code lists.\n\nMany of these degrees—like Molecular Biology & Biochemistry at Colombo or Food Science & Technology at Peradeniya and Sri Jayewardenepura—have remarkably strong graduate employment rates and direct pathways to fully funded overseas PhD scholarships.",
          "si": "ඔයා රසායනාගාර පර්යේෂණ, ජාන විද්‍යාව, ආහාර හා අපනයන කර්මාන්ත හෝ පරිසර විද්‍යාවට කැමති නම්, ගොඩක් Bio සිසුන් Uni-Code ලැයිස්තුව හදද්දී අමතක කරන තවත් සුපිරි උපාධි 5ක් රජයේ විශ්වවිද්‍යාලවල තියෙනවා.\n\nවිශේෂයෙන්ම කොළඹ විශ්වවිද්‍යාලයේ Molecular Biology & Biochemistry උපාධියට සහ පේරාදෙණිය, ජ'පුර විශ්වවිද්‍යාලවල Food Science & Technology උපාධිවලට ඉහළ රැකියා නියුක්තියක් වගේම, විදේශීය PhD ශිෂ්‍යත්ව ලබාගන්නත් ඉතා හොඳ අවස්ථා තියෙනවා.",
          "ta": "நீங்கள் ஆய்வக ஆராய்ச்சி, மரபியல், உணவு/ஏற்றுமதித் தொழில்துறை அல்லது சுற்றுச்சூழல் துறையில் ஆர்வமாக இருந்தால், பல Bio மாணவர்கள் Uni-Code பட்டியலில் தவறவிடும் மேலும் 5 மிகச்சிறந்த உயிரியல் பிரிவு பட்டப்படிப்புகள் அரச பல்கலைக்கழகங்களில் உள்ளன.\n\nகொழும்பு பல்கலைக்கழகத்தின் Molecular Biology & Biochemistry மற்றும் பேராதனை, ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகங்களின் Food Science & Technology பட்டங்கள் சிறந்த வேலைவாய்ப்பையும், வெளிநாட்டு PhD புலமைப்பரிசில் வாய்ப்புகளையும் வழங்குகின்றன."
        },
        "bullets": {
          "en": [
            "6. Molecular Biology & Biochemistry / Biotechnology (Colombo & Peradeniya): Premier research-oriented degrees leading to genetics, biotech labs, and international MSc/PhD fellowships.",
            "7. Food Science & Technology / Food Science & Nutrition: High private-sector demand in food manufacturing, quality assurance (QA), export industries, and nutrition.",
            "8. Biological Science (BSc), 9. Agricultural Technology & Management (Peradeniya & regional faculties), and 10. Indigenous Medicine (Ayurveda / Siddha / Unani): Broad, respected degrees covering teaching, research, agribusiness, export crops, and clinical indigenous medical practice."
          ],
          "si": [
            "6. Molecular Biology & Biochemistry (කොළඹ / පේරාදෙණිය): ජාන විද්‍යාව, ජෛව තාක්ෂණ පර්යේෂණ සහ විදේශීය MSc/PhD ශිෂ්‍යත්ව සඳහා ඉහළම පිළිගැනීමක් ඇති උපාධියකි.",
            "7. Food Science & Technology / Food Science & Nutrition: ආහාර නිෂ්පාදන, තත්ත්ව පාලන (QA), අපනයන කර්මාන්ත සහ පෝෂණ ක්ෂේත්‍රයේ ඉහළ වැටුප් සහිත රැකියා බහුලයි.",
            "8. Biological Science (BSc), 9. Agricultural Technology & Management (කෘෂිකර්මය), සහ 10. දේශීය වෛද්‍ය විද්‍යාව (Ayurveda / Siddha / Unani): පර්යේෂණ, කෘෂි ව්‍යාපාර, ගුරු වෘත්තිය සහ දේශීය වෛද්‍ය සේවයට මග පාදන ශක්තිමත් උපාධි වේ."
          ],
          "ta": [
            "6. Molecular Biology & Biochemistry (கொழும்பு / பேராதனை): மரபியல், உயிரித் தொழில்நுட்பம் மற்றும் வெளிநாட்டு MSc/PhD ஆய்வுகளுக்கான சிறந்த பட்டம்.",
            "7. Food Science & Technology / Nutrition: உணவு உற்பத்தி, தரக் கட்டுப்பாடு (QA), ஏற்றுமதி மற்றும் ஊட்டச்சத்துத் துறைகளில் அதிக சம்பளத்துடன் வேலைவாய்ப்பு.",
            "8. Biological Science (BSc), 9. Agricultural Technology & Management, & 10. சுதேச மருத்துவம் (ஆயுர்வேதம் / சித்த / யுனானி): ஆராய்ச்சி, விவசாயத் தொழில் மற்றும் சுதேச மருத்துவத் துறைகளுக்கான வலுவான பட்டங்கள்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. How to Order Your Bio Stream Uni-Code List Smartly",
          "si": "4. Bio සිසුවෙක් විදියට ඔයාගේ Uni-Code ලැයිස්තුව බුද්ධිමත්ව පෙළගස්වන්නේ කොහොමද?",
          "ta": "4. உயிரியல் (Bio) மாணவர்கள் தமது Uni-Code பட்டியலை எவ்வாறு புத்திசாலித்தனமாக அமைப்பது?"
        },
        "body": {
          "en": "Don't stop your UGC online application after listing Medicine, Dental, and Vet. Because district Z-Score cutoffs fluctuate every year, leaving out strong Allied Health, Molecular Biology, Food Science, and Biological Science Uni-Codes could mean losing a free State University seat altogether.\n\nOrder your list from Stretch → Target → Safe based on your true career interest (for example, decide whether you prefer clinical hospital work like Pharmacy/Physio/MLS or lab/industry careers like Molecular Biology/Food Science), and double-check all subject and O/L English/Maths rules in the official UGC Admissions Handbook on ugc.ac.lk.",
          "si": "Medicine, Dental සහ Vet විතරක් දාලා ඔයාගේ UGC අයදුම්පත නවත්තන්න එපා. හැම අවුරුද්දකම දිස්ත්‍රික් Z-Score කඩඉම් ලකුණු වෙනස් වෙන නිසා, Allied Health, Molecular Biology, Food Science සහ Biological Science වගේ හොඳ උපාධි අතහැරියොත් රජයේ කැම්පස් ආසනයක්ම මඟහැරෙන්න පුළුවන්.\n\nඔයා කැමති රෝහල්/සායනික පැත්තටද (Pharmacy/MLS/Physio) නැත්නම් රසායනාගාර/කර්මාන්ත පැත්තටද (Molecular Biology/Food Science) කියලා හිතලා Stretch → Target → Safe පිළිවෙළට ලැයිස්තුව හදාගන්න. හැම උපාධියකම විෂය සහ O/L කොන්දේසි ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්නත් අමතක කරන්න එපා.",
          "ta": "Medicine, Dental மற்றும் Vet ஆகியவற்றை மட்டும் சேர்த்து உங்கள் UGC விண்ணப்பத்தை முடிக்காதீர்கள். மாவட்ட வெட்டுப்புள்ளிகள் ஆண்டுதோறும் மாறுவதால் Allied Health, Molecular Biology, Food Science மற்றும் Biological Science போன்ற சிறந்த பட்டங்களைத் தவிர்த்தால் அரச பல்கலைக்கழக ஆசனத்தையே இழக்க நேரிடும்.\n\nமருத்துவமனை சார்ந்த பணியா (Pharmacy/MLS/Physio) அல்லது ஆய்வக/தொழில்துறை பணியா (Molecular Biology/Food Science) என்பதைத் தீர்மானித்து Stretch → Target → Safe வரிசையில் பட்டியலை அமைக்கவும்; அனைத்து விதிகளையும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Check Chemistry/Biology 'C' rules: Some degrees (like Medicine, Dental, Vet, and certain Allied Health courses) strictly require 'C' passes—confirm each Uni-Code's rule on ugc.ac.lk.",
            "Include Biological Science (BSc) & Agriculture as strong backups: A BSc Honours in Zoology, Botany, Chemistry, or Microbiology opens both local and overseas careers.",
            "Check MOH NTS & Paramedical too: If your Z-Score misses UGC cutoffs, free Ministry of Health diplomas (Nursing, Pharmacy, MLT, Physio) are excellent government backups."
          ],
          "si": [
            "'C' සාමාර්ථ නීති බලන්න: Medicine, Dental, Vet වගේම ඇතැම් Allied Health උපාධිවලටත් අනිවාර්ය 'C' සාමාර්ථ නීති තියෙන නිසා ugc.ac.lk වෙතින් පරීක්ෂා කරන්න.",
            "Biological Science සහ Agriculture අතහරින්න එපා: Chemistry, Microbiology හෝ Zoology විශේෂ උපාධිවලටත් ලංකාවේ හා පිටරට ඉහළ පිළිගැනීමක් තියෙනවා.",
            "MOH ඩිප්ලෝමා ගැනත් බලන්න: UGC කඩඉම් ලකුණ මඟහැරුණොත් සෞඛ්‍ය අමාත්‍යාංශයේ නොමිලේ දෙන NTS Nursing සහ අතුරු වෛද්‍ය ඩිප්ලෝමා හොඳම විකල්ප වෙනවා."
          ],
          "ta": [
            "'C' சித்தி விதிகளைச் சரிபார்க்கவும்: Medicine, Dental, Vet மற்றும் சில Allied Health பட்டங்களுக்குக் கட்டாய 'C' சித்தி விதிகள் உள்ளன—ugc.ac.lk-இல் உறுதிப்படுத்தவும்.",
            "Biological Science & விவசாயத்தைத் தவிர்க்காதீர்கள்: Chemistry, Microbiology அல்லது Zoology சிறப்புப் பட்டங்களுக்கு உள்நாட்டிலும் வெளிநாடுகளிலும் நல்ல மதிப்பு உள்ளது.",
            "MOH டிப்ளோமாக்களையும் கவனிக்கவும்: UGC வெட்டுப்புள்ளி தவறினால் சுகாதார அமைச்சின் இலவச NTS Nursing மற்றும் துணை மருத்துவ டிப்ளோமாக்கள் சிறந்த மாற்று வழிகளாகும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Which Pharmacy MLS UGC degrees have the highest demand in Sri Lanka?",
          "si": "ලංකාවේ Pharmacy සහ MLS (Allied Health) උපාධිවලින් වැඩිම ඉල්ලුමක් තියෙන්නේ කොයි ඒවටද?",
          "ta": "இலங்கையில் Pharmacy மற்றும் MLS (Allied Health) பட்டங்களில் எதற்கு அதிக தேவை உள்ளது?"
        },
        "a": {
          "en": "Pharmacy (BPharm), Medical Laboratory Sciences (MLS), Physiotherapy, BSc Nursing, and Radiography are all high-demand clinical degrees offered at universities like Peradeniya, Sri Jayewardenepura, Colombo, Ruhuna, Jaffna, and Eastern. Pharmacy and MLS typically carry the highest Z-Score cutoffs right below Medicine, Dental, and Veterinary Science.",
          "si": "පේරාදෙණිය, ජ'පුර, කොළඹ, රුහුණ, යාපනය සහ නැගෙනහිර විශ්වවිද්‍යාලවල පැවැත්වෙන Pharmacy, MLS, Physiotherapy, BSc Nursing සහ Radiography යන හැම උපාධියකටම ඉහළ ඉල්ලුමක් තියෙනවා. ඒ අතරින් Medicine, Dental සහ Vet වලට පස්සේ වැඩිම කඩඉම් ලකුණු තියෙන්නේ Pharmacy සහ MLS වලටයි.",
          "ta": "பேராதனை, ஸ்ரீ ஜயவர்தனபுர, கொழும்பு, ருஹுண, யாழ்ப்பாணம் மற்றும் கிழக்குப் பல்கலைக்கழகங்களில் வழங்கப்படும் Pharmacy, MLS, Physiotherapy, BSc Nursing மற்றும் Radiography ஆகிய அனைத்துக்கும் அதிக தேவை உள்ளது. மருத்துவத்திற்கு அடுத்தபடியாக Pharmacy மற்றும் MLS அதிக வெட்டுப்புள்ளிகளைக் கொண்டுள்ளன."
        }
      },
      {
        "q": {
          "en": "Do all Bio stream degrees Sri Lanka require Biology, Chemistry, and Physics?",
          "si": "හැම ජීව විද්‍යා උපාධියකටම Biology, Chemistry සහ Physics විෂයයන් තුනම අනිවාර්යද?",
          "ta": "அனைத்து உயிரியல் பிரிவு பட்டப்படிப்புகளுக்கும் Biology, Chemistry மற்றும் Physics மூன்றும் கட்டாயமா?"
        },
        "a": {
          "en": "Not all of them. While Medicine, Dental, Vet, and most Allied Health degrees require Biology, Chemistry, and Physics, several degrees—such as Agriculture, Food Science, and certain Biological Science combinations—also accept Agriculture (Agri) in place of Physics. Always verify the exact eligible subject combination for each degree in the UGC Handbook on ugc.ac.lk.",
          "si": "හැම එකකටම නැහැ. Medicine, Dental, Vet සහ බොහෝ Allied Health උපාධිවලට Biology, Chemistry, Physics තුනම ඕනෙ වුණාට, කෘෂිකර්මය (Agriculture), Food Science සහ ඇතැම් Biological Science උපාධිවලට Physics වෙනුවට Agriculture කරපු සිසුන්ටත් අයදුම් කරන්න පුළුවන්. නිවැරදි විෂය සංයෝජන ugc.ac.lk අත්පොතෙන් බලන්න.",
          "ta": "அனைத்துக்கும் இல்லை. Medicine, Dental, Vet மற்றும் பெரும்பாலான Allied Health பட்டங்களுக்கு Biology, Chemistry, Physics மூன்றும் அவசியம். ஆனால் விவசாயம், Food Science மற்றும் சில Biological Science பட்டங்களுக்கு Physics-க்குப் பதிலாக Agriculture படித்தவர்களும் விண்ணப்பிக்கலாம்—ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்."
        }
      },
      {
        "q": {
          "en": "What are the best alternatives to Medicine Sri Lanka if I want a science/research career abroad?",
          "si": "විදේශීය පර්යේෂණ හෝ විද්‍යා ක්ෂේත්‍රයේ රැකියාවකට යන්න කැමති නම් Medicine වලට හොඳම විකල්ප මොනවද?",
          "ta": "வெளிநாட்டில் விஞ்ஞானம் அல்லது ஆராய்ச்சித் துறைக்குச் செல்ல விரும்பினால் மருத்துவத்திற்குச் சிறந்த மாற்றுப் பட்டங்கள் எவை?"
        },
        "a": {
          "en": "Molecular Biology & Biochemistry (Colombo), Biological Science (4-year Honours in Biochemistry, Microbiology, Genetics, or Chemistry), Food Science & Technology, and Pharmacy/MLS provide strong international research and postgraduate scholarship pathways to the US, UK, Australia, Canada, and Europe.",
          "si": "කොළඹ විශ්වවිද්‍යාලයේ Molecular Biology & Biochemistry, Biological Science (Biochemistry, Microbiology, Genetics හෝ Chemistry විශේෂ උපාධි), Food Science & Technology සහ Pharmacy/MLS උපාධි හරහා ඇමරිකාව, එංගලන්තය, ඕස්ට්‍රේලියාව සහ යුරෝපයේ පශ්චාත් උපාධි ශිෂ්‍යත්ව හා පර්යේෂණ රැකියා සඳහා ඉතා ඉහළ අවස්ථා තියෙනවා.",
          "ta": "Molecular Biology & Biochemistry (கொழும்பு), Biological Science (Biochemistry, Microbiology, Genetics அல்லது Chemistry சிறப்புப் பட்டங்கள்), Food Science & Technology மற்றும் Pharmacy/MLS ஆகியவை அமெரிக்கா, பிரித்தானியா, அவுஸ்திரேலியா மற்றும் ஐரோப்பாவில் ஆராய்ச்சி மற்றும் புலமைப்பரிசில் வாய்ப்புகளுக்குச் சிறந்த வழிகளாகும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Browse All UGC Bio & Health Science Degrees →",
        "si": "සියලුම UGC ජීව විද්‍යා සහ සෞඛ්‍ය උපාධි බලන්න →",
        "ta": "அனைத்து UGC உயிரியல் & சுகாதாரப் பட்டங்களையும் பார்க்கவும் →"
      },
      "href": "/degrees"
    }
  },
  {
    "slug": "commerce-stream-best-ugc-degrees",
    "image": "/blog/commerce-degrees.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lankan Commerce stream university degrees showing financial charts, a graduation cap, laptop business analytics, and state university management faculties",
      "si": "ශ්‍රී ලංකාවේ වාණිජ විෂය ධාරාවේ විශ්වවිද්‍යාල උපාධි, මූල්‍ය ප්‍රස්තාර, ව්‍යාපාරික තොරතුරු තාක්ෂණය සහ කළමනාකරණ පීඨ නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கையின் வர்த்தகப் பிரிவு பல்கலைக்கழகப் பட்டங்கள், நிதி வரைபடங்கள், வணிகத் தகவல் தொழில்நுட்பம் மற்றும் முகாமைத்துவப் பீடங்களைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "Commerce stream UGC degrees Sri Lanka",
      "Management Z-Score cutoffs",
      "Accounting Finance state universities",
      "වාණිජ විෂය ධාරාවේ උපාධි",
      "வர்த்தகப் பிரிவு UGC பட்டங்கள்"
    ],
    "title": {
      "en": "Commerce Stream UGC Degrees Sri Lanka: Management & Finance",
      "si": "වාණිජ විෂය ධාරාවේ උපාධි: Management, Accounting, Finance සහ Business IT",
      "ta": "வர்த்தகப் பிரிவு UGC பட்டங்கள்: Management, Accounting, Finance & IT"
    },
    "excerpt": {
      "en": "Explore the best Commerce stream UGC degrees Sri Lanka offers. Check Management Z-Score cutoffs, Accounting Finance state universities & Business IT.",
      "si": "වාණිජ විෂය ධාරාවේ උපාධි තෝරගන්නේ කොහොමද? Management Z-Score කඩඉම්, Accounting, Finance, Business IT සහ වෘත්තීය නිදහස් කිරීම් (Exemptions) මෙතනින් බලන්න.",
      "ta": "இலங்கையின் சிறந்த வர்த்தகப் பிரிவு UGC பட்டங்களை அறிக. Management Z-Score வெட்டுப்புள்ளிகள், Accounting, Finance மற்றும் Business IT வாய்ப்புகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Top Traditional Commerce Stream UGC Degrees: Management (016) & Commerce (022)",
          "si": "1. වාණිජ සිසුන්ගේ ප්‍රධානම තේරීම්: Management (016) සහ Commerce (022) උපාධි",
          "ta": "1. வர்த்தக மாணவர்களின் முதன்மைத் தெரிவுகள்: Management (016) & Commerce (022)"
        },
        "body": {
          "en": "For students who sat for Accounting, Business Studies, and Economics (or approved Commerce combinations), Management (Uni-Code 016) is the crown jewel among all Commerce stream UGC degrees Sri Lanka offers. Offered across leading Accounting Finance state universities—including Sri Jayewardenepura (Sri Lanka's largest Management faculty), Colombo, Kelaniya, Peradeniya, Ruhuna, Wayamba, Sabaragamuwa, Rajarata, Jaffna, Eastern, and South Eastern—Management lets you specialize after your first or second year in high-demand areas like Accounting, Finance, Marketing, Human Resource Management (HRM), Operations, and Business Economics.\n\nRight alongside Management sits Commerce (Uni-Code 022), offered at universities such as Kelaniya, Sri Jayewardenepura, Jaffna, Eastern, and South Eastern. Both are 4-year Honours degrees selected under the UGC's 40% All-Island Merit, 55% District Quota, and 5% EDD Quota system, meaning Management Z-Score cutoffs vary noticeably across Sri Lanka's 25 districts.",
          "si": "Accounting, Business Studies සහ Economics (හෝ අනුමත වාණිජ විෂය සංයෝජන) කරපු සිසුන්ගේ ප්‍රධානම ඉලක්කය තමයි Management (Uni-Code 016) උපාධිය. ශ්‍රී ජයවර්ධනපුර (ලංකාවේ විශාලතම කළමනාකරණ පීඨය), කොළඹ, කැලණිය, පේරාදෙණිය, රුහුණ, වයඹ, සබරගමුව, රජරට, යාපනය, නැගෙනහිර සහ අග්නිදිග වගේ ප්‍රධාන රජයේ විශ්වවිද්‍යාල ගණනාවකම මේ උපාධිය පැවැත්වෙනවා. පළවෙනි හෝ දෙවෙනි අවුරුද්දෙන් පස්සේ ඔයාට Accounting, Finance, Marketing, HRM හෝ Business Economics වගේ විශේෂ ක්ෂේත්‍රයකට (Specialize) යොමු වෙන්න පුළුවන්.\n\nManagement වලට සමාන්තරවම තියෙන අනිත් ප්‍රබල උපාධිය තමයි Commerce (Uni-Code 022)—මෙය කැලණිය, ජ'පුර, යාපනය, නැගෙනහිර සහ අග්නිදිග විශ්වවිද්‍යාලවල පැවැත්වෙනවා. මේ දෙකම වසර 4ක ගෞරව උපාධි වන අතර, සිසුන් තෝරාගන්නේ 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටා ක්‍රමයට නිසා Management Z-Score කඩඉම් ලකුණු දිස්ත්‍රික්කයෙන් දිස්ත්‍රික්කයට වෙනස් වෙනවා.",
          "ta": "Accounting, Business Studies மற்றும் Economics (அல்லது அங்கீகரிக்கப்பட்ட வர்த்தகப் பாடங்கள்) படித்த மாணவர்களின் முதன்மைக் கனவு Management (Uni-Code 016) பட்டமாகும். ஸ்ரீ ஜயவர்தனபுர (இலங்கையின் மிகப்பெரிய முகாமைத்துவப் பீடம்), கொழும்பு, களனி, பேராதனை, ருஹுண, வயம்ப, சப்ரகமுவ, ரஜரட்ட, யாழ்ப்பாணம், கிழக்கு மற்றும் தென்கிழக்குப் பல்கலைக்கழகங்களில் வழங்கப்படும் இந்தப் பட்டத்தில், முதல் அல்லது இரண்டாம் ஆண்டுக்குப் பிறகு Accounting, Finance, Marketing, HRM அல்லது Business Economics ஆகியவற்றில் சிறப்புப் பட்டம் பெறலாம்.\n\nஇதற்கு இணையாக Commerce (Uni-Code 022) பட்டம் களனி, ஸ்ரீ ஜயவர்தனபுர, யாழ்ப்பாணம், கிழக்கு மற்றும் தென்கிழக்குப் பல்கலைக்கழகங்களில் வழங்கப்படுகிறது. இரண்டுமே 4 ஆண்டு கௌரவப் பட்டங்களாகும்; இவை 40/55/5 ஒதுக்கீட்டின் கீழ் தெரிவு செய்யப்படுவதால் Management Z-Score வெட்டுப்புள்ளிகள் மாவட்டத்திற்கு மாவட்டம் மாறுபடும்."
        },
        "bullets": {
          "en": [
            "Top Accounting & Finance hubs: Sri Jayewardenepura (FMSC), Colombo (FMF), Kelaniya, and Peradeniya are widely renowned for corporate placement and Big-4 audit recruitment.",
            "List regional Management faculties too: Don't stop at Colombo and J'pura—include Ruhuna, Wayamba, Sabaragamuwa, Rajarata, and other state campuses so you don't lose a free Management seat.",
            "Check exact subject combos: Standard Management (016) accepts Accounting, Business Studies, Economics, and specific approved 3rd subjects like Business Statistics, ICT, or Geography—verify on ugc.ac.lk."
          ],
          "si": [
            "ප්‍රමුඛ Accounting & Finance පීඨ: ජ'පුර (FMSC), කොළඹ (FMF), කැලණිය සහ පේරාදෙණිය විශ්වවිද්‍යාලවල උපාධිධාරීන්ට ප්‍රමුඛ විගණන ආයතන (Big-4) සහ බැංකු ක්ෂේත්‍රයේ ඉහළම පිළිගැනීමක් ඇත.",
            "අනෙකුත් විශ්වවිද්‍යාලත් ලැයිස්තුවට දාන්න: කොළඹ සහ ජ'පුර විතරක් දාලා නවත්තන්න එපා—රුහුණ, වයඹ, සබරගමුව, රජරට ඇතුළු අනිත් Management පීඨත් Uni-Code ලැයිස්තුවට ඇතුළත් කරන්න.",
            "විෂය සංයෝජන පරීක්ෂා කරන්න: Accounting, Business Studies, Economics වලට අමතරව ICT, Business Statistics වැනි විෂයයන් කරපු අයට අදාළ නිවැරදි නීති ugc.ac.lk අත්පොතෙන් බලන්න."
          ],
          "ta": [
            "முன்னணி Accounting & Finance பீடங்கள்: ஸ்ரீ ஜயவர்தனபுர, கொழும்பு, களனி மற்றும் பேராதனைப் பட்டதாரிகளுக்கு முன்னணி நிறுவனங்களிலும் வங்கிகளிலும் அதிக வரவேற்பு உள்ளது.",
            "ஏனைய பல்கலைக்கழகங்களையும் சேர்க்கவும்: கொழும்பு, ஜ'புர ஆகியவற்றுடன் ருஹுண, வயம்ப, சப்ரகமுவ, ரஜரட்ட போன்ற பீடங்களையும் உங்கள் Uni-Code பட்டியலில் சேர்க்கவும்.",
            "பாடச் சேர்க்கைகளைச் சரிபார்க்கவும்: ICT, Business Statistics போன்ற பாடங்களுடன் வர்த்தகம் படித்தவர்களுக்கான சரியான விதிகளை ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Specialized High-Demand Degrees: Business IT, Financial Engineering & Valuation",
          "si": "2. ඉහළ වැටුප් සහිත විශේෂිත වාණිජ උපාධි: Business IT, Financial Engineering සහ Valuation",
          "ta": "2. அதிக சம்பளம் தரும் சிறப்புப் பட்டங்கள்: Business IT, Financial Engineering & Valuation"
        },
        "body": {
          "en": "Many Commerce students don't realize that some of the highest-paying, fastest-growing Commerce stream UGC degrees Sri Lanka offers sit outside generic Management (016). Blending finance or management with technology, data analytics, or property valuation gives you a massive edge in today's job market.\n\nStandout specialized UGC degrees open to Commerce candidates include Business Information Systems (Special) at Sri Jayewardenepura, Estate Management & Valuation (017) at Sri Jayewardenepura, Financial Engineering and Accounting Information Systems at Kelaniya, Information Systems (UCSC / Sabaragamuwa — check Aptitude Test rules), Information Technology & Management (Moratuwa — Aptitude Test), and Entrepreneurship & Management at Uva Wellassa.",
          "si": "ගොඩක් වාණිජ සිසුන් නොදන්න කාරණයක් තමයි, සාමාන්‍ය Management (016) උපාධියට අමතරව ඉතා ඉහළ වැටුප් සහ වේගවත් රැකියා අවස්ථා තියෙන විශේෂිත වාණිජ විෂය ධාරාවේ උපාධි ගණනාවක් රජයේ විශ්වවිද්‍යාලවල තියෙනවා කියන එක. ව්‍යාපාර කළමනාකරණය සමඟ තොරතුරු තාක්ෂණය (IT) හෝ මූල්‍ය ඉංජිනේරු විද්‍යාව මුසු වුණු උපාධිවලට අද රැකියා වෙළඳපොළේ ලොකු ඉල්ලුමක් තියෙනවා.\n\nඒ අතරින් ජ'පුර විශ්වවිද්‍යාලයේ Business Information Systems (Special) සහ Estate Management & Valuation (017), කැලණිය විශ්වවිද්‍යාලයේ Financial Engineering සහ Accounting Information Systems, මොරටුවේ IT & Management (Aptitude Test), UCSC හි Information Systems (Aptitude Test) සහ ඌව වෙල්ලස්ස විශ්වවිද්‍යාලයේ Entrepreneurship & Management වගේ උපාධි ඉතාම ජනප්‍රියයි.",
          "ta": "சாதாரண Management (016) பட்டத்தைத் தாண்டி, அதிக சம்பளமும் விரைவான வேலைவாய்ப்பும் கொண்ட பல சிறப்பு வர்த்தகப் பிரிவு UGC பட்டங்கள் இலங்கையில் உள்ளன என்பதைப் பல மாணவர்கள் அறிவதில்லை. முகாமைத்துவத்துடன் தகவல் தொழில்நுட்பம் (IT) அல்லது நிதிப் பொறியியல் இணைந்த பட்டங்களுக்கு இன்று மிகப்பெரிய தேவை உள்ளது.\n\nஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகத்தின் Business Information Systems (Special) மற்றும் Estate Management & Valuation (017), களனி பல்கலைக்கழகத்தின் Financial Engineering மற்றும் Accounting Information Systems, மொரட்டுவையின் IT & Management (Aptitude Test), UCSC Information Systems (Aptitude Test) மற்றும் ஊவா வெல்லஸ்ஸவின் Entrepreneurship & Management ஆகியவை மிகவும் சிறப்பானவை."
        },
        "bullets": {
          "en": [
            "Business IT & FinTech degrees: Business Information Systems (SJP), Accounting Information Systems (Kelaniya), Financial Engineering (Kelaniya), and IT & Management (Moratuwa) bridge commerce and tech.",
            "Estate Management & Valuation (017 at SJP): A unique, prestigious degree leading to Chartered Valuation Surveyor careers in banking, real estate, and government valuation.",
            "Watch for Aptitude Tests & O/L rules: Degrees like Moratuwa IT & Management and UCSC Information Systems require a separate university Aptitude Test plus O/L Maths and English passes—check ugc.ac.lk."
          ],
          "si": [
            "Business IT සහ FinTech උපාධි: Business Information Systems (ජ'පුර), Accounting Information Systems (කැලණිය), Financial Engineering (කැලණිය) සහ IT & Management (මොරටුව) ව්‍යාපාර හා IT ලෝකය යා කරනවා.",
            "Estate Management & Valuation (017 - ජ'පුර): බැංකු, දේපළ වෙළඳාම සහ රජයේ තක්සේරු දෙපාර්තමේන්තුවේ ඉහළ තනතුරුවලට යා හැකි සුවිශේෂී උපාධියක්.",
            "Aptitude Test සහ O/L නීති බලන්න: මොරටුව IT & Management සහ UCSC Information Systems වලට වෙනම අභියෝග්‍යතා පරීක්ෂණයක් සහ O/L Maths/English සුදුසුකම් අවශ්‍යයි—ugc.ac.lk වෙතින් තහවුරු කරගන්න."
          ],
          "ta": [
            "Business IT & FinTech பட்டங்கள்: Business Information Systems (SJP), Accounting Information Systems (களனி), Financial Engineering (களனி) மற்றும் IT & Management (மொரட்டுவை).",
            "Estate Management & Valuation (017 - SJP): வங்கி, சொத்து மதிப்பீடு மற்றும் அரச மதிப்பீட்டுத் துறைகளில் சிறந்த எதிர்காலம் கொண்ட தனித்துவமான பட்டம்.",
            "Aptitude Test & O/L விதிகளைக் கவனிக்கவும்: மொரட்டுவை IT & Management மற்றும் UCSC Information Systems ஆகியவற்றுக்குத் தனி உளச்சார்புப் பரீட்சை மற்றும் O/L Maths/English சித்தி அவசியம்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. The Hidden Advantage: CA, CIMA & ACCA Professional Exemptions",
          "si": "3. රජයේ වාණිජ උපාධියකින් ලැබෙන ලොකුම වාසිය: CA, CIMA සහ ACCA නිදහස් කිරීම් (Exemptions)",
          "ta": "3. அரச வர்த்தகப் பட்டங்களின் மறைமுக நன்மை: CA, CIMA & ACCA பரீட்சை விலக்குகள்"
        },
        "body": {
          "en": "One major reason students compete fiercely for Accounting Finance state universities is the huge head start they give you in global professional accounting qualifications. Graduating with an Honours degree in Accounting, Finance, or Business Administration from a UGC State University typically grants substantial exam exemptions from CA Sri Lanka, CIMA, and ACCA.\n\nThat means you can complete your free state university degree while simultaneously sitting only the final strategic-level professional papers—graduating with both a respected Honours degree and a Chartered Accounting/Management Accounting qualification at a fraction of the cost and time.",
          "si": "රජයේ විශ්වවිද්‍යාලවල Accounting සහ Finance උපාධිවලට මෙච්චර ලොකු තරඟයක් තියෙන්න ප්‍රධාන හේතුවක් තමයි වෘත්තීය සුදුසුකම්වලින් ලැබෙන විශාල වාසිය. රජයේ විශ්වවිද්‍යාලයකින් Accounting, Finance හෝ Business Administration ගෞරව උපාධියක් ලබාගන්න සිසුන්ට CA Sri Lanka, CIMA සහ ACCA වැනි ජාත්‍යන්තර විභාගවල මුල් අදියර ගණනාවකින් නිදහස් කිරීම් (Exemptions) ලැබෙනවා.\n\nඒ කියන්නේ ඔයාට නොමිලේ රජයේ උපාධිය හදාරන අතරතුරේම, ඒ වෘත්තීය විභාගවල අවසන් අදියර විතරක් සම්පූර්ණ කරලා උපාධියත් එක්කම Chartered Accountant හෝ Management Accountant කෙනෙක් විදියට ඉක්මනින්ම රැකියා ලෝකයට යන්න පුළුවන්.",
          "ta": "அரச பல்கலைக்கழகங்களின் Accounting மற்றும் Finance பட்டங்களுக்குக் கடும் போட்டி நிலவுவதற்கு முக்கிய காரணம், அவை வழங்கும் தொழிற்சார் பரீட்சை விலக்குகள் (Exemptions) ஆகும். அரச பல்கலைக்கழக Accounting, Finance அல்லது Business Administration கௌரவப் பட்டதாரிகளுக்கு CA Sri Lanka, CIMA மற்றும் ACCA பரீட்சைகளில் பல தாள்களுக்கு விலக்கு கிடைக்கும்.\n\nஇதன் மூலம் உங்கள் இலவச அரச பட்டத்தைப் படிக்கும்போதே, இறுதி நிலைத் தொழிற்சார் பரீட்சைகளை மட்டும் எழுதி, பட்டப்படிப்பு முடிக்கும்போது பட்டத்துடன் சேர்த்து பட்டயக் கணக்காளர் தகுதியையும் குறைந்த செலவில் விரைவாகப் பெற முடியும்."
        },
        "bullets": {
          "en": [
            "Dual-qualification power: Combining a state BSc/BBA Honours degree with CA Sri Lanka, CIMA, ACCA, or CFA makes you highly sought after by banks, multinationals, and audit firms.",
            "Verify exact exemptions: Check the latest exemption tables directly on the official CA Sri Lanka, CIMA, and ACCA portals for your specific university specialization.",
            "Internships built in: Many state Management faculties include mandatory 3rd- or 4th-year corporate internships that often convert directly into full-time job offers."
          ],
          "si": [
            "සුදුසුකම් දෙකක් එකවර: රජයේ BSc/BBA ගෞරව උපාධියක් සමඟ CA, CIMA, ACCA හෝ CFA තියෙන කෙනෙක්ට බැංකු සහ බහුජාතික සමාගම්වල ඉහළ වැටුප් ලැබෙනවා.",
            "නිදහස් කිරීම් පරීක්ෂා කරන්න: ඔයා තෝරගන්න විශ්වවිද්‍යාලයට හා විෂයට ලැබෙන නිවැරදි Exemptions ප්‍රමාණය CA Sri Lanka, CIMA, ACCA නිල වෙබ් අඩවි වලින් බලන්න.",
            "පුහුණු අවස්ථා (Internships): බොහෝ රජයේ කළමනාකරණ පීඨවල 3වන හෝ 4වන වසරේදී අනිවාර්ය පුහුණු කාලයක් (Internship) තියෙන නිසා උපාධිය ඉවර වෙද්දීම ස්ථිර රැකියාවක් ලැබෙන අවස්ථා වැඩියි."
          ],
          "ta": [
            "இரட்டைத் தகுதி பலம்: அரச BSc/BBA கௌரவப் பட்டத்துடன் CA, CIMA, ACCA அல்லது CFA இணைவது வங்கிகள் மற்றும் பன்னாட்டு நிறுவனங்களில் சிறந்த வேலைவாய்ப்பை உறுதி செய்யும்.",
            "விலக்குகளை உறுதிப்படுத்தவும்: உங்கள் பல்கலைக்கழகப் பட்டத்திற்குக் கிடைக்கும் துல்லியமான விலக்குகளை CA Sri Lanka, CIMA, ACCA இணையதளங்களில் சரிபார்க்கவும்.",
            "கட்டாயப் பயிற்சி (Internship): பல அரச முகாமைத்துவப் பீடங்களில் 3 அல்லது 4-ஆம் ஆண்டுகளில் வழங்கப்படும் பயிற்சி நேரடியாக நிரந்தர வேலைக்கு வழிவகுக்கும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Smart Backup Options If You Miss Management Z-Score Cutoffs",
          "si": "4. Management Z-Score කඩඉම් ලකුණ මඟහැරුණොත් තියෙන හොඳම විකල්ප මොනවද?",
          "ta": "4. Management Z-Score வெட்டுப்புள்ளி தவறினால் உள்ள சிறந்த மாற்று வழிகள்"
        },
        "body": {
          "en": "Because Commerce is one of Sri Lanka's largest A/L streams, Management Z-Score cutoffs can be tight in high-competition districts. If your Z-Score sits near or below the cutoff, don't overlook other UGC degrees open to Commerce students—such as Law (LLB — check O/L English rules), Tourism & Hospitality Management, Public Management, Project Management, and Management Studies (TV).\n\nOutside the UGC, Commerce students with 3 'S' passes also have strong free and low-cost government alternatives: SLIATE's free Higher National Diploma in Accountancy (HNDA — widely recognized alongside a BCom equivalent in the public sector) or HND in Management/IT (sliate.ac.lk), NCoE Commerce teaching diplomas (ncoe.moe.gov.lk), OUSL BMS Honours (ou.ac.lk), and the government's 0% IFSLS student loan (studentloans.mohe.gov.lk). Always verify current rules on ugc.ac.lk.",
          "si": "වාණිජ අංශය ලංකාවේ වැඩිම සිසුන් පිරිසක් ඉන්න විෂය ධාරාවක් නිසා, තරඟය වැඩි දිස්ත්‍රික්කවල Management Z-Score කඩඉම් ලකුණු ටිකක් ඉහළයි. හැබැයි ඒක මඟහැරුණත් වාණිජ සිසුන්ට අයදුම් කරන්න පුළුවන් තවත් හොඳ UGC උපාධි තියෙනවා—උදාහරණයක් විදියට නීති උපාධිය (LLB - O/L English බලන්න), Tourism & Hospitality Management, Public Management, Project Management සහ Management Studies (TV).\n\nUGC වලට පිටින් බැලුවත් S 3ක් තියෙන වාණිජ සිසුන්ට සුපිරි රජයේ විකල්ප තියෙනවා: SLIATE ආයතනයේ නොමිලේ දෙන HNDA (ගණකාධිකරණ ඩිප්ලෝමාව) සහ HNDM / HNDIT (sliate.ac.lk), විද්‍යාපීඨ (NCoE) වාණිජ ගුරු ඩිප්ලෝමා (ncoe.moe.gov.lk), විවෘත විශ්වවිද්‍යාලයේ (OUSL) BMS ගෞරව උපාධිය (ou.ac.lk) සහ 0% IFSLS පොලී රහිත ශිෂ්‍ය ණය ක්‍රමය (studentloans.mohe.gov.lk). හැම නිල කොන්දේසියක්ම ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "வர்த்தகப் பிரிவு அதிக மாணவர்கள் கொண்ட பிரிவு என்பதால், போட்டி அதிகமுள்ள மாவட்டங்களில் Management Z-Score வெட்டுப்புள்ளிகள் உயர்ந்திருக்கலாம். ஆனால் வர்த்தக மாணவர்கள் விண்ணப்பிக்கக்கூடிய Law (LLB - O/L English தேவை), Tourism & Hospitality Management, Public Management, Project Management மற்றும் Management Studies (TV) போன்ற ஏனைய UGC பட்டங்களையும் தவறவிடாதீர்கள்.\n\nUGC-க்கு வெளியே 3 'S' சித்தி பெற்ற வர்த்தக மாணவர்களுக்கு SLIATE-இன் இலவச HNDA / HNDM / HNDIT (sliate.ac.lk), NCoE வர்த்தக ஆசிரியர் டிப்ளோமா (ncoe.moe.gov.lk), OUSL BMS கௌரவப் பட்டம் (ou.ac.lk) மற்றும் 0% IFSLS மாணவர் கடன் (studentloans.mohe.gov.lk) ஆகிய சிறந்த வாய்ப்புகள் உள்ளன."
        },
        "bullets": {
          "en": [
            "Don't miss Law (LLB) & Tourism Management: Commerce students with strong Z-Scores and O/L English can also list Law (LLB) and Hospitality/Tourism Management Uni-Codes.",
            "SLIATE HNDA (Free): A respected 4-year government Higher National Diploma in Accountancy via sliate.ac.lk (remember UGC Section 1.7's 60-day rule if planning a 2nd Shy).",
            "OUSL & IFSLS 0% Loan: Safe, flexible pathways to earn a recognized Business or Accounting degree while working or studying CA/CIMA/ACCA."
          ],
          "si": [
            "Law (LLB) සහ Tourism Management අතහරින්න එපා: හොඳ Z-Score එකක් සහ O/L English තියෙන වාණිජ සිසුන්ට නීති පීඨයටත් (LLB) අයදුම් කරන්න පුළුවන්.",
            "SLIATE HNDA (නොමිලේ): sliate.ac.lk හරහා හදාරන වසර 4ක ඉහළ පිළිගැනීමක් ඇති ගණකාධිකරණ ඩිප්ලෝමාව (2nd Shy යනවා නම් දින 60 නීතිය මතක තියාගන්න).",
            "OUSL සහ 0% IFSLS ණය: රැකියාවක් හෝ CA/CIMA කරන ගමන්ම පිළිගත් කළමනාකරණ උපාධියක් ලබාගත හැකි ආරක්ෂිත විකල්ප."
          ],
          "ta": [
            "Law (LLB) & Tourism Management-ஐத் தவறவிடாதீர்கள்: சிறந்த Z-Score மற்றும் O/L English உள்ள வர்த்தக மாணவர்கள் சட்டப் பட்டத்திற்கும் (LLB) விண்ணப்பிக்கலாம்.",
            "SLIATE HNDA (இலவசம்): sliate.ac.lk மூலம் வழங்கப்படும் மதிப்புமிக்க 4 ஆண்டு கணக்கீட்டு டிப்ளோமா (2nd Shy திட்டமிட்டால் 60 நாள் விதியை நினைவில் கொள்ளவும்).",
            "OUSL & IFSLS 0% கடன்: வேலை செய்தவாறே அல்லது CA/CIMA படித்தவாறே அங்கீகரிக்கப்பட்ட பட்டம் பெற சிறந்த வழிகள்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Which Accounting Finance state universities have the highest Management Z-Score cutoffs?",
          "si": "Accounting සහ Finance වලට වැඩිම Management Z-Score කඩඉම් ලකුණු තියෙන රජයේ විශ්වවිද්‍යාල මොනවද?",
          "ta": "Accounting & Finance-க்கு அதிக Management Z-Score வெட்டுப்புள்ளிகள் உள்ள அரச பல்கலைக்கழகங்கள் எவை?"
        },
        "a": {
          "en": "Typically, the University of Sri Jayewardenepura (Faculty of Management Studies and Commerce) and the University of Colombo (Faculty of Management & Finance) carry the highest Management Z-Score cutoffs, followed closely by Kelaniya, Peradeniya, and Ruhuna. However, exact cutoffs vary by district every year—check 4-year district cutoff trends before ordering your Uni-Codes.",
          "si": "සාමාන්‍යයෙන් වැඩිම Management Z-Score කඩඉම් ලකුණු තියෙන්නේ ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලයට සහ කොළඹ විශ්වවිද්‍යාලයටයි. ඊළඟට කැලණිය, පේරාදෙණිය සහ රුහුණ විශ්වවිද්‍යාලවලට ඉහළ ඉල්ලුමක් තියෙනවා. හැබැයි දිස්ත්‍රික්කය අනුව මේක වෙනස් වෙන නිසා පසුගිය අවුරුදු 4ක කඩඉම් බලලා Uni-Codes පෙළගස්වන්න.",
          "ta": "பொதுவாக ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகம் மற்றும் கொழும்பு பல்கலைக்கழகத்தின் முகாமைத்துவப் பீடங்களே அதிக Z-Score வெட்டுப்புள்ளிகளைக் கொண்டிருக்கும்; தொடர்ந்து களனி, பேராதனை மற்றும் ருஹுண பல்கலைக்கழகங்கள் வருகின்றன. மாவட்டத்திற்கு ஏற்ப இவை மாறுபடும் என்பதால் 4 ஆண்டு வெட்டுப்புள்ளிகளைப் பார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "Do Commerce stream UGC degrees Sri Lanka require O/L Mathematics and O/L English?",
          "si": "වාණිජ විෂය ධාරාවේ උපාධි සඳහා O/L Maths සහ O/L English අනිවාර්යද?",
          "ta": "வர்த்தகப் பிரிவு UGC பட்டங்களுக்கு O/L Maths மற்றும் O/L English கட்டாயமா?"
        },
        "a": {
          "en": "Many Management, Finance, and Business IT degrees enforce an Ordinary ('S') or Credit ('C') pass in O/L Mathematics and O/L English, while Law (LLB) typically requires a 'C' in O/L English (or approved A/L General English equivalent). Always verify each degree's exact O/L prerequisites in the official UGC Admissions Handbook (2025/2026) on ugc.ac.lk.",
          "si": "බොහෝ Management, Finance සහ Business IT උපාධිවලට O/L Maths සහ O/L English වලට 'S' හෝ 'C' සාමාර්ථයක් අවශ්‍ය වෙනවා. Law (LLB) වලට සාමාන්‍යයෙන් O/L English 'C' (හෝ අනුමත A/L General English සාමාර්ථයක්) ඕනෙ. හැම උපාධියකම නිවැරදි O/L නීති ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න.",
          "ta": "பல Management, Finance மற்றும் Business IT பட்டங்களுக்கு O/L Maths மற்றும் O/L English-இல் 'S' அல்லது 'C' சித்தி அவசியம். Law (LLB)-க்கு பொதுவாக O/L English 'C' தேவை. ஒவ்வொரு பட்டத்தின் துல்லியமான O/L விதிகளை ugc.ac.lk கையேட்டில் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "Can I enter Management (016) if I took ICT instead of Business Studies?",
          "si": "මම Business Studies වෙනුවට ICT කළොත් Management (016) උපාධියට යන්න පුළුවන්ද?",
          "ta": "Business Studies-க்குப் பதிலாக ICT படித்திருந்தால் Management (016) செல்ல முடியுமா?"
        },
        "a": {
          "en": "Yes—under the UGC Admissions Handbook (2025/2026), Commerce students who pass at least two core Commerce subjects (Accounting, Business Studies, Economics) plus an approved third subject like ICT, Business Statistics, or Geography can qualify for Management (016) and Commerce (022), as well as specialized Business IT degrees. Always confirm your exact 3-subject combination on ugc.ac.lk.",
          "si": "ඔව්—UGC අත්පොත (2025/2026) අනුව Accounting, Business Studies, Economics යන ප්‍රධාන වාණිජ විෂයයන්ගෙන් අවම වශයෙන් දෙකක් සමඟ ICT, Business Statistics හෝ භූගෝල විද්‍යාව වැනි අනුමත තුන්වන විෂයයක් සමත් වුණාම Management (016), Commerce (022) සහ Business IT උපාධිවලට අයදුම් කරන්න පුළුවන්. ඔයාගේ නිවැරදි විෂය සංයෝජනය ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "ஆம்—UGC கையேட்டின் (2025/2026) படி, Accounting, Business Studies, Economics ஆகியவற்றில் குறைந்தது இரண்டு பாடங்களுடன் ICT, Business Statistics அல்லது புவியியல் போன்ற அங்கீகரிக்கப்பட்ட 3-ஆவது பாடத்தில் சித்தியடைந்தால் Management (016), Commerce (022) மற்றும் Business IT பட்டங்களுக்கு விண்ணப்பிக்கலாம்—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Browse All UGC Commerce, Management & Business IT Degrees →",
        "si": "සියලුම UGC වාණිජ, කළමනාකරණ සහ Business IT උපාධි බලන්න →",
        "ta": "அனைத்து UGC வர்த்தக, முகாமைத்துவ & Business IT பட்டங்களையும் பார்க்கவும் →"
      },
      "href": "/degrees"
    }
  },
  {
    "slug": "arts-stream-high-demand-ugc-degrees",
    "image": "/blog/arts-degrees.jpg",
    "imageAlt": {
      "en": "Illustration of high-demand Sri Lankan Arts stream university careers featuring scales of justice for Law, economic growth graphs, global translation speech bubbles, and digital IT icons",
      "si": "ශ්‍රී ලංකාවේ කලා විෂය ධාරාවේ ඉහළ ඉල්ලුමක් ඇති නීතිය, ආර්ථික විද්‍යාව, පරිවර්තන අධ්‍යයනය, සංචාරක කළමනාකරණය සහ තොරතුරු තාක්ෂණ උපාධි නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கையின் கலைப் பிரிவு சிறந்த பட்டங்களைக் காட்டும் சட்டத் தராசு, பொருளாதார வரைபடம், மொழிபெயர்ப்பு மற்றும் தகவல் தொழில்நுட்ப சின்னங்கள் கொண்ட விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "Arts stream degrees Sri Lanka",
      "UGC Arts 100% merit",
      "best jobs for Arts A/L Sri Lanka",
      "කලා විෂය ධාරාවේ හොඳම උපාධි",
      "கலைப் பிரிவு சிறந்த பட்டங்கள்"
    ],
    "title": {
      "en": "Arts Stream Degrees Sri Lanka: High-Demand UGC Courses & Jobs",
      "si": "කලා විෂය ධාරාවේ හොඳම උපාධි: Law, Economics, Translation, Tourism & IT",
      "ta": "கலைப் பிரிவு சிறந்த பட்டங்கள்: Law, Economics, Translation, Tourism & IT"
    },
    "excerpt": {
      "en": "Explore high-demand Arts stream degrees Sri Lanka offers under UGC Arts 100% merit. Discover Law, Economics, Translation, Tourism & best jobs for Arts A/L.",
      "si": "කලා විෂය ධාරාවේ හොඳම උපාධි මොනවද? UGC Arts 100% Merit ක්‍රමය, නීතිය (LLB), ආර්ථික විද්‍යාව, Translation, Tourism, IT සහ ඉහළ රැකියා අවස්ථා බලන්න.",
      "ta": "இலங்கையின் கலைப் பிரிவு சிறந்த பட்டங்கள் மற்றும் UGC Arts 100% திறமை விதிகளை அறிக. Law, Economics, Translation, Tourism & IT வேலைவாய்ப்புகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Breaking the Myth: Why Arts Stream Degrees Lead to Top Careers",
          "si": "1. 'Arts කළොත් රැකියා නැහැ' කියන කතාව ඇත්තද? කලා විෂය ධාරාවේ හොඳම උපාධි",
          "ta": "1. கலைப் பிரிவுக்கு வேலைவாய்ப்பு இல்லையா? உண்மையும் சிறந்த பட்டங்களும்"
        },
        "body": {
          "en": "For decades, many Sri Lankan students and parents worried that choosing the Arts stream limits you to a handful of traditional teaching or clerical jobs. In reality, the official UGC Admissions Handbook (2025/2026) opens doors to some of the most respected, high-earning professions in the country—from Corporate Law and Financial Economics to Software/Information Systems, Translation, and International Tourism.\n\nThe secret to unlocking the best jobs for Arts A/L Sri Lanka is choosing specialized, skill-driven Arts stream degrees Sri Lanka's State Universities offer rather than defaulting only to a general degree without a career plan. Understanding how selection works—especially the UGC Arts 100% merit rule—gives you a huge strategic edge.",
          "si": "ගොඩක් කාලයක් තිස්සේ ලංකාවේ සිසුන් සහ දෙමාපියන් අතර තිබුණු ලොකු මතයක් තමයි 'Arts කළොත් ගුරු පත්වීමක් හෝ රජයේ සාමාන්‍ය රැකියාවක් විතරයි තියෙන්නේ' කියන එක. හැබැයි ඇත්තටම ඒක සම්පූර්ණයෙන්ම වැරදියි! නිල UGC අත්පොත (2025/2026) බැලුවොත්, නීතිඥ වෘත්තියේ (Law) ඉඳන් ආර්ථික විද්‍යාව, පරිවර්තන අධ්‍යයනය, සංචාරක කළමනාකරණය සහ තොරතුරු තාක්ෂණය (IT) දක්වා ඉහළම වැටුප් ලැබෙන කලා විෂය ධාරාවේ හොඳම උපාධි ගණනාවක් රජයේ විශ්වවිද්‍යාලවල තියෙනවා.\n\nවැදගත්ම දේ තමයි නිකම්ම සාමාන්‍ය කලා උපාධියකට විතරක් සීමා නොවී, රැකියා වෙළඳපොළේ ඉහළ ඉල්ලුමක් තියෙන විශේෂිත උපාධි ගැන දැනුවත් වෙන එක. විශේෂයෙන්ම කලා අංශයේ සිසුන් තෝරාගන්නා UGC Arts 100% Merit ක්‍රමය හරියට තේරුම් ගත්තොත් ඔයාට ලොකු වාසියක් ගන්න පුළුවන්.",
          "ta": "கலைப் பிரிவு (Arts) படித்தால் ஆசிரியர் அல்லது சாதாரண அரச வேலைகள் மட்டுமே கிடைக்கும் என்ற பழைய எண்ணம் பல மாணவர்களிடமும் பெற்றோர்களிடமும் உள்ளது. ஆனால் அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, சட்டத்துறை (Law), பொருளாதாரம் (Economics), மொழிபெயர்ப்பு, சுற்றுலா மற்றும் தகவல் தொழில்நுட்பம் (IT) என அதிக சம்பளம் தரும் பல கலைப் பிரிவு சிறந்த பட்டங்கள் இலங்கையில் உள்ளன.\n\nவெறுமனே சாதாரண கலைப் பட்டத்துடன் நின்றுவிடாமல், வேலைவாய்ப்புச் சந்தையில் அதிக தேவை உள்ள சிறப்புப் பட்டங்களைத் தேர்ந்தெடுப்பதே வெற்றியின் இரகசியம். குறிப்பாக UGC Arts 100% திறமை (All-Island Merit) விதியைப் புரிந்துகொண்டு உங்கள் Uni-Code பட்டியலை அமைப்பது மிக முக்கியம்."
        },
        "bullets": {
          "en": [
            "Standard Arts (019) is 100% All-Island Merit: Unlike Science or Commerce, standard Arts has NO district quota—your Z-Score competes directly nationwide.",
            "Special degrees use different quotas: Law (LLB) and several specialized Management/IT degrees open to Arts candidates may use the 40/55/5 quota or Aptitude Tests—verify each on ugc.ac.lk.",
            "Pair your degree with English & digital skills: Combining a specialized Arts Honours degree with strong English and IT skills dramatically boosts private-sector salaries."
          ],
          "si": [
            "සාමාන්‍ය Arts (019) තෝරන්නේ 100% All-Island Merit: විද්‍යා හෝ වාණිජ වගේ දිස්ත්‍රික් කෝටාවක් නැහැ—මුළු ලංකාවටම කඩඉම් ලකුණ එකමයි.",
            "විශේෂ උපාධිවල කෝටා වෙනස්: Law (LLB) සහ ඇතැම් විශේෂිත IT/කළමනාකරණ උපාධි සඳහා 40/55/5 කෝටාව හෝ Aptitude Test තියෙනවා—ugc.ac.lk වෙතින් බලන්න.",
            "ඉංග්‍රීසි සහ IT එකතු කරගන්න: හොඳ කලා විශේෂ උපාධියක් එක්ක ඉංග්‍රීසි සහ පරිගණක දැනුම හදාගත්තොත් පෞද්ගලික අංශයේත් ඉහළ වැටුප් ලබාගන්න පුළුවන්."
          ],
          "ta": [
            "சாதாரண கலைப் பட்டம் (019) 100% அகில இலங்கை திறமை: மாவட்ட ஒதுக்கீடு இல்லை—நாடு முழுவதும் ஒரே வெட்டுப்புள்ளி மட்டுமே.",
            "சிறப்புப் பட்டங்களின் விதிகள் வேறுபடும்: Law (LLB) மற்றும் சில சிறப்புப் பட்டங்களுக்கு 40/55/5 ஒதுக்கீடு அல்லது Aptitude Test உள்ளது—ugc.ac.lk-இல் சரிபார்க்கவும்.",
            "ஆங்கிலம் & IT திறன்களை வளர்த்துக்கொள்ளுங்கள்: சிறப்பு கலைப் பட்டத்துடன் ஆங்கிலமும் கணினி அறிவும் இணைந்தால் தனியார் துறையில் மிக உயர்ந்த சம்பளம் பெறலாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Law (LLB), Economics & International Relations: Prestige & High Income",
          "si": "2. නීතිය (Law - LLB), ආර්ථික විද්‍යාව (Economics) සහ ජාත්‍යන්තර සබඳතා",
          "ta": "2. சட்டம் (Law - LLB), பொருளாதாரம் & சர்வதேச உறவுகள்"
        },
        "body": {
          "en": "At the very top of Arts stream degrees Sri Lanka sits the Bachelor of Laws (LLB - Uni-Code 025) offered at the University of Colombo, University of Peradeniya, and University of Jaffna. Arts students with high Z-Scores (and the required O/L English 'C' pass or approved A/L English equivalent) compete strongly for Law, leading to careers as Attorneys-at-Law, Corporate Legal Counsel, State Counsel, and Judges.\n\nIf you took Economics, Political Science, or Statistics for A/Ls, specializing in Economics (BA Honours), Banking & Finance-focused Economics, or International Relations at leading faculties like Colombo, Peradeniya, Sri Jayewardenepura, and Kelaniya opens direct pathways into the Central Bank, commercial banks, diplomatic service, policy think-tanks, and international NGOs.",
          "si": "කලා විෂය ධාරාවේ ඉහළම පිළිගැනීමක් තියෙන උපාධිය තමයි නීති උපාධිය (Law - LLB, Uni-Code 025). කොළඹ, පේරාදෙණිය සහ යාපනය විශ්වවිද්‍යාලවල පැවැත්වෙන මේ උපාධියට ඉහළ Z-Score එකක් (සහ අවශ්‍ය O/L English 'C' හෝ අනුමත ඉංග්‍රීසි සුදුසුකම) තියෙන කලා සිසුන්ට අයදුම් කරන්න පුළුවන්. මෙයින් නීතිඥ, ආයතනික නීති උපදේශක (Corporate Counsel) සහ අධිකරණ ක්ෂේත්‍රයේ ඉහළ තනතුරුවලට යන්න පුළුවන්.\n\nඔයා A/L වලට Economics, Political Science හෝ Statistics කළා නම්, කොළඹ, පේරාදෙණිය, ජ'පුර සහ කැලණිය විශ්වවිද්‍යාලවල ආර්ථික විද්‍යා විශේෂ උපාධිය (Economics Hons) හෝ ජාත්‍යන්තර සබඳතා (International Relations) හැදෑරීමෙන් මහ බැංකුව, වාණිජ බැංකු, විදේශ සේවය සහ ජාත්‍යන්තර ආයතනවල ඉහළ රැකියා අවස්ථා ලබාගන්න පුළුවන්.",
          "ta": "கலைப் பிரிவு சிறந்த பட்டங்களில் முதலிடத்தில் இருப்பது சட்டப் பட்டம் (Law - LLB, Uni-Code 025) ஆகும். கொழும்பு, பேராதனை மற்றும் யாழ்ப்பாணப் பல்கலைக்கழகங்களில் வழங்கப்படும் இப்பட்டத்திற்கு அதிக Z-Score மற்றும் O/L English 'C' (அல்லது அங்கீகரிக்கப்பட்ட ஆங்கிலத் தகுதி) கொண்ட கலை மாணவர்கள் விண்ணப்பிக்கலாம்—இது சட்டத்தரணி, நிறுவன சட்ட ஆலோசகர் மற்றும் நீதித்துறைப் பதவிகளுக்கு வழிவகுக்கும்.\n\nநீங்கள் A/L-இல் Economics, Political Science அல்லது Statistics படித்திருந்தால், கொழும்பு, பேராதனை, ஸ்ரீ ஜயவர்தனபுர மற்றும் களனிப் பல்கலைக்கழகங்களில் Economics (Hons) அல்லது International Relations படிப்பதன் மூலம் மத்திய வங்கி, வங்கிகள், இராஜதந்திர சேவை மற்றும் சர்வதேச நிறுவனங்களில் சிறந்த வேலைகளைப் பெறலாம்."
        },
        "bullets": {
          "en": [
            "Law (LLB - 025): Verify the exact O/L English 'C' / A/L General English requirement in the UGC Handbook on ugc.ac.lk before applying.",
            "Economics & Statistics (BA Hons): One of the best jobs for Arts A/L Sri Lanka routes into banking, economic research, data analysis, and government administrative services (SLAS).",
            "Sri Lanka Law College backup: Even if you miss UGC LLB cutoffs, Arts students with 2 C's + 1 S can sit the Sri Lanka Law College Entrance Exam."
          ],
          "si": [
            "Law (LLB - 025): අයදුම් කරන්න කලින් ugc.ac.lk අත්පොතෙන් O/L English 'C' / A/L General English නීතිය හරියටම තහවුරු කරගන්න.",
            "Economics & Statistics (BA Hons): බැංකු ක්ෂේත්‍රය, දත්ත විශ්ලේෂණය සහ ශ්‍රී ලංකා පරිපාලන සේවය (SLAS) සඳහා ඉතා ප්‍රබල උපාධියකි.",
            "නීති විද්‍යාල විකල්පය: UGC LLB කඩඉම් ලකුණ මඟහැරුණත්, 2C + 1S තියෙන කලා සිසුන්ට ශ්‍රී ලංකා නීති විද්‍යාල ප්‍රවේශ විභාගයට පෙනී සිටින්න පුළුවන්."
          ],
          "ta": [
            "Law (LLB - 025): விண்ணப்பிக்கும் முன் ugc.ac.lk கையேட்டில் O/L English 'C' / A/L General English விதியை உறுதிப்படுத்தவும்.",
            "Economics & Statistics (BA Hons): வங்கித்துறை, பொருளாதார ஆராய்ச்சி மற்றும் இலங்கை நிர்வாக சேவைக்கு (SLAS) மிகச்சிறந்த பட்டம்.",
            "சட்டக் கல்லூரி மாற்று வழி: UGC LLB வெட்டுப்புள்ளி தவறினாலும், 2C + 1S கொண்ட கலை மாணவர்கள் இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சையை எழுதலாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Translation Studies, Tourism, Mass Media & Creative Degrees",
          "si": "3. පරිවර්තන අධ්‍යයනය (Translation), සංචාරක (Tourism) සහ ජනමාධ්‍ය උපාධි",
          "ta": "3. மொழிபெயர்ப்பு (Translation), சுற்றுலா (Tourism) & ஊடகப் பட்டங்கள்"
        },
        "body": {
          "en": "Sri Lanka is a trilingual country with a booming tourism and digital media economy—creating huge demand for specialized communication and hospitality graduates. Under the UGC Admissions Handbook (2025/2026), Arts students can apply directly for Translation Studies (offered at Kelaniya, Sabaragamuwa, Jaffna, and Eastern), Tourism & Hospitality Management (Rajarata, Sabaragamuwa, Uva Wellassa), Mass Communication / Film & TV Studies (Kelaniya), and Teaching English as a Second Language (TESL).\n\nKeep an eye on Aptitude Tests! Degrees like Translation Studies, Film & Television Production, Performing Arts, and certain Hospitality/Design programmes require passing a separate university Aptitude Test in addition to listing the Uni-Code on ugc.ac.lk.",
          "si": "ලංකාව භාෂා තුනක් පාවිච්චි වෙන, සංචාරක කර්මාන්තය සහ ඩිජිටල් මාධ්‍ය වේගයෙන් දියුණු වෙන රටක් නිසා ඒ ක්ෂේත්‍රවල උපාධිධාරීන්ට ඉතා ඉහළ ඉල්ලුමක් තියෙනවා. UGC අත්පොත (2025/2026) අනුව කලා සිසුන්ට පරිවර්තන අධ්‍යයනය (Translation Studies - කැලණිය, සබරගමුව, යාපනය, නැගෙනහිර), සංචාරක හා ආගන්තුක සත්කාර කළමනාකරණය (Tourism & Hospitality Management - රජරට, සබරගමුව, ඌව වෙල්ලස්ස), ජනමාධ්‍ය / සිනමා හා රූපවාහිනී (කැලණිය) සහ TESL (ඉංග්‍රීසි ඉගැන්වීම) වගේ විශේෂ උපාධිවලට අයදුම් කරන්න පුළුවන්.\n\nහැබැයි එකක් මතක තියාගන්න: Translation Studies, Film & TV, සහ Performing Arts වගේ උපාධිවලට UGC අයදුම්පතට Uni-Code එක දානවට අමතරව, ඒ ඒ විශ්වවිද්‍යාලයෙන් තියන අභියෝග්‍යතා පරීක්ෂණයටත් (Aptitude Test) වෙනම අයදුම් කරන්න ඕනෙ!",
          "ta": "இலங்கை மும்மொழி நாடாகவும் சுற்றுலா மற்றும் டிஜிட்டல் ஊடகத் துறை வளர்ந்து வரும் நாடாகவும் இருப்பதால், இத்துறை பட்டதாரிகளுக்கு மிக அதிக தேவை உள்ளது. UGC கையேட்டின் (2025/2026) படி கலை மாணவர்கள் Translation Studies (களனி, சப்ரகமுவ, யாழ்ப்பாணம், கிழக்கு), Tourism & Hospitality Management (ரஜரட்ட, சப்ரகமுவ, ஊவா வெல்லஸ்ஸ), Mass Communication / Film & TV (களனி) மற்றும் TESL போன்ற சிறப்புப் பட்டங்களுக்கு விண்ணப்பிக்கலாம்.\n\nஉளச்சார்புப் பரீட்சைகளை (Aptitude Tests) மறக்காதீர்கள்! Translation Studies, Film & TV மற்றும் Performing Arts போன்ற பட்டங்களுக்கு ugc.ac.lk-இல் Uni-Code சேர்ப்பதுடன், அந்தந்தப் பல்கலைக்கழகத்தின் தனி உளச்சார்புப் பரீட்சைக்கும் விண்ணப்பிக்க வேண்டும்."
        },
        "bullets": {
          "en": [
            "Translation Studies & TESL: Opens high-demand careers as sworn translators, government/UN language officers, corporate writers, and international English educators.",
            "Tourism & Hospitality Management: Leads to management roles in luxury hotels, airlines, destination management companies, and global hospitality chains.",
            "Track Aptitude Test deadlines: Check each university's official website and ugc.ac.lk immediately after A/L results so you never miss a separate Aptitude Test closing date."
          ],
          "si": [
            "Translation Studies සහ TESL: දිවුරුම් දුන් භාෂා පරිවර්තක, රජයේ හා ජාත්‍යන්තර ආයතනවල භාෂා නිලධාරී සහ ඉංග්‍රීසි ගුරු/කථිකාචාර්ය රැකියා අවස්ථා බහුලයි.",
            "Tourism & Hospitality Management: සුඛෝපභෝගී හෝටල්, ගුවන් සේවා සහ සංචාරක සමාගම්වල ඉහළ කළමනාකරණ තනතුරු සඳහා මග පාදනවා.",
            "Aptitude Test දින බලන්න: ප්‍රතිඵල ආපු ගමන් ඒ ඒ විශ්වවිද්‍යාල වෙබ් අඩවි සහ ugc.ac.lk බලලා අභියෝග්‍යතා පරීක්ෂණ අවසන් දින මඟහැරගන්න එපා."
          ],
          "ta": [
            "Translation Studies & TESL: சத்தியப்பிரமாண மொழிபெயர்ப்பாளர், அரச/சர்வதேச மொழி அதிகாரி மற்றும் ஆங்கில விரிவுரையாளர் வேலைவாய்ப்புகள்.",
            "Tourism & Hospitality Management: நட்சத்திர ஹோட்டல்கள், விமான சேவைகள் மற்றும் சர்வதேச சுற்றுலா நிறுவனங்களில் முகாமைத்துவப் பதவிகள்.",
            "Aptitude Test திகதிகளைக் கண்காணிக்கவும்: பெறுபேறுகள் வந்தவுடன் பல்கலைக்கழக இணையதளங்களையும் ugc.ac.lk-ஐயும் பார்த்துத் தனி விண்ணப்பத் திகதிகளைத் தவறவிடாதீர்கள்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Tech & Digital Degrees Open to Arts Students (Yes, Even IT!)",
          "si": "4. Arts කරපු අයටත් IT සහ ඩිජිටල් උපාධි තියෙනවද? (ඔව්!)",
          "ta": "4. கலைப் பிரிவு மாணவர்களுக்கான IT & டிஜிட்டல் பட்டங்கள் (ஆம், உண்டு!)"
        },
        "body": {
          "en": "Here is one of the best-kept secrets in the UGC Admissions Handbook (2025/2026): Arts students are NOT locked out of technology careers! If you studied ICT, Logic, Geography, or Economics for A/Ls—and hold the required O/L Mathematics and English passes—you can apply for several high-demand computing and digital degrees.\n\nExamples include Information Systems (UCSC / Sabaragamuwa — check Aptitude Test & O/L rules), Information Technology & Management (University of Moratuwa — Aptitude Test), Information & Communication Technology (Rajarata / Vavuniya — check exact subject rules), Management & IT (Kelaniya / South Eastern), and Design / Fashion Design / Architecture (Moratuwa — Aptitude Test). Always verify exact subject and O/L prerequisites for each Uni-Code on ugc.ac.lk.",
          "si": "UGC අත්පොතේ (2025/2026) තියෙන ගොඩක් සිසුන් නොදන්න සුපිරි රහසක් තමයි මේක: Arts කළා කියලා IT සහ තාක්ෂණ ක්ෂේත්‍රයේ දොරවල් ඔයාට වැහෙන්නේ නැහැ! ඔයා A/L වලට ICT, Logic, Geography හෝ Economics කරලා, අවශ්‍ය O/L Maths සහ English සාමාර්ථ තියෙනවා නම්, ඉහළම ඉල්ලුමක් තියෙන IT සහ ඩිජිටල් උපාධි කිහිපයකටම අයදුම් කරන්න පුළුවන්.\n\nඋදාහරණ විදියට Information Systems (UCSC / සබරගමුව - Aptitude Test බලන්න), මොරටුවේ IT & Management (Aptitude Test), Management & IT (කැලණිය / අග්නිදිග), රජරට/වවුනියාව ICT උපාධි, සහ මොරටුවේ Architecture / Fashion Design (Aptitude Test) වගේ උපාධි දක්වන්න පුළුවන්. හැම උපාධියකම විෂය සහ O/L නීති ugc.ac.lk අත්පොතෙන් හරියටම තහවුරු කරගන්න.",
          "ta": "UGC அனுமதி கையேட்டில் (2025/2026) பல மாணவர்கள் அறியாத ஒரு சிறந்த வாய்ப்பு இதுதான்: கலைப் பிரிவு மாணவர்களுக்கு IT மற்றும் தொழில்நுட்பத் துறை கதவுகள் மூடப்படவில்லை! நீங்கள் A/L-இல் ICT, Logic, Geography அல்லது Economics படித்து, தேவையான O/L Maths மற்றும் English சித்திகளைக் கொண்டிருந்தால், பல கணினி மற்றும் டிஜிட்டல் பட்டங்களுக்கு விண்ணப்பிக்கலாம்.\n\nஉதாரணமாக Information Systems (UCSC / சப்ரகமுவ - Aptitude Test), மொரட்டுவையின் IT & Management (Aptitude Test), Management & IT (களனி / தென்கிழக்கு), ரஜரட்ட/வவுனியா ICT பட்டங்கள் மற்றும் மொரட்டுவை Architecture / Fashion Design (Aptitude Test) ஆகியவற்றைக் குறிப்பிடலாம். ஒவ்வொரு பட்டத்தின் நிபந்தனைகளையும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Check O/L Maths & English: Most IT, Information Systems, and Architecture courses require O/L Maths and English passes ('S' or 'C')—confirm exact rules on ugc.ac.lk.",
            "Don't miss NCoE & SLIATE backups: If you miss UGC cutoffs, Arts students with 3 'S' passes can apply for free NCoE teaching diplomas (ncoe.moe.gov.lk) or SLIATE HND in English / IT / Tourism (sliate.ac.lk).",
            "Plan your Uni-Code order: Place Stretch courses (like Law, Information Systems, or Translation) above your Target and Safe Arts Uni-Codes."
          ],
          "si": [
            "O/L Maths සහ English බලන්න: බොහෝ IT, Information Systems සහ Architecture උපාධිවලට O/L Maths සහ English ('S' හෝ 'C') අවශ්‍ය නිසා ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
            "NCoE සහ SLIATE විකල්පත් බලන්න: UGC කඩඉම් ලකුණ මඟහැරුණත්, S 3ක් ඇති කලා සිසුන්ට නොමිලේ NCoE විද්‍යාපීඨ (ncoe.moe.gov.lk) හෝ SLIATE HNDE / HNDIT / Tourism (sliate.ac.lk) විවෘතයි.",
            "Uni-Code පිළිවෙළ හදන්න: Law, Information Systems, Translation වගේ ඔයාගේ සිහින (Stretch) උපාධි සාමාන්‍ය Arts උපාධිවලට උඩින්ම පෙළගස්වන්න."
          ],
          "ta": [
            "O/L Maths & English சரிபார்க்கவும்: பெரும்பாலான IT, Information Systems மற்றும் Architecture பட்டங்களுக்கு O/L Maths & English சித்தி தேவை—ugc.ac.lk-இல் உறுதிப்படுத்தவும்.",
            "NCoE & SLIATE மாற்று வழிகள்: UGC வெட்டுப்புள்ளி தவறினால் 3 'S' கொண்ட கலை மாணவர்களுக்கு இலவச NCoE (ncoe.moe.gov.lk) மற்றும் SLIATE HNDE / HNDIT / Tourism (sliate.ac.lk) உள்ளன.",
            "Uni-Code ஒழுங்கைத் திட்டமிடுங்கள்: Law, Information Systems, Translation போன்ற கனவுப் (Stretch) பட்டங்களைச் சாதாரண கலைப் பட்டங்களுக்கு மேலே வரிசைப்படுத்தவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How does UGC Arts 100% merit work compared to Science and Commerce?",
          "si": "විද්‍යා සහ වාණිජ අංශවලට වඩා UGC Arts 100% Merit ක්‍රමය වෙනස් වෙන්නේ කොහොමද?",
          "ta": "விஞ்ஞானம் மற்றும் வர்த்தகப் பிரிவுகளுடன் ஒப்பிடும்போது UGC Arts 100% திறமை முறை எவ்வாறு வேறுபடுகிறது?"
        },
        "a": {
          "en": "Under Section 1.1 of the UGC Admissions Handbook (2025/2026), standard Arts (019) courses are selected strictly on 100% All-Island Merit—meaning there is NO 55% district quota and NO 5% EDD quota. Every Arts student across all 25 districts competes on the exact same national Z-Score cutoff.",
          "si": "UGC අත්පොතේ (2025/2026) 1.1 වගන්තිය අනුව සාමාන්‍ය කලා (Arts - 019) පාඨමාලා සඳහා සිසුන් තෝරන්නේ 100% සමස්ත දිවයින් කුසලතා (All-Island Merit) පදනම මත විතරයි. ඒ කියන්නේ 55% දිස්ත්‍රික් කෝටාවක් හෝ 5% EDD කෝටාවක් නැහැ—දිස්ත්‍රික්ක 25ටම කඩඉම් ලකුණ එකමයි.",
          "ta": "UGC கையேட்டின் (2025/2026) பிரிவு 1.1-இன் கீழ், சாதாரண கலைப் (Arts - 019) பட்டங்களுக்கு 100% அகில இலங்கை திறமை அடிப்படையில் மட்டுமே தெரிவு நடைபெறும்—55% மாவட்ட ஒதுக்கீடோ அல்லது 5% EDD ஒதுக்கீடோ இல்லை. 25 மாவட்டங்களுக்கும் ஒரே வெட்டுப்புள்ளியே இருக்கும்."
        }
      },
      {
        "q": {
          "en": "What are the best jobs for Arts A/L Sri Lanka graduates with a state university degree?",
          "si": "රජයේ විශ්වවිද්‍යාලයකින් කලා උපාධියක් ගත්තම ලංකාවේ තියෙන හොඳම රැකියා අවස්ථා මොනවද?",
          "ta": "அரச பல்கலைக்கழகக் கலைப் பட்டதாரிகளுக்கு இலங்கையில் உள்ள சிறந்த வேலைவாய்ப்புகள் எவை?"
        },
        "a": {
          "en": "High-demand careers include Attorney-at-Law / Corporate Legal Counsel (via LLB), Economist / Bank Executive (via Economics Hons), Business Analyst / UX & IT Specialist (via Information Systems or IT & Management), Sworn Translator / UN Language Officer (via Translation Studies), Hotel & Tourism Manager, and Sri Lanka Administrative Service (SLAS) or Foreign Service officer.",
          "si": "නීතිඥ හා ආයතනික නීති උපදේශක (LLB), ආර්ථික විශ්ලේෂක හා බැංකු විධායක නිලධාරී (Economics Hons), Business Analyst / IT විශේෂඥ (Information Systems / IT & Management), භාෂා පරිවර්තක (Translation Studies), හෝටල් හා සංචාරක කළමනාකරු, සහ ශ්‍රී ලංකා පරිපාලන සේවය (SLAS) හා විදේශ සේවය ප්‍රධාන වේ.",
          "ta": "சட்டத்தரணி / நிறுவன சட்ட ஆலோசகர் (LLB), பொருளாதார நிபுணர் / வங்கி அதிகாரி (Economics Hons), Business Analyst / IT நிபுணர் (Information Systems / IT & Management), மொழிபெயர்ப்பாளர் (Translation Studies), சுற்றுலா முகாமையாளர் மற்றும் இலங்கை நிர்வாக சேவை (SLAS) ஆகியவை மிகச்சிறந்த வேலைவாய்ப்புகளாகும்."
        }
      },
      {
        "q": {
          "en": "Can an Arts student apply for IT or Law (LLB) UGC degrees?",
          "si": "කලා (Arts) සිසුවෙක්ට නීති පීඨයට (LLB) හෝ IT උපාධිවලට අයදුම් කරන්න පුළුවන්ද?",
          "ta": "கலைப் பிரிவு (Arts) மாணவர் Law (LLB) அல்லது IT பட்டங்களுக்கு விண்ணப்பிக்க முடியுமா?"
        },
        "a": {
          "en": "Yes! Arts students qualify for Law (LLB - 025) provided they meet the O/L English 'C' (or approved A/L English) requirement, and can also apply for selected IT and Information Systems degrees (such as Information Systems at UCSC or IT & Management at Moratuwa) provided they meet the specific A/L subject, O/L Maths/English, and Aptitude Test requirements listed on ugc.ac.lk.",
          "si": "ඔව්, පුළුවන්! O/L English 'C' (හෝ අනුමත A/L ඉංග්‍රීසි සුදුසුකම) තියෙන කලා සිසුන්ට Law (LLB - 025) වලටත්, අදාළ A/L විෂයයන්, O/L Maths/English සහ Aptitude Test සම්පූර්ණ කරන කලා සිසුන්ට Information Systems (UCSC) සහ IT & Management (මොරටුව) වැනි IT උපාධිවලටත් අයදුම් කරන්න පුළුවන්—නිවැරදි නීති ugc.ac.lk වෙතින් බලන්න.",
          "ta": "ஆம், முடியும்! O/L English 'C' (அல்லது அங்கீகரிக்கப்பட்ட ஆங்கிலத் தகுதி) கொண்ட கலை மாணவர்கள் Law (LLB - 025)-க்கும், தேவையான பாடத் தகுதிகள், O/L Maths/English மற்றும் Aptitude Test கொண்டவர்கள் Information Systems (UCSC) மற்றும் IT & Management (மொரட்டுவை) போன்ற IT பட்டங்களுக்கும் விண்ணப்பிக்கலாம்—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Browse All Arts, Law, Translation & IT UGC Degrees →",
        "si": "සියලුම කලා, නීති, පරිවර්තන සහ IT UGC උපාධි බලන්න →",
        "ta": "அனைத்து கலை, சட்ட, மொழிபெயர்ப்பு & IT UGC பட்டங்களையும் பார்க்கவும் →"
      },
      "href": "/degrees"
    }
  },
  {
    "slug": "technology-stream-btech-bet-bst-guide",
    "image": "/blog/tech-stream-guide.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lanka A/L Technology stream university pathways showing robotic gears for BET, greenhouse biotechnology for BST, and coding screens for BICT degrees",
      "si": "ශ්‍රී ලංකා උසස් පෙළ තාක්ෂණ විෂය ධාරාවේ BET ඉංජිනේරු තාක්ෂණය, BST ජෛව පද්ධති තාක්ෂණය සහ BICT පරිගණක තාක්ෂණ උපාධි නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கை உயர்தர தொழில்நுட்பப் பிரிவின் BET பொறியியல் தொழில்நுட்பம், BST உயிர்முறைமைத் தொழில்நுட்பம் மற்றும் BICT கணினிப் பட்டங்களைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Z-Score & Quotas",
    "keywords": [
      "Technology stream UGC degrees Sri Lanka",
      "BET vs BST degree",
      "Engineering Tech Bio Systems Tech",
      "තාක්ෂණ විෂය ධාරාවේ උපාධි",
      "தொழில்நுட்பப் பிரிவு பல்கலைக்கழக பட்டங்கள்"
    ],
    "title": {
      "en": "Technology Stream UGC Degrees Sri Lanka: BET, BST & ICT Guide",
      "si": "තාක්ෂණ විෂය ධාරාවේ උපාධි (ET & BST): BET, BST සහ BICT මාර්ගෝපදේශය",
      "ta": "தொழில்நுட்பப் பிரிவு பல்கலைக்கழக பட்டங்கள்: BET, BST & ICT வழிகாட்டி"
    },
    "excerpt": {
      "en": "Explore Technology stream UGC degrees Sri Lanka for ET & BST. Compare BET vs BST degree rules, Engineering Tech Bio Systems Tech, ICT & career paths.",
      "si": "තාක්ෂණ විෂය ධාරාවේ උපාධි මොනවද? Engineering Tech (BET), Bio Systems Tech (BST) සහ BICT රජයේ උපාධි සුදුසුකම්, කෝටා සහ රැකියා අවස්ථා මෙතනින් බලන්න.",
      "ta": "இலங்கையின் தொழில்நுட்பப் பிரிவு பல்கலைக்கழக பட்டங்களை அறிக. BET vs BST விதிகள், Engineering Tech, Bio Systems Tech, BICT மற்றும் வேலைவாய்ப்புகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. How Technology Stream UGC Degrees Work in Sri Lanka",
          "si": "1. තාක්ෂණ විෂය ධාරාවේ උපාධි (Technology Stream) ක්‍රියාත්මක වෙන්නේ කොහොමද?",
          "ta": "1. இலங்கையில் தொழில்நுட்பப் பிரிவு பல்கலைக்கழக பட்டங்கள் எவ்வாறு செயல்படுகின்றன?"
        },
        "body": {
          "en": "Introduced to bridge the gap between classroom theory and modern industry, the GCE A/L Technology Stream has quickly become one of Sri Lanka's most practical pathways into State Universities. Under the official UGC Admissions Handbook (2025/2026), Technology stream UGC degrees Sri Lanka award full 4-year Honours degrees across dedicated Technology Faculties nationwide.\n\nDepending on whether you studied Engineering Technology (ET) or Bio-Systems Technology (BST)—alongside the mandatory Science for Technology (SFT) and an approved third subject—you can compete for three flagship state university degree tracks: BET (Hons), BBST/BST (Hons), and BICT (Hons). All three use the UGC 40% All-Island Merit, 55% District Quota, and 5% EDD Quota system.",
          "si": "පොතපතේ දැනුම විතරක් නෙවෙයි, නවීන ලෝකයේ රැකියා වෙළඳපොළට හරියන ප්‍රායෝගික තාක්ෂණවේදීන් බිහි කරන්න තමයි උසස් පෙළ තාක්ෂණ විෂය ධාරාව ආරම්භ කළේ. නිල UGC අත්පොත (2025/2026) අනුව, තාක්ෂණ විෂය ධාරාවේ උපාධි හැදෑරීම සඳහා රජයේ විශ්වවිද්‍යාල ගණනාවකම වෙනම තාක්ෂණ පීඨ (Faculties of Technology) පිහිටුවලා තියෙනවා.\n\nඔයා A/L වලට Engineering Technology (ET) කළත්, Bio-Systems Technology (BST) කළත්—අනිවාර්ය Science for Technology (SFT) සහ අනුමත 3වන විෂය සමඟ—ප්‍රධාන වසර 4ක ගෞරව උපාධි කාණ්ඩ තුනකට තරඟ කරන්න පුළුවන්: BET (Hons), BBST/BST (Hons) සහ BICT (Hons). මේ හැම එකකටම සිසුන් තෝරාගන්නේ 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටා ක්‍රමයටයි.",
          "ta": "வகுப்பறைக் கல்வியையும் நவீன தொழில்துறையையும் இணைப்பதற்காக அறிமுகப்படுத்தப்பட்ட உயர்தர தொழில்நுட்பப் பிரிவு (Technology Stream), இன்று அரச பல்கலைக்கழகங்களுக்குச் செல்லும் மிகச்சிறந்த நடைமுறை வழியாக மாறியுள்ளது. அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, நாடளாவிய ரீதியில் உள்ள பல்கலைக்கழகத் தொழில்நுட்பப் பீடங்களில் 4 ஆண்டு கௌரவப் பட்டங்கள் வழங்கப்படுகின்றன.\n\nநீங்கள் Engineering Technology (ET) அல்லது Bio-Systems Technology (BST) ஆகியவற்றுடன் கட்டாய Science for Technology (SFT) மற்றும் அனுமதிக்கப்பட்ட 3-ஆவது பாடத்தைப் படித்திருந்தால், BET (Hons), BBST/BST (Hons) மற்றும் BICT (Hons) ஆகிய மூன்று முதன்மைப் பட்டங்களுக்குப் போட்டியிடலாம். இவை அனைத்தும் 40% திறமை, 55% மாவட்டம் மற்றும் 5% EDD ஒதுக்கீட்டின் கீழ் தெரிவு செய்யப்படுகின்றன."
        },
        "bullets": {
          "en": [
            "Mandatory base: At least 3 'S' passes in one sitting (ET or BST + SFT + an approved 3rd subject) plus at least 30% on the Common General Test.",
            "Islandwide Technology Faculties: Offered across Colombo, Sri Jayewardenepura, Kelaniya, Ruhuna, Rajarata, Jaffna, Wayamba, Sabaragamuwa, Eastern, South Eastern, and Uva Wellassa.",
            "Hands-on 4-year Honours degrees: Built around laboratory work, real-world industry projects, and mandatory industrial training internships."
          ],
          "si": [
            "අනිවාර්ය මූලික සුදුසුකම්: එකම වාරයේදී ET හෝ BST + SFT + අනුමත 3වන විෂයට අවම 'S' 3ක් සහ Common General Test 30% අනිවාර්යයි.",
            "දිවයින පුරා තාක්ෂණ පීඨ: කොළඹ, ජ'පුර, කැලණිය, රුහුණ, රජරට, යාපනය, වයඹ, සබරගමුව, නැගෙනහිර, අග්නිදිග සහ ඌව වෙල්ලස්ස විශ්වවිද්‍යාලවල මේ උපාධි තියෙනවා.",
            "ප්‍රායෝගික වසර 4ක උපාධි: විද්‍යාගාර පුහුණුව, ප්‍රායෝගික ව්‍යාපෘති සහ කර්මාන්තශාලා පුහුණු (Internships) මේ උපාධිවල අනිවාර්ය කොටසක්."
          ],
          "ta": [
            "அடிப்படைத் தகுதி: ஒரே அமர்வில் ET அல்லது BST + SFT + அனுமதிக்கப்பட்ட 3-ஆவது பாடத்தில் 3 'S' சித்திகள் மற்றும் Common General Test 30% கட்டாயம்.",
            "நாடளாவிய தொழில்நுட்பப் பீடங்கள்: கொழும்பு, ஸ்ரீ ஜயவர்தனபுர, களனி, ருஹுண, ரஜரட்ட, யாழ்ப்பாணம், வயம்ப, சப்ரகமுவ, கிழக்கு, தென்கிழக்கு மற்றும் ஊவா வெல்லஸ்ஸ பல்கலைக்கழகங்களில் உள்ளன.",
            "செயல்முறை 4 ஆண்டு கௌரவப் பட்டங்கள்: ஆய்வகப் பயிற்சி, நடைமுறைத் திட்டங்கள் மற்றும் கட்டாயத் தொழில்துறைப் பயிற்சி (Internship) உள்ளடக்கப்பட்டுள்ளன."
          ]
        }
      },
      {
        "heading": {
          "en": "2. BET vs BST Degree: Comparing Engineering Tech & Bio-Systems Tech",
          "si": "2. BET ද? BST ද? Engineering Tech සහ Bio-Systems Tech අතර වෙනස",
          "ta": "2. BET vs BST பட்டம்: Engineering Tech மற்றும் Bio-Systems Tech ஒப்பீடு"
        },
        "body": {
          "en": "When comparing a BET vs BST degree, the first rule to know is that your A/L core subject decides your eligibility: Engineering Technology (ET) students apply for BET (Bachelor of Engineering Technology Hons), while Bio-Systems Technology (BST) students apply for BBST / BST (Bachelor of Bio-Systems Technology Hons).\n\nEngineering Tech Bio Systems Tech degrees target very different industries. BET focuses on applied engineering systems—such as Mechatronics, Automobile Technology, Construction Technology, Polymer Process Technology, Energy, and Industrial Automation. BST focuses on applied biological and environmental systems—such as Food Production & Processing Technology, Precision Agriculture, Environmental & Waste Management, Aquaculture, and Industrial Biotechnology.",
          "si": "BET සහ BST උපාධි දෙක සසඳද්දී මුලින්ම දැනගන්න ඕනෙ දේ තමයි, ඔයා A/L වලට කරපු ප්‍රධාන විෂය අනුව මේ දෙක වෙන් වෙනවා කියන එක. Engineering Technology (ET) කරපු සිසුන්ට BET (Hons) උපාධියටත්, Bio-Systems Technology (BST) කරපු සිසුන්ට BBST / BST (Hons) උපාධියටත් අයදුම් කරන්න පුළුවන්.\n\nමේ උපාධි දෙක යොමු වෙන්නේ වෙනස්ම කර්මාන්ත ක්ෂේත්‍ර දෙකකට. BET උපාධියෙන් Mechatronics, මෝටර් රථ තාක්ෂණය (Automobile), ඉදිකිරීම් තාක්ෂණය (Construction), බහු අවයවික (Polymer), බලශක්ති සහ කාර්මික ස්වයංක්‍රීයකරණය (Automation) වගේ ක්ෂේත්‍ර ආවරණය වෙනවා. BST උපාධියෙන් ආහාර සැකසුම් තාක්ෂණය (Food Technology), නවීන කෘෂි තාක්ෂණය, පරිසර කළමනාකරණය, ජලජීවී වගාව සහ කාර්මික ජෛව තාක්ෂණය වගේ ක්ෂේත්‍රවලට යොමු වෙනවා.",
          "ta": "BET vs BST பட்டங்களை ஒப்பிடும்போது, உங்கள் A/L பிரதான பாடமே உங்கள் தகுதியைத் தீர்மானிக்கிறது: Engineering Technology (ET) படித்தவர்கள் BET (Hons) பட்டத்திற்கும், Bio-Systems Technology (BST) படித்தவர்கள் BBST / BST (Hons) பட்டத்திற்கும் விண்ணப்பிக்கலாம்.\n\nஇவை இரண்டும் வெவ்வேறு தொழில்துறைகளை இலக்காகக் கொண்டவை. BET என்பது Mechatronics, Automobile Technology, Construction Technology, Polymer Technology, ஆற்றல் மற்றும் Industrial Automation போன்ற துறைகளில் கவனம் செலுத்துகிறது. BST என்பது உணவுப் பதப்படுத்தல் தொழில்நுட்பம், நவீன விவசாயத் தொழில்நுட்பம், சுற்றுச்சூழல் மேலாண்மை, நீர்வாழ் உயிரின வளர்ப்பு மற்றும் உயிரித் தொழில்நுட்பம் ஆகியவற்றில் கவனம் செலுத்துகிறது."
        },
        "bullets": {
          "en": [
            "BET (Hons) career paths: Automation & Mechatronics Technologist, Construction/Site Technology Manager, Automotive Specialist, Manufacturing & Quality Technologist.",
            "BBST / BST (Hons) career paths: Food Quality & Production Technologist, Agribusiness & Export Crops Specialist, Environmental Technologist, Biotech Lab Technologist.",
            "Check university specializations: Each State University's Technology Faculty offers slightly different focus areas—review their degree tracks in the UGC Handbook on ugc.ac.lk."
          ],
          "si": [
            "BET (Hons) රැකියා අවස්ථා: Automation & Mechatronics Technologist, ඉදිකිරීම් තාක්ෂණ කළමනාකරු, මෝටර් රථ තාක්ෂණවේදී සහ කර්මාන්තශාලා තත්ත්ව පාලන තනතුරු.",
            "BBST / BST (Hons) රැකියා අවස්ථා: ආහාර නිෂ්පාදන හා තත්ත්ව පාලන තාක්ෂණවේදී, නවීන කෘෂි අපනයන විශේෂඥ, පරිසර තාක්ෂණවේදී සහ ජෛව තාක්ෂණ රසායනාගාර තනතුරු.",
            "විශ්වවිද්‍යාල අනුව විෂය වෙනස්: එක් එක් විශ්වවිද්‍යාලයේ උගන්වන විශේෂ ක්ෂේත්‍ර වෙනස් නිසා ugc.ac.lk අත්පොතෙන් ඒ ඒ කැම්පස් එකේ විස්තර බලලා Uni-Codes දාන්න."
          ],
          "ta": [
            "BET (Hons) வேலைவாய்ப்புகள்: Automation & Mechatronics Technologist, கட்டுமானத் தொழில்நுட்ப முகாமையாளர், வாகனத் தொழில்நுட்ப நிபுணர் மற்றும் உற்பத்தி மேலாளர்.",
            "BBST / BST (Hons) வேலைவாய்ப்புகள்: உணவுத் தரக் கட்டுப்பாட்டுத் தொழில்நுட்பவியலாளர், நவீன விவசாய ஏற்றுமதி நிபுணர், சுற்றுச்சூழல் மற்றும் உயிரித் தொழில்நுட்பவியலாளர்.",
            "பல்கலைக்கழகச் சிறப்புத் துறைகள்: ஒவ்வொரு பல்கலைக்கழகமும் வெவ்வேறு சிறப்புப் பிரிவுகளை வழங்குவதால் ugc.ac.lk கையேட்டைச் சரிபார்த்து Uni-Codes-ஐத் தேர்ந்தெடுக்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. The High-Demand Bridge: BICT (Information & Communication Technology) Degrees",
          "si": "3. ET සහ BST දෙගොල්ලන්ටම තියෙන සුපිරි අවස්ථාව: BICT (තොරතුරු තාක්ෂණ) උපාධිය",
          "ta": "3. ET & BST இரு பிரிவினருக்குமான சிறந்த வாய்ப்பு: BICT (தகவல் தொழில்நுட்பப்) பட்டம்"
        },
        "body": {
          "en": "If you chose Information & Communication Technology (ICT) as your third A/L subject in EITHER the ET or BST stream, you unlock one of the most sought-after Technology stream UGC degrees Sri Lanka offers: the Bachelor of Information and Communication Technology (BICT Hons).\n\nOffered at leading campuses including Colombo, Sri Jayewardenepura, Kelaniya, Ruhuna, Rajarata, Vavuniya, Uva Wellassa, and South Eastern, BICT (Hons) trains students directly for Software Engineering, Cybersecurity, Cloud Computing, Networking, Multimedia, and Data Analytics roles—giving Technology stream students a direct, free pathway into Sri Lanka's booming IT industry.",
          "si": "ඔයා ET කළත් BST කළත්, තුන්වන විෂය විදියට ICT තෝරගත්තා නම් ඔයාට ලැබෙන සුපිරිම වාසිය තමයි BICT (Bachelor of Information and Communication Technology Hons) උපාධිය! අද ලංකාවේ තාක්ෂණ විෂය ධාරාවේ වැඩිම ඉල්ලුමක් තියෙන උපාධියක් තමයි මේක.\n\nකොළඹ, ජ'පුර, කැලණිය, රුහුණ, රජරට, වවුනියාව, ඌව වෙල්ලස්ස සහ අග්නිදිග වගේ විශ්වවිද්‍යාල ගණනාවක පැවැත්වෙන BICT (Hons) උපාධියෙන් Software Engineering, Cybersecurity, Cloud Computing, Networking, Multimedia සහ Data Analytics වගේ ඉහළම වැටුප් ලැබෙන IT ක්ෂේත්‍රයේ රැකියාවලට කෙළින්ම යොමු වෙන්න පුළුවන්.",
          "ta": "நீங்கள் ET அல்லது BST பிரிவில் மூன்றாவது பாடமாக ICT-ஐத் தேர்ந்தெடுத்திருந்தால், தொழில்நுட்பப் பிரிவில் அதிகம் விரும்பப்படும் Bachelor of Information and Communication Technology (BICT Hons) பட்டத்திற்குத் தகுதி பெறுவீர்கள்.\n\nகொழும்பு, ஸ்ரீ ஜயவர்தனபுர, களனி, ருஹுண, ரஜரட்ட, வவுனியா, ஊவா வெல்லஸ்ஸ மற்றும் தென்கிழக்குப் பல்கலைக்கழகங்களில் வழங்கப்படும் BICT (Hons) பட்டம், Software Engineering, Cybersecurity, Cloud Computing, Networking மற்றும் Data Analytics போன்ற அதிக சம்பளம் தரும் IT துறைகளுக்கு நேரடியாக வழிவகுக்கும்."
        },
        "bullets": {
          "en": [
            "Open to BOTH ET + ICT and BST + ICT: Always verify the exact eligible 3-subject rules and any O/L Maths/English prerequisites for BICT in the UGC Handbook on ugc.ac.lk.",
            "Other open degrees: Technology stream students can also check eligibility for selected multidisciplinary degrees (such as Information Systems, Sports Science, or Design—check Aptitude Test rules).",
            "Rank smartly: Decide whether you prefer software/IT careers (put BICT at the top) or hardware/bio-industry careers (put BET or BST at the top)."
          ],
          "si": [
            "ET + ICT සහ BST + ICT දෙගොල්ලන්ටම විවෘතයි: BICT සඳහා අවශ්‍ය නිවැරදි විෂය සංයෝජන සහ O/L Maths/English නීති ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න.",
            "තවත් අමතර උපාධි: Information Systems, Sports Science හෝ Design වගේ විශේෂ උපාධිවලටත් (Aptitude Test සහිත) තාක්ෂණ සිසුන්ට අයදුම් කළ හැකිදැයි බලන්න.",
            "කැමැත්ත අනුව පෙළගස්වන්න: Software/IT කැමති නම් BICT උඩින් දාන්න; කාර්මික/ජෛව තාක්ෂණය කැමති නම් BET හෝ BST උඩින් දාන්න."
          ],
          "ta": [
            "ET + ICT & BST + ICT இருவருக்கும் திறந்தது: BICT பட்டத்திற்கான துல்லியமான பாட மற்றும் O/L Maths/English விதிகளை ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்.",
            "ஏனைய சிறப்புப் பட்டங்கள்: Information Systems, Sports Science அல்லது Design (Aptitude Test உள்ளவை) போன்ற பட்டங்களுக்கான தகுதியையும் சரிபார்க்கவும்.",
            "விருப்பப்படி வரிசைப்படுத்துங்கள்: IT துறை என்றால் BICT-ஐ மேலேயும், பொறியியல்/உயிர்முறைமைத் துறை என்றால் BET அல்லது BST-ஐ மேலேயும் வையுங்கள்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Top Free Government Backups If You Miss UGC Technology Cutoffs",
          "si": "4. UGC තාක්ෂණ උපාධි කඩඉම් ලකුණ මඟහැරුණොත් තියෙන හොඳම නොමිලේ රජයේ විකල්ප",
          "ta": "4. UGC தொழில்நுட்ப வெட்டுப்புள்ளி தவறினால் உள்ள சிறந்த இலவச அரச மாற்று வழிகள்"
        },
        "body": {
          "en": "Because Technology stream seats are competitive, missing a UGC Z-Score cutoff does not mean giving up on a free degree or technical career. In fact, Technology stream students have some of the strongest non-UGC government pathways in Sri Lanka.\n\nThrough the University of Vocational Technology (UNIVOTEC — univotec.ac.lk), DTET Colleges of Technology (dtet.gov.lk), SLIATE HND programmes (sliate.ac.lk), Ocean University, and NCoE Technology teaching diplomas (ncoe.moe.gov.lk), you can still earn a free NVQ Level 5/6 diploma or a full free B.Tech degree. Just remember the UGC Section 1.7 warning if you plan to sit a 2nd Shy!",
          "si": "තාක්ෂණ විෂය ධාරාවේ කඩඉම් ලකුණු ටිකක් තරඟකාරී නිසා, UGC කැම්පස් මඟහැරුණා කියලා ඔයාගේ නිදහස් උපාධි සිහිනය අවසන් වෙන්නේ නැහැ. ඇත්තටම UGC වලින් පිටත හොඳම නොමිලේ රජයේ පාඨමාලා තියෙන්නේ තාක්ෂණ සිසුන්ටයි!\n\nවෘත්තීය තාක්ෂණ විශ්වවිද්‍යාලය (UNIVOTEC - univotec.ac.lk), DTET රජයේ තාක්ෂණ විද්‍යාල (dtet.gov.lk), SLIATE HND පාඨමාලා (sliate.ac.lk), සාගර විශ්වවිද්‍යාලය සහ NCoE තාක්ෂණ ගුරු විද්‍යාපීඨ (ncoe.moe.gov.lk) හරහා ඔයාට තවමත් නොමිලේ NVQ 5/6 ඩිප්ලෝමාවක් හෝ සම්පූර්ණ B.Tech උපාධියක් ලබාගන්න පුළුවන්. හැබැයි 2nd Shy ලියන්න ඉන්නවා නම් UGC 1.7 වගන්තිය මතක තියාගන්න!",
          "ta": "தொழில்நுட்பப் பிரிவு ஆசனங்களுக்குப் போட்டி அதிகம் என்பதால், UGC வெட்டுப்புள்ளி தவறினாலும் உங்கள் இலவசப் பட்டக் கனவு முடிந்துவிடாது. உண்மையில், UGC-க்கு வெளியே மிகச்சிறந்த இலவச அரச வழிகள் தொழில்நுட்ப மாணவர்களுக்கே உள்ளன.\n\nதொழில்நுட்பவியல் பல்கலைக்கழகம் (UNIVOTEC - univotec.ac.lk), DTET தொழில்நுட்பக் கல்லூரிகள் (dtet.gov.lk), SLIATE HND (sliate.ac.lk), சமுத்திரப் பல்கலைக்கழகம் மற்றும் NCoE தொழில்நுட்ப ஆசிரியர் டிப்ளோமா (ncoe.moe.gov.lk) ஆகியவற்றின் மூலம் இலவச NVQ 5/6 அல்லது முழுமையான B.Tech பட்டத்தைப் பெறலாம். 2nd Shy திட்டமிட்டால் UGC பிரிவு 1.7-ஐ நினைவில் கொள்ளவும்!"
        },
        "bullets": {
          "en": [
            "UNIVOTEC (univotec.ac.lk): Offers free B.Tech degrees for eligible Technology stream / NVQ 5–6 candidates—check their official intake Gazette.",
            "DTET NVQ 4–6 & SLIATE HND: Free diplomas in Engineering Tech, IT (HNDIT), Agriculture/Food Tech, and Quantity Surveying across islandwide centres (dtet.gov.lk & sliate.ac.lk).",
            "NCoE & IFSLS 0% Loan: Free NCoE teaching diplomas in ET/BST (ncoe.moe.gov.lk) or the 0% IFSLS government student loan (studentloans.mohe.gov.lk) for approved non-state degrees."
          ],
          "si": [
            "UNIVOTEC (univotec.ac.lk): සුදුසුකම් ලත් තාක්ෂණ සිසුන්ට සහ NVQ 5/6 සමතුන්ට නොමිලේ B.Tech උපාධි පිරිනැමේ—නිල ගැසට් එක පරීක්ෂා කරන්න.",
            "DTET NVQ 4–6 සහ SLIATE HND: දිවයින පුරා මධ්‍යස්ථානවල ඉංජිනේරු තාක්ෂණ, HNDIT, කෘෂි තාක්ෂණ සහ QS නොමිලේ ඩිප්ලෝමා (dtet.gov.lk සහ sliate.ac.lk).",
            "NCoE සහ 0% IFSLS ණය: ET/BST නොමිලේ ගුරු විද්‍යාපීඨ (ncoe.moe.gov.lk) හෝ පෞද්ගලික උපාධි සඳහා 0% IFSLS ශිෂ්‍ය ණය (studentloans.mohe.gov.lk)."
          ],
          "ta": [
            "UNIVOTEC (univotec.ac.lk): தகுதியான தொழில்நுட்ப மாணவர்கள் மற்றும் NVQ 5/6 முடித்தவர்களுக்கு இலவச B.Tech பட்டங்கள்—அதிகாரப்பூர்வ வர்த்தமானியைச் சரிபார்க்கவும்.",
            "DTET NVQ 4–6 & SLIATE HND: பொறியியல் தொழில்நுட்பம், HNDIT, விவசாயத் தொழில்நுட்பம் மற்றும் QS இலவச டிப்ளோமாக்கள் (dtet.gov.lk & sliate.ac.lk).",
            "NCoE & IFSLS 0% கடன்: ET/BST இலவச ஆசிரியர் டிப்ளோமாக்கள் (ncoe.moe.gov.lk) அல்லது அங்கீகரிக்கப்பட்ட பட்டங்களுக்கு 0% IFSLS கடன் (studentloans.mohe.gov.lk)."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What is the main difference in BET vs BST degree eligibility?",
          "si": "BET සහ BST උපාධි සුදුසුකම් අතර තියෙන ප්‍රධාන වෙනස මොකක්ද?",
          "ta": "BET vs BST பட்டங்களின் தகுதியில் உள்ள முக்கிய வேறுபாடு என்ன?"
        },
        "a": {
          "en": "To enter a BET (Bachelor of Engineering Technology Hons) degree, you must pass Engineering Technology (ET) + Science for Technology (SFT) + a 3rd approved subject. To enter a BBST / BST (Bachelor of Bio-Systems Technology Hons) degree, you must pass Bio-Systems Technology (BST) + SFT + a 3rd approved subject. Both require 3 'S' passes in one sitting and 30%+ on the Common General Test.",
          "si": "BET (Hons) උපාධියට යන්න නම් Engineering Technology (ET) + SFT + අනුමත 3වන විෂය සමත් වෙන්න ඕනෙ. BBST / BST (Hons) උපාධියට යන්න නම් Bio-Systems Technology (BST) + SFT + අනුමත 3වන විෂය සමත් වෙන්න ඕනෙ. දෙකටම එකම වර 3S සහ Common General Test 30% අනිවාර්යයි.",
          "ta": "BET (Hons) பட்டத்திற்கு Engineering Technology (ET) + SFT + அனுமதிக்கப்பட்ட 3-ஆவது பாடம் அவசியம். BBST / BST (Hons) பட்டத்திற்கு Bio-Systems Technology (BST) + SFT + அனுமதிக்கப்பட்ட 3-ஆவது பாடம் அவசியம். இரண்டிற்கும் ஒரே அமர்வில் 3 'S' மற்றும் Common General Test 30% கட்டாயம்."
        }
      },
      {
        "q": {
          "en": "Can Bio-Systems Technology (BST) students apply for BICT (ICT) state university degrees?",
          "si": "Bio-Systems Technology (BST) කරපු සිසුන්ට BICT (තොරතුරු තාක්ෂණ) රජයේ උපාධිවලට අයදුම් කරන්න පුළුවන්ද?",
          "ta": "Bio-Systems Technology (BST) மாணவர்கள் BICT (தகவல் தொழில்நுட்பப்) பட்டங்களுக்கு விண்ணப்பிக்க முடியுமா?"
        },
        "a": {
          "en": "Yes! Under the UGC Admissions Handbook (2025/2026), both Engineering Technology (ET) and Bio-Systems Technology (BST) students who took Information & Communication Technology (ICT) as their third A/L subject (and meet any O/L English/Maths criteria) can apply for BICT (Hons) degrees. Verify exact university rules on ugc.ac.lk.",
          "si": "ඔව්, පුළුවන්! UGC අත්පොත (2025/2026) අනුව ET සහ BST යන දෙඅංශයෙන්ම තුන්වන විෂය විදියට ICT සමත් වුණු (සහ අදාළ O/L සුදුසුකම් ඇති) සිසුන්ට BICT (Hons) උපාධිවලට අයදුම් කරන්න පුළුවන්. නිවැරදි නීති ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "ஆம், முடியும்! UGC கையேட்டின் (2025/2026) படி, ET மற்றும் BST ஆகிய இரு பிரிவுகளிலும் மூன்றாவது பாடமாக ICT சித்தியடைந்த (மற்றும் தேவையான O/L தகுதிகள் கொண்ட) மாணவர்கள் BICT (Hons) பட்டங்களுக்கு விண்ணப்பிக்கலாம்—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      },
      {
        "q": {
          "en": "Are Technology stream UGC degrees Sri Lanka selected on 100% Merit or the 40/55/5 quota?",
          "si": "තාක්ෂණ විෂය ධාරාවේ උපාධි තෝරන්නේ 100% Merit ක්‍රමයටද, නැත්නම් 40/55/5 කෝටාවටද?",
          "ta": "தொழில்நுட்பப் பிரிவு UGC பட்டங்கள் 100% திறமையா அல்லது 40/55/5 ஒதுக்கீட்டின் கீழ் தெரிவு செய்யப்படுகின்றனவா?"
        },
        "a": {
          "en": "BET (Hons), BBST / BST (Hons), and BICT (Hons) are selected under the UGC's 40% All-Island Merit, 55% District Quota, and 5% EDD Quota system, just like Science and Commerce degrees. Always verify each specific degree's selection basis in the latest UGC Handbook on ugc.ac.lk.",
          "si": "BET (Hons), BBST / BST (Hons) සහ BICT (Hons) උපාධි සඳහා සිසුන් තෝරාගන්නේ විද්‍යා සහ වාණිජ උපාධි වගේම UGC 40% සමස්ත දිවයින් කුසලතා, 55% දිස්ත්‍රික් කෝටාව සහ 5% EDD කෝටා ක්‍රමයටයි. හැම උපාධියකම නිල ක්‍රමය ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න.",
          "ta": "BET (Hons), BBST / BST (Hons) மற்றும் BICT (Hons) ஆகியவை விஞ்ஞானம் மற்றும் வர்த்தகப் பட்டங்களைப் போலவே 40% அகில இலங்கை திறமை, 55% மாவட்ட ஒதுக்கீடு மற்றும் 5% EDD ஒதுக்கீட்டின் கீழ் தெரிவு செய்யப்படுகின்றன—ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Browse All BET, BST & BICT State University Degrees →",
        "si": "සියලුම BET, BST සහ BICT රජයේ විශ්වවිද්‍යාල උපාධි බලන්න →",
        "ta": "அனைத்து BET, BST & BICT அரச பல்கலைக்கழகப் பட்டங்களையும் பார்க்கவும் →"
      },
      "href": "/degrees"
    }
  },
  {
    "slug": "how-ugc-determines-your-eligible-district",
    "image": "/blog/ugc-district-rule.jpg",
    "imageAlt": {
      "en": "Illustration of a map of Sri Lanka's 25 districts with a 3-year calendar, school building icon, and UGC district quota calculation arrows",
      "si": "ශ්‍රී ලංකාවේ දිස්ත්‍රික්ක 25ක සිතියම, අවුරුදු 3ක දින දර්ශනයක්, පාසල් ගොඩනැගිල්ලක් සහ UGC දිස්ත්‍රික් කෝටාව තීරණය වන ආකාරය දැක්වෙන රූපසටහන",
      "ta": "இலங்கையின் 25 மாவட்டங்களின் வரைபடம், 3 ஆண்டு நாட்காட்டி, பாடசாலை சின்னம் மற்றும் UGC மாவட்ட ஒதுக்கீடு தீர்மானிக்கப்படும் முறையைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "UGC Rules",
    "keywords": [
      "how UGC decides district Sri Lanka",
      "UGC 3 year school district rule",
      "changing school for A/L district",
      "UGC දිස්ත්‍රික්කය තීරණය වන හැටි",
      "UGC மாவட்டம் தீர்மானிக்கும் விதி"
    ],
    "title": {
      "en": "How UGC Decides District Sri Lanka: 3-Year School Rule Guide",
      "si": "UGC දිස්ත්‍රික්කය තීරණය වන හැටි: අවුරුදු 3 නීතිය සහ පාසල් මාරුවීම්",
      "ta": "UGC மாவட்டம் தீர்மானிக்கும் விதி: 3 ஆண்டு பாடசாலை & இடமாற்ற விதிகள்"
    },
    "excerpt": {
      "en": "Learn how UGC decides district Sri Lanka under the UGC 3 year school district rule. See how changing school for A/L district & private rules work.",
      "si": "UGC දිස්ත්‍රික්කය තීරණය වන හැටි දැනගන්න. අවුරුදු 3 පාසල් නීතිය, A/L වලට පාසල් මාරු කිරීම, EDD දිස්ත්‍රික්ක සහ පෞද්ගලික අයදුම්කරුවන්ගේ නීති මෙහි ඇත.",
      "ta": "UGC மாவட்டம் தீர்மானிக்கும் விதி மற்றும் 3 ஆண்டு பாடசாலை விதியை அறிக. A/L-க்குப் பாடசாலை மாறுதல், EDD மாவட்டங்கள் & தனிப்பட்ட விண்ணப்ப விதிகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. The UGC 3-Year School District Rule Explained Simply",
          "si": "1. මොකක්ද මේ UGC අවුරුදු 3 පාසල් දිස්ත්‍රික් නීතිය? (සරලවම)",
          "ta": "1. UGC 3 ஆண்டு பாடசாலை மாவட்ட விதி எளிய விளக்கம்"
        },
        "body": {
          "en": "Because 55% of State University seats are allocated by District Quota—and an extra 5% is reserved for 16 Educationally Disadvantaged Districts (EDD)—which district the UGC assigns you to can make a massive difference to your university admission. A very common myth among students and parents is that your district is based on where your home address is or where your A/L exam hall is located.\n\nIn reality, under Section 1.1 of the official Sri Lanka UGC Admissions Handbook (2025/2026), how UGC decides district Sri Lanka for school candidates is based strictly on the UGC 3 year school district rule: your eligible district is the district of the school where you studied for the LONGEST period during the 3-year period ending on the last day of the month immediately preceding the month in which you sat the GCE A/L exam.",
          "si": "රජයේ විශ්වවිද්‍යාල ආසනවලින් 55%ක් දිස්ත්‍රික් කෝටාවටත්, අමතර 5%ක් EDD දිස්ත්‍රික්ක 16ටත් වෙන් වෙන නිසා, ඔයාව අයිති වෙන්නේ මොන දිස්ත්‍රික්කයටද කියන එක කැම්පස් යන්න ලොකු බලපෑමක් කරනවා. ගොඩක් සිසුන් සහ දෙමාපියන් හිතන්නේ තමන්ගේ ගෙදර තියෙන දිස්ත්‍රික්කය හෝ විභාගය ලියන ශාලාව තියෙන දිස්ත්‍රික්කය තමයි UGC එකෙන් ගන්නේ කියලා.\n\nඇත්තටම එහෙම නෙවෙයි! නිල UGC අත්පොතේ (2025/2026) 1.1 වගන්තියට අනුව, පාසල් සිසුන් සඳහා UGC දිස්ත්‍රික්කය තීරණය වන හැටි බලන්නේ 'අවුරුදු 3 පාසල් නීතිය' අනුවයි. ඒ කියන්නේ, ඔයා A/L විභාගය ලියපු මාසයට කලින් මාසයේ අවසන් දිනයෙන් ඉවර වෙන අවුරුදු 3 ඇතුළත, ඔයා වැඩිම කාලයක් ඉගෙන ගත්ත පාසල පිහිටි දිස්ත්‍රික්කය තමයි ඔයාගේ නිල දිස්ත්‍රික්කය වෙන්නේ.",
          "ta": "அரச பல்கலைக்கழக ஆசனங்களில் 55% மாவட்ட ஒதுக்கீட்டிற்கும், 5% கல்வி ரீதியாகப் பின்தங்கிய 16 மாவட்டங்களுக்கும் (EDD) ஒதுக்கப்படுவதால், UGC உங்களை எந்த மாவட்டத்தில் சேர்க்கிறது என்பது மிக முக்கியம். பல மாணவர்களும் பெற்றோர்களும் தமது வீட்டு முகவரி அல்லது பரீட்சை நிலையம் அமைந்துள்ள மாவட்டமே கணக்கில் எடுக்கப்படும் என்று தவறாக நினைக்கின்றனர்.\n\nஅதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) பிரிவு 1.1-இன் படி, பாடசாலை மாணவர்களுக்கு UGC மாவட்டம் தீர்மானிக்கும் விதி மிகவும் தெளிவானது: நீங்கள் A/L பரீட்சை எழுதிய மாதத்திற்கு முந்தைய மாதத்தின் இறுதித் திகதியுடன் முடிவடையும் 3 ஆண்டு காலப்பகுதியில், எந்த மாவட்டத்தில் உள்ள பாடசாலையில் அதிக காலம் படித்தீர்களோ அந்த மாவட்டமே உங்கள் தகுதியான மாவட்டமாகக் கருதப்படும்."
        },
        "bullets": {
          "en": [
            "Home address does NOT override school: If you live in Gampaha or Kalutara but studied all 3 years at a school in Colombo, your UGC district is Colombo.",
            "Count backwards 3 years: Look at the 36 months right before your A/L exam month and see which district's school holds the largest share of your attendance.",
            "Both government and private/international schools count: Any recognized school you attended during that 3-year window is factored into the calculation."
          ],
          "si": [
            "ගෙදර ලිපිනය නෙවෙයි පාසලයි බලන්නේ: ඔයා පදිංචිය ගම්පහ හෝ කළුතර වුණත්, අවුරුදු 3ම ගියේ කොළඹ පාසලකට නම් ඔයාගේ UGC දිස්ත්‍රික්කය කොළඹයි.",
            "මාස 36ක් පස්සට ගණන් කරන්න: A/L ලියපු මාසයට කලින් මාස 36 ඇතුළත වැඩිම කාලයක් හිටපු පාසලේ දිස්ත්‍රික්කය තමයි ගණන් ගැනෙන්නේ.",
            "සෑම පාසලක්ම අදාළයි: රජයේ පාසල් වගේම පිළිගත් පෞද්ගලික පාසල්වල ඉගෙන ගත්ත කාලයත් මේ අවුරුදු 3ට ගණන් ගැනෙනවා."
          ],
          "ta": [
            "வீட்டு முகவரி அல்ல, பாடசாலையே முக்கியம்: நீங்கள் கம்பஹா அல்லது களுத்துறையில் வசித்தாலும், 3 ஆண்டுகளும் கொழும்புப் பாடசாலையில் படித்தால் உங்கள் UGC மாவட்டம் கொழும்பு ஆகும்.",
            "36 மாதங்களைப் பின்னோக்கிக் கணக்கிடுங்கள்: A/L எழுதிய மாதத்திற்கு முந்தைய 36 மாதங்களில் அதிக காலம் படித்த பாடசாலையின் மாவட்டமே எடுக்கப்படும்.",
            "அனைத்துப் பாடசாலைகளும் பொருந்தும்: அந்த 3 ஆண்டுகளில் படித்த அரச மற்றும் அங்கீகரிக்கப்பட்ட தனியார் பாடசாலைகள் கணக்கில் கொள்ளப்படும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Changing School for A/L District: Transfers & Equal-Time Tiebreakers",
          "si": "2. A/L වලට වෙනත් දිස්ත්‍රික්කයක පාසලකට මාරු වුණොත් මොකද වෙන්නේ?",
          "ta": "2. A/L-க்காக வேறு மாவட்டப் பாடசாலைக்கு மாறினால் என்ன நடக்கும்?"
        },
        "body": {
          "en": "Every year, some families consider changing school for A/L district—for example, moving from a high-cutoff district like Colombo or Kandy to a lower-cutoff or EDD district after O/Ls—hoping to benefit from lower Z-Score cutoffs. The UGC 3 year school district rule was specifically designed to prevent short-term 'district jumping'.\n\nIf you spent more than 18 months (1.5 years) of that 3-year period in your new district's school, you qualify under the new district. However, if you transferred late (for instance, in mid-Grade 12 or Grade 13) and spent MORE time in your old district's school during those 3 years, the UGC will STILL assign you to your old district! If you spent an exact equal period in two districts, check the exact tie-breaker clause in Section 1.1 of the official handbook on ugc.ac.lk (typically the district of the school attended most recently).",
          "si": "ගොඩක් දෙමාපියන් O/L වලින් පස්සේ කොළඹ, මහනුවර වගේ කඩඉම් ලකුණු ඉහළ දිස්ත්‍රික්කයක පාසලකින් ඉවත් කරලා, කඩඉම් ලකුණු අඩු දිස්ත්‍රික්කයක හෝ EDD දිස්ත්‍රික්කයක පාසලකට දරුවාව දාන්න කල්පනා කරනවා. හැබැයි අවසන් මොහොතේ දිස්ත්‍රික්ක මාරු කරන එක නවත්තන්න තමයි UGC එක මේ අවුරුදු 3 නීතිය හදලා තියෙන්නේ.\n\nඔයා A/L ලියන්න කලින් අවුරුදු 3න් මාස 18කට (අවුරුදු 1.5කට) වඩා වැඩි කාලයක් අලුත් දිස්ත්‍රික්කයේ පාසලේ හිටියා නම්, ඔයාට අලුත් දිස්ත්‍රික්කය ලැබෙනවා. හැබැයි පරක්කු වෙලා පාසල් මාරු වෙලා (උදා: 12 වසර මැදදී හෝ 13 වසරේදී) පරණ දිස්ත්‍රික්කයේ වැඩි කාලයක් හිටියා නම්, ඔයාව වැටෙන්නේ පරණ දිස්ත්‍රික්කයටමයි! දිස්ත්‍රික්ක දෙකේම හරියටම සමාන කාලයක් හිටියොත් බලන විශේෂ නීතිය ugc.ac.lk අත්පොතේ 1.1 වගන්තියෙන් තහවුරු කරගන්න.",
          "ta": "பல பெற்றோர்கள் O/L முடிந்ததும் கொழும்பு அல்லது கண்டி போன்ற அதிக வெட்டுப்புள்ளி கொண்ட மாவட்டங்களிலிருந்து குறைந்த வெட்டுப்புள்ளி அல்லது EDD மாவட்டப் பாடசாலைக்கு பிள்ளைகளை மாற்ற நினைக்கின்றனர். கடைசி நேர மாவட்ட மாற்றங்களைத் தடுக்கவே இந்த 3 ஆண்டு பாடசாலை விதி உருவாக்கப்பட்டது.\n\nஅந்த 3 ஆண்டுகளில் 18 மாதங்களுக்கு (1.5 ஆண்டுகளுக்கு) மேல் புதிய மாவட்டப் பாடசாலையில் படித்திருந்தால் புதிய மாவட்டம் கிடைக்கும். ஆனால் தாமதமாகப் பாடசாலை மாறி (எ.கா: தரம் 12 நடுப்பகுதி அல்லது தரம் 13-இல்) பழைய மாவட்டப் பாடசாலையில் அதிக காலம் படித்திருந்தால், உங்கள் பழைய மாவட்டமே கணக்கில் எடுக்கப்படும்! இரு மாவட்டங்களிலும் சம காலம் படித்திருந்தால், ugc.ac.lk கையேட்டின் பிரிவு 1.1-இல் உள்ள விதியை உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Transfer right after O/Ls: Only if your attendance in the new district's school exceeds the time spent in your previous district within the 3-year window will your district change.",
            "Keep your school leaving certificate: You must prove exact enrollment and leaving dates from every school attended during the 3-year window when applying to the UGC.",
            "Don't guess on transfers: If your parents are government officers transferred on public service duty, check whether any special transfer clauses apply in the latest UGC Handbook on ugc.ac.lk."
          ],
          "si": [
            "O/L ඉවර වුණු ගමන්ම මාරු වීම: අවුරුදු 3 ඇතුළත පරණ දිස්ත්‍රික්කයට වඩා වැඩි කාලයක් අලුත් දිස්ත්‍රික්කයේ පාසලේ හිටියොත් විතරයි දිස්ත්‍රික්කය මාරු වෙන්නේ.",
            "අස්වීමේ සහතික (Leaving Certificates) ළඟ තියාගන්න: අවුරුදු 3 ඇතුළත ගිය හැම පාසලකම ඇතුළත් වුණු සහ අස්වුණු දින නිවැරදිව සහතික කරලා UGC එකට දෙන්න ඕනෙ.",
            "රජයේ සේවක මාරුවීම්: දෙමාපියන්ගේ රාජකාරි ස්ථාන මාරුවීම් වැනි විශේෂ අවස්ථා සඳහා අදාළ කොන්දේසි ugc.ac.lk අත්පොතෙන් පරීක්ෂා කරන්න."
          ],
          "ta": [
            "O/L முடிந்தவுடன் மாறுதல்: 3 ஆண்டு காலப்பகுதியில் பழைய மாவட்டத்தை விட புதிய மாவட்டப் பாடசாலையில் அதிக காலம் படித்தால் மட்டுமே மாவட்டம் மாறும்.",
            "பாடசாலை விலகல் சான்றிதழ்களை வைத்திருக்கவும்: 3 ஆண்டுகளில் படித்த அனைத்துப் பாடசாலைகளின் சேர்க்கை மற்றும் விலகல் திகதிகளை UGC-க்கு நிரூபிக்க வேண்டும்.",
            "அரச உத்தியோகத்தர் இடமாற்றம்: பெற்றோரின் அரச பணி இடமாற்றம் போன்ற சிறப்புச் சூழ்நிலைகளுக்கான விதிகளை ugc.ac.lk கையேட்டில் சரிபார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. How District Works for Private Candidates, 2nd Shy & 3rd Shy",
          "si": "3. 2nd Shy, 3rd Shy සහ පෞද්ගලික අයදුම්කරුවන්ට (Private Candidates) දිස්ත්‍රික්කය හැදෙන්නේ කොහොමද?",
          "ta": "3. தனிப்பட்ட விண்ணப்பதாரர்கள், 2nd Shy & 3rd Shy மாணவர்களுக்கான மாவட்ட விதி"
        },
        "body": {
          "en": "A huge misconception among 2nd Shy and 3rd Shy private candidates is: 'Since I am applying as a private candidate this year, my district automatically switches to my home address!' That is NOT always true under the UGC Admissions Handbook (2025/2026).\n\nEven if you sit your 2nd Shy as a private candidate, the UGC STILL looks back 3 years from your exam month. If you attended a school during ANY part of that 3-year period (for example, your Grade 12/13 school was within the last 3 years), your district is STILL determined by the school where you studied the longest during those 3 years! Your permanent residential address (certified by your Grama Niladhari and Divisional Secretary) ONLY determines your district if you did NOT attend any school at all during that entire 3-year period.",
          "si": "2nd Shy සහ 3rd Shy පෞද්ගලිකව (Private) ලියන ගොඩක් සිසුන් වරද්දගන්න තැනක් තමයි මේක. එයාලා හිතන්නේ 'මම මේ පාර Private ලියන නිසා මගේ ගෙදර ලිපිනයේ දිස්ත්‍රික්කයට මාව වැටෙයි' කියලා. හැබැයි UGC අත්පොත (2025/2026) අනුව ඒක හැමතිස්සෙම එහෙම වෙන්නේ නැහැ!\n\nඔයා 2nd Shy එක පෞද්ගලිකව ලිව්වත්, UGC එක තාමත් බලන්නේ විභාගයට කලින් අවුරුදු 3 ඇතුළත ඔයා පාසලකට ගියාද කියලයි. ඒ අවුරුදු 3 ඇතුළත මාස කීපයක් හරි ඔයා පාසලකට ගිහින් තියෙනවා නම්, තාමත් ඔයාගේ දිස්ත්‍රික්කය වෙන්නේ ඒ පාසල තියෙන දිස්ත්‍රික්කයයි! ඔයාගේ ස්ථිර පදිංචි දිස්ත්‍රික්කය (ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම් සහතික කළ) ගණන් ගන්නේ ඒ සම්පූර්ණ අවුරුදු 3 ඇතුළත කිසිම පාසලකට නොගිය පෞද්ගලික අයදුම්කරුවන්ට විතරයි.",
          "ta": "2nd Shy மற்றும் 3rd Shy தனிப்பட்ட விண்ணப்பதாரர்களிடம் உள்ள பெரிய தவறான புரிதல் என்னவென்றால், 'நான் தனிப்பட்ட முறையில் எழுதுவதால் எனது வீட்டு முகவரி மாவட்டமே கணக்கில் எடுக்கப்படும்' என்பதுதான். UGC கையேட்டின் (2025/2026) படி அது எப்போதும் உண்மையல்ல!\n\nநீங்கள் 2nd Shy-ஐத் தனிப்பட்ட விண்ணப்பதாரராக எழுதினாலும், பரீட்சைக்கு முந்தைய 3 ஆண்டுகளில் நீங்கள் ஏதேனும் பாடசாலையில் படித்திருந்தால், அந்த 3 ஆண்டுகளில் அதிக காலம் படித்த பாடசாலையின் மாவட்டமே உங்கள் மாவட்டமாக இருக்கும்! அந்த முழு 3 ஆண்டு காலப்பகுதியிலும் எந்தப் பாடசாலையிலும் படிக்காத தனிப்பட்ட விண்ணப்பதாரர்களுக்கு மட்டுமே கிராம உத்தியோகத்தர் மற்றும் பிரதேச செயலாளரால் உறுதிப்படுத்தப்பட்ட நிரந்தர வசிப்பிட மாவட்டம் கணக்கில் எடுக்கப்படும்."
        },
        "bullets": {
          "en": [
            "Attended school in the last 3 years? Your school's district STILL applies—even when sitting as a private candidate on your 2nd Shy.",
            "Zero school attendance in the last 3 years? Your permanent residence district applies, verified via Grama Niladhari and Divisional Secretary certification.",
            "Don't forget certification: School candidates get their UGC application certified by their Principal; private candidates follow the official certification steps on ugc.ac.lk."
          ],
          "si": [
            "පහුගිය අවුරුදු 3 ඇතුළත පාසල් ගියා නම්: 2nd Shy එක Private ලිව්වත් තාමත් අදාළ වෙන්නේ පාසලේ දිස්ත්‍රික්කයයි.",
            "පහුගිය අවුරුදු 3ම පාසල් ගියේ නැත්නම්: ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම් සහතික කරන ඔයාගේ ස්ථිර පදිංචි දිස්ත්‍රික්කය අදාළ වෙනවා.",
            "නිවැරදි සහතික කිරීම: පාසල් සිසුන් විදුහල්පතිවරයාගෙන්ද, පෞද්ගලික අයදුම්කරුවන් ugc.ac.lk හි උපදෙස් අනුවද අයදුම්පත සහතික කරගන්න."
          ],
          "ta": [
            "கடந்த 3 ஆண்டுகளில் பாடசாலை சென்றிருந்தால்: 2nd Shy தனிப்பட்ட விண்ணப்பதாரராக இருந்தாலும் பாடசாலை மாவட்டமே பொருந்தும்.",
            "கடந்த 3 ஆண்டுகளில் பாடசாலை செல்லவில்லை என்றால்: கிராம உத்தியோகத்தர் & பிரதேச செயலாளரால் உறுதிப்படுத்தப்பட்ட நிரந்தர வசிப்பிட மாவட்டம் பொருந்தும்.",
            "சரியான உறுதிப்படுத்தல்: பாடசாலை மாணவர்கள் அதிபரிடமும், தனிப்பட்ட விண்ணப்பதாரர்கள் ugc.ac.lk அறிவுறுத்தலின்படியும் விண்ணப்பத்தை உறுதிப்படுத்த வேண்டும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Mistakes That Cause UGC District Rejections or Wrong Cutoffs",
          "si": "4. UGC අයදුම්පතේ දිස්ත්‍රික්කය නිසා වෙන වැරදි වළක්වා ගන්නේ කොහොමද?",
          "ta": "4. UGC விண்ணப்பத்தில் மாவட்டத் தவறுகளைத் தவிர்ப்பது எப்படி?"
        },
        "body": {
          "en": "Entering the wrong district on your UGC online application—or failing to attach proof of your school attendance history—can delay your selection or even cause an incorrect district assignment. If you notice after selections are released that the UGC assigned you to the wrong district due to a clerical mistake, you can submit an official appeal on ugc.ac.lk with your certified school records.\n\nBefore submitting your Uni-Code list, double-check which district you truly belong to and compare your Z-Score against that EXACT district's multi-year cutoffs on zcore.randunu.com.",
          "si": "UGC ඔන්ලයින් අයදුම්පත පුරවන කොට වැරදි දිස්ත්‍රික්කයක් දැමීම හෝ පාසල් මාරුවීම්වල නිවැරදි ලිපිලේඛන අමුණන්න අමතක වීම නිසා ඔයාගේ තේරීම ප්‍රමාද වෙන්න හෝ වැරදි දිස්ත්‍රික්කයකට වැටෙන්න පුළුවන්. යම් හෙයකින් පරිපාලනමය දෝෂයකින් ඔයාව වැරදි දිස්ත්‍රික්කයකට වැටිලා තිබුණොත්, නිල පාසල් සහතික සමඟ ugc.ac.lk හරහා අභියාචනයක් (Appeal) දාලා ඒක නිවැරදි කරගන්න පුළුවන්.\n\nඒ නිසා Uni-Code ලැයිස්තුව හදන්න කලින්ම, ඔයා නිවැරදිවම අයිති දිස්ත්‍රික්කය තහවුරු කරගෙන ඒ දිස්ත්‍රික්කයේ පසුගිය කඩඉම් ලකුණු එක්ක ඔයාගේ Z-Score එක සසඳලා බලන්න.",
          "ta": "உங்கள் UGC இணையவழி விண்ணப்பத்தில் தவறான மாவட்டத்தை உள்ளிடுவது அல்லது பாடசாலை மாற்றத்திற்கான சான்றிதழ்களை இணைக்கத் தவறுவது உங்கள் தெரிவைத் தாமதப்படுத்தலாம். நிர்வாகப் பிழையால் உங்களுக்குத் தவறான மாவட்டம் ஒதுக்கப்பட்டிருந்தால், உறுதிப்படுத்தப்பட்ட பாடசாலை ஆவணங்களுடன் ugc.ac.lk-இல் மேன்முறையீடு (Appeal) செய்து திருத்திக்கொள்ளலாம்.\n\nஉங்கள் Uni-Code பட்டியலை அமைப்பதற்கு முன், நீங்கள் உண்மையாகவே எந்த மாவட்டத்தைச் சேர்ந்தவர் என்பதை உறுதிப்படுத்தி, அந்த மாவட்டத்தின் வெட்டுப்புள்ளிகளுடன் உங்கள் Z-Score-ஐ ஒப்பிடுங்கள்."
        },
        "bullets": {
          "en": [
            "Verify your 3-year timeline first: Write down exact school enrollment dates before filling out the UGC online form.",
            "Never falsify residence or school details: Submitting false district documents can lead to permanent cancellation of your UGC admission.",
            "Check your exact district cutoffs: Select your eligible UGC district on zcore.randunu.com to view accurate Stretch, Target, and Safe degree cutoffs."
          ],
          "si": [
            "අවුරුදු 3 කාලසටහන මුලින්ම ලියාගන්න: UGC පෝරමය පුරවන්න කලින් ඔයා පාසල් ගිය දින හරියටම තහවුරු කරගන්න.",
            "බොරු තොරතුරු දෙන්න එපා: වැරදි දිස්ත්‍රික් හෝ පදිංචි සහතික ඉදිරිපත් කිරීමෙන් ඔයාගේ විශ්වවිද්‍යාල වරම සම්පූර්ණයෙන්ම අවලංගු වෙන්න පුළුවන්.",
            "නිවැරදි දිස්ත්‍රික් කඩඉම් බලන්න: zcore.randunu.com එකේ ඔයාට හිමි නිවැරදි UGC දිස්ත්‍රික්කය තෝරලා ඔයාට ගැලපෙන උපාධි බලන්න."
          ],
          "ta": [
            "3 ஆண்டு கால அட்டவணையை முதலில் சரிபார்க்கவும்: UGC படிவத்தை நிரப்புவதற்கு முன் பாடசாலைச் சேர்க்கை திகதிகளைத் துல்லியமாகக் குறிக்கவும்.",
            "தவறான தகவல்களை வழங்காதீர்கள்: போலி மாவட்ட அல்லது வசிப்பிட ஆவணங்களைச் சமர்ப்பித்தால் உங்கள் UGC அனுமதி இரத்து செய்யப்படலாம்.",
            "சரியான மாவட்ட வெட்டுப்புள்ளிகளைப் பார்க்கவும்: zcore.randunu.com-இல் உங்கள் தகுதியான UGC மாவட்டத்தைத் தேர்ந்தெடுத்து Stretch, Target மற்றும் Safe பட்டங்களைப் பார்க்கவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How UGC decides district Sri Lanka if I live in one district and attend school in another?",
          "si": "මගේ ගෙදර තියෙන්නේ එක දිස්ත්‍රික්කයක, පාසල තියෙන්නේ වෙන දිස්ත්‍රික්කයක නම් UGC දිස්ත්‍රික්කය තීරණය වෙන්නේ කොහොමද?",
          "ta": "எனது வீடு ஒரு மாவட்டத்திலும் பாடசாலை வேறொரு மாவட்டத்திலும் இருந்தால் UGC மாவட்டம் எவ்வாறு தீர்மானிக்கப்படும்?"
        },
        "a": {
          "en": "Under Section 1.1 of the UGC Admissions Handbook (2025/2026), your school's district—NOT your home address—decides your UGC district. Specifically, it is the district of the school where you studied for the longest period during the 3 years prior to your A/L exam month.",
          "si": "UGC අත්පොතේ (2025/2026) 1.1 වගන්තිය අනුව, ගෙදර ලිපිනය නෙවෙයි ඔයාගේ පාසල පිහිටි දිස්ත්‍රික්කය තමයි ගණන් ගන්නේ. හරියටම කිව්වොත් A/L විභාගයට පෙර අවුරුදු 3 තුළ වැඩිම කාලයක් ඉගෙන ගත්ත පාසලේ දිස්ත්‍රික්කයයි.",
          "ta": "UGC கையேட்டின் (2025/2026) பிரிவு 1.1-இன் படி, உங்கள் வீட்டு முகவரி அல்ல, பாடசாலை அமைந்துள்ள மாவட்டமே கருதப்படும்—அதாவது A/L பரீட்சைக்கு முந்தைய 3 ஆண்டுகளில் அதிக காலம் படித்த பாடசாலையின் மாவட்டமே உங்கள் UGC மாவட்டம்."
        }
      },
      {
        "q": {
          "en": "If I am changing school for A/L district to an EDD district in Grade 12, will I get the EDD quota?",
          "si": "12 වසරේදී EDD දිස්ත්‍රික්කයක පාසලකට මාරු වුණොත් මට EDD කෝටාව ලැබෙනවද?",
          "ta": "தரம் 12-இல் EDD மாவட்டப் பாடசாலைக்கு மாறினால் எனக்கு EDD ஒதுக்கீடு கிடைக்குமா?"
        },
        "a": {
          "en": "Only if the total period you study at the EDD district school is LONGER than the period you studied at your previous district's school within the 3-year period before your A/L exam month (i.e., more than 18 months inside that 36-month window). Always verify exact calculation rules on ugc.ac.lk.",
          "si": "ඔයා A/L ලියපු මාසයට කලින් අවුරුදු 3 (මාස 36) ඇතුළත, පරණ දිස්ත්‍රික්කයේ පාසලේ හිටපු කාලයට වඩා වැඩි කාලයක් (ඒ කියන්නේ මාස 18කට වැඩියෙන්) අලුත් EDD දිස්ත්‍රික්කයේ පාසලේ හිටියොත් විතරයි ඔයාට EDD දිස්ත්‍රික්කය ලැබෙන්නේ. නිවැරදි නීති ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "A/L பரீட்சை மாதத்திற்கு முந்தைய 36 மாதங்களில், பழைய மாவட்டப் பாடசாலையில் படித்த காலத்தை விட அதிக காலம் (18 மாதங்களுக்கு மேல்) புதிய EDD மாவட்டப் பாடசாலையில் படித்திருந்தால் மட்டுமே EDD மாவட்டம் கிடைக்கும்—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      },
      {
        "q": {
          "en": "Does my district change automatically when I sit my 2nd Shy as a private candidate?",
          "si": "මම 2nd Shy එක පෞද්ගලික අයදුම්කරුවෙක් (Private) විදියට ලිව්වම මගේ දිස්ත්‍රික්කය ගෙදර ලිපිනයට මාරු වෙනවද?",
          "ta": "2nd Shy-ஐத் தனிப்பட்ட விண்ணப்பதாரராக எழுதினால் எனது மாவட்டம் தானாகவே வீட்டு முகவரிக்கு மாறுமா?"
        },
        "a": {
          "en": "Not if you attended school during the 3-year period before your 2nd Shy exam month. The UGC 3 year school district rule still applies to private candidates who attended school within those 3 years; your permanent residential district only applies if you did not attend any school during the entire 3-year window.",
          "si": "නැහැ—ඔයා 2nd Shy ලියපු මාසයට කලින් අවුරුදු 3 ඇතුළත පාසලකට ගිහින් තියෙනවා නම්, තාමත් අදාළ වෙන්නේ ඒ පාසලේ දිස්ත්‍රික්කයමයි. ස්ථිර පදිංචි දිස්ත්‍රික්කය අදාළ වෙන්නේ ඒ සම්පූර්ණ අවුරුදු 3ම කිසිම පාසලකට නොගියා නම් විතරයි.",
          "ta": "இல்லை—உங்கள் 2nd Shy பரீட்சைக்கு முந்தைய 3 ஆண்டுகளில் பாடசாலையில் படித்திருந்தால், அந்தப் பாடசாலை மாவட்டமே தொடர்ந்தும் பொருந்தும். அந்த முழு 3 ஆண்டுகளும் எந்தப் பாடசாலைக்கும் செல்லாவிட்டால் மட்டுமே நிரந்தர வசிப்பிட மாவட்டம் பொருந்தும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Check Z-Score Cutoffs for Your Eligible District →",
        "si": "ඔබට හිමි දිස්ත්‍රික්කයේ Z-Score කඩඉම් ලකුණු බලන්න →",
        "ta": "உங்கள் தகுதியான மாவட்டத்தின் Z-Score வெட்டுப்புள்ளிகளைப் பார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "private-candidates-ugc-admission-rules",
    "image": "/blog/private-candidates.jpg",
    "imageAlt": {
      "en": "Illustration of a private GCE A/L candidate in Sri Lanka preparing UGC university admission documents with a Grama Niladhari certification stamp and district quota map",
      "si": "ශ්‍රී ලංකාවේ පෞද්ගලික උසස් පෙළ අයදුම්කරුවෙකු UGC විශ්වවිද්‍යාල ප්‍රවේශ ලියකියවිලි, ග්‍රාම නිලධාරී සහතිකය සහ දිස්ත්‍රික් සිතියමක් සමඟ සූදානම් වන ආකාරය දැක්වෙන රූපසටහන",
      "ta": "இலங்கையில் தனிப்பட்ட உயர்தரப் பரீட்சை விண்ணப்பதாரர் ஒருவர் UGC பல்கலைக்கழக அனுமதி ஆவணங்கள், கிராம உத்தியோகத்தர் சான்றிதழ் மற்றும் மாவட்ட வரைபடத்துடன் தயாராகும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "UGC Rules",
    "keywords": [
      "private candidate UGC admission Sri Lanka",
      "external A/L university eligibility",
      "private candidate district quota",
      "පෞද්ගලික අයදුම්කරුවන් UGC නීති",
      "தனிப்பட்ட விண்ணப்பதாரர் UGC விதிகள்"
    ],
    "title": {
      "en": "Private Candidate UGC Admission Sri Lanka: District & Rules",
      "si": "පෞද්ගලික අයදුම්කරුවන් UGC නීති: දිස්ත්‍රික්කය, ලියකියවිලි සහ සුදුසුකම්",
      "ta": "தனிப்பட்ட விண்ணப்பதாரர் UGC விதிகள்: மாவட்டம், ஆவணங்கள் & தகுதி"
    },
    "excerpt": {
      "en": "Learn private candidate UGC admission Sri Lanka rules for external A/L university eligibility, private candidate district quota & required documents.",
      "si": "පෞද්ගලිකව A/L ලියලා කැම්පස් යන්න පුළුවන්ද? පෞද්ගලික අයදුම්කරුවන් UGC නීති, දිස්ත්‍රික් කෝටාව, සහතික කිරීම සහ අවශ්‍ය ලියකියවිලි සරලව දැනගන්න.",
      "ta": "தனிப்பட்ட விண்ணப்பதாரராக A/L எழுதி பல்கலைக்கழகம் செல்ல முடியுமா? தனிப்பட்ட விண்ணப்பதாரர் UGC விதிகள், மாவட்ட ஒதுக்கீடு மற்றும் ஆவணங்களை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Are Private Candidates Eligible for Sri Lankan State Universities?",
          "si": "1. පෞද්ගලිකව (Private) A/L ලිව්වොත් රජයේ කැම්පස් යන්න පුළුවන්ද?",
          "ta": "1. தனிப்பட்ட விண்ணப்பதாரர்கள் அரச பல்கலைக்கழகங்களுக்குச் செல்ல முடியுமா?"
        },
        "body": {
          "en": "One of the biggest worries for students sitting the GCE A/L exam as private (external) candidates—whether for a 2nd Shy, 3rd Shy, or after leaving school early—is whether the UGC treats them differently from school candidates. The short answer is a reassuring NO: under the official Sri Lanka UGC Admissions Handbook (2025/2026), external A/L university eligibility is 100% equal to that of school candidates.\n\nPrivate candidates compete for the exact same Medicine, Engineering, Management, Law, Technology, and Arts seats using the exact same Z-Score formula and 40/55/5 quota. As long as you earn at least 3 'S' passes in one sitting, score at least 30% on the Common General Test (within your permitted 3 attempts), and meet the specific subject/O/L prerequisites of your chosen degrees, you have every right to enter a State University.",
          "si": "2nd Shy, 3rd Shy හෝ පාසලෙන් අස්වෙලා පෞද්ගලිකව (Private) A/L ලියන ගොඩක් සිසුන්ටත් දෙමාපියන්ටත් තියෙන ලොකුම බයක් තමයි 'Private ලිව්වා කියලා කැම්පස් තෝරද්දී අපිට අඩු සැලකිල්ලක් ලැබෙයිද?' කියන එක. ඒ ගැන පොඩ්ඩක්වත් බය වෙන්න එපා! නිල UGC අත්පොත (2025/2026) අනුව, පාසල් අයදුම්කරුවන්ට සහ පෞද්ගලික අයදුම්කරුවන්ට තියෙන්නේ 100%ක්ම සමාන සුදුසුකම් සහ අවස්ථාවන්.\n\nපෞද්ගලික අයදුම්කරුවන් UGC නීති යටතේ, ඔයාත් තරඟ කරන්නේ පාසල් සිසුන් එක්කම එකම Z-Score ක්‍රමයට සහ එකම 40/55/5 කෝටාවටයි. ඔයාට එකම වාරයේදී අවම 'S' සාමාර්ථ 3ක්, Common General Test එකට ලකුණු 30%ක් (අනුමත අවස්ථා 3 ඇතුළත) සහ අදාළ උපාධියේ විෂය/O/L සුදුසුකම් තියෙනවා නම්, Medicine, Engineering, Management, Law ඇතුළු ඕනෙම රජයේ විශ්වවිද්‍යාල උපාධියකට යන්න ඔයාට සම්පූර්ණ අයිතිය තියෙනවා.",
          "ta": "2nd Shy, 3rd Shy அல்லது பாடசாலையை விட்டு விலகித் தனிப்பட்ட விண்ணப்பதாரராக (Private Candidate) A/L எழுதும் பல மாணவர்களுக்கு, அரச பல்கலைக்கழகத் தெரிவில் தங்களுக்கு ஏதேனும் பாதிப்பு ஏற்படுமா என்ற அச்சம் உள்ளது. ஆனால் கவலைப்படத் தேவையில்லை—அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, தனிப்பட்ட விண்ணப்பதாரர்களுக்கும் பாடசாலை மாணவர்களுக்கும் 100% சமமான தகுதியும் வாய்ப்பும் வழங்கப்படுகிறது.\n\nதனிப்பட்ட விண்ணப்பதாரர்களும் அதே Z-Score முறை மற்றும் 40/55/5 ஒதுக்கீட்டின் கீழ் மருத்துவம், பொறியியல், முகாமைத்துவம், சட்டம் உள்ளிட்ட அனைத்து அரச பல்கலைக்கழக ஆசனங்களுக்கும் போட்டியிடலாம். ஒரே அமர்வில் 3 'S' சித்திகள், Common General Test 30% (அனுமதிக்கப்பட்ட 3 முயற்சிகளுக்குள்) மற்றும் பாடத் தகுதிகள் இருந்தால் போதும்."
        },
        "bullets": {
          "en": [
            "Equal standing: No Z-Score penalty or separate quota handicap applies to private candidate UGC admission Sri Lanka.",
            "3-attempt limit still applies: You must qualify within your maximum of 3 A/L sittings recognized by the UGC.",
            "Section 1.7 still applies: Remember not to register internally in restricted free state courses (like NCoE, UNIVOTEC, or Ocean University) while preparing as a private candidate."
          ],
          "si": [
            "කිසිම අවාසියක් නැහැ: පෞද්ගලිකව ලිව්වා කියලා Z-Score එකෙන් ලකුණු අඩු කරන්නේ හෝ වෙනම සීමා දාන්නේ නැහැ.",
            "අවස්ථා 3 නීතිය පොදුයි: UGC එකෙන් පිළිගන්නේ උපරිම A/L වාර 3ක් ඇතුළත ලබාගන්නා සුදුසුකම් පමණයි.",
            "1.7 වගන්තිය මතක තියාගන්න: Private ලියන අතරතුරේ NCoE, UNIVOTEC හෝ Ocean University වගේ තහනම් නොමිලේ පාඨමාලාවල ලියාපදිංචි වෙන්න එපා."
          ],
          "ta": [
            "சமமான வாய்ப்பு: தனிப்பட்ட விண்ணப்பதாரர் என்பதற்காக Z-Score குறைப்போ அல்லது சிறப்புத் தடையோ கிடையாது.",
            "3 முயற்சிகள் விதி பொருந்தும்: UGC அனுமதிக்கும் அதிகபட்சம் 3 A/L முயற்சிகளுக்குள் தகுதி பெற வேண்டும்.",
            "பிரிவு 1.7 எச்சரிக்கை: தனிப்பட்ட விண்ணப்பதாரராகத் தயாராகும்போது NCoE, UNIVOTEC போன்ற தடைசெய்யப்பட்ட இலவசப் பாடநெறிகளில் பதிவு செய்ய வேண்டாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Private Candidate District Quota: School Rule vs Permanent Residence",
          "si": "2. පෞද්ගලික අයදුම්කරුවන්ගේ දිස්ත්‍රික් කෝටාව තීරණය වෙන්නේ කොහොමද?",
          "ta": "2. தனிப்பட்ட விண்ணப்பதாரரின் மாவட்ட ஒதுக்கீடு: பாடசாலை விதி vs நிரந்தர வசிப்பிடம்"
        },
        "body": {
          "en": "This is the #1 rule that confuses 2nd Shy and 3rd Shy private candidates. Many assume that sitting the exam as a private candidate automatically assigns their private candidate district quota to their home address. Under Section 1.1 of the UGC Admissions Handbook (2025/2026), that is ONLY true if you did not attend any school during the entire 3-year period immediately before your exam month.\n\nIf you sat your 1st Shy from school and are sitting your 2nd Shy privately just one year later, you STILL attended school during that 3-year window—so your eligible district remains the district of the school where you studied the longest during those 3 years! Only candidates who have been completely out of school for the full 3 years before the A/L exam month have their district assigned by their permanent residence (certified by the Grama Niladhari and Divisional Secretary).",
          "si": "2nd Shy සහ 3rd Shy පෞද්ගලිකව ලියන සිසුන් වැඩිපුරම වරද්දගන්න නීතිය තමයි මේක. ගොඩක් අය හිතන්නේ Private ලියපු ගමන් තමන්ගේ දිස්ත්‍රික්කය ගෙදර ලිපිනයට මාරු වෙනවා කියලා. හැබැයි UGC අත්පොතේ (2025/2026) 1.1 වගන්තිය අනුව, ඒක එහෙම වෙන්නේ ඔයා A/L ලියපු මාසයට කලින් සම්පූර්ණ අවුරුදු 3 ඇතුළත කිසිම පාසලකට නොගියා නම් විතරයි!\n\nඋදාහරණයක් විදියට, ඔයා ගිය අවුරුද්දේ පාසලෙන් 1st Shy ලියලා, මේ අවුරුද්දේ Private 2nd Shy ලිව්වොත්—අවුරුදු 3 ඇතුළත ඔයා පාසල් ගිහින් තියෙන නිසා තාමත් ඔයාගේ දිස්ත්‍රික්කය වෙන්නේ ඒ පාසල තිබුණු දිස්ත්‍රික්කයමයි! ඔයාගේ ස්ථිර පදිංචි දිස්ත්‍රික්කය (ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම් සහතික කරන) ගණන් ගන්නේ ඒ අවුරුදු 3ම පාසල් නොගිය පෞද්ගලික අයදුම්කරුවන්ට විතරයි.",
          "ta": "2nd Shy மற்றும் 3rd Shy தனிப்பட்ட விண்ணப்பதாரர்களை அதிகம் குழப்பும் விதி இதுதான். தனிப்பட்ட விண்ணப்பதாரராகப் பரீட்சை எழுதியவுடன் தமது வீட்டு முகவரி மாவட்டமே கணக்கில் எடுக்கப்படும் எனப் பலர் நினைக்கின்றனர். ஆனால் UGC கையேட்டின் (2025/2026) பிரிவு 1.1-இன் படி, பரீட்சை மாதத்திற்கு முந்தைய முழு 3 ஆண்டு காலப்பகுதியிலும் எந்தப் பாடசாலையிலும் படிக்காதவர்களுக்கு மட்டுமே நிரந்தர வசிப்பிட மாவட்டம் பொருந்தும்.\n\nநீங்கள் கடந்த ஆண்டு பாடசாலையில் 1st Shy எழுதிவிட்டு, அடுத்த ஆண்டே தனிப்பட்ட விண்ணப்பதாரராக 2nd Shy எழுதினால், அந்த 3 ஆண்டுகளுக்குள் நீங்கள் பாடசாலையில் படித்திருப்பதால் உங்கள் பாடசாலை மாவட்டமே தொடர்ந்தும் கணக்கில் எடுக்கப்படும்! முழு 3 ஆண்டுகளும் பாடசாலை செல்லாதவர்களுக்கு மட்டுமே கிராம உத்தியோகத்தர் மற்றும் பிரதேச செயலாளர் உறுதிப்படுத்திய நிரந்தர வசிப்பிட மாவட்டம் பொருந்தும்."
        },
        "bullets": {
          "en": [
            "Attended school within the last 3 years? Your school's district STILL determines your UGC District Quota—even on a private 2nd Shy.",
            "Out of school for 3+ full years? Your permanent residential address (verified via Grama Niladhari and Divisional Secretary) determines your district.",
            "Exam centre district doesn't matter: Choosing a private exam hall in another district does NOT change your eligible UGC district."
          ],
          "si": [
            "පහුගිය අවුරුදු 3 ඇතුළත පාසල් ගියා නම්: Private 2nd Shy ලිව්වත් තාමත් අදාළ වෙන්නේ පාසලේ දිස්ත්‍රික්කයයි.",
            "අවුරුදු 3කට වඩා පාසල් ගිහින් නැත්නම්: ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම් සහතික කරන ඔයාගේ ස්ථිර පදිංචි දිස්ත්‍රික්කය අදාළ වෙනවා.",
            "විභාග ශාලාව බලපාන්නේ නැහැ: වෙනත් දිස්ත්‍රික්කයක විභාග මධ්‍යස්ථානයක් දාලා Private ලිව්වා කියලා UGC දිස්ත්‍රික්කය වෙනස් වෙන්නේ නැහැ."
          ],
          "ta": [
            "கடந்த 3 ஆண்டுகளில் பாடசாலை சென்றிருந்தால்: தனிப்பட்ட 2nd Shy எழுதினாலும் பாடசாலை மாவட்டமே தொடர்ந்தும் பொருந்தும்.",
            "3+ ஆண்டுகள் பாடசாலை செல்லவில்லை என்றால்: கிராம உத்தியோகத்தர் மற்றும் பிரதேச செயலாளர் உறுதிப்படுத்திய நிரந்தர வசிப்பிட மாவட்டமே பொருந்தும்.",
            "பரீட்சை நிலையம் பொருட்டல்ல: வேறொரு மாவட்டத்தில் பரீட்சை எழுதுவதால் உங்கள் UGC மாவட்டம் மாறாது."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Required Documents & How to Certify Your UGC Application",
          "si": "3. පෞද්ගලික අයදුම්කරුවෙක් UGC අයදුම්පත සහතික කරගන්නේ කොහොමද? (අවශ්‍ය ලියකියවිලි)",
          "ta": "3. தேவையான ஆவணங்கள் & UGC விண்ணப்பத்தை உறுதிப்படுத்தும் முறை"
        },
        "body": {
          "en": "While school candidates simply hand their printed UGC online application to their school Principal for certification, private candidates must follow a slightly different documentation process under the UGC Admissions Handbook (2025/2026). Missing a single signature or certified copy is one of the most common reasons private applications get delayed.\n\nIf you attended school within the last 3 years, you typically still need your former school Principal's certification of your school attendance dates (or certified School Leaving Certificate) to prove your district. If you qualify under permanent residence (no school attendance in the last 3 years), you must obtain residence certification from your Grama Niladhari countersigned by the Divisional Secretary, and get your application certified by an authorized officer as specified in the latest handbook on ugc.ac.lk.",
          "si": "පාසල් සිසුන්ට නම් UGC ඔන්ලයින් අයදුම්පත ප්‍රින්ට් කරලා විදුහල්පතිතුමාට දීලා සහතික කරගන්න එක හරිම ලේසියි. හැබැයි පෞද්ගලික අයදුම්කරුවන් UGC නීති යටතේ, ලියකියවිලි ටික හරියටම සූදානම් කරගන්න ඕනෙ—එක අත්සනක් හරි මඟහැරුණොත් අයදුම්පත ප්‍රමාද වෙන්න පුළුවන්.\n\nඔයා පහුගිය අවුරුදු 3 ඇතුළත පාසල් ගියා නම්, දිස්ත්‍රික්කය තහවුරු කරන්න ඔයාගේ පරණ පාසලේ විදුහල්පතිගෙන් පාසල් පැමිණීමේ කාලය සහතික කරගන්න (හෝ අස්වීමේ සහතිකයේ සහතික කළ පිටපතක් ගන්න) ඕනෙ. අවුරුදු 3ම පාසල් නොගිය අය ස්ථිර පදිංචිය තහවුරු කරන්න ග්‍රාම නිලධාරී සහතිකය ප්‍රාදේශීය ලේකම්ගෙන් අනු අත්සන් කරගන්න ඕනෙ. අයදුම්පත සහතික කරන්න පුළුවන් බලයලත් නිලධාරීන්ගේ නිවැරදි ලැයිස්තුව හැමවිටම ugc.ac.lk අත්පොතෙන් බලාගන්න.",
          "ta": "பாடசாலை மாணவர்கள் தமது UGC இணையவழி விண்ணப்பத்தை அச்சிட்டு அதிபரிடம் உறுதிப்படுத்திக் கொள்ளலாம்; ஆனால் தனிப்பட்ட விண்ணப்பதாரர்கள் சில கூடுதல் ஆவணங்களைத் துல்லியமாகத் தயாரிக்க வேண்டும். ஒரு கையொப்பம் அல்லது சான்றிதழ் விடுபட்டாலும் விண்ணப்பம் தாமதமாகலாம்.\n\nகடந்த 3 ஆண்டுகளில் பாடசாலையில் படித்திருந்தால், மாவட்டத்தை நிரூபிக்க உங்கள் பழைய பாடசாலை அதிபரின் உறுதிப்படுத்தல் (அல்லது பாடசாலை விலகல் சான்றிதழ்) தேவைப்படும். கடந்த 3 ஆண்டுகளில் பாடசாலை செல்லாதவர்கள், கிராம உத்தியோகத்தர் மற்றும் பிரதேச செயலாளரின் வசிப்பிட உறுதிப்படுத்தலைப் பெற வேண்டும். விண்ணப்பத்தை உறுதிப்படுத்தும் அதிகாரிகளின் துல்லியமான விவரங்களை ugc.ac.lk கையேட்டில் சரிபார்க்கவும்."
        },
        "bullets": {
          "en": [
            "Core certificates: Certified copies of your A/L results sheet(s) (including previous sitting if using an earlier 30% Common General Test pass), O/L certificate(s), Birth Certificate, and NIC.",
            "District proof: Certified School Leaving Certificate / Principal's attendance verification (if in school within 3 years) OR Grama Niladhari + Divisional Secretary residence proof (if out of school 3+ years).",
            "Authorized certifier: Follow the exact certification instructions printed on the UGC online application PDF and the current handbook on ugc.ac.lk before mailing or uploading."
          ],
          "si": [
            "මූලික සහතික: A/L ප්‍රතිඵල ලේඛන (කලින් පාර Common General Test 30% ගත්තා නම් ඒ ප්‍රතිඵල ලේඛනයත් අමුණන්න), O/L සහතික, උප්පැන්න සහතිකය සහ ජාතික හැඳුනුම්පතේ සහතික කළ පිටපත්.",
            "දිස්ත්‍රික් තහවුරු කිරීම: අවුරුදු 3 ඇතුළත පාසල් ගියා නම් පාසල් අස්වීමේ සහතිකය / විදුහල්පති සහතිකය; නැත්නම් ග්‍රාම නිලධාරී + ප්‍රාදේශීය ලේකම් පදිංචි සහතිකය.",
            "නිල උපදෙස් පිළිපදින්න: අයදුම්පත තැපැල් කිරීමට හෝ අප්ලෝඩ් කිරීමට පෙර UGC PDF එකේ සහ ugc.ac.lk අත්පොතේ ඇති සහතික කිරීමේ උපදෙස් හරියටම කියවන්න."
          ],
          "ta": [
            "அடிப்படைச் சான்றிதழ்கள்: A/L பெறுபேற்றுத் தாள் (முந்தைய Common General Test 30% பயன்படுத்தினால் அதுவும்), O/L சான்றிதழ், பிறப்புச் சான்றிதழ் மற்றும் NIC உறுதிப்படுத்தப்பட்ட பிரதிகள்.",
            "மாவட்ட ஆதாரம்: கடந்த 3 ஆண்டுகளில் பாடசாலை சென்றிருந்தால் விலகல் சான்றிதழ் / அதிபர் உறுதிப்படுத்தல்; இல்லையெனில் கிராம உத்தியோகத்தர் + பிரதேச செயலாளர் சான்றிதழ்.",
            "அதிகாரப்பூர்வ வழிகாட்டல்: விண்ணப்பத்தை அனுப்பும் முன் UGC PDF மற்றும் ugc.ac.lk கையேட்டில் உள்ள உறுதிப்படுத்தல் அறிவுறுத்தல்களைத் துல்லியமாகப் பின்பற்றவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Special Tips for Private Candidates Applying to UGC Online",
          "si": "4. පෞද්ගලික අයදුම්කරුවන් UGC ඔන්ලයින් අයදුම් කරද්දී අනිවාර්යයෙන්ම මතක තියාගන්න ඕනෙ කරුණු",
          "ta": "4. தனிப்பட்ட விண்ணப்பதாரர்கள் UGC இணையவழி விண்ணப்பிக்கும்போது கவனிக்க வேண்டியவை"
        },
        "body": {
          "en": "Because private candidates don't have a school class teacher reminding them of deadlines, Aptitude Tests, or missing signatures, staying organized is half the battle. One huge detail private 2nd/3rd Shy candidates often overlook is combining an earlier Common General Test pass (30%+) with a new Z-Score—you must accurately enter your earlier index number and attach proof when applying.\n\nAlso remember that if you are applying for any of the 24 UGC Aptitude Test courses (like Architecture, Information Systems, or Translation Studies), you must monitor university websites and submit separate Aptitude Test applications directly to those universities before their closing dates. Always verify every rule and date directly on ugc.ac.lk.",
          "si": "පාසල් සිසුන්ට නම් අවසන් දින සහ Aptitude Test ගැන මතක් කරන්න පන්ති භාර ගුරුවරු ඉන්නවා. හැබැයි පෞද්ගලික අයදුම්කරුවෙක් විදියට ඔයාම හැම දිනයක්ම හොයලා බලන්න ඕනෙ. විශේෂයෙන්ම කලින් A/L වාරයකදී ගත්ත Common General Test 30% සාමාර්ථය මේ පාර Z-Score එක එක්ක එකතු කරනවා නම්, කලින් විභාග අංකය නිවැරදිව දාලා ඒ ප්‍රතිඵල සටහනත් අමුණන්න අමතක කරන්න එපා.\n\nඒ වගේම ඔයා Architecture, Information Systems, Translation Studies වගේ අභියෝග්‍යතා පරීක්ෂණ (Aptitude Test) තියෙන පාඨමාලාවලට අයදුම් කරනවා නම්, ඒ ඒ විශ්වවිද්‍යාලවල නිල වෙබ් අඩවි බලලා වෙනම අයදුම්පත් දාන්න ඕනෙ. හැම නිල දිනයක්ම සහ නීතියක්ම ugc.ac.lk වෙතින්ම තහවුරු කරගන්න.",
          "ta": "பாடசாலை மாணவர்களுக்கு ஆசிரியர்கள் இறுதித் திகதிகளை நினைவூட்டுவார்கள்; ஆனால் தனிப்பட்ட விண்ணப்பதாரர்கள் அனைத்துத் திகதிகளையும் தாங்களே கவனமாகக் கண்காணிக்க வேண்டும். குறிப்பாக, முந்தைய அமர்வில் பெற்ற Common General Test 30% சித்தியைப் புதிய Z-Score உடன் இணைக்கும்போது, முந்தைய சுட்டெண்ணைத் (Index Number) துல்லியமாக உள்ளிட்டு ஆதாரத்தை இணைக்க வேண்டும்.\n\nமேலும் Architecture, Information Systems அல்லது Translation Studies போன்ற உளச்சார்புப் பரீட்சை (Aptitude Test) உள்ள பாடநெறிகளுக்கு விண்ணப்பித்தால், அந்தந்தப் பல்கலைக்கழக இணையதளங்களைப் பார்த்துத் தனியாக விண்ணப்பிக்க மறக்காதீர்கள். அனைத்து விதிகளையும் ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Don't miss the UGC closing date: Private candidates do not receive school reminders—bookmark ugc.ac.lk and submit well before the final week.",
            "Include previous CGT & O/L index numbers: If you passed the Common General Test or O/L English/Maths in a separate sitting, enter those details accurately.",
            "Keep photocopies of everything: Save a digital copy of your completed UGC online application, payment/postal receipt, and certified documents."
          ],
          "si": [
            "අවසන් දිනය මඟහැරගන්න එපා: පාසලෙන් මතක් කරන්නේ නැති නිසා ugc.ac.lk නිතර බලලා අවසන් සතියට කලින්ම අයදුම්පත දාන්න.",
            "කලින් විභාග අංක නිවැරදිව දාන්න: වෙනම වාරයකදී ගත්ත Common General Test 30% හෝ O/L English/Maths ප්‍රතිඵලවල විභාග අංක නිවැරදිව ඇතුළත් කරන්න.",
            "හැම ලියවිල්ලකම පිටපත් තියාගන්න: සම්පූර්ණ කරපු UGC අයදුම්පතේ, තැපැල් රිසිට්පතේ සහ සහතිකවල පිටපත් ළඟ තියාගන්න."
          ],
          "ta": [
            "இறுதித் திகதியைத் தவறவிடாதீர்கள்: ugc.ac.lk இணையதளத்தைத் தொடர்ந்து கண்காணித்து இறுதி வாரத்திற்கு முன்பே விண்ணப்பிக்கவும்.",
            "முந்தைய சுட்டெண்களைத் துல்லியமாக உள்ளிடவும்: வேறொரு அமர்வில் பெற்ற Common General Test அல்லது O/L English/Maths விவரங்களைச் சரியாகச் சேர்க்கவும்.",
            "அனைத்துப் பிரதிகளையும் பாதுகாக்கவும்: பூர்த்தி செய்யப்பட்ட UGC விண்ணப்பம், தபால் பற்றுச்சீட்டு மற்றும் சான்றிதழ்களின் பிரதிகளை வைத்திருக்கவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Is external A/L university eligibility any different from school candidates in Sri Lanka?",
          "si": "පෞද්ගලික අයදුම්කරුවන් UGC නීති පාසල් සිසුන්ගේ නීතිවලට වඩා වෙනස්ද?",
          "ta": "தனிப்பட்ட விண்ணப்பதாரர் UGC விதிகள் பாடசாலை மாணவர்களின் விதிகளிலிருந்து வேறுபடுமா?"
        },
        "a": {
          "en": "No. Under the UGC Admissions Handbook (2025/2026), private candidates have the exact same academic eligibility, Z-Score calculation, and access to all UGC degrees as school candidates. The only differences are how your district is verified (if out of school for 3+ years) and how you get your application certified.",
          "si": "නැහැ. UGC අත්පොත (2025/2026) අනුව පෞද්ගලික අයදුම්කරුවන්ටත් පාසල් සිසුන්ට වගේම එකම අධ්‍යාපන සුදුසුකම්, එකම Z-Score ක්‍රමය සහ සියලුම උපාධි සඳහා සමාන අවස්ථා තියෙනවා. වෙනස් වෙන්නේ අයදුම්පත සහතික කරගන්නා විදිය සහ අවුරුදු 3කට වඩා පාසල් නොගිය අයගේ දිස්ත්‍රික්කය තහවුරු කරන විදිය විතරයි.",
          "ta": "இல்லை. UGC கையேட்டின் (2025/2026) படி, தனிப்பட்ட விண்ணப்பதாரர்களுக்கும் பாடசாலை மாணவர்களுக்கும் ஒரே கல்வித் தகுதி, Z-Score முறை மற்றும் அனைத்துப் பட்டங்களுக்கும் சம வாய்ப்பு உள்ளது. விண்ணப்பத்தை உறுதிப்படுத்தும் முறையும் 3+ ஆண்டுகள் பாடசாலை செல்லாதவர்களின் மாவட்ட ஆதாரமும் மட்டுமே மாறுபடும்."
        }
      },
      {
        "q": {
          "en": "How does the private candidate district quota work if I sat my 2nd Shy privately?",
          "si": "මම 2nd Shy එක පෞද්ගලිකව (Private) ලිව්වොත් මගේ දිස්ත්‍රික් කෝටාව හැදෙන්නේ කොහොමද?",
          "ta": "2nd Shy-ஐத் தனிப்பட்ட விண்ணப்பதாரராக எழுதினால் எனது மாவட்ட ஒதுக்கீடு எவ்வாறு தீர்மானிக்கப்படும்?"
        },
        "a": {
          "en": "If you attended a school during any part of the 3-year period ending before your 2nd Shy A/L exam month, your district is STILL the district of the school where you studied the longest in those 3 years. Your permanent home residence only sets your district if you did not attend any school during the entire 3-year period.",
          "si": "ඔයා 2nd Shy ලියපු මාසයට කලින් අවුරුදු 3 ඇතුළත පාසලකට ගිහින් තියෙනවා නම්, තාමත් ඔයාට ලැබෙන්නේ ඒ පාසලේ දිස්ත්‍රික්කයමයි. ගෙදර ස්ථිර පදිංචි දිස්ත්‍රික්කය ලැබෙන්නේ ඒ සම්පූර්ණ අවුරුදු 3 ඇතුළත කිසිම පාසලකට නොගියා නම් විතරයි.",
          "ta": "உங்கள் 2nd Shy பரீட்சை மாதத்திற்கு முந்தைய 3 ஆண்டுகளில் ஏதேனும் பாடசாலையில் படித்திருந்தால், அந்தப் பாடசாலையின் மாவட்டமே தொடர்ந்தும் உங்கள் மாவட்டமாகும். அந்த முழு 3 ஆண்டுகளும் எந்தப் பாடசாலையிலும் படிக்காதவர்களுக்கு மட்டுமே நிரந்தர வசிப்பிட மாவட்டம் பொருந்தும்."
        }
      },
      {
        "q": {
          "en": "Who certifies a private candidate UGC admission Sri Lanka application?",
          "si": "පෞද්ගලික අයදුම්කරුවෙක්ගේ UGC අයදුම්පත සහතික කරන්නේ කවුද?",
          "ta": "தனிப்பட்ட விண்ணப்பதாரரின் UGC விண்ணப்பத்தை யார் உறுதிப்படுத்த வேண்டும்?"
        },
        "a": {
          "en": "If your district is based on school attendance within the last 3 years, you must obtain your former school Principal's certification/leaving certificate details as instructed. If you have been out of school for 3+ years, your residence is verified by the Grama Niladhari and Divisional Secretary, and your application is certified by an authorized officer listed in the official UGC Admissions Handbook on ugc.ac.lk.",
          "si": "අවුරුදු 3 ඇතුළත පාසල් ගියා නම් පරණ පාසලේ විදුහල්පතිගෙන් අදාළ තහවුරු කිරීම ලබාගන්න ඕනෙ. අවුරුදු 3කට වඩා පාසල් නොගිය අය ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම්ගෙන් පදිංචිය තහවුරු කරගෙන, ugc.ac.lk අත්පොතේ සඳහන් බලයලත් නිලධාරියෙකුගෙන් අයදුම්පත සහතික කරගන්න ඕනෙ.",
          "ta": "கடந்த 3 ஆண்டுகளில் பாடசாலை சென்றிருந்தால் பழைய பாடசாலை அதிபரின் உறுதிப்படுத்தலைப் பெற வேண்டும். 3+ ஆண்டுகள் பாடசாலை செல்லாதவர்கள் கிராம உத்தியோகத்தர் மற்றும் பிரதேச செயலாளரின் வசிப்பிட சான்றிதழுடன் ugc.ac.lk கையேட்டில் குறிப்பிடப்பட்டுள்ள அங்கீகரிக்கப்பட்ட அதிகாரியிடம் விண்ணப்பத்தை உறுதிப்படுத்த வேண்டும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Read the Simplified UGC Handbook Rules Guide →",
        "si": "සරල කළ UGC අත්පොතේ නීති මාර්ගෝපදේශය කියවන්න →",
        "ta": "எளிமைப்படுத்தப்பட்ட UGC கையேட்டு விதிகளைப் படிக்கவும் →"
      },
      "href": "/ugc-handbook"
    }
  },
  {
    "slug": "ugc-3-attempts-rule-explained",
    "image": "/blog/ugc-3-attempts.jpg",
    "imageAlt": {
      "en": "Illustration of three numbered exam attempt tickets for Sri Lanka GCE A/L with a UGC university gate, an absentee check mark, and alternative degree pathways",
      "si": "ශ්‍රී ලංකා උසස් පෙළ විභාගයේ අවස්ථා 3 නීතිය, නොපැමිණීමේ නීතිය සහ UGC විශ්වවිද්‍යාල ප්‍රවේශ දොරටුව නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கை உயர்தரப் பரீட்சையின் 3 முயற்சிகள் விதி, வராமல் இருப்பதற்கான விதி மற்றும் UGC பல்கலைக்கழக அனுமதி நுழைவாயிலைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "UGC Rules",
    "keywords": [
      "UGC 3 attempts rule Sri Lanka",
      "A/L 3rd shy university admission",
      "absent for A/L counts as attempt",
      "උසස් පෙළ 3 වන වර UGC නීති",
      "UGC 3 முயற்சிகள் விதி"
    ],
    "title": {
      "en": "UGC 3 Attempts Rule Sri Lanka: Absent Rules & 3rd Shy Guide",
      "si": "උසස් පෙළ 3 වන වර UGC නීති: නොපැමිණියොත් අවස්ථාවක්ද? 4 වන වර පුළුවන්ද?",
      "ta": "UGC 3 முயற்சிகள் விதி: பரீட்சை எழுதாவிட்டால் கணக்கிலெடுக்கப்படுமா?"
    },
    "excerpt": {
      "en": "Learn the UGC 3 attempts rule Sri Lanka for A/L 3rd shy university admission. See if being absent for A/L counts as attempt & what to do on a 4th shy.",
      "si": "උසස් පෙළ 3 වන වර UGC නීති හරියටම දැනගන්න. A/L නොපැමිණියොත් අවස්ථාවක් ලෙස ගණන් ගන්නවද? 4 වන වර කැම්පස් යන්න පුළුවන්ද? නිල නීති මෙතනින් බලන්න.",
      "ta": "UGC 3 முயற்சிகள் விதியைத் தெளிவாக அறிக. A/L பரீட்சைக்கு வராமல் இருந்தால் முயற்சியாகக் கணக்கிடப்படுமா மற்றும் 4-ஆவது முயற்சிக்கான மாற்று வழிகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. How the UGC 3 Attempts Rule Sri Lanka Works",
          "si": "1. මොකක්ද මේ උසස් පෙළ 3 වන වර UGC නීතිය (3-Attempt Rule)?",
          "ta": "1. இலங்கையில் UGC 3 முயற்சிகள் விதி எவ்வாறு செயல்படுகிறது?"
        },
        "body": {
          "en": "Under the official Sri Lanka UGC Admissions Handbook (2025/2026), every student is allowed a maximum of THREE (3) attempts at the GCE A/L examination to qualify for free internal admission to a UGC State University. Whether you qualify on your 1st Shy, 2nd Shy, or via A/L 3rd shy university admission, you compete on completely equal footing—there is zero Z-Score penalty for sitting a 2nd or 3rd Shy.\n\nThis 3-attempt cap covers both your three main A/L subjects and the Common General Test (30% requirement). You do not have to sit your three attempts in consecutive years—for example, you could sit your 1st Shy in 2024, skip 2025, and sit your 2nd Shy in 2026—as long as your total number of actual exam sittings does not exceed three.",
          "si": "නිල UGC අත්පොත (2025/2026) අනුව, රජයේ විශ්වවිද්‍යාලයකට නොමිලේ අභ්‍යන්තර සිසුවෙක් විදියට ඇතුළත් වෙන්න සිසුවෙක්ට උසස් පෙළ විභාගය සඳහා ලැබෙන උපරිම අවස්ථා ගණන තුනයි (3). ඔයා 1st Shy එකෙන් ගියත්, 2nd Shy එකෙන් ගියත්, නැත්නම් උසස් පෙළ 3 වන වර UGC නීති යටතේ 3rd Shy එකෙන් ගියත් ඔයාට කිසිම අවාසියක් හෝ Z-Score අඩු කිරීමක් වෙන්නේ නැහැ.\n\nමේ අවස්ථා 3 සීමාව ඔයාගේ ප්‍රධාන විෂයයන් 3ට වගේම Common General Test (30% නීතිය) සඳහාත් පොදුයි. ඒ වගේම මේ අවස්ථා 3 එක දිගට අවුරුදු 3කම ලියන්න ඕනෙ කියලා නීතියක් නැහැ—උදාහරණයක් විදියට අවුරුද්දක් මඟහැරලා ඊළඟ අවුරුද්දේ ලිව්වත්, ඔයා ඇත්තටම විභාගයට පෙනී හිටපු මුළු වාර ගණන 3ට වැඩි නොවුණා නම් කිසිම ප්‍රශ්නයක් නැහැ.",
          "ta": "அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, இலவச அரச பல்கலைக்கழக உள்வாரி அனுமதிக்குத் தகுதி பெற ஒரு மாணவருக்கு GCE A/L பரீட்சையில் அதிகபட்சம் மூன்று (3) முயற்சிகள் மட்டுமே அனுமதிக்கப்படுகின்றன. நீங்கள் 1st Shy, 2nd Shy அல்லது 3rd Shy மூலம் தகுதி பெற்றாலும் அனைவருக்கும் சமமான வாய்ப்பே வழங்கப்படும்—Z-Score குறைப்பு எதுவும் இல்லை.\n\nஇந்த 3 முயற்சிகள் வரம்பு உங்கள் 3 பிரதான பாடங்களுக்கும் Common General Test (30% விதி)-க்கும் பொருந்தும். இந்த 3 முயற்சிகளையும் தொடர்ச்சியான ஆண்டுகளில் எழுத வேண்டும் என்ற கட்டாயம் இல்லை; இடையில் ஓர் ஆண்டைத் தவிர்த்து எழுதினாலும், நீங்கள் உண்மையில் பரீட்சைக்குத் தோற்றிய மொத்த அமர்வுகள் 3-க்கு மிகாமல் இருந்தால் போதும்."
        },
        "bullets": {
          "en": [
            "Equal chance on 3rd Shy: A/L 3rd shy university admission uses the exact same Z-Score formula and 40/55/5 quota as 1st Shy candidates.",
            "Gap years are allowed: Skipping a year between attempts does NOT burn an attempt.",
            "Switching streams counts: Changing streams (e.g., Bio on 1st Shy, Commerce on 2nd Shy) does NOT reset your 3-attempt counter—all sittings count toward the same 3-attempt total."
          ],
          "si": [
            "3rd Shy එකටත් සමාන අවස්ථාව: 3 වන වර ලිව්වත් Z-Score ක්‍රමය සහ 40/55/5 කෝටාව 1st Shy සිසුන්ට වගේම සමානයි.",
            "අවුරුද්දක් මඟහැරියට ප්‍රශ්නයක් නැහැ: විභාග වාර දෙකක් අතර අවුරුද්දක් නොලියා හිටියා කියලා අවස්ථාවක් අඩු වෙන්නේ නැහැ.",
            "විෂය ධාරාව මාරු කළත් ගණන් ගැනෙනවා: 1st Shy එකට Bio ලියලා 2nd Shy එකට Commerce ලිව්වත්, අවස්ථා 3 ගණන් කරන්නේ මුළු වාර ගණන එකට එකතු කරලයි."
          ],
          "ta": [
            "3rd Shy-க்கும் சம வாய்ப்பு: 1st Shy மாணவர்களைப் போலவே 3rd Shy மாணவர்களுக்கும் அதே Z-Score மற்றும் 40/55/5 ஒதுக்கீடு பொருந்தும்.",
            "இடைவெளி ஆண்டுகள் அனுமதிக்கப்படும்: இடையில் ஒரு ஆண்டு பரீட்சை எழுதாமல் இருப்பதால் முயற்சி எதுவும் குறையாது.",
            "பிரிவு மாறினாலும் கணக்கிடப்படும்: 1st Shy-இல் Bio எழுதி 2nd Shy-இல் Commerce எழுதினாலும், மொத்த முயற்சிகள் 3 என்றே கணக்கிடப்படும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Does Being Absent for A/L Count as an Attempt? (The Crucial Distinction)",
          "si": "2. විභාගයට අයදුම් කරලා නොපැමිණියොත් (Absent) ඒක අවස්ථාවක් විදියට ගණන් ගන්නවද?",
          "ta": "2. A/L பரீட்சைக்கு வராமல் இருந்தால் (Absent) அது ஒரு முயற்சியாகக் கணக்கிடப்படுமா?"
        },
        "body": {
          "en": "Every year, thousands of panicked students ask: 'If I applied for the A/L exam and didn't go, does being absent for A/L counts as attempt?' Here is the exact official rule under the UGC Admissions Handbook (2025/2026): if you applied for the GCE A/L exam and were COMPLETELY ABSENT for ALL papers (you did not enter the exam hall for even a single subject, Paper I, or the Common General Test), it does NOT count as an attempt!\n\nHowever, there is a strict catch that traps many students: if you sit for EVEN ONE paper—for example, you write Biology Paper I, or you sit only the Common General Test, and then skip the rest of the exam—that sitting COUNTS as one full attempt out of your three permitted attempts! Always verify the exact wording in the official handbook on ugc.ac.lk.",
          "si": "හැම අවුරුද්දකම ගොඩක් සිසුන් බයෙන් අහන ප්‍රශ්නයක් තමයි 'මම A/L වලට ඇප්ලයි කරලා විභාගයට ගියේ නැත්නම්, ඒක මගේ අවස්ථා 3න් එකක් විදියට අඩු වෙනවද?' කියන එක. නිල UGC අත්පොත (2025/2026) අනුව උත්තරය හරිම පැහැදිලියි: ඔයා විභාගයට අයදුම් කරලා, කිසිම ප්‍රශ්න පත්‍රයකට (එක විෂයකටවත්, Common General Test එකටවත්) නොයා සම්පූර්ණයෙන්ම නොපැමිණ (Absent) හිටියොත්, ඒක අවස්ථාවක් විදියට ගණන් ගන්නේ නැහැ!\n\nහැබැයි මෙතන ලොකු අවවාදයක් තියෙනවා: ඔයා එකම එක ප්‍රශ්න පත්‍රයකට හරි—උදාහරණයක් විදියට Physics I විතරක් හෝ Common General Test එක විතරක්—ලියලා අනිත් පේපර්ස් වලට නොගිහින් හිටියොත්, ඒක සම්පූර්ණ විභාග වාරයක් (1 Attempt) විදියට අනිවාර්යයෙන්ම ගණන් ගැනෙනවා! මේ පිළිබඳ නිල කොන්දේසි ugc.ac.lk අත්පොතෙන් තහවුරු කරගන්න.",
          "ta": "ஒவ்வொரு ஆண்டும் பல மாணவர்கள் கேட்கும் முக்கிய கேள்வி: 'A/L பரீட்சைக்கு விண்ணப்பித்துவிட்டு எழுதாமல் விட்டால், அது ஒரு முயற்சியாகக் கணக்கிடப்படுமா?' அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, நீங்கள் பரீட்சைக்கு விண்ணப்பித்துவிட்டு எந்தவொரு வினாத்தாளையும் (ஒரு பாடத்தையோ அல்லது Common General Test-ஐயோ கூட) எழுதாமல் முற்றிலும் வராமல் (Absent) இருந்தால், அது ஒரு முயற்சியாகக் கணக்கிடப்படாது!\n\nஆனால், ஒரு முக்கியமான எச்சரிக்கை உள்ளது: நீங்கள் ஏதேனும் ஒரேயொரு வினாத்தாளை மட்டும் (உதாரணமாக Biology பகுதி I அல்லது Common General Test மட்டும்) எழுதிவிட்டு மற்றவற்றை எழுதாமல் விட்டால், அது உங்கள் 3 முயற்சிகளில் ஒரு முழு முயற்சியாகக் கணக்கிடப்படும்! துல்லியமான விதிகளை எப்போதும் ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "100% Absent (0 papers sat): Does NOT count as an attempt—your remaining shys stay untouched.",
            "Sat even 1 paper (including CGT alone): Counts as 1 full attempt under the UGC 3 attempts rule Sri Lanka.",
            "Keep your absent results sheet: Even if you were absent for all papers, keep a record of your index number so there is no confusion when filling out your future UGC application."
          ],
          "si": [
            "100% නොපැමිණීම (පේපර් 0): අවස්ථාවක් විදියට ගණන් ගන්නේ නැහැ—ඔයාගේ ඉතුරු අවස්ථා එහෙමම ආරක්ෂිතයි.",
            "එක පේපර් එකක් හරි ලිව්වොත් (CGT විතරක් වුණත්): ඒක සම්පූර්ණ අවස්ථාවක් විදියට ගණන් ගැනෙනවා.",
            "විභාග අංකය තියාගන්න: සම්පූර්ණයෙන්ම නොපැමිණියත්, පස්සේ UGC අයදුම්පත පුරවද්දී පැටලිලි නොවෙන්න ඒ විභාග අංකය සහ සටහන ළඟ තියාගන්න."
          ],
          "ta": [
            "100% வராமல் இருப்பது (0 வினாத்தாள்): முயற்சியாகக் கணக்கிடப்படாது—உங்கள் மீதமுள்ள முயற்சிகள் பாதுகாப்பாக இருக்கும்.",
            "1 வினாத்தாள் எழுதினாலும் (CGT மட்டும் என்றாலும்): UGC 3 முயற்சிகள் விதியின் கீழ் அது 1 முழு முயற்சியாகக் கணக்கிடப்படும்.",
            "சுட்டெண்ணை வைத்திருக்கவும்: முற்றிலும் வராமல் இருந்தாலும் எதிர்கால UGC விண்ணப்பத்தின்போது குழப்பம் ஏற்படாமல் இருக்க அந்தச் சுட்டெண்ணைப் பாதுகாக்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Can You Enter a UGC State University on Your 4th Shy?",
          "si": "3. 4 වන වර (4th Shy) A/L ලියලා රජයේ විශ්වවිද්‍යාලයකට යන්න පුළුවන්ද?",
          "ta": "3. 4-ஆவது முயற்சியில் (4th Shy) UGC அரச பல்கலைக்கழகம் செல்ல முடியுமா?"
        },
        "body": {
          "en": "To be completely clear and honest: NO—you cannot enter a UGC State University as a regular free internal student using a 4th Shy A/L result. The Department of Examinations (doenets.lk) still allows you to sit the A/L exam a 4th, 5th, or 6th time as a private candidate, and you will receive a valid A/L results sheet (though note that the Department of Examinations normally does NOT calculate a Z-Score or district rank for candidates beyond their 3rd attempt).\n\nWhat if you already earned a qualifying Z-Score on your 1st, 2nd, or 3rd Shy? You can ONLY apply to the UGC for the intake corresponding to that valid attempt (within the permitted rules and deadlines on ugc.ac.lk). You cannot sit a 4th Shy to improve your Z-Score for UGC admission.",
          "si": "මේ ගැන කෙළින්ම සහ අවංකවම කියන්න ඕනෙ: බැහැ—4 වන වර (4th Shy) A/L ප්‍රතිඵල පාවිච්චි කරලා රජයේ විශ්වවිද්‍යාලයකට නොමිලේ අභ්‍යන්තර සිසුවෙක් විදියට යන්න බැහැ. විභාග දෙපාර්තමේන්තුව (doenets.lk) ඔයාට පෞද්ගලික අයදුම්කරුවෙක් විදියට 4 වන වර, 5 වන වර වුණත් A/L ලියන්න ඉඩ දෙනවා—හැබැයි අවස්ථා 3 ඉක්මවපු අයට සාමාන්‍යයෙන් Z-Score එකක් හෝ දිස්ත්‍රික් කුසලතා අංකයක් නිකුත් කරන්නේ නැහැ.\n\nඒ නිසා ඔයාගේ ඉලක්කය රජයේ කැම්පස් යන එක නම්, ඔයාගේ 1st, 2nd හෝ 3rd Shy ඇතුළතම ඒ සුදුසුකම හදාගන්න ඕනෙ. UGC 3 වන වර නීතිය ඉතාම තදින් ක්‍රියාත්මක වෙන නිසා 4 වන වර ලියලා UGC එකට අයදුම් කරන්න කිසිම අවස්ථාවක් නැහැ.",
          "ta": "வெளிப்படையாகவும் தெளிவாகவும் சொன்னால்: முடியாது—4-ஆவது முயற்சி (4th Shy) A/L பெறுபேறுகளைக் கொண்டு இலவச UGC அரச பல்கலைக்கழக உள்வாரி மாணவராகச் சேர முடியாது. பரீட்சைத் திணைக்களம் (doenets.lk) தனிப்பட்ட விண்ணப்பதாரராக 4-ஆவது அல்லது 5-ஆவது முறையாக A/L எழுத அனுமதித்தாலும், 3 முயற்சிகளைத் தாண்டியவர்களுக்குப் பொதுவாக Z-Score அல்லது மாவட்ட நிலை வழங்கப்படுவதில்லை.\n\nஎனவே அரச பல்கலைக்கழகமே உங்கள் இலக்கு என்றால், உங்கள் முதல் 3 முயற்சிகளுக்குள்ளேயே தகுதியைப் பெற வேண்டும். UGC-க்கு விண்ணப்பிக்க Z-Score-ஐ உயர்த்துவதற்காக 4th Shy எழுத முடியாது."
        },
        "bullets": {
          "en": [
            "No Z-Score after 3 attempts: The UGC strictly enforces the 3-attempt maximum for internal State University admissions.",
            "Plan your 3rd Shy carefully: If you are about to sit your 3rd Shy, make sure you also clear the 30% Common General Test and any O/L English/Maths rules.",
            "Check Section 1.7 before 3rd Shy: Don't accidentally disqualify your final UGC chance by registering for a restricted free course (like NCoE or UNIVOTEC) beforehand."
          ],
          "si": [
            "3 වන වරින් පසු Z-Score නැත: රජයේ විශ්වවිද්‍යාල අභ්‍යන්තර ප්‍රවේශය සඳහා උපරිම අවස්ථා 3 නීතිය තදින්ම ක්‍රියාත්මක වේ.",
            "3rd Shy එක හොඳට සැලසුම් කරන්න: 3 වන වර ලියන්න ඉන්නවා නම්, ඒ වාරයේදීම Common General Test 30% සහ අවශ්‍ය O/L සුදුසුකම් සම්පූර්ණ කරගන්න.",
            "1.7 වගන්තියෙන් ප්‍රවේශම් වෙන්න: 3rd Shy ලියන්න කලින් NCoE හෝ UNIVOTEC වගේ තහනම් නොමිලේ පාඨමාලාවල ලියාපදිංචි වෙලා ඔයාගේ අවසන් UGC අවස්ථාව නැති කරගන්න එපා."
          ],
          "ta": [
            "3 முயற்சிகளுக்குப் பின் Z-Score இல்லை: உள்வாரி அரச பல்கலைக்கழக அனுமதிக்கு 3 முயற்சிகள் வரம்பு கண்டிப்பாகப் பின்பற்றப்படுகிறது.",
            "3rd Shy-ஐத் திட்டமிடுங்கள்: உங்கள் இறுதி முயற்சியான 3rd Shy-இல் Common General Test 30% மற்றும் O/L தகுதிகளையும் பூர்த்தி செய்யுங்கள்.",
            "பிரிவு 1.7 எச்சரிக்கை: 3rd Shy எழுதும் முன் NCoE அல்லது UNIVOTEC போன்ற தடைசெய்யப்பட்ட இலவசப் பாடநெறிகளில் பதிவு செய்ய வேண்டாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Great Degree & Career Pathways Still Open on a 4th Shy (or After 3 Attempts)",
          "si": "4. අවස්ථා 3 ඉවර වුණත්, 4th Shy ලියලා යන්න පුළුවන් සුපිරි උපාධි සහ වෘත්තීය මාර්ග",
          "ta": "4. 3 முயற்சிகள் முடிந்த பிறகும் 4th Shy மூலம் திறக்கும் சிறந்த பட்ட & தொழில் வழிகள்"
        },
        "body": {
          "en": "Even though a 4th Shy won't unlock free UGC internal universities, sitting a 4th Shy to earn 3 'S' passes or 2 C's + 1 S is STILL hugely valuable! Many respected Sri Lankan state and professional institutions accept 4th-shy A/L results without a 3-attempt cap.\n\nFor example, you can still enter the Open University of Sri Lanka (OUSL — ou.ac.lk) for state Engineering, LLB, Nursing, or BSc degrees, sit the Sri Lanka Law College Entrance Exam (with 2C + 1S), apply for External Degrees at State Universities (like UCSC BIT), join DTET NVQ 4–6 Technical Colleges leading to UNIVOTEC B.Tech degrees (dtet.gov.lk / univotec.ac.lk), or pursue private/overseas degrees and professional bodies like CA, CIMA, and ACCA. Always verify exact age and attempt rules in each institution's current Gazette.",
          "si": "4 වන වර ලියලා UGC රජයේ කැම්පස් යන්න බැරි වුණාට, ඔයාගේ සිහින ඉවරයි කියලා හිතන්න එපා! 4th Shy ලියලා S 3ක් හෝ 2C + 1S ගන්න එක තාමත් ගොඩක් වටිනවා—මොකද අවස්ථා 3 සීමාවක් නැතුව 4th Shy ප්‍රතිඵල පිළිගන්න ප්‍රබල රජයේ සහ වෘත්තීය ආයතන ගණනාවක් ලංකාවේ තියෙනවා.\n\nඋදාහරණ විදියට: ශ්‍රී ලංකා විවෘත විශ්වවිද්‍යාලයේ (OUSL - ou.ac.lk) රජයේ ඉංජිනේරු, නීති (LLB), හෙද හෝ BSc උපාධි, ශ්‍රී ලංකා නීති විද්‍යාල ප්‍රවේශ විභාගය (2C + 1S), රජයේ විශ්වවිද්‍යාලවල බාහිර උපාධි (UCSC BIT වැනි), DTET තාක්ෂණ විද්‍යාල හරහා NVQ 4–6 සිට UNIVOTEC B.Tech උපාධි (dtet.gov.lk / univotec.ac.lk), සහ CA, CIMA, ACCA වැනි වෘත්තීය සුදුසුකම් සඳහා 4th Shy ප්‍රතිඵල වලංගුයි. ඒ ඒ ආයතනයේ වයස් සීමා සහ නවතම කොන්දේසි නිල වෙබ් අඩවි මගින් තහවුරු කරගන්න.",
          "ta": "4th Shy மூலம் இலவச UGC உள்வாரிப் பல்கலைக்கழகம் செல்ல முடியாவிட்டாலும், 3 'S' அல்லது 2C + 1S பெற 4th Shy எழுதுவது இன்னும் மிகவும் பயனுள்ளது! 3 முயற்சிகள் வரம்பு இல்லாமல் 4th Shy பெறுபேறுகளை ஏற்றுக்கொள்ளும் பல மதிப்புமிக்க அரச மற்றும் தொழிற்சார் நிறுவனங்கள் இலங்கையில் உள்ளன.\n\nஇலங்கை திறந்த பல்கலைக்கழகத்தின் (OUSL - ou.ac.lk) பொறியியல், LLB, தாதியர் அல்லது BSc பட்டங்கள், இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சை (2C + 1S), அரச பல்கலைக்கழக வெளிவாரிப் பட்டங்கள் (UCSC BIT), DTET NVQ 4–6 முதல் UNIVOTEC B.Tech வரை (dtet.gov.lk / univotec.ac.lk), மற்றும் CA, CIMA, ACCA ஆகியவற்றுக்கு நீங்கள் தாராளமாக விண்ணப்பிக்கலாம்."
        },
        "bullets": {
          "en": [
            "Open University (OUSL) & External Degrees: State-recognized degrees (Engineering, LLB, BSc, BIT) with no 3-attempt UGC cap (ou.ac.lk).",
            "Sri Lanka Law College & Professional Bodies: 2 C's + 1 S opens Law College Entrance; 3 'S' passes open CA, CIMA, ACCA, and private/overseas university degrees.",
            "DTET NVQ to UNIVOTEC B.Tech: Free vocational diplomas at 39 Government Technical Colleges (dtet.gov.lk) leading to a free UNIVOTEC B.Tech degree."
          ],
          "si": [
            "විවෘත විශ්වවිද්‍යාලය (OUSL) සහ බාහිර උපාධි: අවස්ථා 3 සීමාවක් නැතුව රජයේ පිළිගත් ඉංජිනේරු, LLB, BSc සහ BIT උපාධි හැදෑරිය හැකිය (ou.ac.lk).",
            "නීති විද්‍යාලය සහ වෘත්තීය පාඨමාලා: 2C + 1S මගින් ශ්‍රී ලංකා නීති විද්‍යාලයටත්, S 3 මගින් CA, CIMA, ACCA සහ පෞද්ගලික/විදේශ උපාධිවලටත් යා හැකිය.",
            "DTET NVQ සිට UNIVOTEC B.Tech: රජයේ තාක්ෂණ විද්‍යාල 39ක නොමිලේ NVQ ඩිප්ලෝමා (dtet.gov.lk) හරහා UNIVOTEC නොමිලේ B.Tech උපාධියට යා හැකිය."
          ],
          "ta": [
            "திறந்த பல்கலைக்கழகம் (OUSL) & வெளிவாரிப் பட்டங்கள்: 3 முயற்சிகள் தடையின்றி அரச அங்கீகாரம் பெற்ற பொறியியல், LLB, BSc & BIT பட்டங்கள் (ou.ac.lk).",
            "சட்டக் கல்லூரி & தொழிற்சார் தகைமைகள்: 2C + 1S மூலம் சட்டக் கல்லூரிக்கும், 3 'S' மூலம் CA, CIMA, ACCA & தனியார் பட்டங்களுக்கும் செல்லலாம்.",
            "DTET NVQ முதல் UNIVOTEC B.Tech வரை: 39 அரச தொழில்நுட்பக் கல்லூரிகளில் இலவச NVQ (dtet.gov.lk) மூலம் UNIVOTEC B.Tech பட்டம் பெறலாம்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Does being absent for A/L counts as attempt under the UGC 3 attempts rule Sri Lanka?",
          "si": "මම A/L වලට ඇප්ලයි කරලා නොපැමිණියොත් (Absent) ඒක අවස්ථාවක් විදියට ගණන් ගන්නවද?",
          "ta": "A/L பரீட்சைக்கு விண்ணப்பித்து வராமல் (Absent) இருந்தால் அது UGC 3 முயற்சிகளில் ஒன்றாகக் கணக்கிடப்படுமா?"
        },
        "a": {
          "en": "No—as long as you were completely absent for ALL papers (you did not sit a single subject paper or the Common General Test). However, if you entered the exam hall and sat for even ONE paper, it counts as a full attempt. Always verify exact rules on ugc.ac.lk.",
          "si": "නැහැ—ඔයා කිසිම ප්‍රශ්න පත්‍රයකට (Common General Test එකටවත්) පෙනී නොසිට සම්පූර්ණයෙන්ම නොපැමිණ හිටියොත් ඒක අවස්ථාවක් විදියට ගණන් ගන්නේ නැහැ. හැබැයි එකම එක පේපර් එකක් හරි ලිව්වොත් ඒක සම්පූර්ණ අවස්ථාවක් වෙනවා. නිල නීති ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "இல்லை—நீங்கள் எந்தவொரு வினாத்தாளையும் (Common General Test உட்பட) எழுதாமல் முற்றிலும் வராமல் இருந்தால் அது ஒரு முயற்சியாகக் கணக்கிடப்படாது. ஆனால் ஒரு வினாத்தாள் மட்டும் எழுதினாலும் அது ஒரு முழு முயற்சியாகக் கணக்கிடப்படும்."
        }
      },
      {
        "q": {
          "en": "If I change my A/L stream on my 2nd Shy, do I get 3 fresh attempts?",
          "si": "මම 2nd Shy එකේදී විෂය ධාරාව මාරු කළොත්, මට අලුතෙන් අවස්ථා 3ක් ලැබෙනවද?",
          "ta": "2nd Shy-இல் எனது A/L பாடப் பிரிவை மாற்றினால் புதிதாக 3 முயற்சிகள் கிடைக்குமா?"
        },
        "a": {
          "en": "No. Under the UGC 3 attempts rule Sri Lanka, your 3-attempt limit applies to you as a candidate across ALL streams combined. Changing streams from Science to Commerce or Arts does NOT reset your attempt count.",
          "si": "නැහැ. උසස් පෙළ 3 වන වර UGC නීති අනුව ඔයා විෂය ධාරාව මාරු කළත් (උදා: Bio ඉඳන් Commerce වලට) අවස්ථා 3 අලුතෙන් පටන් ගන්නේ නැහැ. හැම විෂය ධාරාවකම ලියපු වාර එකට එකතු කරලයි අවස්ථා 3 ගණන් කරන්නේ.",
          "ta": "இல்லை. UGC 3 முயற்சிகள் விதி அனைத்துப் பிரிவுகளுக்கும் பொதுவானது. விஞ்ஞானத்திலிருந்து வர்த்தகம் அல்லது கலைப் பிரிவுக்கு மாறினாலும் உங்கள் முயற்சிகளின் எண்ணிக்கை புதிதாகத் தொடங்காது."
        }
      },
      {
        "q": {
          "en": "Can I sit ONLY the Common General Test on my 3rd Shy to unlock my 2nd Shy Z-Score?",
          "si": "මගේ 2nd Shy Z-Score එක හොඳයි, හැබැයි CGT 30% නැහැ—මට 3rd Shy එකේදී Common General Test එක විතරක් ලියන්න පුළුවන්ද?",
          "ta": "எனது 2nd Shy Z-Score நன்றாக உள்ளது, ஆனால் CGT 30% இல்லை—3rd Shy-இல் CGT மட்டும் எழுதலாமா?"
        },
        "a": {
          "en": "Yes—if you have an attempt remaining within your 3 permitted attempts, sitting ONLY the Common General Test as a private candidate to pass the 30% threshold is permitted under UGC rules (and counts as that attempt). Always confirm exact intake application procedures for combining results on ugc.ac.lk.",
          "si": "ඔව්—ඔයාට අවස්ථා 3 ඇතුළත තව අවස්ථාවක් ඉතුරු වෙලා තියෙනවා නම්, 3rd Shy එකේදී පෞද්ගලිකව Common General Test එක විතරක් ලියලා 30% සමත් වෙලා කලින් Z-Score එකෙන් අයදුම් කරන්න පුළුවන්. ප්‍රතිඵල එකතු කිරීමේ නිල ක්‍රමවේදය ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "ஆம்—அனுமதிக்கப்பட்ட 3 முயற்சிகளுக்குள் முயற்சி மீதமிருந்தால், 3rd Shy-இல் தனிப்பட்ட விண்ணப்பதாரராக Common General Test மட்டும் எழுதி 30% பெற்று முந்தைய Z-Score-ஐப் பயன்படுத்தலாம்—சரியான நடைமுறையை ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Follow Our 9-Step UGC Application Guide →",
        "si": "පියවර 9කින් UGC අයදුම් කරන සරල මාර්ගෝපදේශය බලන්න →",
        "ta": "9-படி UGC விண்ணப்ப வழிகாட்டியைப் பார்க்கவும் →"
      },
      "href": "/how-to"
    }
  },
  {
    "slug": "ugc-online-application-documents-checklist",
    "image": "/blog/ugc-checklist.jpg",
    "imageAlt": {
      "en": "Illustration of a Sri Lankan UGC online university application checklist with certified A/L and O/L certificates, NIC, birth certificate, school principal stamp, and laptop",
      "si": "ශ්‍රී ලංකා UGC මාර්ගගත අයදුම්පත් පිරික්සුම් ලැයිස්තුව, සහතික කළ A/L සහ O/L සහතික, හැඳුනුම්පත, උප්පැන්න සහතිකය සහ විදුහල්පති මුද්‍රාව දැක්වෙන රූපසටහන",
      "ta": "இலங்கை UGC இணையவழி விண்ணப்பச் சரிபார்ப்புப் பட்டியல், உறுதிப்படுத்தப்பட்ட A/L மற்றும் O/L சான்றிதழ்கள், NIC, பிறப்புச் சான்றிதழ் மற்றும் அதிபர் முத்திரையைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "UGC Rules",
    "keywords": [
      "UGC online application documents Sri Lanka",
      "how to certify UGC application",
      "UGC application checklist 2026",
      "UGC අයදුම්පතට අවශ්‍ය ලියකියවිලි",
      "UGC விண்ணப்ப ஆவணங்கள்"
    ],
    "title": {
      "en": "UGC Application Checklist 2026: Documents & Certification",
      "si": "UGC අයදුම්පතට අවශ්‍ය ලියකියවිලි 2026: සහතික කිරීම සහ වැරදි වළක්වා ගැනීම",
      "ta": "UGC விண்ணப்ப ஆவணங்கள் 2026: சான்றிதழ் & உறுதிப்படுத்தல் வழிகாட்டி"
    },
    "excerpt": {
      "en": "Use our UGC application checklist 2026 for UGC online application documents Sri Lanka. Learn how to certify UGC application & avoid costly mistakes.",
      "si": "UGC අයදුම්පතට අවශ්‍ය ලියකියවිලි ටික හරියටම ලෑස්ති කරගන්න. පාසල් සහ පෞද්ගලික අයදුම්පත් සහතික කරන හැටි සහ වළක්වා ගත යුතු වැරදි මෙතනින් බලන්න.",
      "ta": "UGC விண்ணப்ப ஆவணங்கள் 2026 சரிபார்ப்புப் பட்டியல்! பாடசாலை & தனிப்பட்ட விண்ணப்பங்களை உறுதிப்படுத்தும் முறை மற்றும் தவிர்க்க வேண்டிய தவறுகளை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Core UGC Online Application Documents Sri Lanka (Prepare Before You Start)",
          "si": "1. UGC අයදුම්පතට අවශ්‍ය ලියකියවිලි ටික මුලින්ම ලෑස්ති කරගන්න",
          "ta": "1. முதலில் தயாரிக்க வேண்டிய அடிப்படை UGC விண்ணப்ப ஆவணங்கள்"
        },
        "body": {
          "en": "Every year, students rush to fill out their UGC online application on ugc.ac.lk during the final week—only to get stuck looking for an old O/L index number, a missing school leaving certificate, or a clear scan of their Birth Certificate. Preparing your complete UGC application checklist 2026 before you even create your online account saves hours of stress and prevents typos.\n\nUnder the official Sri Lanka UGC Admissions Handbook (2025/2026), you will first submit your details and Uni-Code preferences online on ugc.ac.lk, and then upload or submit the signed, certified printed application along with your supporting documents strictly according to the instructions given for the current intake.",
          "si": "හැම අවුරුද්දකම ගොඩක් සිසුන් අන්තිම සතිය වෙනකම් ඉඳලා කලබලෙන් UGC ඔන්ලයින් අයදුම්පත පුරවන්න ගිහින්, පරණ O/L විභාග අංක, උප්පැන්න සහතික හෝ පාසල් අස්වීමේ සහතික හොය හොයා ලොකු කරදරයක වැටෙනවා. ඔන්ලයින් ගිණුම හදන්නත් කලින්ම UGC අයදුම්පතට අවශ්‍ය ලියකියවිලි ටික එක ෆයිල් එකකට දාලා ලෑස්ති කරගත්තොත් කිසිම වරදක් නැතුව වැඩේ ඉවර කරගන්න පුළුවන්.\n\nනිල UGC අත්පොත (2025/2026) අනුව, මුලින්ම ඔයා ugc.ac.lk වෙබ් අඩවියෙන් විස්තර සහ Uni-Code ලැයිස්තුව ඔන්ලයින් පුරවලා, ඊළඟට ඒක ප්‍රින්ට් අවුට් එකක් අරන් අදාළ නිලධාරියාගෙන් සහතික කරලා, මේ අවුරුද්දට දීලා තියෙන නිල උපදෙස් අනුව අනෙකුත් ලියකියවිලි එක්ක යොමු කරන්න ඕනෙ.",
          "ta": "ஒவ்வொரு ஆண்டும் பல மாணவர்கள் இறுதி வாரத்தில் அவசரமாக ugc.ac.lk இணையதளத்தில் விண்ணப்பிக்கச் சென்று, பழைய O/L சுட்டெண், பிறப்புச் சான்றிதழ் அல்லது பாடசாலை விலகல் சான்றிதழைத் தேடி சிரமப்படுகின்றனர். விண்ணப்பிக்கத் தொடங்கும் முன்பே அனைத்து UGC விண்ணப்ப ஆவணங்களையும் தயாராக வைத்திருப்பது பிழைகளைத் தவிர்க்க உதவும்.\n\nஅதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) படி, முதலில் உங்கள் விவரங்களையும் Uni-Code விருப்பங்களையும் ugc.ac.lk-இல் இணையவழியாகப் பூர்த்தி செய்து, பின்னர் அச்சிடப்பட்ட விண்ணப்பத்தை உரிய அதிகாரியிடம் உறுதிப்படுத்தி, நடப்பு ஆண்டிற்கான அறிவுறுத்தல்களின்படி ஆதார ஆவணங்களுடன் சமர்ப்பிக்க வேண்டும்."
        },
        "bullets": {
          "en": [
            "Identity & Personal Proof: National Identity Card (NIC) or valid Passport, plus your official Birth Certificate (original for scanning/photocopying).",
            "Exam Results: Your GCE A/L results sheet(s) (including any previous sitting if using an earlier 30% Common General Test pass) and ALL GCE O/L results sheets/certificates.",
            "Active Contact Details: A personal email address you can access easily and a working Sri Lankan mobile number for UGC SMS/OTP alerts."
          ],
          "si": [
            "හැඳුනුම්පත සහ උප්පැන්නය: ජාතික හැඳුනුම්පත (NIC) හෝ වලංගු විදේශ ගමන් බලපත්‍රය සහ නිල උප්පැන්න සහතිකය.",
            "විභාග ප්‍රතිඵල: A/L ප්‍රතිඵල ලේඛන (කලින් පාර Common General Test 30% ගත්තා නම් ඒ ප්‍රතිඵල ලේඛනයත්) සහ ඔයා ලියපු හැම O/L ප්‍රතිඵල සහතිකයක්ම.",
            "දුරකථන අංකය සහ Email: UGC SMS සහ OTP කේත ලබාගන්න පුළුවන්, දිගටම පාවිච්චි කරන ඔයාගේම දුරකථන අංකයක් සහ Email ලිපිනයක්."
          ],
          "ta": [
            "அடையாள ஆவணங்கள்: தேசிய அடையாள அட்டை (NIC) அல்லது செல்லுபடியாகும் கடவுச்சீட்டு மற்றும் அதிகாரப்பூர்வ பிறப்புச் சான்றிதழ்.",
            "பரீட்சைப் பெறுபேறுகள்: A/L பெறுபேற்றுத் தாள் (முந்தைய அமர்வில் Common General Test 30% பெற்றிருந்தால் அதுவும்) மற்றும் அனைத்து O/L சான்றிதழ்களும்.",
            "தொடர்பு விவரங்கள்: UGC SMS மற்றும் OTP குறியீடுகளைப் பெற எப்போதும் அணுகக்கூடிய மின்னஞ்சல் முகவரி மற்றும் கைபேசி எண்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. How to Certify UGC Application: School Candidates vs Private Candidates",
          "si": "2. UGC අයදුම්පත සහතික කරගන්නේ කොහොමද? (පාසල් සහ පෞද්ගලික අයදුම්කරුවන්)",
          "ta": "2. UGC விண்ணப்பத்தை உறுதிப்படுத்தும் முறை: பாடசாலை vs தனிப்பட்ட விண்ணப்பதாரர்கள்"
        },
        "body": {
          "en": "Knowing how to certify UGC application properly is one of the most critical parts of the entire process. Your printed UGC online application is NOT valid until it carries the required official signature and rubber stamp confirming your identity and eligible district.\n\nIf you are a school candidate (or a private candidate who attended school within the 3-year period before your A/L exam month), your school Principal (or authorized school head) certifies your application and school attendance dates. If you are a private candidate who did NOT attend any school during that entire 3-year window, your permanent residence must be verified by your Grama Niladhari and countersigned by the Divisional Secretary, and your application certified by an authorized officer as instructed on ugc.ac.lk.",
          "si": "ඔන්ලයින් පුරවලා ප්‍රින්ට් ගත්ත UGC අයදුම්පත නිකම්ම යවන්න බැහැ—ඔයාගේ අනන්‍යතාවය සහ දිස්ත්‍රික්කය තහවුරු කරන නිල අත්සන සහ රබර් මුද්‍රාව (Stamp) නැත්නම් අයදුම්පත වලංගු වෙන්නේ නැහැ.\n\nඔයා පාසල් අයදුම්කරුවෙක් නම් (හෝ A/L ලියපු මාසයට කලින් අවුරුදු 3 ඇතුළත පාසල් ගිය පෞද්ගලික අයදුම්කරුවෙක් නම්), ඔයාගේ පාසලේ විදුහල්පතිවරයාගෙන් අයදුම්පත සහ පාසල් පැමිණීමේ දින සහතික කරගන්න ඕනෙ. අවුරුදු 3ම කිසිම පාසලකට නොගිය පෞද්ගලික අයදුම්කරුවෙක් නම්, ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම්ගෙන් පදිංචිය තහවුරු කරගෙන, ugc.ac.lk උපදෙස් අනුව බලයලත් නිලධාරියෙකුගෙන් අයදුම්පත සහතික කරගන්න ඕනෙ.",
          "ta": "இணையவழியில் பூர்த்தி செய்து அச்சிடப்பட்ட UGC விண்ணப்பம், உங்கள் அடையாளம் மற்றும் மாவட்டத்தை உறுதிப்படுத்தும் உரிய அதிகாரியின் கையொப்பம் மற்றும் முத்திரை இல்லாமல் செல்லுபடியாகாது.\n\nநீங்கள் பாடசாலை மாணவராக (அல்லது A/L பரீட்சைக்கு முந்தைய 3 ஆண்டுகளில் பாடசாலையில் படித்த தனிப்பட்ட விண்ணப்பதாரராக) இருந்தால், உங்கள் பாடசாலை அதிபர் விண்ணப்பத்தையும் பாடசாலை வருகை திகதிகளையும் உறுதிப்படுத்த வேண்டும். அந்த முழு 3 ஆண்டுகளும் பாடசாலை செல்லாத தனிப்பட்ட விண்ணப்பதாரர்கள், கிராம உத்தியோகத்தர் மற்றும் பிரதேச செயலாளரின் வசிப்பிட உறுதிப்படுத்தலுடன் ugc.ac.lk-இல் குறிப்பிடப்பட்டுள்ள அங்கீகரிக்கப்பட்ட அதிகாரியிடம் உறுதிப்படுத்த வேண்டும்."
        },
        "bullets": {
          "en": [
            "School transfers in the last 3 years: Bring your School Leaving Certificate(s) from previous schools so the Principal can accurately certify your 3-year attendance history.",
            "Check every signature box: Make sure BOTH your own signature and the certifying officer's signature, official stamp, and date are clearly filled.",
            "Certifying copies: When attaching photocopies of certificates (O/L, Birth Certificate, Sports certificates), have them certified strictly as instructed in the UGC Handbook on ugc.ac.lk."
          ],
          "si": [
            "අවුරුදු 3 ඇතුළත පාසල් මාරු වුණා නම්: කලින් ගිය පාසලේ අස්වීමේ සහතිකය අරගෙන යන්න—එතකොට විදුහල්පතිතුමාට ඔයාගේ අවුරුදු 3 කාලය හරියටම සහතික කරන්න පුළුවන්.",
            "හැම අත්සනක්ම බලන්න: ඔයාගේ අත්සන වගේම සහතික කරන නිලධාරියාගේ අත්සන, නිල මුද්‍රාව සහ දිනය පැහැදිලිව තියෙනවද කියලා දෙපාරක් බලන්න.",
            "පිටපත් සහතික කිරීම: O/L, උප්පැන්න සහ ක්‍රීඩා සහතිකවල පිටපත් ugc.ac.lk අත්පොතේ සඳහන් උපදෙස් අනුවම සහතික කරගන්න."
          ],
          "ta": [
            "கடந்த 3 ஆண்டுகளில் பாடசாலை மாறியிருந்தால்: முந்தைய பாடசாலை விலகல் சான்றிதழைக் கொண்டு செல்லுங்கள்; அப்போதுதான் அதிபரால் 3 ஆண்டு காலத்தைச் சரியாக உறுதிப்படுத்த முடியும்.",
            "கையொப்பங்களைச் சரிபார்க்கவும்: உங்கள் கையொப்பம் மற்றும் உறுதிப்படுத்தும் அதிகாரியின் கையொப்பம், முத்திரை, திகதி அனைத்தும் தெளிவாக உள்ளதா எனப் பார்க்கவும்.",
            "பிரதிகளை உறுதிப்படுத்துதல்: O/L, பிறப்புச் சான்றிதழ் மற்றும் விளையாட்டுச் சான்றிதழ் பிரதிகளை ugc.ac.lk கையேட்டின் அறிவுறுத்தலின்படி உறுதிப்படுத்தவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Extra Documents Needed for Special Categories (Sports, Differently-Abled & Re-Scrutiny)",
          "si": "3. විශේෂ කාණ්ඩ සඳහා අවශ්‍ය අමතර ලියකියවිලි (Sports Quota, විශේෂ අවශ්‍යතා සහ 2nd Shy)",
          "ta": "3. சிறப்புப் பிரிவுகளுக்குத் தேவையான கூடுதல் ஆவணங்கள் (Sports, மாற்றுத்திறனாளிகள் & 2nd Shy)"
        },
        "body": {
          "en": "Depending on your personal situation, your UGC online application documents Sri Lanka folder may need a few extra attachments. Leaving out a required supporting document means the UGC will evaluate you only under the normal category—or reject your eligibility.\n\nIf you are applying under the Sports Quota, Differently-Abled category, or Armed Forces/Police special provision, check the exact certificate format and ministry endorsements required in the UGC Admissions Handbook (2025/2026) on ugc.ac.lk. Similarly, if you previously registered at SLIATE (HND), ITUM (NDT), or NAITA (NDES) and cancelled within 60 days under Section 1.7, keep your official written cancellation letter ready!",
          "si": "ඔයාගේ තත්ත්වය අනුව සාමාන්‍ය ලියකියවිලිවලට අමතරව තවත් විශේෂ සහතික කිහිපයක් අමුණන්න වෙන්න පුළුවන්. ඒ අමතර ලියවිල්ල මඟහැරුණොත් ඔයාට ඒ විශේෂ අවස්ථාව අහිමි වෙන්න පුළුවන්.\n\nඔයා Sports Quota (ක්‍රීඩා කෝටාව), විශේෂ අවශ්‍යතා ඇති සිසුන් (Differently-Abled) හෝ ත්‍රිවිධ හමුදා/පොලිස් විශේෂ කාණ්ඩ යටතේ අයදුම් කරනවා නම්, ඒ සඳහා අවශ්‍ය නිල සහතිකපත් සහ අමාත්‍යාංශ අනුමැතියන් ugc.ac.lk අත්පොතෙන් බලලා කලින්ම සූදානම් කරගන්න. ඒ වගේම ඔයා කලින් SLIATE, ITUM හෝ NAITA පාඨමාලාවක ලියාපදිංචි වෙලා UGC 1.7 වගන්තිය යටතේ දින 60 ඇතුළත අස්වුණා නම්, ඒ නිල අවලංගු කිරීමේ ලිපියත් (Cancellation Letter) අනිවාර්යයෙන්ම ළඟ තියාගන්න!",
          "ta": "உங்கள் தனிப்பட்ட சூழ்நிலைக்கு ஏற்ப சில கூடுதல் ஆவணங்களை இணைக்க வேண்டியிருக்கும். தேவையான ஆதார ஆவணத்தைத் தவறவிட்டால் சிறப்புப் பிரிவு வாய்ப்பு கிடைக்காமல் போகலாம்.\n\nநீங்கள் Sports Quota, மாற்றுத்திறனாளிப் பிரிவு அல்லது ஆயுதப்படை/காவல்துறை சிறப்புப் பிரிவின் கீழ் விண்ணப்பித்தால், அதற்குத் தேவையான சான்றிதழ் வடிவங்களை ugc.ac.lk கையேட்டில் சரிபார்க்கவும். அதேபோல முன்பு SLIATE, ITUM அல்லது NAITA-இல் பதிவு செய்து 60 நாட்களுக்குள் விலகியிருந்தால், அந்த அதிகாரப்பூர்வ இரத்து செய்தல் கடிதத்தையும் (Cancellation Letter) தயாராக வைத்திருக்கவும்!"
        },
        "bullets": {
          "en": [
            "Sports Quota applicants: Certified sports achievement certificates endorsed by the relevant sports authority/Ministry as specified in the UGC Handbook.",
            "SLIATE / ITUM / NAITA 60-day withdrawals: Official written registration cancellation letter confirming you withdrew within 60 days under Section 1.7.",
            "Separate Aptitude Test receipts: Remember that Aptitude Test applications go directly to each university—do NOT mail them to the UGC."
          ],
          "si": [
            "Sports Quota අයදුම්කරුවන්: UGC අත්පොතේ සඳහන් පරිදි අදාළ ක්‍රීඩා අධිකාරිය/අමාත්‍යාංශය මගින් තහවුරු කළ ක්‍රීඩා සහතිකපත්.",
            "SLIATE / ITUM / NAITA දින 60 ඉවත්වීම්: UGC 1.7 වගන්තිය යටතේ දින 60 ඇතුළත ලියාපදිංචිය අවලංගු කළ බවට ආයතනයෙන් දුන් නිල ලිපිය.",
            "Aptitude Test අයදුම්පත්: අභියෝග්‍යතා පරීක්ෂණ අයදුම්පත් යවන්න ඕනෙ කෙළින්ම ඒ ඒ විශ්වවිද්‍යාලවලට—ඒවා UGC එකට යවන්න එපා."
          ],
          "ta": [
            "Sports Quota விண்ணப்பதாரர்கள்: UGC கையேட்டில் குறிப்பிடப்பட்டுள்ளபடி உரிய விளையாட்டு அதிகாரசபை/அமைச்சால் உறுதிப்படுத்தப்பட்ட சான்றிதழ்கள்.",
            "SLIATE / ITUM / NAITA 60 நாள் விலகல்: பிரிவு 1.7-இன் கீழ் 60 நாட்களுக்குள் பதிவை இரத்து செய்ததற்கான அதிகாரப்பூர்வ கடிதம்.",
            "Aptitude Test விண்ணப்பங்கள்: உளச்சார்புப் பரீட்சை விண்ணப்பங்களை நேரடியாக அந்தந்தப் பல்கலைக்கழகங்களுக்கு அனுப்ப வேண்டும்—UGC-க்கு அல்ல."
          ]
        }
      },
      {
        "heading": {
          "en": "4. 5 Costly UGC Application Mistakes to Avoid Before Clicking Submit",
          "si": "4. Submit කරන්න කලින් වළක්වා ගත යුතු ලොකුම UGC අයදුම්පත් වැරදි 5",
          "ta": "4. சமர்ப்பிக்கும் முன் தவிர்க்க வேண்டிய 5 பெரிய UGC விண்ணப்பத் தவறுகள்"
        },
        "body": {
          "en": "Even with a great Z-Score, small clerical mistakes on your UGC online application can cost you your dream university seat. Because the UGC online portal locks your final submission after the closing date (or restricts edits), reviewing every single screen carefully before confirming is essential.\n\nAlways double-check the exact submission method (online document upload vs registered post), processing fee payment channels, and closing date directly on ugc.ac.lk for the current academic year—never rely on last year's screenshots or forwarded social media posts.",
          "si": "හොඳ Z-Score එකක් තිබිලත්, UGC අයදුම්පත පුරවන කොට වෙන පොඩි අතපසුවීම් නිසා සිහින කැම්පස් එක මඟහැරෙන අවස්ථා ඕනෙ තරම් තියෙනවා. අවසන් දිනයෙන් පස්සේ අයදුම්පත වෙනස් කරන්න බැරි නිසා, Submit කරන්න කලින් හැම පිටුවක්ම දෙපාරක් හොඳට පරීක්ෂා කරන්න.\n\nමේ අවුරුද්දේ ලියකියවිලි භාර දෙන ක්‍රමය (ඔන්ලයින් අප්ලෝඩ් ද නැත්නම් ලියාපදිංචි තැපෑලෙන් ද), ගාස්තු ගෙවන විදිය සහ අවසන් දිනය ගිය අවුරුද්දේ විස්තර වලින් බලන්නේ නැතුව කෙළින්ම ugc.ac.lk වෙතින්ම තහවුරු කරගන්න.",
          "ta": "சிறந்த Z-Score இருந்தாலும், UGC இணையவழி விண்ணப்பத்தில் செய்யும் சிறிய பிழைகள் உங்கள் கனவுப் பல்கலைக்கழக ஆசனத்தை இழக்கச் செய்யலாம். இறுதித் திகதிக்குப் பிறகு விண்ணப்பத்தை மாற்ற முடியாது என்பதால், சமர்ப்பிக்கும் முன் ஒவ்வொரு பக்கத்தையும் இருமுறை சரிபார்ப்பது அவசியம்.\n\nநடப்பு ஆண்டிற்கான ஆவண சமர்ப்பிப்பு முறை (இணையவழி பதிவேற்றம் அல்லது பதிவுத் தபால்), கட்டண விவரம் மற்றும் இறுதித் திகதியை எப்போதும் ugc.ac.lk இணையதளத்தில் நேரடியாக உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "1. Putting 'Safe' Uni-Codes above 'Stretch' courses (and 2. Listing too few Uni-Codes): Always order strictly from Stretch → Target → Safe and include every degree you'd attend.",
            "3. Leaving out an earlier 30% Common General Test or O/L sitting: Always enter previous index numbers so the system verifies your CGT 30% and O/L English/Maths passes.",
            "4. Blurry scans / missing signatures and 5. Waiting until the final 24 hours: Server traffic spikes on closing day—complete your UGC application checklist 2026 at least 5 days early."
          ],
          "si": [
            "1. Safe පාඨමාලා Stretch ඒවට උඩින් දැමීම සහ 2. Uni-Codes ගොඩක් අඩුවෙන් දැමීම: සැමවිටම Stretch → Target → Safe පිළිවෙළට ඔයා යන්න කැමති හැම උපාධියක්ම ඇතුළත් කරන්න.",
            "3. කලින් CGT 30% හෝ O/L විභාග අංක අමතක කිරීම: කලින් වාරයකදී පාස් වුණු CGT හෝ O/L English/Maths තියෙනවා නම් ඒ විභාග අංක අනිවාර්යයෙන්ම දාන්න.",
            "4. අපැහැදිලි පිටපත් / අත්සන් මඟහැරීම සහ 5. අවසන් දවස වෙනකම් ඉඳීම: අවසන් දවසේ වෙබ් අඩවිය කාර්යබහුල වෙන නිසා අඩුම ගානේ දවස් 5කට කලින්වත් අයදුම්පත ඉවර කරන්න."
          ],
          "ta": [
            "1. Safe பாடநெறிகளை Stretch-க்கு மேலே வைப்பது & 2. மிகக் குறைவான Uni-Codes சேர்ப்பது: எப்போதும் Stretch → Target → Safe வரிசையில் पर्याप्त Uni-Codes-ஐச் சேர்க்கவும்.",
            "3. முந்தைய CGT 30% அல்லது O/L சுட்டெண்களை மறப்பது: முந்தைய அமர்வுகளில் பெற்ற சித்திகளின் சுட்டெண்களைத் தவறாமல் உள்ளிடவும்.",
            "4. தெளிவற்ற பிரதிகள் / கையொப்பம் இல்லாமை & 5. இறுதி நாள் வரை காத்திருப்பது: இறுதி நாளில் இணையதளம் மெதுவாக இருக்கலாம்—குறைந்தது 5 நாட்களுக்கு முன்பே விண்ணப்பிக்கவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What are the main UGC online application documents Sri Lanka students need?",
          "si": "UGC අයදුම්පතට අවශ්‍ය ලියකියවිලි මොනවද?",
          "ta": "இலங்கையில் தேவைப்படும் முக்கிய UGC விண்ணப்ப ஆவணங்கள் எவை?"
        },
        "a": {
          "en": "You need your NIC (or Passport), Birth Certificate, GCE A/L results sheet(s) (including any previous sitting if claiming an earlier 30% Common General Test pass), all GCE O/L results sheets/certificates, School Leaving Certificate (if applicable), and any special category documents (like Sports Quota certificates or SLIATE 60-day cancellation letters). Verify the exact upload/postal list on ugc.ac.lk.",
          "si": "ජාතික හැඳුනුම්පත (NIC), උප්පැන්න සහතිකය, A/L ප්‍රතිඵල ලේඛන (කලින් පාර CGT 30% ගත්තා නම් ඒකත්), සියලුම O/L සහතික, පාසල් අස්වීමේ සහතිකය (අදාළ නම්) සහ විශේෂ කාණ්ඩ ලියකියවිලි (ක්‍රීඩා සහතික හෝ SLIATE දින 60 අවලංගු කිරීමේ ලිපිය වැනි) අවශ්‍ය වෙනවා. නිල ලැයිස්තුව ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "NIC (அல்லது கடவுச்சீட்டு), பிறப்புச் சான்றிதழ், A/L பெறுபேற்றுத் தாள் (முந்தைய CGT 30% உட்பட), அனைத்து O/L சான்றிதழ்கள், பாடசாலை விலகல் சான்றிதழ் (பொருந்தினால்) மற்றும் சிறப்புப் பிரிவு ஆவணங்கள் (விளையாட்டுச் சான்றிதழ் அல்லது SLIATE 60 நாள் இரத்துக் கடிதம்) அவசியம். அதிகாரப்பூர்வ பட்டியலை ugc.ac.lk-இல் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "How to certify UGC application if my school Principal is unavailable?",
          "si": "මගේ පාසලේ විදුහල්පතිවරයා නැති වෙලාවක UGC අයදුම්පත සහතික කරගන්නේ කොහොමද?",
          "ta": "எனது பாடசாலை அதிபர் இல்லாத நிலையில் UGC விண்ணப்பத்தை எவ்வாறு உறுதிப்படுத்துவது?"
        },
        "a": {
          "en": "If the Principal is on leave or unavailable, the Acting Principal or an officially authorized Deputy Principal (using the school's official stamp) can typically certify school applications—check the exact authorization clause printed on the UGC application form and on ugc.ac.lk.",
          "si": "විදුහල්පතිවරයා නිවාඩු නම් හෝ නොමැති නම්, වැඩබලන විදුහල්පතිවරයාට හෝ පාසලේ නිල මුද්‍රාව සහිත බලයලත් නියෝජ්‍ය විදුහල්පතිවරයෙකුට අයදුම්පත සහතික කරන්න පුළුවන්—හැබැයි UGC අයදුම්පතේ සහ ugc.ac.lk හි සඳහන් නිල උපදෙස් අනිවාර්යයෙන්ම බලන්න.",
          "ta": "அதிபர் விடுமுறையில் இருந்தால், பதில் அதிபர் அல்லது பாடசாலையின் அதிகாரப்பூர்வ முத்திரையுடன் அங்கீகரிக்கப்பட்ட பிரதி அதிபர் உறுதிப்படுத்த முடியும்—UGC விண்ணப்பப் படிவம் மற்றும் ugc.ac.lk-இல் உள்ள துல்லியமான விதியைச் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "Can I edit my Uni-Code order after submitting my UGC online application?",
          "si": "UGC ඔන්ලයින් අයදුම්පත Submit කළාට පස්සේ මට Uni-Code පිළිවෙළ ආයෙත් වෙනස් කරන්න පුළුවන්ද?",
          "ta": "UGC இணையவழி விண்ணப்பத்தைச் சமர்ப்பித்த பிறகு எனது Uni-Code ஒழுங்கை மாற்ற முடியுமா?"
        },
        "a": {
          "en": "The UGC usually provides a limited window before the closing date (or a specific short amendment period announced on ugc.ac.lk) to change your Uni-Code order of preference once—after that window closes, your Uni-Code list is permanently locked. Always verify your order carefully before submitting.",
          "si": "සාමාන්‍යයෙන් UGC එකෙන් අවසන් දිනයට පෙර හෝ පසුව ප්‍රකාශයට පත් කරන ඉතා කෙටි කාලයක් ඇතුළත එක් වතාවක් පමණක් මනාප පිළිවෙළ වෙනස් කරන්න අවස්ථාව දෙනවා. ඉන්පස්සේ කිසිම වෙනසක් කරන්න බැරි නිසා, මුලින්ම Submit කරද්දීම හරියටම පරීක්ෂා කරලා දාන්න.",
          "ta": "பொதுவாக UGC இறுதித் திகதிக்கு முன்னர் அல்லது அறிவிக்கப்படும் குறுகிய திருத்தக் காலத்திற்குள் ஒருமுறை மட்டும் விருப்ப ஒழுங்கை மாற்ற அனுமதிக்கும்; அதன் பிறகு நிரந்தரமாகப் பூட்டப்படும். எனவே சமர்ப்பிக்கும் முன்பே கவனமாகச் சரிபார்க்கவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Follow Our Complete 9-Step UGC Application Guide →",
        "si": "පියවර 9කින් UGC අයදුම් කරන සම්පූර්ණ මාර්ගෝපදේශය බලන්න →",
        "ta": "முழுமையான 9-படி UGC விண்ணப்ப வழிகாட்டியைப் பார்க்கவும் →"
      },
      "href": "/how-to"
    }
  },
  {
    "slug": "mahapola-and-bursary-scholarship-guide",
    "image": "/blog/mahapola-bursary.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lankan university financial aid showing a Mahapola scholarship passbook, graduation cap, student study desk, and UGC bursary application form",
      "si": "ශ්‍රී ලංකා විශ්වවිද්‍යාල ශිෂ්‍යාධාර, මහපොළ ශිෂ්‍යත්ව බැංකු පොතක්, උපාධි හිස්වැසුමක් සහ UGC ශිෂ්‍යාධාර අයදුම්පතක් නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கை பல்கலைக்கழக நிதியுதவி, மகாபொல புலமைப்பரிசில் வங்கிப் புத்தகம், பட்டமளிப்புத் தொப்பி மற்றும் UGC புலமைப்பரிசில் விண்ணப்பப் படிவத்தைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "Mahapola scholarship Sri Lanka",
      "UGC university bursary eligibility",
      "how to apply Mahapola",
      "මහපොළ ශිෂ්‍යත්වය සහ ශිෂ්‍යාධාර",
      "மகாபொல புலமைப்பரிசில் விண்ணப்பம்"
    ],
    "title": {
      "en": "Mahapola Scholarship Sri Lanka & UGC Bursary Eligibility Guide",
      "si": "මහපොළ ශිෂ්‍යත්වය සහ ශිෂ්‍යාධාර: කුසලතා, සාමාන්‍ය, ආදායම් සීමා සහ අයදුම් ක්‍රමය",
      "ta": "மகாபொல புலமைப்பரிசில் விண்ணப்பம் & UGC புலமைப்பரிசில் தகுதி வழிகாட்டி"
    },
    "excerpt": {
      "en": "Learn how to apply Mahapola scholarship Sri Lanka & check UGC university bursary eligibility. Compare Merit vs Ordinary grants, income limits & steps.",
      "si": "මහපොළ ශිෂ්‍යත්වය සහ ශිෂ්‍යාධාර සඳහා අයදුම් කරන හැටි දැනගන්න. කුසලතා සහ සාමාන්‍ය මහපොළ වෙනස, පවුලේ ආදායම් සීමා සහ අවශ්‍ය ලියකියවිලි මෙතනින් බලන්න.",
      "ta": "மகாபொல புலமைப்பரிசில் விண்ணப்பம் மற்றும் UGC புலமைப்பரிசில் தகுதியை அறிக. திறமை vs சாதாரண மகாபொல, வருமான வரம்புகள் & விண்ணப்பப் படிகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Mahapola Scholarship Sri Lanka vs UGC University Bursary: What's the Difference?",
          "si": "1. මහපොළ ශිෂ්‍යත්වය (Mahapola) සහ ශිෂ්‍යාධාරය (Bursary) අතර වෙනස මොකක්ද?",
          "ta": "1. மகாபொல புலமைப்பரிசில் (Mahapola) vs UGC புலமைப்பரிசில் (Bursary): வேறுபாடு என்ன?"
        },
        "body": {
          "en": "Entering a Sri Lankan State University is free of tuition fees, but boarding, food, textbooks, and transport still add up every month. To make sure no talented student drops out due to financial hardship, Sri Lanka offers two main monthly student grants: the Mahapola Higher Education Scholarship (administered by the Mahapola Higher Education Scholarship Trust Fund) and the UGC University Bursary (administered directly through the UGC and your university).\n\nBoth grants pay a monthly allowance directly into your university-linked bank account across the academic year (typically 10 installments per academic year). However, you can only receive ONE of them—not both at the same time. If you qualify for Mahapola scholarship Sri Lanka, you receive Mahapola; if you miss the Mahapola cutoff but still meet the family income criteria, you can apply for the UGC University Bursary.",
          "si": "ලංකාවේ රජයේ විශ්වවිද්‍යාලවල ඉගෙනීම සම්පූර්ණයෙන්ම නොමිලේ වුණත්, බෝඩිං ගාස්තු, කෑම බීම, පොත්පත් සහ ගමන් වියදම් වෙනුවෙන් මාසෙකට සෑහෙන මුදලක් යනවා. ආර්ථික අපහසුතා නිසා කිසිම දක්ෂ සිසුවෙක්ගේ කැම්පස් ගමන නතර නොවෙන්න රජයෙන් දෙන ප්‍රධාන මාසික ආධාර ක්‍රම දෙකක් තියෙනවා: ඒ තමයි මහපොළ ශිෂ්‍යත්වය සහ විශ්වවිද්‍යාල ශිෂ්‍යාධාරය (Bursary).\n\nමේ දෙකෙන්ම අධ්‍යයන වර්ෂය පුරාම (සාමාන්‍යයෙන් අවුරුද්දකට වාරික 10ක්) ඔයාගේ බැංකු ගිණුමට කෙළින්ම මාසික දීමනාවක් ලැබෙනවා. හැබැයි එක සිසුවෙක්ට ලැබෙන්නේ මේ දෙකෙන් එකක් විතරයි. ඔයාට මහපොළ ලැබුණොත් ඒක හිමි වෙනවා; මහපොළ කඩඉම මඟහැරුණත් පවුලේ ආදායම් සීමාව ඇතුළත ඉන්නවා නම් ඔයාට UGC ශිෂ්‍යාධාරය (Bursary) ලබාගන්න පුළුවන්.",
          "ta": "இலங்கையின் அரச பல்கலைக்கழகங்களில் கல்வி இலவசம் என்றாலும், தங்குமிடம், உணவு, புத்தகங்கள் மற்றும் போக்குவரத்து ஆகியவற்றுக்கு மாதாந்தம் செலவாகும். பொருளாதாரச் சிரமத்தால் எந்தவொரு மாணவரின் கல்வியும் தடைப்படாமல் இருக்க, மகாபொல புலமைப்பரிசில் (Mahapola Scholarship) மற்றும் UGC பல்கலைக்கழகப் புலமைப்பரிசில் (Bursary) ஆகிய இரண்டு முக்கிய மாதாந்த நிதியுதவித் திட்டங்கள் வழங்கப்படுகின்றன.\n\nஇரண்டுமே கல்வி ஆண்டில் (பொதுவாக 10 தவணைகள்) உங்கள் வங்கிக் கணக்கில் நேரடியாக மாதாந்தக் கொடுப்பனவைச் செலுத்தும். ஆனால் ஒரு மாணவர் இரண்டில் ஒன்றை மட்டுமே பெற முடியும்: மகாபொல கிடைத்தால் அதனைப் பெறுவீர்கள்; மகாபொல தவறி, குடும்ப வருமான வரம்பிற்குள் இருந்தால் UGC Bursary-க்கு விண்ணப்பிக்கலாம்."
        },
        "bullets": {
          "en": [
            "Mahapola Scholarship: Awarded based on A/L Z-Score district/merit ranking (Merit grants have no income cap; Ordinary grants require meeting the annual family income limit).",
            "UGC University Bursary: Needs-based monthly grant for students who did not receive Mahapola but meet the official family income and distance/need criteria.",
            "Check current monthly amounts: Because government budget revisions periodically update Mahapola and Bursary allowances, always verify current stipend rates on ugc.ac.lk and mahapola.lk."
          ],
          "si": [
            "මහපොළ ශිෂ්‍යත්වය: A/L Z-Score දිස්ත්‍රික්/කුසලතා පෙළගැස්ම අනුව ලැබේ (කුසලතා මහපොළට ආදායම් සීමාවක් නැත; සාමාන්‍ය මහපොළට පවුලේ ආදායම් සීමාව බලයි).",
            "UGC ශිෂ්‍යාධාරය (Bursary): මහපොළ නොලැබුණු, නමුත් පවුලේ ආදායම් සීමාව ඇතුළත සිටින සිසුන් සඳහා ලබා දෙන මාසික ආධාරයයි.",
            "නවතම දීමනා බලන්න: රජයේ අයවැය අනුව මාසික මුදල වරින් වර යාවත්කාලීන වෙන නිසා නවතම ගණන් ugc.ac.lk සහ mahapola.lk වෙතින් බලාගන්න."
          ],
          "ta": [
            "மகாபொல புலமைப்பரிசில்: A/L Z-Score அடிப்படையில் வழங்கப்படும் (திறமை மகாபொலவுக்கு வருமான வரம்பு இல்லை; சாதாரண மகாபொலவுக்கு குடும்ப வருமான வரம்பு உண்டு).",
            "UGC புலமைப்பரிசில் (Bursary): மகாபொல கிடைக்காத, ஆனால் அதிகாரப்பூர்வ குடும்ப வருமான வரம்பிற்குள் உள்ள மாணவர்களுக்கான மாதாந்த உதவித்தொகை.",
            "தற்போதைய கொடுப்பனவுகள்: அரச வரவு செலவுத் திட்டத்திற்கு ஏற்ப தொகைகள் மாறுபடலாம் என்பதால் எப்போதும் ugc.ac.lk மற்றும் mahapola.lk-இல் சரிபார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Merit Mahapola vs Ordinary Mahapola: Income Limits & Eligibility",
          "si": "2. කුසලතා මහපොළ (Merit) සහ සාමාන්‍ය මහපොළ (Ordinary): ආදායම් සීමා කොහොමද?",
          "ta": "2. திறமை மகாபொல (Merit) vs சாதாரண மகாபொல (Ordinary): வருமான வரம்புகள் & தகுதி"
        },
        "body": {
          "en": "The Mahapola scholarship Sri Lanka programme is split into two distinct categories: Merit Scholarships and Ordinary Scholarships. Merit Scholarships are awarded to the top-performing A/L Z-Score achievers across each stream nationwide—and crucially, Merit Mahapola has NO parental income ceiling, meaning top rankers receive it regardless of their family's earnings.\n\nOrdinary Mahapola Scholarships make up the vast majority of awards and are distributed across districts based on Z-Score ranking among eligible applicants whose annual parental/family income falls below the official ceiling set by the UGC and Mahapola Trust Fund. Note that income ceilings are periodically revised (and adjustments may apply for siblings still in school or university), so always check the exact current ceiling in the official UGC Admissions Handbook (2025/2026) on ugc.ac.lk.",
          "si": "මහපොළ ශිෂ්‍යත්වය ප්‍රධාන කොටස් දෙකකට බෙදෙනවා: කුසලතා මහපොළ (Merit) සහ සාමාන්‍ය මහපොළ (Ordinary). කුසලතා මහපොළ හිමිවෙන්නේ ඒ ඒ විෂය ධාරාවෙන් මුළු ලංකාවෙන්ම ඉහළම Z-Score අගයන් ලබාගත් සිසුන්ටයි. විශේෂම දේ තමයි කුසලතා මහපොළ සඳහා දෙමාපියන්ගේ ආදායම් සීමාවක් බලන්නේ නැහැ!\n\nබහුතරයක් සිසුන්ට හිමිවෙන සාමාන්‍ය මහපොළ ශිෂ්‍යත්වය ලැබෙන්නේ, රජයෙන් නියම කරලා තියෙන වාර්ෂික පවුලේ ආදායම් සීමාවට වඩා අඩු ආදායමක් ඇති සිසුන් අතරින් දිස්ත්‍රික් Z-Score පිළිවෙළ අනුවයි. පවුලේ තවත් ඉගෙන ගන්න සහෝදර සහෝදරියන් ඉන්නවා නම් ආදායම් සීමාව ගණනය කරද්දී විශේෂ සහන ලැබෙනවා. මේ වසරේ නිවැරදි වාර්ෂික ආදායම් සීමාව ugc.ac.lk අත්පොතෙන් හරියටම තහවුරු කරගන්න.",
          "ta": "மகாபொல புலமைப்பரிசில் திட்டம் இரண்டு பிரிவுகளாக உள்ளது: திறமைப் புலமைப்பரிசில் (Merit) மற்றும் சாதாரண புலமைப்பரிசில் (Ordinary). ஒவ்வொரு பாடப் பிரிவிலும் நாடளாவிய ரீதியில் அதிக Z-Score பெற்ற முன்னணி மாணவர்களுக்கு திறமை மகாபொல வழங்கப்படும்—இதற்கு பெற்றோரின் வருமான வரம்பு எதுவும் கிடையாது!\n\nபெரும்பாலான மாணவர்களுக்கு வழங்கப்படும் சாதாரண மகாபொல புலமைப்பரிசில், UGC மற்றும் மகாபொல நம்பிக்கை நிதியம் நிர்ணயிக்கும் வருடாந்த குடும்ப வருமான வரம்பிற்குக் கீழ் உள்ள மாணவர்களிடையே மாவட்ட Z-Score தரவரிசையின் அடிப்படையில் வழங்கப்படும். குடும்பத்தில் கல்வி கற்கும் சகோதரர்கள் இருந்தால் சலுகைகள் பொருந்தும்—நடப்பு ஆண்டின் சரியான வருமான வரம்பை ugc.ac.lk கையேட்டில் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Merit Mahapola: Purely based on top national Z-Score ranking—no parental income test required.",
            "Ordinary Mahapola: Requires both qualifying Z-Score rank in your district AND verified family income below the official annual threshold.",
            "Maintain attendance & academic progress: Once awarded, you must sign monthly attendance sheets and maintain satisfactory academic standing at your university to keep receiving payments."
          ],
          "si": [
            "කුසලතා මහපොළ (Merit): දෙමාපියන්ගේ ආදායම බලන්නේ නැත—ඉහළම ජාතික Z-Score කුසලතාව මත පමණක් හිමි වේ.",
            "සාමාන්‍ය මහපොළ (Ordinary): දිස්ත්‍රික් Z-Score පෙළගැස්ම සහ සහතික කළ පවුලේ වාර්ෂික ආදායම නිල සීමාවට අඩු වීම අනිවාර්යයි.",
            "පැමිණීම අනිවාර්යයි: ශිෂ්‍යත්වය ලැබුණට පස්සෙත් හැම මාසෙම කැම්පස් එකේ අදාළ පැමිණීමේ ලේඛනවල අත්සන් කිරීම සහ විභාග ප්‍රගතිය පවත්වා ගැනීම අවශ්‍යයි."
          ],
          "ta": [
            "திறமை மகாபொல (Merit): தேசிய Z-Score தரவரிசையின் அடிப்படையில் மட்டுமே—பெற்றோர் வருமான வரம்பு இல்லை.",
            "சாதாரண மகாபொல (Ordinary): மாவட்ட Z-Score தரவரிசை மற்றும் உறுதிப்படுத்தப்பட்ட குடும்ப வருமானம் அதிகாரப்பூர்வ வரம்பிற்குள் இருப்பது கட்டாயம்.",
            "வருகைப் பதிவு அவசியம்: புலமைப்பரிசில் கிடைத்த பிறகு, மாதாந்தக் கொடுப்பனவு தொடர பல்கலைக்கழக வருகை மற்றும் கல்வி முன்னேற்றத்தைப் பேண வேண்டும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. How to Apply Mahapola & UGC Bursary (Step-by-Step)",
          "si": "3. මහපොළ ශිෂ්‍යත්වය සහ ශිෂ්‍යාධාර සඳහා අයදුම් කරන්නේ කොහොමද?",
          "ta": "3. மகாபொல & UGC புலமைப்பரிசிலுக்கு விண்ணப்பிப்பது எப்படி? (படிப்படியாக)"
        },
        "body": {
          "en": "Students often ask how to apply Mahapola separately after getting selected to a university. Here is the key fact: you do NOT fill out a separate early Mahapola form before selection! You apply for Mahapola right inside your main UGC online university admission application on ugc.ac.lk by completing the Mahapola / Parental Income section accurately before the main UGC closing date.\n\nIf you are NOT selected for Mahapola once you enroll at your State University, you then apply for the UGC University Bursary directly through your university's Student Welfare Division during university registration. Both processes require certified proof of your parents' or guardian's income—missing this step or submitting an uncertified income form is the #1 reason eligible students lose out.",
          "si": "ගොඩක් සිසුන් අහන ප්‍රශ්නයක් තමයි 'මහපොළට වෙනම අයදුම්පතක් දාන්න ඕනෙද?' කියන එක. හොඳට මතක තියාගන්න: මහපොළ ශිෂ්‍යත්වයට අයදුම් කරන්නේ ඔයා ugc.ac.lk හරහා පුරවන ප්‍රධාන UGC ඔන්ලයින් අයදුම්පත ඇතුළෙමයි! ඒකෙ තියෙන මහපොළ සහ දෙමාපිය ආදායම් කොටස හරියටම පුරවලා අවසන් දිනයට කලින් යොමු කරන්න ඕනෙ.\n\nඔයාට මහපොළ නොලැබුණොත් කලබල වෙන්න එපා—විශ්වවිද්‍යාලයට ලියාපදිංචි වුණු ගමන්ම කැම්පස් එකේ ශිෂ්‍ය සුබසාධක අංශය (Student Welfare Division) හරහා UGC ශිෂ්‍යාධාරය (Bursary) සඳහා අයදුම් කරන්න පුළුවන්. හැබැයි මේ දෙකටම දෙමාපියන්ගේ නිවැරදි ආදායම් සහතික අනිවාර්යයි.",
          "ta": "'மகாபொலவுக்குத் தனியாக விண்ணப்பிக்க வேண்டுமா?' என்று பல மாணவர்கள் கேட்கிறார்கள். முக்கியமான விஷயம்: நீங்கள் ugc.ac.lk-இல் பூர்த்தி செய்யும் முதன்மை UGC இணையவழி விண்ணப்பத்திற்கு உள்ளேயே மகாபொல மற்றும் பெற்றோர் வருமானப் பகுதியைத் துல்லியமாகப் பூர்த்தி செய்து விண்ணப்பிக்க வேண்டும்!\n\nபல்கலைக்கழகத்தில் சேர்ந்த பிறகு உங்களுக்கு மகாபொல கிடைக்கவில்லை என்றால், பல்கலைக்கழகப் பதிவின்போது உங்கள் பல்கலைக்கழகத்தின் மாணவர் நலன்புரிப் பிரிவு (Student Welfare Division) மூலம் UGC புலமைப்பரிசிலுக்கு (Bursary) விண்ணப்பிக்கலாம். இரண்டிற்கும் பெற்றோரின் உறுதிப்படுத்தப்பட்ட வருமானச் சான்றிதழ்கள் கட்டாயம்."
        },
        "bullets": {
          "en": [
            "Step 1 (Mahapola): Complete the Mahapola & family income section accurately inside your main UGC online application on ugc.ac.lk.",
            "Step 2 (Income Proof): Government/private-sector parents attach official salary slips/employer income certificates; self-employed/agricultural parents obtain certified income verification via the Grama Niladhari and Divisional Secretary.",
            "Step 3 (Bursary & Bank Account): If not selected for Mahapola, submit the Bursary application to your university's Student Welfare Division after registration, and open the designated state bank account (e.g., BOC / People's Bank) as instructed."
          ],
          "si": [
            "පියවර 1 (මහපොළ): ugc.ac.lk හි ප්‍රධාන UGC ඔන්ලයින් අයදුම්පත පුරවන කොටම මහපොළ සහ පවුලේ ආදායම් කොටස නිවැරදිව සම්පූර්ණ කරන්න.",
            "පියවර 2 (ආදායම් සහතික): රැකියාවක් කරන දෙමාපියන් වැටුප් වාර්තා/සේවායෝජක සහතිකද, ස්වයං රැකියා හෝ ගොවිතැන් කරන දෙමාපියන් ග්‍රාම නිලධාරී සහ ප්‍රාදේශීය ලේකම් සහතික කළ ආදායම් වාර්තාද ඉදිරිපත් කරන්න.",
            "පියවර 3 (Bursary සහ බැංකු ගිණුම): මහපොළ නොලැබුණොත් කැම්පස් ලියාපදිංචියෙන් පසු ශිෂ්‍ය සුබසාධක අංශයට Bursary අයදුම්පත භාර දී, කැම්පස් එකෙන් දන්වන රාජ්‍ය බැංකු ගිණුම (BOC / People's Bank) විවෘත කරන්න."
          ],
          "ta": [
            "படி 1 (மகாபொல): ugc.ac.lk-இல் உள்ள முதன்மை UGC விண்ணப்பத்திலேயே மகாபொல & குடும்ப வருமானப் பகுதியைச் சரியாகப் பூர்த்தி செய்யவும்.",
            "படி 2 (வருமான ஆதாரம்): வேலை செய்யும் பெற்றோர்கள் சம்பளச் சான்றிதழையும், சுயதொழில்/விவசாயம் செய்யும் பெற்றோர்கள் கிராம உத்தியோகத்தர் & பிரதேச செயலாளர் வருமானச் சான்றிதழையும் இணைக்க வேண்டும்.",
            "படி 3 (Bursary & வங்கிக் கணக்கு): மகாபொல கிடைக்காவிட்டால் பல்கலைக்கழக மாணவர் நலன்புரிப் பிரிவில் Bursary விண்ணப்பித்து, அறிவிக்கப்படும் அரச வங்கிக் கணக்கைத் (BOC / People's Bank) திறக்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Common Mistakes That Delay or Disqualify Your Grant",
          "si": "4. මහපොළ සහ ශිෂ්‍යාධාර ප්‍රමාද වීමට හෝ අහිමි වීමට බලපාන ප්‍රධාන වැරදි",
          "ta": "4. உங்கள் புலமைப்பரிசிலைத் தாமதப்படுத்தும் அல்லது ரத்து செய்யும் பொதுவான தவறுகள்"
        },
        "body": {
          "en": "Every academic year, hundreds of genuinely deserving students face months of delay—or miss out completely—simply because of small paperwork errors on their Mahapola or Bursary forms. Under-reporting or exaggerating parental income, forgetting the Divisional Secretary's countersignature on Grama Niladhari income letters, or missing the university Student Welfare Division deadline are the most frequent pitfalls.\n\nAlso remember: if you are NOT selected for Mahapola in the first list, keep an eye on your university noticeboards and mahapola.lk—secondary Mahapola lists and appeal windows are sometimes announced, and your university may also offer additional alumni/faculty welfare scholarships.",
          "si": "හැම අවුරුද්දකම සැබවින්ම මේ ආධාර ලැබෙන්න ඕනෙ සිසුන් සිය ගණනකට මාස ගණනක් ප්‍රමාද වෙන්නේ හෝ ශිෂ්‍යත්වය අහිමි වෙන්නේ පෝරම පුරවන කොට වෙන පොඩි වැරදි නිසයි. දෙමාපියන්ගේ ආදායම වැරදියට සඳහන් කිරීම, ග්‍රාම නිලධාරී ආදායම් සහතිකයට ප්‍රාදේශීය ලේකම්ගේ අනු අත්සන නොගැනීම, නැත්නම් කැම්පස් එකේ Bursary අවසන් දිනය මඟහැරීම ප්‍රධානම වැරදි වෙනවා.\n\nඒ වගේම පළවෙනි ලැයිස්තුවෙන් මහපොළ නොලැබුණත් කැම්පස් දැන්වීම් පුවරු සහ mahapola.lk ගැන අවධානයෙන් ඉන්න—සමහර විට දෙවෙනි ලැයිස්තු සහ අභියාචනා අවස්ථා එනවා වගේම, කැම්පස් එක ඇතුළෙත් ආදි ශිෂ්‍ය ශිෂ්‍යත්ව වැඩසටහන් තියෙනවා.",
          "ta": "ஒவ்வொரு ஆண்டும் தகுதியுள்ள பல மாணவர்கள் சிறிய ஆவணப் பிழைகளால் மாதக்கணக்கில் தாமதத்தைச் சந்திக்கின்றனர் அல்லது உதவித்தொகையை இழக்கின்றனர். பெற்றோர் வருமானத்தைத் தவறாகக் குறிப்பிடுவது, கிராம உத்தியோகத்தர் சான்றிதழில் பிரதேச செயலாளரின் மேலொப்பத்தைப் பெறத் தவறுவது அல்லது பல்கலைக்கழக Bursary இறுதித் திகதியைத் தவறவிடுவது பொதுவான தவறுகளாகும்.\n\nமுதல் பட்டியலில் மகாபொல கிடைக்காவிட்டாலும், பல்கலைக்கழக அறிவிப்புப் பலகைகளையும் mahapola.lk-ஐயும் தொடர்ந்து கண்காணிக்கவும்—இரண்டாம் பட்டியல்கள், மேன்முறையீட்டு வாய்ப்புகள் மற்றும் பல்கலைக்கழக நலன்புரி புலமைப்பரிசில்களும் வழங்கப்படலாம்."
        },
        "bullets": {
          "en": [
            "Be 100% honest with income documents: False income declarations can result in immediate cancellation and disciplinary action.",
            "Get EVERY required signature: Ensure Grama Niladhari income letters are countersigned by the Divisional Secretary where required.",
            "Submit Bursary forms on time: University Student Welfare Divisions enforce strict closing dates right after freshmen registration—check your campus orientation pack."
          ],
          "si": [
            "නිවැරදි ආදායම් තොරතුරු දෙන්න: බොරු ආදායම් වාර්තා ඉදිරිපත් කිරීමෙන් ශිෂ්‍යත්වය සම්පූර්ණයෙන්ම අවලංගු විය හැකිය.",
            "හැම අත්සනක්ම සම්පූර්ණ කරන්න: ග්‍රාම නිලධාරී ආදායම් සහතිකවලට අනිවාර්යයෙන්ම ප්‍රාදේශීය ලේකම්ගේ අනු අත්සන ලබාගන්න.",
            "Bursary අවසන් දිනය මඟහැරගන්න එපා: කැම්පස් ලියාපදිංචියෙන් පසු ශිෂ්‍ය සුබසාධක අංශය දෙන අවසන් දිනට කලින්ම අයදුම්පත භාර දෙන්න."
          ],
          "ta": [
            "உண்மையான வருமானத் தகவல்களை வழங்கவும்: தவறான வருமான ஆவணங்கள் சமர்ப்பித்தால் புலமைப்பரிசில் உடனடியாக இரத்து செய்யப்படும்.",
            "அனைத்துக் கையொப்பங்களையும் பெறுங்கள்: கிராம உத்தியோகத்தர் வருமானச் சான்றிதழ்களில் பிரதேச செயலாளரின் மேலொப்பம் இருப்பதை உறுதிப்படுத்தவும்.",
            "Bursary விண்ணப்பத்தை நேரத்திற்குச் சமர்ப்பிக்கவும்: பல்கலைக்கழகப் பதிவுக்குப் பின் மாணவர் நலன்புரிப் பிரிவு அறிவிக்கும் இறுதித் திகதியைத் தவறவிடாதீர்கள்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How to apply Mahapola scholarship Sri Lanka when filling out the UGC form?",
          "si": "මහපොළ ශිෂ්‍යත්වය සහ ශිෂ්‍යාධාර සඳහා අයදුම් කරන්නේ වෙනම පෝරමයකින්ද?",
          "ta": "மகாபொல புலமைப்பரிசில் விண்ணப்பம் தனியாகச் சமர்ப்பிக்கப்பட வேண்டுமா?"
        },
        "a": {
          "en": "You apply for the Mahapola scholarship Sri Lanka directly inside your main UGC online university admission application on ugc.ac.lk by filling in the parental income section before the UGC closing date. You only submit a separate Bursary application to your university's Student Welfare Division later if you do not receive Mahapola.",
          "si": "නැහැ—මහපොළ ශිෂ්‍යත්වයට අයදුම් කරන්නේ ugc.ac.lk හි ප්‍රධාන UGC ඔන්ලයින් අයදුම්පත ඇතුළෙමයි. ඒකෙ දෙමාපිය ආදායම් කොටස හරියටම පුරවන්න ඕනෙ. ඔයාට මහපොළ නොලැබුණොත් විතරයි කැම්පස් ගියාට පස්සේ ශිෂ්‍ය සුබසාධක අංශයට වෙනම Bursary අයදුම්පතක් දාන්න ඕනෙ.",
          "ta": "இல்லை—மகாபொல புலமைப்பரிசிலுக்கு ugc.ac.lk-இல் உள்ள முதன்மை UGC இணையவழி விண்ணப்பத்திற்கு உள்ளேயே பெற்றோர் வருமானப் பகுதியைப் பூர்த்தி செய்து விண்ணப்பிக்க வேண்டும். மகாபொல கிடைக்காவிட்டால் மட்டுமே பின்னர் பல்கலைக்கழக மாணவர் நலன்புரிப் பிரிவில் Bursary-க்கு விண்ணப்பிக்க வேண்டும்."
        }
      },
      {
        "q": {
          "en": "Can I receive both Mahapola and the UGC University Bursary at the same time?",
          "si": "මට මහපොළ ශිෂ්‍යත්වයයි UGC ශිෂ්‍යාධාරයයි (Bursary) දෙකම එකවර ගන්න පුළුවන්ද?",
          "ta": "மகாபொல மற்றும் UGC Bursary இரண்டையும் ஒரே நேரத்தில் பெற முடியுமா?"
        },
        "a": {
          "en": "No. A State University student can only hold either Mahapola or the UGC University Bursary—not both. If you are later upgraded to Mahapola after receiving Bursary, your Bursary stops and Mahapola takes over.",
          "si": "බැහැ. රජයේ විශ්වවිද්‍යාල සිසුවෙක්ට ලබාගන්න පුළුවන් මහපොළ හෝ UGC ශිෂ්‍යාධාරය කියන දෙකෙන් එකක් විතරයි. Bursary ගනිමින් ඉන්න අතරේ පසුව මහපොළ ලැබුණොත්, Bursary එක නතර වෙලා මහපොළ හිමි වෙනවා.",
          "ta": "முடியாது. அரச பல்கலைக்கழக மாணவர் ஒருவர் மகாபொல அல்லது UGC Bursary ஆகிய இரண்டில் ஒன்றை மட்டுமே பெற முடியும். Bursary பெற்றுக்கொண்டிருக்கும்போது பின்னர் மகாபொல கிடைத்தால், Bursary நிறுத்தப்பட்டு மகாபொல வழங்கப்படும்."
        }
      },
      {
        "q": {
          "en": "What determines UGC university bursary eligibility?",
          "si": "UGC ශිෂ්‍යාධාරය (Bursary) ලබාගන්න තියෙන්න ඕනෙ සුදුසුකම් මොනවද?",
          "ta": "UGC புலமைப்பரிசில் (Bursary) தகுதியைத் தீர்மானிக்கும் காரணிகள் எவை?"
        },
        "a": {
          "en": "UGC university bursary eligibility is based on verified annual family/parental income (falling below the current UGC threshold, adjusted for school/university-going siblings), distance from home to the university, and not being a Mahapola recipient. Always confirm the latest income threshold and required forms with your university's Student Welfare Division and ugc.ac.lk.",
          "si": "පවුලේ වාර්ෂික ආදායම නිල UGC සීමාවට අඩු වීම (ඉගෙන ගන්න සහෝදර සහෝදරියන් ගණනත් සැලකිල්ලට ගැනේ), ගෙදර ඉඳන් කැම්පස් එකට ඇති දුර සහ මහපොළ නොලැබෙන සිසුවෙක් වීම මත ශිෂ්‍යාධාර සුදුසුකම් තීරණය වේ. නවතම ආදායම් සීමා ugc.ac.lk සහ ඔයාගේ කැම්පස් එකේ ශිෂ්‍ය සුබසාධක අංශයෙන් තහවුරු කරගන්න.",
          "ta": "உறுதிப்படுத்தப்பட்ட வருடாந்த குடும்ப வருமானம் (நடப்பு UGC வரம்பிற்குள் இருப்பது, கல்வி கற்கும் சகோதரர்களின் எண்ணிக்கையும் கருத்தில் கொள்ளப்படும்), வீட்டிலிருந்து பல்கலைக்கழகத்திற்கான தூரம் மற்றும் மகாபொல பெறாதவராக இருப்பது ஆகியவை Bursary தகுதியைத் தீர்மானிக்கும்—சமீபத்திய வரம்புகளை ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Explore All Sri Lankan State Universities →",
        "si": "ශ්‍රී ලංකාවේ සියලුම රජයේ විශ්වවිද්‍යාල විස්තර බලන්න →",
        "ta": "இலங்கையின் அனைத்து அரச பல்கலைக்கழகங்களையும் பார்க்கவும் →"
      },
      "href": "/universities"
    }
  },
  {
    "slug": "open-university-ousl-degrees-guide",
    "image": "/blog/ousl-degrees.jpg",
    "imageAlt": {
      "en": "Illustration of the Open University of Sri Lanka (OUSL) flexible learning model showing a working student with a laptop, Engineering gears, Law scales, and islandwide regional study centres",
      "si": "ශ්‍රී ලංකා විවෘත විශ්වවිද්‍යාලයේ (OUSL) නම්‍යශීලී අධ්‍යාපන ක්‍රමය, රැකියාවක් කරමින් ඉගෙන ගන්නා සිසුවෙක්, ඉංජිනේරු, නීති සහ දිවයින පුරා ප්‍රාදේශීය මධ්‍යස්ථාන නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கை திறந்த பல்கலைக்கழகத்தின் (OUSL) நெகிழ்வான கற்றல் முறை, வேலை செய்தவாறே படிக்கும் மாணவர், பொறியியல், சட்டம் மற்றும் நாடளாவிய பிராந்திய நிலையங்களைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "Open University of Sri Lanka degrees",
      "OUSL Engineering LLB Nursing",
      "study while working Sri Lanka",
      "විවෘත විශ්වවිද්‍යාල උපාධි OUSL",
      "இலங்கை திறந்த பல்கலைக்கழகம் OUSL"
    ],
    "title": {
      "en": "Open University of Sri Lanka Degrees: OUSL Engineering & LLB",
      "si": "විවෘත විශ්වවිද්‍යාල උපාධි (OUSL): Z-Score නැතුව රජයේ උපාධියක් ගන්න විදිය",
      "ta": "இலங்கை திறந்த பல்கலைக்கழகம் OUSL: Z-Score இன்றி அரச பட்டம் பெறுவது எப்படி?"
    },
    "excerpt": {
      "en": "Explore Open University of Sri Lanka degrees with no Z-Score needed. Learn OUSL Engineering LLB Nursing rules & how to study while working Sri Lanka.",
      "si": "විවෘත විශ්වවිද්‍යාල උපාධි (OUSL) ගැන සම්පූර්ණ විස්තර මෙතනින් බලන්න. Z-Score නැතුව OUSL ඉංජිනේරු, LLB, Nursing සහ රැකියාවක් කරන ගමන් ඉගෙනගන්න හැටි දැනගන්න.",
      "ta": "இலங்கை திறந்த பல்கலைக்கழகம் OUSL பட்டங்களை அறிக. அதிக Z-Score இன்றி OUSL Engineering, LLB, Nursing மற்றும் வேலை செய்தவாறே படிக்கும் வழிகளைப் பார்க்கவும்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Why Open University of Sri Lanka Degrees Hold Full State Recognition",
          "si": "1. විවෘත විශ්වවිද්‍යාල උපාධි (OUSL) වලට අනිත් රජයේ කැම්පස් වගේම පිළිගැනීමක් තියෙනවද?",
          "ta": "1. இலங்கை திறந்த பல்கலைக்கழகம் (OUSL) பட்டங்களுக்கு முழு அரச அங்கீகாரம் உள்ளதா?"
        },
        "body": {
          "en": "A common misconception among students and parents is that the Open University of Sri Lanka (OUSL) is a 'private' or 'second-tier' institute. In reality, OUSL is a fully fledged Sri Lankan State University established under the Universities Act No. 16 of 1978—giving Open University of Sri Lanka degrees the exact same legal, UGC, and public-sector recognition as degrees from Colombo, Peradeniya, or Moratuwa.\n\nWhat makes OUSL special is its Open and Distance Learning (ODL) model. You do NOT need a high Z-Score or district quota rank to enter, and you don't even apply through the UGC Uni-Code portal. Instead, you apply directly via ou.ac.lk—making it Sri Lanka's #1 affordable state university option to study while working Sri Lanka.",
          "si": "ගොඩක් සිසුන් සහ දෙමාපියන් අතර තියෙන වැරදි මතයක් තමයි විවෘත විශ්වවිද්‍යාලය (OUSL) කියන්නේ පෞද්ගලික හෝ පිළිගැනීම අඩු ආයතනයක් කියන එක. ඇත්තටම එහෙම නැහැ! OUSL කියන්නේ 1978 විශ්වවිද්‍යාල පනත යටතේ පිහිටුවපු පූර්ණ රජයේ විශ්වවිද්‍යාලයක්. ඒ නිසා විවෘත විශ්වවිද්‍යාල උපාධි OUSL වලටත් කොළඹ, පේරාදෙණිය, මොරටුව උපාධිවලට තියෙන UGC සහ රජයේ පූර්ණ පිළිගැනීමම හිමි වෙනවා.\n\nOUSL එකේ තියෙන ලොකුම විශේෂත්වය තමයි මේකට ඇතුළත් වෙන්න ඉහළ Z-Score එකක්වත්, UGC Uni-Code පෝරමයවත් අවශ්‍ය නැහැ. ඔයාට කෙළින්ම ou.ac.lk හරහා අයදුම් කරන්න පුළුවන්. විවෘත හා දුරස්ථ අධ්‍යාපන ක්‍රමය නිසා රැකියාවක් කරන ගමන්ම අඩු වියදමකින් රජයේ උපාධියක් ගන්න ලංකාවේ තියෙන හොඳම තැන තමයි OUSL.",
          "ta": "இலங்கை திறந்த பல்கலைக்கழகம் (OUSL) ஒரு தனியார் அல்லது குறைந்த மதிப்புடைய நிறுவனம் என்ற தவறான எண்ணம் பலரிடம் உள்ளது. உண்மையில், OUSL என்பது 1978 பல்கலைக்கழகச் சட்டத்தின் கீழ் நிறுவப்பட்ட முழுமையான அரச பல்கலைக்கழகமாகும்—கொழும்பு, பேராதனை அல்லது மொரட்டுவைப் பட்டங்களுக்கு உள்ள அதே UGC மற்றும் அரச அங்கீகாரம் OUSL பட்டங்களுக்கும் உண்டு.\n\nஇதன் தனிச்சிறப்பு திறந்த மற்றும் தொலைநிலைக் கல்வி (ODL) முறையாகும். இங்கு சேர அதிக Z-Score-ஓ அல்லது UGC Uni-Code விண்ணப்பமோ தேவையில்லை—நேரடியாக ou.ac.lk மூலம் விண்ணப்பிக்கலாம். இலங்கையில் வேலை செய்தவாறே குறைந்த கட்டணத்தில் அரச பட்டம் பெறுவதற்கான மிகச்சிறந்த பல்கலைக்கழகம் இதுவேயாகும்."
        },
        "bullets": {
          "en": [
            "Same legal standing: Established under the Universities Act with full UGC recognition for government jobs, SLAS, and overseas postgraduate studies.",
            "100% safe for 2nd-Shy students: Under UGC Section 1.7, registering for a fee-levying OUSL degree does NOT disqualify you from entering a free UGC State University next year.",
            "Islandwide access: Main campus in Nawala plus Regional & Study Centres across Sri Lanka (Kandy, Matara, Jaffna, Anuradhapura, Batticaloa, Kurunegala, Badulla, Ratnapura, and more)."
          ],
          "si": [
            "සමාන රාජ්‍ය පිළිගැනීම: රජයේ රැකියා, SLAS සහ විදේශීය පශ්චාත් උපාධි සඳහා අනිත් රජයේ කැම්පස් උපාධි වගේම සම්පූර්ණයෙන්ම පිළිගැනේ.",
            "2nd-Shy සිසුන්ට 100% ආරක්ෂිතයි: UGC 1.7 වගන්තිය යටතේ OUSL උපාධියකට ලියාපදිංචි වුණා කියලා ලබන පාර නොමිලේ රජයේ කැම්පස් යන්න කිසිම බාධාවක් වෙන්නේ නැහැ.",
            "දිවයින පුරා මධ්‍යස්ථාන: නාවල ප්‍රධාන මණ්ඩපයට අමතරව මහනුවර, මාතර, යාපනය, අනුරාධපුරය, මඩකලපුව, කුරුණෑගල, බදුල්ල, රත්නපුර ඇතුළු ප්‍රාදේශීය මධ්‍යස්ථාන රැසක් ඇත."
          ],
          "ta": [
            "சமமான அரச அங்கீகாரம்: அரச வேலைகள், SLAS மற்றும் வெளிநாட்டு முதுநிலைப் படிப்புகளுக்கு முழுமையாக அங்கீகரிக்கப்பட்ட அரச பட்டம்.",
            "2nd-Shy மாணவர்களுக்கு 100% பாதுகாப்பானது: UGC பிரிவு 1.7-இன் கீழ் OUSL கட்டணப் பட்டத்தில் பதிவு செய்வது அடுத்த ஆண்டு இலவச UGC பல்கலைக்கழக அனுமதியைத் தடுக்காது.",
            "நாடளாவிய நிலையங்கள்: நாவல பிரதான வளாகத்துடன் கண்டி, மாத்தறை, யாழ்ப்பாணம், அனுராதபுரம், மட்டக்களப்பு, குருநாகல், பதுளை, இரத்தினபுரி உள்ளிட்ட பிராந்திய நிலையங்கள் உள்ளன."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Flagship Programmes: OUSL Engineering, LLB, Nursing, IT & Management",
          "si": "2. OUSL එකේ තියෙන ඉහළම පිළිගැනීමක් ඇති ප්‍රධාන උපාධි: Engineering, LLB, Nursing, IT සහ Management",
          "ta": "2. OUSL-இன் முதன்மைப் பட்டங்கள்: Engineering, LLB, Nursing, IT & Management"
        },
        "body": {
          "en": "OUSL offers far more than general arts degrees—its professional faculties train thousands of Sri Lanka's working engineers, lawyers, software developers, nurses, and managers. Among all OUSL Engineering LLB Nursing programmes, three stand out for their strong professional career tracks.\n\nThe Bachelor of Science Honours in Engineering (BSc Eng Hons) offers specializations like Civil, Mechanical, Electrical, Computer, Electronics, Mechatronics, and Textile Engineering (check current IESL accreditation status per specialization on iesl.lk and ou.ac.lk). The Bachelor of Laws (LLB Hons) is one of Sri Lanka's most popular pathways to becoming an Attorney-at-Law (entry is via OUSL's competitive Selection Test), while the BSc Honours in Nursing upgrades registered nurses to degree level. OUSL also offers Bachelor of Software Engineering (BSE Hons), Bachelor of Management Studies (BMS Hons), BSc (Natural Sciences), and Bachelor of Education (BEd).",
          "si": "OUSL එකේ තියෙන්නේ සාමාන්‍ය උපාධි විතරක් නෙවෙයි—ලංකාවේ දක්ෂ ඉංජිනේරුවන්, නීතිඥයන්, මෘදුකාංග ඉංජිනේරුවන්, හෙද නිලධාරීන් සහ කළමනාකරුවන් දහස් ගණනක් බිහි වෙන්නේ OUSL එකෙන්. ඒ අතරින් ප්‍රධානම උපාධි කිහිපයක්ම තියෙනවා.\n\nOUSL ඉංජිනේරු ගෞරව උපාධිය (BSc Eng Hons) යටතේ Civil, Mechanical, Electrical, Computer, Electronics, Mechatronics සහ Textile Engineering වගේ ක්ෂේත්‍ර හදාරන්න පුළුවන් (එක් එක් ක්ෂේත්‍රයේ IESL පිළිගැනීම iesl.lk සහ ou.ac.lk වෙතින් පරීක්ෂා කරන්න). ඒ වගේම OUSL නීති උපාධිය (LLB Hons - තෝරාගැනීමේ විභාගයක් හරහා බඳවා ගැනේ) නීතිඥයෙක් වෙන්න තියෙන ඉතා ජනප්‍රිය මාර්ගයක්. ඊට අමතරව ලියාපදිංචි හෙද නිලධාරීන් සඳහා BSc Nursing උපාධියත්, Software Engineering (BSE Hons), Management (BMS Hons), BSc (විද්‍යා) සහ BEd උපාධිත් පැවැත්වෙනවා.",
          "ta": "OUSL சாதாரண பட்டங்களைத் தாண்டி, இலங்கையின் ஆயிரக்கணக்கான பொறியியலாளர்கள், சட்டத்தரணிகள், மென்பொருள் பொறியியலாளர்கள், தாதியர்கள் மற்றும் முகாமையாளர்களை உருவாக்கும் முதன்மைப் பல்கலைக்கழகமாகும்.\n\nஇதன் பொறியியல் கௌரவப் பட்டம் (BSc Eng Hons) Civil, Mechanical, Electrical, Computer, Electronics, Mechatronics மற்றும் Textile Engineering ஆகிய சிறப்புத் துறைகளை வழங்குகிறது (துறை வாரியான IESL அங்கீகாரத்தை iesl.lk மற்றும் ou.ac.lk-இல் சரிபார்க்கவும்). சட்டப் பட்டம் (LLB Hons - தெரிவுப் பரீட்சை மூலம் அனுமதி) சட்டத்தரணி ஆவதற்கான பிரபலமான வழியாகும். மேலும் பதிவு செய்யப்பட்ட தாதியர்களுக்கான BSc Nursing, Software Engineering (BSE Hons), Management (BMS Hons), BSc மற்றும் BEd பட்டங்களும் வழங்கப்படுகின்றன."
        },
        "bullets": {
          "en": [
            "Engineering & Software Engineering: BSc Eng (Hons) and BSE (Hons) let Maths, Tech, and NVQ/HND holders earn a state engineering or software degree.",
            "Law (LLB Hons): Open to any A/L stream with 3 'S' passes (or OUSL Foundation) subject to passing OUSL's competitive LLB Selection Test—check ou.ac.lk for dates.",
            "Nursing, Science & Management: BSc Nursing (for registered nurses), BSc Natural Sciences, BMS (Hons) in Management, and BEd / BA programmes."
          ],
          "si": [
            "Engineering සහ Software Engineering: Maths, Technology සහ NVQ/HND සුදුසුකම් ඇති අයට රජයේ ඉංජිනේරු හෝ Software Engineering ගෞරව උපාධියක් ලබාගත හැකිය.",
            "Law (LLB Hons): ඕනෙම A/L විෂය ධාරාවකින් 3S ඇති (හෝ OUSL Foundation සමත්) අයට OUSL තෝරාගැනීමේ විභාගය සමත් වී ඇතුළත් විය හැකිය.",
            "Nursing, Science සහ Management: BSc Nursing (ලියාපදිංචි හෙද නිලධාරීන්ට), BSc විද්‍යා, BMS (Hons) කළමනාකරණ සහ BEd / BA උපාධි."
          ],
          "ta": [
            "Engineering & Software Engineering: கணிதம், தொழில்நுட்பம் மற்றும் NVQ/HND தகுதியுள்ளவர்கள் அரச பொறியியல் அல்லது மென்பொருள் பட்டம் பெறலாம்.",
            "Law (LLB Hons): எந்த A/L பிரிவிலும் 3 'S' (அல்லது OUSL Foundation) கொண்டவர்கள் OUSL தெரிவுப் பரீட்சையில் சித்தியடைந்து இணையலாம்.",
            "Nursing, Science & Management: பதிவு செய்யப்பட்ட தாதியர்களுக்கான BSc Nursing, BSc விஞ்ஞானம், BMS (Hons) மற்றும் BEd / BA பட்டங்கள்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Entry Routes: Direct A/L Entry vs OUSL Foundation (Even Without A/Ls!)",
          "si": "3. ඇතුළත් වීමේ ක්‍රම: A/L ප්‍රතිඵල වලින් වගේම A/L නැතුවත් (Foundation) උපාධියට යන්න පුළුවන්!",
          "ta": "3. அனுமதி வழிகள்: நேரடி A/L அனுமதி vs OUSL Foundation (A/L இல்லாமலும் படிக்கலாம்!)"
        },
        "body": {
          "en": "One of the most empowering features of Open University of Sri Lanka degrees is that you are never permanently locked out by a single exam result. If you have 3 'S' passes in the relevant GCE A/L stream, you can apply directly into Level 3 (Year 1) of most OUSL degree programmes—and diploma holders (like SLIATE HND, NDT, NDES, or NVQ 5/6) can often claim credit exemptions to finish faster!\n\nWhat if you failed A/Ls, got fewer than 3 'S' passes, or want to switch streams (for example, an Arts student wanting to study Engineering or Science)? OUSL offers recognized Foundation Programmes (such as the Certificate in Foundation in Science or Social Sciences). Completing the OUSL Foundation Programme gives you an official alternative entry qualification straight into OUSL's degree programmes—verify exact entry rules per degree on ou.ac.lk.",
          "si": "විවෘත විශ්වවිද්‍යාල උපාධි OUSL වල තියෙන වටිනාම දේ තමයි, එක විභාගයක් අසමත් වුණා කියලා ඔයාගේ උපාධි දොරටුව කවදාවත් වැහෙන්නේ නැහැ. ඔයාට අදාළ A/L විෂය ධාරාවෙන් 'S' සාමාර්ථ 3ක් තියෙනවා නම් කෙළින්ම උපාධියේ පළමු වසරට (Level 3) ඇතුළත් වෙන්න පුළුවන්. ඒ වගේම SLIATE HND, NDT, NDES හෝ NVQ 5/6 තියෙන අයට විෂය නිදහස් කිරීම් (Exemptions) අරගෙන ඉක්මනින්ම උපාධිය ඉවර කරගන්නත් පුළුවන්!\n\nඔයාට A/L S 3ක් නැත්නම්, නැත්නම් විෂය ධාරාව මාරු කරන්න ඕනෙ නම් (උදා: Arts කරපු කෙනෙක්ට Science හෝ Engineering යන්න ඕනෙ නම්), OUSL එකේ තියෙන Foundation පාඨමාලාව (Foundation in Science / Social Sciences) හදාරලා කෙළින්ම උපාධියට ඇතුළත් වෙන්න පුළුවන්. හැම උපාධියකම නිවැරදි සුදුසුකම් ou.ac.lk වෙතින් බලාගන්න.",
          "ta": "இலங்கை திறந்த பல்கலைக்கழகத்தின் மிகச்சிறந்த அம்சம் என்னவென்றால், ஒரேயொரு பரீட்சைப் பெறுபேற்றால் உங்கள் பட்டக் கனவு ஒருபோதும் முடிந்துவிடாது. உரிய A/L பிரிவில் 3 'S' சித்திகள் இருந்தால் நேரடியாகப் பட்டப்படிப்பின் முதலாம் ஆண்டில் (Level 3) சேரலாம்—மேலும் SLIATE HND, NDT, NDES அல்லது NVQ 5/6 முடித்தவர்கள் பாட விலக்குகளைப் (Exemptions) பெற்று விரைவாகப் பட்டம் பெறலாம்!\n\nஉங்களிடம் 3 'S' சித்திகள் இல்லாவிட்டாலோ அல்லது பிரிவு மாற விரும்பினாலோ, OUSL வழங்கும் Foundation பாடநெறியை (Foundation in Science / Social Sciences) முடித்து நேரடியாக OUSL பட்டப்படிப்பில் இணையலாம்—சரியான விதிகளை ou.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Direct entry: 3 'S' passes in relevant A/L subjects (note: LLB also requires passing the OUSL LLB Selection Test).",
            "No A/Ls or wrong stream? Complete an OUSL Foundation Programme (typically 1–2 years depending on your background) to qualify for degree entry.",
            "Credit exemptions for diploma holders: HND, NDT, NDES, and NVQ 5/6 graduates can often skip early modules and graduate faster—check ou.ac.lk."
          ],
          "si": [
            "සෘජු ප්‍රවේශය: අදාළ A/L විෂයයන් 3 සමත් වීම (LLB සඳහා OUSL තෝරාගැනීමේ විභාගයද සමත් විය යුතුය).",
            "A/L නැද්ද හෝ විෂය ධාරාව වෙනස්ද? OUSL Foundation පාඨමාලාව සම්පූර්ණ කරලා උපාධියට සුදුසුකම් හදාගන්න පුළුවන්.",
            "ඩිප්ලෝමා සමතුන්ට සහන: HND, NDT, NDES සහ NVQ 5/6 ඇති අයට මුල් මට්ටම්වලින් නිදහස් වෙලා ඉක්මනින් උපාධිය අවසන් කළ හැකිය—ou.ac.lk බලන්න."
          ],
          "ta": [
            "நேரடி அனுமதி: உரிய A/L பாடங்களில் 3 'S' சித்திகள் (LLB-க்கு OUSL தெரிவுப் பரீட்சையில் சித்தி அவசியம்).",
            "A/L இல்லையா அல்லது வேறு பிரிவா? OUSL Foundation பாடநெறியை முடித்துப் பட்டப்படிப்பிற்குத் தகுதி பெறலாம்.",
            "டிப்ளோமா மாணவர்களுக்கு விலக்கு: HND, NDT, NDES மற்றும் NVQ 5/6 முடித்தவர்கள் பாட விலக்குகள் மூலம் விரைவாகப் பட்டம் பெறலாம்—ou.ac.lk பார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. How to Study While Working in Sri Lanka & Manage OUSL Costs",
          "si": "4. රැකියාවක් කරන ගමන් OUSL උපාධිය සාර්ථකව ඉවර කරගන්නේ කොහොමද? (ගාස්තු සහ කාල කළමනාකරණය)",
          "ta": "4. வேலை செய்தவாறே OUSL படிப்பதும் கட்டணங்களை நிர்வகிப்பதும் எப்படி?"
        },
        "body": {
          "en": "Unlike private universities that charge steep lump-sum fees, OUSL is heavily subsidized by the Sri Lankan government—you pay affordable, per-credit course fees only for the subjects you register for each academic year (and installments are usually available). Never rely on outdated third-party fee tables; check the exact current per-credit fees and registration dates directly on ou.ac.lk.\n\nBecause most day schools, lab practicals, and exams are scheduled on weekends or via online learning portals, OUSL is built for people who study while working Sri Lanka. The one honest caution: distance learning requires strong self-discipline—students who attend weekend day schools, submit continuous assessments (CATs) on time, and pace their credit load graduate right on schedule.",
          "si": "පෞද්ගලික විශ්වවිද්‍යාලවල වගේ ලක්ෂ ගණන් එකවර ගෙවන්න ඕනෙ නැහැ—OUSL කියන්නේ රජයේ සහනාධාර ලැබෙන විශ්වවිද්‍යාලයක් නිසා, ඔයා ගෙවන්නේ ඒ ඒ අවුරුද්දට ලියාපදිංචි වෙන විෂයයන් (Credits) ගණනට අදාළ ඉතා සාධාරණ ගාස්තුවක් විතරයි (වාරික වශයෙන් ගෙවන්නත් පහසුකම් තියෙනවා). වත්මන් නිවැරදි ගාස්තු සහ අයදුම්පත් කැඳවන දින හැමවිටම ou.ac.lk වෙතින්ම බලාගන්න.\n\nගොඩක් දේශන (Day Schools), ප්‍රායෝගික පරීක්ෂණ සහ විභාග සති අන්තයේ හෝ ඔන්ලයින් පැවැත්වෙන නිසා, සතියේ දවස්වල රැකියාවක් කරන ගමන් ඉගෙනගන්න මේක ඉතාම පහසුයි. හැබැයි අවංකවම කියන්න ඕනෙ දෙයක් තියෙනවා: OUSL උපාධියක් නියමිත කාලයට ඉවර කරන්න නම් හොඳ ස්වයං විනයක් ඕනෙ—අඛණ්ඩ ඇගයීම් (CATs) මඟනොහැර, සති අන්ත දේශනවලට සහභාගී වුණොත් කිසිම ප්‍රශ්නයක් නැතුව උපාධිය සම්පූර්ණ කරගන්න පුළුවන්.",
          "ta": "தனியார் பல்கலைக்கழகங்களைப் போலப் பெரும் தொகையை ஒரே நேரத்தில் செலுத்த வேண்டியதில்லை—OUSL அரச மானியம் பெறுவதால், ஒவ்வொரு ஆண்டும் நீங்கள் பதிவு செய்யும் பாடங்களுக்கு (Credits) மட்டுமே மிகக் குறைந்த கட்டணத்தைச் செலுத்துவீர்கள் (தவணை வசதியும் உண்டு). நடப்புக் கட்டணங்கள் மற்றும் விண்ணப்பத் திகதிகளை எப்போதும் ou.ac.lk-இல் சரிபார்க்கவும்.\n\nபெரும்பாலான விரிவுரைகள் (Day Schools), செய்முறைகள் மற்றும் பரீட்சைகள் வார இறுதி நாட்களில் அல்லது இணையவழியில் நடைபெறுவதால், இலங்கையில் வேலை செய்தவாறே படிக்க இது மிகச்சிறந்தது. ஆனால் தொலைநிலைக் கல்விக்குத் தன்னொழுக்கம் மிக அவசியம்—தொடர் மதிப்பீடுகளை (CATs) தவறாமல் எழுதினால் குறித்த காலத்தில் பட்டம் பெறலாம்."
        },
        "bullets": {
          "en": [
            "Pay-as-you-go affordability: State-subsidized per-credit tuition makes OUSL dramatically cheaper than private university degrees (verify current fees on ou.ac.lk).",
            "Weekend & online flexibility: Designed so you can hold a full-time weekday job and build 3–4 years of real work experience before you even graduate.",
            "Stay on track: Attend weekend day schools, form a study group at your Regional Centre, and never miss Continuous Assessment Tests (CATs)."
          ],
          "si": [
            "සාධාරණ ගාස්තු: රජයේ සහනාධාර යටතේ විෂයයන් ගණනට පමණක් ගෙවන නිසා පෞද්ගලික උපාධිවලට වඩා වියදම ඉතාම අඩුයි (නිවැරදි ගාස්තු ou.ac.lk බලන්න).",
            "රැකියාව සහ උපාධිය එකවර: සති අන්ත පන්ති නිසා උපාධිය ඉවර වෙද්දීම අවුරුදු 3–4ක රැකියා පළපුරුද්දත් එක්කම රැකියා ලෝකයේ ඉහළට යන්න පුළුවන්.",
            "නියමිත කාලයට අවසන් කරන්න: සති අන්ත දේශන සහ අඛණ්ඩ ඇගයීම් (CATs) මඟනොහැර කළොත් ප්‍රමාද නොවී උපාධිය ගන්න පුළුවන්."
          ],
          "ta": [
            "குறைந்த கட்டணம்: அரச மானியத்துடன் பாடங்களுக்கு மட்டுமே கட்டணம் செலுத்துவதால் தனியார் பல்கலைக்கழகங்களை விடச் செலவு மிகக் குறைவு (ou.ac.lk பார்க்கவும்).",
            "வேலையும் பட்டமும் ஒன்றாக: வார இறுதி வகுப்புகள் மூலம் பட்டம் முடிக்கும்போதே 3–4 ஆண்டுகள் வேலை அனுபவத்தைப் பெறலாம்.",
            "குறித்த நேரத்தில் முடிக்க: வார இறுதி வகுப்புகள் மற்றும் தொடர் மதிப்பீடுகளைத் (CATs) தவறாமல் பூர்த்தி செய்யுங்கள்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Are Open University of Sri Lanka degrees recognized by the UGC and government employers?",
          "si": "විවෘත විශ්වවිද්‍යාල උපාධි OUSL වලට රජයේ රැකියා සහ UGC පිළිගැනීම තියෙනවද?",
          "ta": "இலங்கை திறந்த பல்கலைக்கழகம் OUSL பட்டங்களுக்கு UGC மற்றும் அரச வேலை அங்கீகாரம் உள்ளதா?"
        },
        "a": {
          "en": "Yes—100%. The Open University of Sri Lanka is a national State University established under the Universities Act No. 16 of 1978, with the exact same UGC and government recognition as any other Sri Lankan State University for local employment, competitive public-sector exams, and overseas MSc/PhD admissions.",
          "si": "ඔව්—100%ක්ම පිළිගන්නවා. ශ්‍රී ලංකා විවෘත විශ්වවිද්‍යාලය කියන්නේ 1978 විශ්වවිද්‍යාල පනත යටතේ පිහිටුවපු රජයේ විශ්වවිද්‍යාලයක්. ඒ නිසා රජයේ රැකියා, පරිපාලන සේවා විභාග සහ විදේශීය MSc/PhD සඳහා අනිත් රජයේ විශ්වවිද්‍යාල උපාධි වගේම සම්පූර්ණයෙන්ම පිළිගන්නවා.",
          "ta": "ஆம்—100% அங்கீகாரம் உள்ளது. OUSL என்பது 1978 பல்கலைக்கழகச் சட்டத்தின் கீழ் நிறுவப்பட்ட அரச பல்கலைக்கழகமாகும்; அரச வேலைவாய்ப்புகள், போட்டிப் பரீட்சைகள் மற்றும் வெளிநாட்டு MSc/PhD படிப்புகளுக்கு ஏனைய அரச பல்கலைக்கழகப் பட்டங்களைப் போலவே முழுமையாக அங்கீகரிக்கப்படுகிறது."
        }
      },
      {
        "q": {
          "en": "How do I apply for OUSL Engineering LLB Nursing degrees—do I need a Z-Score?",
          "si": "OUSL Engineering, LLB හෝ Nursing වලට අයදුම් කරන්න Z-Score එකක් ඕනෙද?",
          "ta": "OUSL Engineering, LLB அல்லது Nursing பட்டங்களுக்கு விண்ணப்பிக்க Z-Score தேவையா?"
        },
        "a": {
          "en": "No Z-Score is required. You apply directly online via ou.ac.lk when OUSL opens annual admissions. Engineering requires relevant A/L passes (or OUSL Foundation/diploma exemptions), LLB requires 3 A/L 'S' passes (or Foundation) plus passing OUSL's LLB Selection Test, and BSc Nursing is for registered nurses—always verify exact intake dates on ou.ac.lk.",
          "si": "නැහැ, Z-Score එකක් අවශ්‍ය නැහැ. OUSL අයදුම්පත් කැඳවන කාලයට ou.ac.lk හරහා කෙළින්ම අයදුම් කරන්න පුළුවන්. Engineering සඳහා අදාළ A/L (හෝ Foundation/ඩිප්ලෝමා), LLB සඳහා 3S (හෝ Foundation) සමඟ OUSL තෝරාගැනීමේ විභාගය සමත් වීම, සහ BSc Nursing සඳහා ලියාපදිංචි හෙද සුදුසුකම් අවශ්‍යයි—නිවැරදි දින ou.ac.lk වෙතින් බලන්න.",
          "ta": "Z-Score தேவையில்லை. வருடாந்த சேர்க்கை திறக்கும்போது ou.ac.lk மூலம் நேரடியாக விண்ணப்பிக்கலாம். Engineering-க்கு உரிய A/L (அல்லது Foundation/டிப்ளோமா), LLB-க்கு 3 'S' (அல்லது Foundation) மற்றும் OUSL தெரிவுப் பரீட்சை சித்தி, BSc Nursing-க்கு பதிவு செய்யப்பட்ட தாதியர் தகுதி அவசியம்—திகதிகளை ou.ac.lk-இல் பார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "Does joining OUSL disqualify me from a UGC State University if I sit a 2nd Shy?",
          "si": "2nd Shy ලියන අතරේ OUSL උපාධියකට ලියාපදිංචි වුණොත් UGC රජයේ කැම්පස් යන්න බැරි වෙනවද?",
          "ta": "2nd Shy எழுதும்போது OUSL-இல் பதிவு செய்தால் UGC அரச பல்கலைக்கழக அனுமதி கிடைக்காதா?"
        },
        "a": {
          "en": "No! Under Section 1.7 of the UGC Admissions Handbook (2025/2026), fee-levying Open and Distance Learning programmes at OUSL do NOT disqualify you from future free internal admission to a UGC State University—making OUSL one of the safest backup options while preparing for a 2nd or 3rd Shy.",
          "si": "නැහැ! UGC අත්පොතේ (2025/2026) 1.7 වගන්තිය අනුව, ගාස්තු ගෙවා හදාරන OUSL විවෘත හා දුරස්ථ උපාධි නිසා ඔයාගේ අනාගත UGC රජයේ විශ්වවිද්‍යාල වරම කිසිසේත්ම අහිමි වෙන්නේ නැහැ. 2nd Shy හෝ 3rd Shy ලියන සිසුන්ට තියෙන ආරක්ෂිතම විකල්පයක් තමයි OUSL.",
          "ta": "இல்லை! UGC கையேட்டின் (2025/2026) பிரிவு 1.7-இன் கீழ், கட்டணம் செலுத்திப் படிக்கும் OUSL திறந்த மற்றும் தொலைநிலைப் பட்டங்கள் உங்கள் எதிர்கால இலவச UGC பல்கலைக்கழக அனுமதியைத் தடுக்காது."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Explore OUSL & All Sri Lankan State Universities →",
        "si": "OUSL සහ ශ්‍රී ලංකාවේ සියලුම රජයේ විශ්වවිද්‍යාල බලන්න →",
        "ta": "OUSL & இலங்கையின் அனைத்து அரச பல்கலைக்கழகங்களையும் பார்க்கவும் →"
      },
      "href": "/universities"
    }
  },
  {
    "slug": "sri-lanka-law-college-vs-llb-ugc",
    "image": "/blog/law-college-vs-llb.jpg",
    "imageAlt": {
      "en": "Illustration comparing Sri Lanka Law College (Hulftsdorp) entrance pathway and UGC State University LLB degree with scales of justice, law books, and an Attorney-at-Law graduation scroll",
      "si": "ශ්‍රී ලංකා නීති විද්‍යාල ප්‍රවේශ මාර්ගය සහ රජයේ විශ්වවිද්‍යාල LLB නීති උපාධි මාර්ගය, යුක්තියේ තරාදිය සහ නීති පොත් සමඟ සංසන්දනය කරන රූපසටහන",
      "ta": "இலங்கை சட்டக் கல்லூரி அனுமதிப் பாதை மற்றும் UGC அரச பல்கலைக்கழக LLB சட்டப் பட்டப் பாதையை நீதியின் தராசு மற்றும் சட்ட நூல்களுடன் ஒப்பிடும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "Sri Lanka Law College entrance exam",
      "Law College vs UGC LLB",
      "2C 1S requirement Law College",
      "නීති විද්‍යාල ප්‍රවේශ විභාගය",
      "இலங்கை சட்டக் கல்லூரி அனுமதி"
    ],
    "title": {
      "en": "Sri Lanka Law College Entrance Exam vs UGC LLB: 2C+1S Rules",
      "si": "නීති විද්‍යාල ප්‍රවේශ විභාගය සහ UGC LLB වෙනස: 2C+1S නීති සහ නීතිඥ මග",
      "ta": "இலங்கை சட்டக் கல்லூரி அனுமதி vs UGC LLB: 2C+1S விதிகள் & வழிகாட்டி"
    },
    "excerpt": {
      "en": "Compare Law College vs UGC LLB in Sri Lanka. Learn the 2C 1S requirement Law College rules, Sri Lanka Law College entrance exam, duration & Attorney path.",
      "si": "නීති විද්‍යාල ප්‍රවේශ විභාගය (2C+1S) ද, UGC LLB උපාධියද වඩා හොඳ? කාලසීමාව, සුදුසුකම් සහ ශ්‍රී ලංකාවේ නීතිඥවරයෙක් (Attorney-at-Law) වෙන නිවැරදි මග මෙතනින් බලන්න.",
      "ta": "இலங்கை சட்டக் கல்லூரி அனுமதி (2C+1S) மற்றும் UGC LLB பட்டத்தை ஒப்பிடுங்கள். கால அளவு, தகுதிகள் மற்றும் சட்டத்தரணி (Attorney-at-Law) ஆகும் வழிகளை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. The Big Truth: How You Actually Become an Attorney-at-Law in Sri Lanka",
          "si": "1. මුලින්ම දැනගන්න ඕනෙ ඇත්ත: ලංකාවේ නීතිඥවරයෙක් (Attorney-at-Law) වෙන්නේ කොහොමද?",
          "ta": "1. முக்கிய உண்மை: இலங்கையில் சட்டத்தரணி (Attorney-at-Law) ஆவது எப்படி?"
        },
        "body": {
          "en": "Many A/L students and parents assume that graduating with a Bachelor of Laws (LLB) degree from a university automatically makes you a practicing lawyer in Sri Lanka. That is a major misconception! Under Sri Lankan law, the Incorporated Council of Legal Education—through Sri Lanka Law College (sllc.ac.lk)—is the ONLY institution authorized to qualify you to take oaths before the Supreme Court as an Attorney-at-Law.\n\nThis means when comparing Law College vs UGC LLB, both pathways ultimately converge at Sri Lanka Law College. The real difference is whether you enter Law College directly right after A/Ls via the Sri Lanka Law College entrance exam, or earn an academic LLB degree first (at a UGC State University, OUSL, KDU, or recognized institute) and then enter Law College as a law graduate.",
          "si": "ගොඩක් A/L සිසුන් සහ දෙමාපියන් හිතාගෙන ඉන්නේ විශ්වවිද්‍යාලයකින් LLB නීති උපාධිය ගත්ත ගමන්ම උසාවියේ නඩු කතා කරන නීතිඥවරයෙක් (Attorney-at-Law) වෙන්න පුළුවන් කියලා. ඇත්තටම ඒක වැරදි මතයක්! ලංකාවේ නීතිය අනුව ශ්‍රේෂ්ඨාධිකරණය ඉදිරියේ නීතිඥවරයෙක් විදියට දිවුරුම් දෙන්න සුදුසුකම් දෙන එකම ආයතනය තමයි අලුත්කඩේ පිහිටි ශ්‍රී ලංකා නීති විද්‍යාලය (Sri Lanka Law College - sllc.ac.lk).\n\nඒ කියන්නේ ඔයා නීති විද්‍යාල ප්‍රවේශ විභාගය (Law Entrance) ලියලා කෙළින්ම ගියත්, UGC කැම්පස් එකකින් LLB උපාධිය අරන් ගියත්, අන්තිමට නීතිඥවරයෙක් වෙන්න නම් ශ්‍රී ලංකා නීති විද්‍යාලය හරහා යන්නම ඕනෙ. වෙනස තියෙන්නේ කෙළින්ම Law College යනවද, නැත්නම් මුලින් LLB උපාධියක් අරගෙන ඊට පස්සේ Law College යනවද කියන එකයි.",
          "ta": "பல்கலைக்கழகத்தில் சட்டப் பட்டம் (LLB) பெற்றவுடனேயே இலங்கையில் சட்டத்தரணியாகப் (Attorney-at-Law) பணியாற்ற முடியும் எனப் பல மாணவர்களும் பெற்றோர்களும் நினைக்கின்றனர். ஆனால் அது தவறு! இலங்கைச் சட்டத்தின்படி, உயர்நீதிமன்றத்தில் சட்டத்தரணியாகச் சத்தியப்பிரமாணம் செய்வதற்கான தகுதியை வழங்கும் ஒரே நிறுவனம் இலங்கை சட்டக் கல்லூரி (Sri Lanka Law College - sllc.ac.lk) மட்டுமே.\n\nஎனவே நீங்கள் நேரடியாகச் சட்டக் கல்லூரி அனுமதிப் பரீட்சை மூலம் சென்றாலும் சரி, அல்லது UGC பல்கலைக்கழகத்தில் LLB பட்டம் பெற்றுச் சென்றாலும் சரி—இறுதியில் சட்டத்தரணி ஆக இலங்கை சட்டக் கல்லூரி வழியாகவே செல்ல வேண்டும். இவை இரண்டிற்கும் இடையிலான வேறுபாடு கால அளவு மற்றும் கல்வித் தகுதியில்தான் உள்ளது."
        },
        "bullets": {
          "en": [
            "LLB = Academic Degree: Gives you a Bachelor of Laws degree (great for academia, corporate roles, and overseas LLM/PhD studies), but does NOT let you practice in court by itself.",
            "Sri Lanka Law College = Professional Qualification: Completes the legal practice exams and 6-month apprenticeship required to take oaths as an Attorney-at-Law.",
            "Both paths are respected: Whether you qualify directly through Law College or via LLB + Law College, you receive the exact same Attorney-at-Law status."
          ],
          "si": [
            "LLB = ශාස්ත්‍රීය උපාධිය: නීතිය පිළිබඳ උපාධියක් ලබා දෙනවා (ආයතනික රැකියා සහ විදේශීය LLM/PhD සඳහා ඉතා වටිනවා), නමුත් එයින් පමණක් උසාවියේ පෙනී සිටින්න බැහැ.",
            "ශ්‍රී ලංකා නීති විද්‍යාලය = වෘත්තීය සුදුසුකම: නීතිඥවරයෙක් විදියට දිවුරුම් දෙන්න අවශ්‍ය අවසන් විභාග සහ මාස 6ක ආධුනිකත්වය සම්පූර්ණ කරන්නේ මෙතනින්.",
            "දෙකටම එකම වෘත්තීය තත්ත්වය: කොයි පාරෙන් ගිහින් දිවුරුම් දුන්නත් ඔයාට ලැබෙන්නේ එකම Attorney-at-Law තත්ත්වයයි."
          ],
          "ta": [
            "LLB = கல்விப் பட்டம்: இது சட்டப் பட்டத்தை வழங்கும் (நிறுவன வேலைகள் & வெளிநாட்டு LLM-க்கு சிறந்தது), ஆனால் இதன் மூலம் மட்டும் நீதிமன்றத்தில் ஆஜராக முடியாது.",
            "இலங்கை சட்டக் கல்லூரி = தொழிற்சார் தகுதி: சட்டத்தரணியாகச் சத்தியப்பிரமாணம் செய்யத் தேவையான இறுதிப் பரீட்சை மற்றும் 6 மாதப் பயிற்சியை இங்கு முடிக்க வேண்டும்.",
            "சமமான அந்தஸ்து: எந்த வழியில் சென்றாலும் இறுதியில் கிடைப்பது ஒரே Attorney-at-Law தகுதிதான்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Path A: Sri Lanka Law College Entrance Exam (2C + 1S Rule)",
          "si": "2. මාර්ගය A: ශ්‍රී ලංකා නීති විද්‍යාල ප්‍රවේශ විභාගය (2C + 1S නීතිය)",
          "ta": "2. வழி A: இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சை (2C + 1S விதி)"
        },
        "body": {
          "en": "If you want the fastest, most direct route to becoming an Attorney-at-Law without needing a high Z-Score, the Sri Lanka Law College entrance exam (conducted by the Department of Examinations on behalf of the Council of Legal Education) is open to candidates from ANY A/L stream—Arts, Commerce, Science, or Technology.\n\nUnder the 2C 1S requirement Law College Gazette rules, applicants must typically have at least 2 Credit ('C') passes and 1 Ordinary ('S') pass in ONE sitting at the GCE A/L examination, along with Credit ('C') passes in English Language and Sinhala or Tamil Language at GCE O/L (and meet the minimum age requirement). Because exact language, age, and exam syllabus rules can be updated in each annual Gazette, always verify the official notice on sllc.ac.lk and doenets.lk before applying.",
          "si": "ඉහළ Z-Score එකක් නැතුව, ඉක්මනින්ම නීතිඥවරයෙක් වෙන්න තියෙන කෙළින්ම පාර තමයි ශ්‍රී ලංකා නීති විද්‍යාල ප්‍රවේශ විභාගය (Law Entrance Exam). මේකේ තියෙන ලොකුම වාසිය තමයි කලා, වාණිජ, විද්‍යා හෝ තාක්ෂණ කියලා වෙනසක් නැතුව ඕනෙම A/L විෂය ධාරාවක සිසුවෙක්ට ලියන්න පුළුවන්!\n\nනීති විද්‍යාල ප්‍රවේශ ගැසට් නිවේදනයේ සඳහන් 2C + 1S නීතියට අනුව, ඔයා එකම වාරයේදී A/L වලට අවම වශයෙන් 'C' සාමාර්ථ 2ක් සහ 'S' සාමාර්ථ 1ක් අරන් තියෙන්න ඕනෙ. ඊට අමතරව O/L ඉංග්‍රීසි (English) සහ සිංහල හෝ දෙමළ භාෂාවට 'C' සාමාර්ථ තිබීමත් අනිවාර්යයි. හැම අවුරුද්දකම විභාග දෙපාර්තමේන්තුව හරහා පවත්වන මේ විභාගයේ නවතම ගැසට් කොන්දේසි, වයස් සීමා සහ දින sllc.ac.lk සහ doenets.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "அதிக Z-Score இல்லாமல் விரைவாகச் சட்டத்தரணி ஆவதற்கான நேரடி வழி இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சை ஆகும். கலை, வர்த்தகம், விஞ்ஞானம் அல்லது தொழில்நுட்பம் என எந்த A/L பிரிவைச் சேர்ந்த மாணவர்களும் இதற்கு விண்ணப்பிக்கலாம்!\n\n2C + 1S விதியின்படி, GCE A/L பரீட்சையில் ஒரே அமர்வில் குறைந்தது 2 'C' சித்திகளும் 1 'S' சித்தியும் பெற்றிருக்க வேண்டும்; மேலும் GCE O/L-இல் ஆங்கிலம் மற்றும் தமிழ் அல்லது சிங்கள மொழியில் 'C' சித்தி அவசியம். ஒவ்வொரு ஆண்டும் வெளியாகும் அதிகாரப்பூர்வ வர்த்தமானி விதிகளையும் பரீட்சைத் திகதிகளையும் sllc.ac.lk மற்றும் doenets.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Minimum qualifications: 2 'C' passes + 1 'S' pass in ONE A/L sitting (any stream) + O/L 'C' passes in English and First Language (Sinhala/Tamil)—verify current Gazette on sllc.ac.lk.",
            "Entrance exam: Competitive national test typically covering General Knowledge & General Intelligence (IQ) and Language/Comprehension (conducted via doenets.lk).",
            "Total duration: 3 academic years at Law College (Preliminary, Intermediate, Final) + 6 months apprenticeship under a senior Attorney-at-Law + Practical Training Course (~3.5 to 4 years total)."
          ],
          "si": [
            "අවම සුදුසුකම්: ඕනෙම විෂය ධාරාවකින් එකම වර A/L 2C + 1S සහ O/L English හා මව්බසට 'C' සාමාර්ථ (නවතම ගැසට් එක sllc.ac.lk වෙතින් බලන්න).",
            "ප්‍රවේශ විභාගය: සාමාන්‍ය දැනීම, බුද්ධි පරීක්ෂණය (IQ) සහ භාෂා අවබෝධය ආවරණය කරන තරඟකාරී විභාගයකි (doenets.lk හරහා පැවැත්වේ).",
            "මුළු කාලය: නීති විද්‍යාලයේ වසර 3ක් (Preliminary, Intermediate, Final) + ජ්‍යෙෂ්ඨ නීතිඥවරයෙක් යටතේ මාස 6ක ආධුනිකත්වය (මුළු කාලය අවුරුදු 3.5–4ක් පමණ)."
          ],
          "ta": [
            "குறைந்தபட்சத் தகுதி: எந்தப் பிரிவிலும் ஒரே அமர்வில் A/L 2C + 1S மற்றும் O/L ஆங்கிலம் & தாய்மொழியில் 'C' சித்திகள் (sllc.ac.lk வர்த்தமானியில் சரிபார்க்கவும்).",
            "அனுமதிப் பரீட்சை: பொது அறிவு, நுண்ணறிவு (IQ) மற்றும் மொழித் திறனைச் சோதிக்கும் போட்டிப் பரீட்சை (doenets.lk மூலம் நடத்தப்படும்).",
            "மொத்த காலம்: சட்டக் கல்லூரியில் 3 ஆண்டுகள் (Preliminary, Intermediate, Final) + 6 மாதப் பயிற்சி (மொத்தம் ~3.5 முதல் 4 ஆண்டுகள்)."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Path B: UGC State University LLB Degree (Colombo, Peradeniya & Jaffna)",
          "si": "3. මාර්ගය B: UGC රජයේ විශ්වවිද්‍යාල LLB නීති උපාධිය (කොළඹ, පේරාදෙණිය සහ යාපනය)",
          "ta": "3. வழி B: UGC அரச பல்கலைக்கழக LLB சட்டப் பட்டம் (கொழும்பு, பேராதனை & யாழ்ப்பாணம்)"
        },
        "body": {
          "en": "If you have a strong A/L Z-Score (and meet the required O/L English 'C' pass or approved A/L English rule in the UGC Handbook), you can apply for Law (Uni-Code 025) through the UGC at the University of Colombo, University of Peradeniya, or University of Jaffna. Tuition is 100% free, and you earn a prestigious 4-year LLB (Honours) degree.\n\nAfter graduating with a UGC LLB degree, you do NOT have to sit the Law College Entrance Exam! Under Council of Legal Education rules, local state LLB graduates enter Sri Lanka Law College directly with exemptions from the Preliminary and Intermediate years—typically sitting the Final Year Attorneys-at-Law examination (plus any required procedural papers), followed by the 6-month apprenticeship. Total time to take oaths is usually ~5 to 5.5 years, and you graduate with BOTH an LLB (Hons) degree and Attorney-at-Law qualification.",
          "si": "ඔයාට ඉහළ A/L Z-Score එකක් (සහ UGC අත්පොතේ සඳහන් O/L English 'C' හෝ අනුමත A/L ඉංග්‍රීසි සුදුසුකම) තියෙනවා නම්, UGC හරහා කොළඹ, පේරාදෙණිය හෝ යාපනය විශ්වවිද්‍යාලයේ නීති පීඨයට (Law - Uni-Code 025) නොමිලේ ඇතුළත් වෙන්න පුළුවන්. එතනදී ඔයාට වසර 4ක ඉහළ පිළිගැනීමක් ඇති LLB (Hons) උපාධියක් ලැබෙනවා.\n\nරජයේ විශ්වවිද්‍යාලයකින් LLB උපාධිය අවසන් කළාම, ඔයාට නීති විද්‍යාල ප්‍රවේශ විභාගය ලියන්න ඕනෙ නැහැ! නීති අධ්‍යාපන සභාවේ නීති අනුව ඔයාට Law College එකේ පළමු හා දෙවන වසරවලින් නිදහස් වෙලා කෙළින්ම අවසන් වසර (Final Year) විභාගයට පෙනී සිටින්න අවස්ථාව ලැබෙනවා. ඊට පස්සේ මාස 6ක ආධුනිකත්වය ඉවර කරලා දිවුරුම් දෙන්න පුළුවන්. මුළු කාලය අවුරුදු 5–5.5ක් විතර ගියත්, අන්තිමේදී ඔයාට LLB ගෞරව උපාධියයි Attorney-at-Law සුදුසුකමයි දෙකම ලැබෙනවා!",
          "ta": "உங்களிடம் சிறந்த A/L Z-Score (மற்றும் O/L English 'C' அல்லது அங்கீகரிக்கப்பட்ட A/L ஆங்கிலத் தகுதி) இருந்தால், UGC மூலம் கொழும்பு, பேராதனை அல்லது யாழ்ப்பாணப் பல்கலைக்கழகங்களில் இலவசமாக Law (Uni-Code 025) படித்து 4 ஆண்டு LLB (Hons) பட்டம் பெறலாம்.\n\nஅரச பல்கலைக்கழக LLB பட்டதாரிகள் சட்டக் கல்லூரி அனுமதிப் பரீட்சையை எழுதத் தேவையில்லை! அவர்களுக்கு முதல் இரண்டு ஆண்டுகளிலிருந்து விலக்கு அளிக்கப்பட்டு, நேரடியாக இலங்கை சட்டக் கல்லூரியின் இறுதி ஆண்டுப் (Final Year) பரீட்சையை எழுதி, 6 மாதப் பயிற்சியை முடித்துச் சத்தியப்பிரமாணம் செய்யலாம். இதற்கு மொத்தம் ~5 முதல் 5.5 ஆண்டுகள் எடுத்தாலும், உங்களுக்கு LLB (Hons) பட்டம் மற்றும் Attorney-at-Law தகுதி ஆகிய இரண்டும் கிடைக்கும்!"
        },
        "bullets": {
          "en": [
            "100% free tuition + dual credential: You finish with both an LLB (Hons) degree and Attorney-at-Law status—ideal for corporate law, international law, judiciary, and overseas LLM scholarships.",
            "Entrance exam exemption: State University LLB graduates bypass the competitive Law College Entrance Exam (verify current exemption rules on sllc.ac.lk).",
            "Alternative LLB routes: OUSL LLB (ou.ac.lk), KDU LLB (kdu.ac.lk), and recognized foreign LLB degrees (e.g., University of London) also allow entry to Law College—though foreign LLB holders face additional Law College exams; check sllc.ac.lk."
          ],
          "si": [
            "100% නොමිලේ + සුදුසුකම් දෙකක්: LLB (Hons) උපාධිය සහ Attorney-at-Law දෙකම තියෙන නිසා ආයතනික නීති, ජාත්‍යන්තර නීති, විනිසුරු ධුර සහ විදේශීය LLM ශිෂ්‍යත්වවලට ඉහළම පිළිගැනීමක් ලැබෙනවා.",
            "ප්‍රවේශ විභාගයෙන් නිදහස්: රජයේ විශ්වවිද්‍යාල LLB උපාධිධාරීන්ට Law Entrance Exam ලියන්න ඕනෙ නැහැ (නවතම නිදහස් කිරීම් sllc.ac.lk වෙතින් බලන්න).",
            "විකල්ප LLB මාර්ග: OUSL LLB (ou.ac.lk), KDU LLB (kdu.ac.lk) සහ පිළිගත් විදේශීය LLB උපාධි හරහාද Law College යන්න පුළුවන්—විදේශීය LLB වලට අදාළ විභාග නීති sllc.ac.lk වෙතින් බලන්න."
          ],
          "ta": [
            "100% இலவசம் + இரட்டைத் தகுதி: LLB (Hons) மற்றும் Attorney-at-Law இரண்டும் இருப்பதால் நிறுவன சட்டம், நீதித்துறை மற்றும் வெளிநாட்டு LLM வாய்ப்புகளுக்குச் சிறந்தது.",
            "அனுமதிப் பரீட்சை விலக்கு: அரச பல்கலைக்கழக LLB பட்டதாரிகள் சட்டக் கல்லூரி அனுமதிப் பரீட்சை எழுதத் தேவையில்லை (sllc.ac.lk-இல் உறுதிப்படுத்தவும்).",
            "மாற்று LLB வழிகள்: OUSL LLB (ou.ac.lk), KDU LLB (kdu.ac.lk) மற்றும் அங்கீகரிக்கப்பட்ட வெளிநாட்டு LLB பட்டங்கள் மூலமும் சட்டக் கல்லூரி செல்லலாம்—விதிகளை sllc.ac.lk-இல் சரிபார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Law College vs UGC LLB: Which Path Should You Choose?",
          "si": "4. Law College ද? UGC LLB ද? ඔයාට වඩාත්ම ගැලපෙන මාර්ගය තෝරගන්නේ කොහොමද?",
          "ta": "4. சட்டக் கல்லூரி vs UGC LLB: உங்களுக்கு எது சிறந்தது?"
        },
        "body": {
          "en": "Choosing between Law College vs UGC LLB comes down to your A/L Z-Score, how fast you want to enter the legal profession, and your long-term career goals. If you are already selected for a UGC Law Faculty (Colombo, Peradeniya, or Jaffna), taking the free LLB (Hons) degree is an extraordinary advantage—the academic depth, campus life, and global recognition of an LLB + Attorney-at-Law combination open doors to top corporate law firms and overseas postgraduate degrees.\n\nOn the other hand, if your Z-Score missed UGC Law cutoffs—or you want to start practicing in court 1.5 to 2 years faster at very affordable government fees—sitting the Sri Lanka Law College entrance exam (with 2C + 1S) is a brilliant, time-tested path that has produced many of Sri Lanka's greatest President's Counsel and Supreme Court Judges. Note: Law College exams have historically transitioned toward English-medium requirements as per Gazette rules—verify current medium rules on sllc.ac.lk.",
          "si": "Law College ද, UGC LLB ද කියන එක තීරණය වෙන්නේ ඔයාගේ Z-Score එක, ඔයා කොච්චර ඉක්මනින් නීතිඥයෙක් වෙන්න බලාපොරොත්තු වෙනවද කියන එක සහ ඔයාගේ අනාගත ඉලක්කය මතයි. ඔයාට දැනටමත් කොළඹ, පේරාදෙණිය හෝ යාපනය නීති පීඨයට (UGC LLB) යන්න Z-Score තියෙනවා නම්, නොමිලේ LLB (Hons) උපාධිය ලබාගන්න එක ඉතාම වටිනවා—LLB + Attorney-at-Law දෙකම තිබුණම විදේශීය LLM ශිෂ්‍යත්ව සහ ඉහළ ආයතනික නීති රැකියාවලට ලොකු වාසියක් ලැබෙනවා.\n\nහැබැයි ඔයාට UGC නීති පීඨ කඩඉම් ලකුණ මඟහැරුණා නම්—නැත්නම් අවුරුදු 1.5–2ක් ඉක්මනින්ම නීතිඥවරයෙක් විදියට උසාවියට යන්න ඕනෙ නම්—2C + 1S වලින් නීති විද්‍යාල ප්‍රවේශ විභාගය ලියලා කෙළින්ම යන එක සුපිරිම තේරීමක්! ලංකාවේ ඉන්න ප්‍රමුඛතම ජනාධිපති නීතිඥවරුන් සහ ශ්‍රේෂ්ඨාධිකරණ විනිසුරුවරුන් ගොඩක් දෙනෙක් ආවේ ඒ පාරෙන්. හැබැයි විභාග මාධ්‍ය (ඉංග්‍රීසි/සිංහල/දෙමළ) පිළිබඳ වත්මන් ගැසට් නීති sllc.ac.lk වෙතින් අනිවාර්යයෙන්ම බලාගන්න.",
          "ta": "சட்டக் கல்லூரி vs UGC LLB ஆகிய இரண்டில் எதைத் தேர்ந்தெடுப்பது என்பது உங்கள் Z-Score மற்றும் எதிர்கால இலக்கைப் பொறுத்தது. உங்களுக்கு UGC சட்ட பீடம் (கொழும்பு, பேராதனை அல்லது யாழ்ப்பாணம்) கிடைத்தால், இலவச LLB (Hons) பட்டம் மிகப்பெரிய பலமாக இருக்கும்—LLB + Attorney-at-Law இரண்டும் இருப்பது சர்வதேச சட்டப் படிப்புகளுக்கும் நிறுவன வேலைகளுக்கும் சிறந்தது.\n\nமறுபுறம், UGC வெட்டுப்புள்ளி தவறினால் அல்லது 1.5–2 ஆண்டுகள் விரைவாக நீதிமன்றத்தில் சட்டத்தரணியாகப் பணியாற்ற விரும்பினால், 2C + 1S தகுதியுடன் இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சை எழுதுவது மிகச்சிறந்த வழி! இலங்கையின் பல சிறந்த ஜனாதிபதி சட்டத்தரணிகளும் நீதிபதிகளும் இந்த வழியிலேயே உருவாகியுள்ளனர். பரீட்சை மொழிமூலம் குறித்த நடப்பு விதிகளை sllc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Choose UGC LLB if: You beat the Law (025) cutoff and want a free LLB (Hons) degree alongside Attorney-at-Law status for corporate, academic, or international law.",
            "Choose Direct Law College if: You have 2C + 1S (any stream) and want the fastest, most affordable direct route to practicing as an Attorney-at-Law (~3.5–4 years).",
            "Prepare early for English & IQ: Both the Law Entrance Exam and Law College legal studies reward strong English reading comprehension and analytical reasoning."
          ],
          "si": [
            "UGC LLB තෝරගන්න: ඔයාට Law (025) කඩඉම් ලකුණ තියෙනවා නම් සහ LLB + Attorney-at-Law දෙකම එක්ක ආයතනික හෝ ජාත්‍යන්තර නීති අංශයට යන්න කැමති නම්.",
            "කෙළින්ම Law College තෝරගන්න: ඔයාට 2C + 1S තියෙනවා නම් සහ ඉක්මනින්ම (අවුරුදු 3.5–4කින්) නීතිඥවරයෙක් වෙන්න ඕනෙ නම්.",
            "ඉංග්‍රීසි සහ IQ හදාගන්න: නීති විද්‍යාල ප්‍රවේශ විභාගයට වගේම නීති අධ්‍යාපනයටත් ඉංග්‍රීසි භාෂා හැකියාව ඉතාම වැදගත්."
          ],
          "ta": [
            "UGC LLB-ஐத் தேர்ந்தெடுங்கள்: Law (025) வெட்டுப்புள்ளி கிடைத்து, LLB + Attorney-at-Law இரட்டைத் தகுதியுடன் சர்வதேச/நிறுவன சட்டத் துறைக்குச் செல்ல விரும்பினால்.",
            "நேரடி சட்டக் கல்லூரியைத் தேர்ந்தெடுங்கள்: 2C + 1S இருந்து, விரைவாக (~3.5–4 ஆண்டுகளில்) சட்டத்தரணியாகப் பணியாற்ற விரும்பினால்.",
            "ஆங்கிலம் & IQ தயாராகுங்கள்: அனுமதிப் பரீட்சைக்கும் சட்டப் படிப்புக்கும் வலுவான ஆங்கில அறிவும் பகுப்பாய்வுத் திறனும் மிகவும் அவசியம்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What is the exact 2C 1S requirement Law College enforces for the entrance exam?",
          "si": "නීති විද්‍යාල ප්‍රවේශ විභාගයට අවශ්‍ය 2C + 1S සුදුසුකම හරියටම කොහොමද?",
          "ta": "இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சைக்குத் தேவையான 2C + 1S தகுதி என்ன?"
        },
        "a": {
          "en": "Applicants generally need at least 2 Credit ('C') passes and 1 Ordinary ('S') pass in ONE sitting at the GCE A/L examination (in any stream), plus Credit ('C') passes in English Language and Sinhala/Tamil Language at GCE O/L. Always verify the exact current Gazette rules, age criteria, and exam dates on sllc.ac.lk and doenets.lk.",
          "si": "ඕනෙම A/L විෂය ධාරාවකින් එකම වාරයේදී අවම වශයෙන් 'C' සාමාර්ථ 2ක් සහ 'S' සාමාර්ථ 1ක් (2C + 1S), සහ O/L ඉංග්‍රීසි හා සිංහල/දෙමළ භාෂාවට 'C' සාමාර්ථ තිබිය යුතුය. හැම වසරකම නිවැරදි ගැසට් නීති සහ දින sllc.ac.lk සහ doenets.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "எந்த A/L பிரிவிலும் ஒரே அமர்வில் குறைந்தது 2 'C' மற்றும் 1 'S' சித்தி, அத்துடன் O/L ஆங்கிலம் மற்றும் தமிழ்/சிங்கள மொழியில் 'C' சித்தி அவசியம். நடப்பு வர்த்தமானி விதிகளை எப்போதும் sllc.ac.lk மற்றும் doenets.lk-இல் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "In Law College vs UGC LLB, do UGC LLB graduates still have to go to Sri Lanka Law College?",
          "si": "රජයේ විශ්වවිද්‍යාලයකින් LLB උපාධිය ගත්තත් ආයෙත් ශ්‍රී ලංකා නීති විද්‍යාලයට (Law College) යන්න ඕනෙද?",
          "ta": "UGC பல்கலைக்கழகத்தில் LLB பட்டம் பெற்றாலும் மீண்டும் இலங்கை சட்டக் கல்லூரிக்குச் செல்ல வேண்டுமா?"
        },
        "a": {
          "en": "Yes—if you want to practice as an Attorney-at-Law in Sri Lanka. However, UGC State University LLB graduates are exempted from the Law College Entrance Exam and the first two years, entering directly to sit the Final Year examination and complete the 6-month apprenticeship (confirm current rules on sllc.ac.lk).",
          "si": "ඔව්—නීතිඥවරයෙක් (Attorney-at-Law) විදියට දිවුරුම් දෙන්න නම් යන්නම ඕනෙ. හැබැයි රජයේ විශ්වවිද්‍යාල LLB උපාධිධාරීන්ට ප්‍රවේශ විභාගය සහ පළමු වසර දෙකෙන් නිදහස් වෙලා කෙළින්ම අවසන් වසර (Final Year) විභාගය සහ මාස 6ක ආධුනිකත්වය සම්පූර්ණ කරන්න පුළුවන්.",
          "ta": "ஆம்—இலங்கையில் சட்டத்தரணியாகப் பணியாற்ற விரும்பினால் செல்ல வேண்டும். ஆனால் UGC அரச பல்கலைக்கழக LLB பட்டதாரிகளுக்கு அனுமதிப் பரீட்சை மற்றும் முதல் இரண்டு ஆண்டுகளிலிருந்து விலக்கு அளிக்கப்பட்டு, நேரடியாக இறுதி ஆண்டுப் பரீட்சை மற்றும் 6 மாதப் பயிற்சியை முடிக்கலாம் (sllc.ac.lk-இல் சரிபார்க்கவும்)."
        }
      },
      {
        "q": {
          "en": "Can Science, Commerce, or Technology stream students sit the Sri Lanka Law College entrance exam?",
          "si": "විද්‍යා, වාණිජ හෝ තාක්ෂණ අංශයෙන් A/L කරපු සිසුන්ට නීති විද්‍යාල ප්‍රවේශ විභාගය ලියන්න පුළුවන්ද?",
          "ta": "விஞ்ஞானம், வர்த்தகம் அல்லது தொழில்நுட்பப் பிரிவு மாணவர்கள் சட்டக் கல்லூரி அனுமதிப் பரீட்சை எழுதலாமா?"
        },
        "a": {
          "en": "Yes! The Sri Lanka Law College entrance exam is open to ALL A/L streams—Arts, Commerce, Bio Science, Physical Science, and Technology—as long as you meet the 2C + 1S A/L requirement and O/L language criteria stated in the annual Gazette.",
          "si": "ඔව්, පුළුවන්! කලා, වාණිජ, ජීව විද්‍යා, ගණිත හෝ තාක්ෂණ කියලා වෙනසක් නැතුව 2C + 1S සහ අදාළ O/L භාෂා සුදුසුකම් තියෙන ඕනෙම සිසුවෙක්ට නීති විද්‍යාල ප්‍රවේශ විභාගයට පෙනී සිටින්න පුළුවන්.",
          "ta": "ஆம்! கலை, வர்த்தகம், உயிரியல், கணிதம் அல்லது தொழில்நுட்பம் என எந்த A/L பிரிவினரும் 2C + 1S மற்றும் O/L மொழித் தகுதிகளைப் பூர்த்தி செய்தால் இலங்கை சட்டக் கல்லூரி அனுமதிப் பரீட்சையை எழுதலாம்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Check Your UGC LLB & Law College Eligibility →",
        "si": "ඔබේ UGC LLB සහ නීති විද්‍යාල සුදුසුකම් පරීක්ෂා කරන්න →",
        "ta": "உங்கள் UGC LLB & சட்டக் கல்லூரி தகுதியைச் சரிபார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "kdu-admissions-day-scholars-vs-cadets",
    "image": "/blog/kdu-admissions.jpg",
    "imageAlt": {
      "en": "Illustration comparing Kotelawala Defence University (KDU) Officer Cadet pathway and civilian Day Scholar pathway with Medicine, Engineering, and Law faculty icons",
      "si": "කොතලාවල ආරක්ෂක විශ්වවිද්‍යාලයේ (KDU) කැඩෙට් නිලධාරී සහ දිවා ශිෂ්‍ය (Day Scholar) ප්‍රවේශ මාර්ග සමඟ වෛද්‍ය, ඉංජිනේරු සහ නීති පීඨ නිරූපණය කරන රූපසටහන",
      "ta": "கொத்தலாவல பாதுகாப்புப் பல்கலைக்கழகத்தின் (KDU) இராணுவக் கேடட் மற்றும் சாதாரண மாணவர் (Day Scholar) அனுமதி வழிகளை மருத்துவம், பொறியியல் மற்றும் சட்டப் பீட சின்னங்களுடன் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "KDU admissions Sri Lanka",
      "KDU day scholars fees eligibility",
      "KDU Medicine Engineering intake",
      "KDU විශ්වවිද්‍යාල ප්‍රවේශය",
      "KDU பல்கலைக்கழக அனுமதி"
    ],
    "title": {
      "en": "KDU Admissions Sri Lanka: Officer Cadets vs Day Scholars",
      "si": "KDU විශ්වවිද්‍යාල ප්‍රවේශය: Officer Cadets, Day Scholars ගාස්තු සහ නීති",
      "ta": "KDU பல்கலைக்கழக அனுமதி: Officer Cadets vs Day Scholars & விதிகள்"
    },
    "excerpt": {
      "en": "Explore KDU admissions Sri Lanka for Officer Cadets vs Day Scholars. Check KDU day scholars fees eligibility, KDU Medicine Engineering intake & rules.",
      "si": "KDU විශ්වවිද්‍යාල ප්‍රවේශය ගැන සරලව දැනගන්න. Officer Cadets සහ Day Scholars වෙනස, KDU Medicine, Engineering සුදුසුකම්, ගාස්තු සහ 1.7 නීතිය බලන්න.",
      "ta": "KDU பல்கலைக்கழக அனுமதி வழிகாட்டி: Officer Cadets மற்றும் Day Scholars வேறுபாடு, கட்டணம், KDU Medicine & Engineering தகுதிகள் மற்றும் UGC விதிகளை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. What Makes KDU Unique? (Separate Application from the UGC)",
          "si": "1. KDU කියන්නේ මොන වගේ විශ්වවිද්‍යාලයක්ද? (UGC එකෙන් අයදුම් කරන එකක් නෙවෙයි!)",
          "ta": "1. KDU ஏன் தனித்துவமானது? (UGC-யிலிருந்து தனி விண்ணப்ப முறை)"
        },
        "body": {
          "en": "General Sir John Kotelawala Defence University (KDU) is one of Sri Lanka's most prestigious state universities, operating under the Ministry of Defence with campuses in Ratmalana, Southern Campus (Sooriyawewa), and Werahera (University Hospital). Its degrees are fully recognized by the UGC and relevant professional bodies like the SLMC, IESL, and Sri Lanka Law College.\n\nA crucial point many A/L students miss about KDU admissions Sri Lanka is that you do NOT apply to KDU through the regular UGC Uni-Code portal. KDU conducts its own independent annual intakes—announced directly via official Gazettes and kdu.ac.lk—and accepts students through two distinct local tracks: Enlisted Officer Cadets (free, military) and Day Scholars (fee-levying, civilian).",
          "si": "ශ්‍රීමත් ජෝන් කොතලාවල ආරක්ෂක විශ්වවිද්‍යාලය (KDU) කියන්නේ ආරක්ෂක අමාත්‍යාංශය යටතේ ක්‍රියාත්මක වෙන, ලංකාවේ ඉහළම පිළිගැනීමක් ඇති රජයේ විශ්වවිද්‍යාලයක්. රත්මලාන, දක්ෂිණ මණ්ඩපය (සූරියවැව) සහ වේරහැර (විශ්වවිද්‍යාල රෝහල) යන මණ්ඩපවලින් පිරිනමන KDU උපාධි UGC, SLMC සහ IESL වගේ නිල ආයතනවලින් සම්පූර්ණයෙන්ම පිළිගන්නවා.\n\nගොඩක් A/L සිසුන් වරද්දගන්න තැනක් තමයි මේක: KDU විශ්වවිද්‍යාල ප්‍රවේශය සිද්ධ වෙන්නේ UGC Uni-Code පෝරමය හරහා නෙවෙයි! KDU එකෙන් හැම අවුරුද්දකම වෙනම ගැසට් නිවේදන සහ kdu.ac.lk වෙබ් අඩවිය හරහා අයදුම්පත් කැඳවනවා. දේශීය සිසුන්ට KDU යන්න ප්‍රධාන ක්‍රම දෙකක් තියෙනවා: කැඩෙට් නිලධාරීන් (Officer Cadets - නොමිලේ) සහ දිවා ශිෂ්‍යයන් (Day Scholars - ගාස්තු ගෙවා).",
          "ta": "ஜெனரல் சேர் ஜோன் கொத்தலாவல பாதுகாப்புப் பல்கலைக்கழகம் (KDU) பாதுகாப்பு அமைச்சின் கீழ் இயங்கும் இலங்கையின் மிகவும் மதிப்புமிக்க அரச பல்கலைக்கழகமாகும். இரத்மலானை, தென் வளாகம் (சூரியவெவ) மற்றும் வேரஹெர (பல்கலைக்கழக வைத்தியசாலை) ஆகிய வளாகங்களில் வழங்கப்படும் பட்டங்கள் UGC, SLMC மற்றும் IESL அங்கீகாரம் பெற்றவை.\n\nபல மாணவர்கள் அறியாத முக்கிய விஷயம்: KDU பல்கலைக்கழக அனுமதி வழக்கமான UGC Uni-Code விண்ணப்பம் மூலம் நடைபெறுவதில்லை! KDU தனது சொந்த வருடாந்த விண்ணப்பங்களை அதிகாரப்பூர்வ வர்த்தமானி மற்றும் kdu.ac.lk மூலம் தனியாகக் கோருகிறது. உள்நாட்டு மாணவர்கள் Officer Cadets (இலவசம், இராணுவம்) மற்றும் Day Scholars (கட்டணம் செலுத்திப் படிக்கும் சாதாரண மாணவர்கள்) ஆகிய இரு வழிகளில் இணையலாம்."
        },
        "bullets": {
          "en": [
            "Apply directly at kdu.ac.lk: KDU does not appear on the UGC online Uni-Code form—watch kdu.ac.lk and Sunday newspapers for annual intake notices.",
            "Fast, strike-free graduation: KDU is widely known for strict discipline and completing 3- to 5-year degrees right on schedule without delays.",
            "Recognized state degrees: Graduates receive state university honours degrees recognized locally and internationally."
          ],
          "si": [
            "kdu.ac.lk හරහා කෙළින්ම අයදුම් කරන්න: UGC Uni-Code ලැයිස්තුවේ KDU නැහැ—වාර්ෂික ගැසට් නිවේදන සහ kdu.ac.lk නිතර බලන්න.",
            "නියමිත වෙලාවට උපාධිය: KDU කියන්නේ ඉහළ විනයක් යටතේ, ප්‍රමාදයකින් තොරව නියමිත අවුරුදු ගණනින් උපාධිය ඉවර කරගන්න පුළුවන් විශ්වවිද්‍යාලයක්.",
            "ඉහළ පිළිගැනීම: KDU උපාධිවලට ලංකාවේ වගේම විදේශ රටවලත් රජයේ විශ්වවිද්‍යාල උපාධියක පූර්ණ පිළිගැනීම තියෙනවා."
          ],
          "ta": [
            "kdu.ac.lk மூலம் நேரடியாக விண்ணப்பிக்கவும்: UGC Uni-Code பட்டியலில் KDU இல்லை—வருடாந்த அறிவித்தல்களுக்கு kdu.ac.lk-ஐக் கண்காணிக்கவும்.",
            "குறித்த நேரத்தில் பட்டப்படிப்பு: கடுமையான ஒழுக்கத்துடன் எவ்வித தாமதமுமின்றி குறித்த காலத்தில் பட்டப்படிப்பை முடிக்கலாம்.",
            "அங்கீகரிக்கப்பட்ட அரச பட்டங்கள்: உள்நாட்டிலும் வெளிநாடுகளிலும் முழுமையாக அங்கீகரிக்கப்பட்ட அரச பல்கலைக்கழகப் பட்டங்கள்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Officer Cadets (Free Tri-Forces Path) vs Day Scholars (Fee-Levying)",
          "si": "2. Officer Cadets (නොමිලේ ත්‍රිවිධ හමුදා මාර්ගය) සහ Day Scholars (ගාස්තු ගෙවන සිවිල් සිසුන්) වෙනස",
          "ta": "2. Officer Cadets (இலவச முப்படைப் பாதை) vs Day Scholars (கட்டண மாணவர்கள்)"
        },
        "body": {
          "en": "Understanding the difference between Officer Cadets and Day Scholars is essential before applying. Officer Cadets are enlisted into the Sri Lanka Army, Navy, or Air Force. Their entire degree, hostel accommodation, meals, and uniforms are 100% FREE, and they even receive a monthly cadet allowance—in exchange for completing military training alongside academics and serving as commissioned officers after graduation. Admission requires meeting strict physical, medical, age, and fitness standards plus multi-stage interviews.\n\nDay Scholars, on the other hand, are regular civilian students with NO military service obligation. Under KDU day scholars fees eligibility, you must have at least 3 'S' passes in one A/L sitting (matching the exact UGC subject prerequisites for that degree) and pass KDU's aptitude/interview selection. Day Scholars pay semester-based course fees—never rely on outdated social media fee lists; always check the official current fee schedule directly on kdu.ac.lk.",
          "si": "KDU අයදුම් කරන්න කලින් Officer Cadets සහ Day Scholars අතර වෙනස හරියටම තේරුම් ගන්න ඕනෙ. Officer Cadets විදියට තේරෙන සිසුන් ශ්‍රී ලංකා යුද, නාවික හෝ ගුවන් හමුදාවට බඳවා ගැනෙනවා. එයාලට උපාධිය, නේවාසිකාගාර, කෑම බීම සහ නිල ඇඳුම් 100%ක්ම නොමිලේ ලැබෙන අතර මාසික දීමනාවකුත් හිමි වෙනවා. හැබැයි අධ්‍යාපනයත් එක්ක හමුදා පුහුණුව ලබලා, උපාධියෙන් පස්සේ අධිකාරීලත් නිලධාරියෙක් විදියට සේවය කරන්න ඕනෙ. මේකට උස, වයස, වෛද්‍ය සහ ශාරීරික යෝග්‍යතා පරීක්ෂණ තියෙනවා.\n\nDay Scholars කියන්නේ කිසිම හමුදා බැඳීමක් නැති සාමාන්‍ය සිවිල් සිසුන්. ඔයාට අදාළ උපාධියට ගැලපෙන A/L සුදුසුකම් (අවම 3S සහ විෂය නීති) තියෙනවා නම් සහ KDU අභියෝග්‍යතා/සම්මුඛ පරීක්ෂණය සමත් වුණොත් Day Scholar කෙනෙක් විදියට ඇතුළත් වෙන්න පුළුවන්. Day Scholars ලට පාඨමාලා ගාස්තු ගෙවන්න වෙනවා—සමාජ මාධ්‍යවල තියෙන පරණ ගාස්තු විශ්වාස නොකර, මේ අවුරුද්දේ නිවැරදි ගාස්තු kdu.ac.lk වෙතින්ම බලාගන්න.",
          "ta": "விண்ணப்பிக்கும் முன் Officer Cadets மற்றும் Day Scholars இடையிலான வேறுபாட்டைத் தெளிவாகப் புரிந்துகொள்ள வேண்டும். Officer Cadets இலங்கை இராணுவம், கடற்படை அல்லது விமானப்படையில் இணைக்கப்படுவர். அவர்களுக்குப் பட்டப்படிப்பு, தங்குமிடம், உணவு மற்றும் சீருடைகள் 100% இலவசம்; மாதாந்தக் கொடுப்பனவும் கிடைக்கும். ஆனால் கல்வியுடன் இராணுவப் பயிற்சியும் பெற்று, பட்டப்படிப்புக்குப் பின் அதிகாரியாகப் பணியாற்ற வேண்டும். இதற்குக் கடுமையான உடற்தகுதி, மருத்துவம் மற்றும் வயது நிபந்தனைகள் உள்ளன.\n\nDay Scholars என்பவர்கள் இராணுவப் பணி நிபந்தனை எதுவுமில்லாத சாதாரண மாணவர்கள். அந்தப் பட்டத்திற்குரிய A/L தகுதிகள் (குறைந்தது 3 'S' மற்றும் பாட நிபந்தனைகள்) இருந்து, KDU-வின் தேர்வு/நேர்முகத் தேர்வில் சித்தியடைந்தால் இணையலாம். Day Scholars பாடநெறிக் கட்டணம் செலுத்த வேண்டும்—சமூக வலைத்தளங்களின் பழைய கட்டணங்களை நம்பாமல் எப்போதும் kdu.ac.lk-இல் நடப்புக் கட்டண விவரங்களைச் சரிபார்க்கவும்."
        },
        "bullets": {
          "en": [
            "Officer Cadets: 100% free degree + monthly allowance + guaranteed Tri-Forces officer commission; strict medical, height, age, and fitness tests apply.",
            "Day Scholars: Civilian students paying semester tuition fees (no military bond); open to both local A/L and recognized London/foreign A/L candidates.",
            "Verify exact fees & age limits: Check the latest official Gazette and prospectus on kdu.ac.lk before applying, as fees and age caps vary by intake."
          ],
          "si": [
            "Officer Cadets: 100% නොමිලේ උපාධිය + මාසික දීමනාව + ත්‍රිවිධ හමුදා අධිකාරී පත්වීම; දැඩි වෛද්‍ය, උස, වයස සහ ශාරීරික පරීක්ෂණ ඇත.",
            "Day Scholars: හමුදා සේවා බැඳීමක් නැතිව ගාස්තු ගෙවා ඉගෙනගන්නා සිවිල් සිසුන් (ලංකාවේ A/L සහ London A/L දෙගොල්ලන්ටම අවස්ථා ඇත).",
            "ගාස්තු සහ වයස් සීමා බලන්න: එක් එක් කණ්ඩායමට අදාළ ගාස්තු සහ වයස් සීමා වෙනස් විය හැකි නිසා kdu.ac.lk නිල ගැසට් එක පරීක්ෂා කරන්න."
          ],
          "ta": [
            "Officer Cadets: 100% இலவசப் பட்டம் + மாதாந்தக் கொடுப்பனவு + முப்படை அதிகாரி நியமனம்; கடுமையான மருத்துவம், உயரம், வயது மற்றும் உடற்தகுதிச் சோதனைகள் உண்டு.",
            "Day Scholars: இராணுவப் பணி நிபந்தனையின்றி கட்டணம் செலுத்திப் படிக்கும் சாதாரண மாணவர்கள் (உள்ளூர் A/L மற்றும் London A/L இருவருக்கும் வாய்ப்பு).",
            "கட்டணம் & வயது வரம்புகள்: ஒவ்வொரு சேர்க்கைக்கும் மாறுபடலாம் என்பதால் எப்போதும் kdu.ac.lk அதிகாரப்பூர்வ வர்த்தமானியைச் சரிபார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. KDU Medicine, Engineering, Law & Allied Health Degree Intakes",
          "si": "3. KDU Medicine, Engineering, Law සහ අනෙකුත් ප්‍රධාන උපාධි පාඨමාලා",
          "ta": "3. KDU Medicine, Engineering, Law & ஏனைய முக்கியப் பட்டப்படிப்புகள்"
        },
        "body": {
          "en": "The KDU Medicine Engineering intake is among the most closely watched university announcements in Sri Lanka every year. KDU's Faculty of Medicine (MBBS) trains Officer Cadets as well as foreign/local fee-levying students subject to national policy and Cabinet/UGC approval for each intake—so local students interested in KDU Medicine as Day Scholars MUST verify the current year's official policy and minimum Z-Score/A/L criteria directly on kdu.ac.lk.\n\nBeyond Medicine, KDU offers an impressive lineup of high-demand degrees for both Cadets and Day Scholars: Engineering (Civil, Mechanical, Electrical, Electronics & Telecom, Aeronautical, Marine, Biomedical), Law (LLB), Architecture, Quantity Surveying, Allied Health Sciences (Nursing, Physiotherapy, Pharmacy, MLS, Radiography), Computer Science / Software Engineering / IT, and Management & Logistics.",
          "si": "හැම අවුරුද්දකම ලංකාවේ වැඩිම දෙනෙක් බලාගෙන ඉන්නේ KDU Medicine සහ Engineering ප්‍රවේශ ගැසට් එක එනකම්. KDU වෛද්‍ය පීඨයට (MBBS) කැඩෙට් නිලධාරීන් වගේම, ඒ ඒ අවුරුද්දේ රජයේ ප්‍රතිපත්ති අනුව විදේශීය සහ දේශීය ගාස්තු ගෙවන (Day Scholar) සිසුන් බඳවා ගැනීම සිදු කෙරෙනවා. හැබැයි දේශීය Day Scholar වෛද්‍ය ප්‍රවේශ නීති සහ අවම Z-Score සීමා වාර්ෂිකව වෙනස් විය හැකි නිසා, ඒ පිළිබඳ නවතම නිවේදන kdu.ac.lk වෙතින්ම තහවුරු කරගන්න.\n\nවෛද්‍ය පීඨයට අමතරව KDU හි ඉතා ජනප්‍රිය උපාධි රැසක් තියෙනවා: ඉංජිනේරු (Civil, Mechanical, Electrical, Aeronautical, Marine, Biomedical), නීති උපාධිය (LLB), Architecture, Quantity Surveying (QS), සෞඛ්‍ය විද්‍යා (Nursing, Physiotherapy, Pharmacy, MLS, Radiography), Computer Science / Software Engineering / IT සහ Management & Logistics.",
          "ta": "இலங்கையில் ஒவ்வொரு ஆண்டும் அதிகம் எதிர்பார்க்கப்படும் அறிவித்தல்களில் KDU Medicine மற்றும் Engineering சேர்க்கை முக்கியமானது. KDU மருத்துவ பீடம் (MBBS) இராணுவக் கேடட்களுக்கும், நடப்பு அரச கொள்கைக்கு ஏற்ப வெளிநாட்டு/உள்நாட்டு கட்டண மாணவர்களுக்கும் வாய்ப்புகளை வழங்குகிறது—எனவே உள்நாட்டு Day Scholar மருத்துவச் சேர்க்கை விதிகள் மற்றும் குறைந்தபட்ச Z-Score நிபந்தனைகளை எப்போதும் kdu.ac.lk-இல் உறுதிப்படுத்தவும்.\n\nமருத்துவத்தைத் தவிர, பொறியியல் (Civil, Mechanical, Electrical, Aeronautical, Marine, Biomedical), சட்டம் (LLB), Architecture, Quantity Surveying (QS), Allied Health (Nursing, Physiotherapy, Pharmacy, MLS, Radiography), Computer Science / Software Engineering / IT மற்றும் Management & Logistics ஆகிய சிறந்த பட்டங்களும் KDU-வில் உள்ளன."
        },
        "bullets": {
          "en": [
            "Medicine (MBBS) & Allied Health: Requires Bio, Chemistry, and Physics meeting UGC/SLMC minimum grade standards (C, C, S for Medicine)—confirm local Day Scholar Medicine intake status on kdu.ac.lk.",
            "Engineering & Built Environment: Engineering (Maths + Physics + Chemistry), Architecture, and Quantity Surveying are popular IESL/IQSSL-aligned Day Scholar options.",
            "Law (LLB), IT & Management: Open to qualified Arts, Commerce, Science, and Tech students who meet the specific A/L subject and O/L English/Maths criteria."
          ],
          "si": [
            "Medicine (MBBS) සහ Allied Health: Biology, Chemistry, Physics සමඟ UGC/SLMC අවම සාමාර්ථ (Medicine සඳහා C, C, S) අවශ්‍යයි—දේශීය Day Scholar Medicine තත්ත්වය kdu.ac.lk වෙතින් බලන්න.",
            "ඉංජිනේරු, Architecture සහ QS: Maths සිසුන් අතර ඉතා ජනප්‍රිය, ඉහළ වෘත්තීය පිළිගැනීමක් ඇති Day Scholar උපාධි වේ.",
            "Law (LLB), IT සහ Management: අදාළ A/L විෂය සහ O/L English/Maths සුදුසුකම් සපුරන කලා, වාණිජ, විද්‍යා සහ තාක්ෂණ සිසුන්ට විවෘතයි."
          ],
          "ta": [
            "Medicine (MBBS) & Allied Health: Biology, Chemistry, Physics மற்றும் UGC/SLMC குறைந்தபட்ச சித்திகள் (Medicine-க்கு C, C, S) அவசியம்—உள்நாட்டு Day Scholar நிலையை kdu.ac.lk-இல் பார்க்கவும்.",
            "பொறியியல், Architecture & QS: கணிதப் பிரிவு மாணவர்களிடையே மிகவும் பிரபலமான, தொழிற்சார் அங்கீகாரம் கொண்ட Day Scholar பட்டங்கள்.",
            "Law (LLB), IT & Management: உரிய A/L மற்றும் O/L English/Maths தகுதிகள் கொண்ட கலை, வர்த்தகம், விஞ்ஞானம் மற்றும் தொழில்நுட்ப மாணவர்களுக்குத் திறந்துள்ளது."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Crucial UGC Section 1.7 Rule If You Plan a 2nd Shy",
          "si": "4. ඔයා 2nd Shy ලියන්න ඉන්නවා නම් මතක තියාගන්නම ඕනෙ UGC 1.7 නීතිය!",
          "ta": "4. 2nd Shy திட்டமிட்டால் அவசியம் தெரிந்து கொள்ள வேண்டிய UGC பிரிவு 1.7 விதி"
        },
        "body": {
          "en": "Before accepting a KDU placement while waiting for your 2nd Shy or UGC selection, check Section 1.7 of the official Sri Lanka UGC Admissions Handbook (2025/2026) carefully. Under UGC Section 1.7, registering as a free-education Enlisted Officer Cadet at KDU permanently disqualifies you from future internal admission to a free UGC State University.\n\nBecause fee-levying Day Scholar programmes are self-financed rather than free state placements, check the exact wording of Section 1.7 on ugc.ac.lk (and KDU's own withdrawal/refund policy on kdu.ac.lk) before signing any registration form if you are still hoping to transfer to a free UGC State University later.",
          "si": "2nd Shy ලියන්න හෝ UGC තේරීම් එනකම් බලාගෙන ඉන්න අතරේ KDU ලියාපදිංචි වෙන්න කලින්, UGC අත්පොතේ (2025/2026) 1.7 වගන්තිය අනිවාර්යයෙන්ම මතක තියාගන්න. නිල UGC 1.7 නීතියට අනුව, ඔයා KDU එකේ නොමිලේ ඉගෙනගන්නා කැඩෙට් නිලධාරියෙක් (Enlisted Officer Cadet) විදියට ලියාපදිංචි වුණොත්, ආයෙත් කවදාවත් නොමිලේ UGC රජයේ විශ්වවිද්‍යාලයකට අයදුම් කරන්න බැහැ.\n\nDay Scholar පාඨමාලා ගාස්තු ගෙවා හදාරන පාඨමාලා වුණත්, පසුව UGC විශ්වවිද්‍යාලයකට මාරු වෙන්න හිතාගෙන ඉන්නවා නම් ලියාපදිංචි වෙන්න කලින් ugc.ac.lk හි 1.7 වගන්තියේ නිවැරදි කොන්දේසි සහ kdu.ac.lk හි ගාස්තු ආපසු ගෙවීමේ නීති හොඳින් කියවලා බලන්න.",
          "ta": "2nd Shy எழுத அல்லது UGC தெரிவுக்காகக் காத்திருக்கும்போது KDU-வில் பதிவு செய்யும் முன், UGC அனுமதி கையேட்டின் (2025/2026) பிரிவு 1.7-ஐக் கவனமாகப் படிக்கவும். பிரிவு 1.7-இன் கீழ், KDU-வில் இலவசக் கல்வியின் கீழ் Enlisted Officer Cadet ஆகப் பதிவு செய்தால், எதிர்காலத்தில் இலவச UGC அரச பல்கலைக்கழக உள்வாரி அனுமதிக்கு நிரந்தரமாகத் தகுதியிழப்பீர்கள்.\n\nDay Scholar பாடநெறிகள் கட்டணம் செலுத்திப் படிப்பவை என்றாலும், பின்னர் இலவச UGC பல்கலைக்கழகத்திற்கு மாற எண்ணினால், பதிவு செய்யும் முன் ugc.ac.lk பிரிவு 1.7 மற்றும் kdu.ac.lk கட்டணத் திருப்பிச் செலுத்தல் விதிகளை உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Officer Cadet = UGC Section 1.7 restriction: Enlisting as a KDU Officer Cadet blocks future free UGC State University admission.",
            "Compare your full options first: Check your UGC Z-Score matches alongside KDU Day Scholar, OUSL, and IFSLS 0% loan options before paying any registration fee.",
            "Read KDU's refund policy: Day Scholar registration and semester fees are often non-refundable once classes begin—verify directly on kdu.ac.lk."
          ],
          "si": [
            "Officer Cadet = UGC 1.7 තහනම: කැඩෙට් නිලධාරියෙක් විදියට ලියාපදිංචි වීමෙන් අනාගත නොමිලේ UGC සරසවි වරම අහිමි වේ.",
            "හැම විකල්පයක්ම සසඳන්න: මුදල් ගෙවන්න කලින් ඔයාගේ Z-Score එකට ලැබෙන UGC උපාධි, KDU Day Scholar, OUSL සහ 0% IFSLS ණය විකල්ප සසඳලා බලන්න.",
            "ගාස්තු නීති බලන්න: Day Scholar ලියාපදිංචි ගාස්තු සහ වාර ගාස්තු පසුව ආපසු නොගෙවන අවස්ථා තියෙන නිසා kdu.ac.lk වෙතින් තහවුරු කරගන්න."
          ],
          "ta": [
            "Officer Cadet = UGC பிரிவு 1.7 தடை: இராணுவக் கேடட் ஆகப் பதிவு செய்தால் எதிர்கால இலவச UGC அனுமதி கிடைக்காது.",
            "அனைத்து வழிகளையும் ஒப்பிடுங்கள்: கட்டணம் செலுத்தும் முன் உங்கள் UGC Z-Score வாய்ப்புகள், KDU Day Scholar, OUSL மற்றும் IFSLS 0% கடன் ஆகியவற்றை ஒப்பிடுங்கள்.",
            "கட்டண விதிகளைப் படிக்கவும்: Day Scholar பதிவு மற்றும் தவணைக் கட்டணங்கள் திருப்பித் தரப்படாமல் போகலாம்—kdu.ac.lk-இல் சரிபார்க்கவும்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How do I apply for KDU admissions Sri Lanka—through UGC or directly?",
          "si": "KDU විශ්වවිද්‍යාල ප්‍රවේශය සඳහා අයදුම් කරන්නේ UGC හරහාද, නැත්නම් කෙළින්මද?",
          "ta": "KDU பல்கலைக்கழக அனுமதிக்கு UGC மூலம் விண்ணப்பிக்க வேண்டுமா அல்லது நேரடியாகவா?"
        },
        "a": {
          "en": "You apply directly to KDU through its official portal at kdu.ac.lk when the annual intake is gazetted—NOT through the UGC online Uni-Code application. Both Officer Cadet and Day Scholar intakes have separate announcements and closing dates on kdu.ac.lk.",
          "si": "කෙළින්ම KDU වෙත අයදුම් කරන්න ඕනෙ—UGC ඔන්ලයින් Uni-Code අයදුම්පතෙන් නෙවෙයි. වාර්ෂික ගැසට් නිවේදනය නිකුත් වුණාම kdu.ac.lk වෙබ් අඩවිය හරහා Officer Cadet සහ Day Scholar ප්‍රවේශ සඳහා වෙන වෙනම අයදුම් කරන්න පුළුවන්.",
          "ta": "UGC இணையவழி விண்ணப்பம் மூலம் அல்ல—வருடாந்த வர்த்தமானி அறிவித்தல் வெளியானதும் kdu.ac.lk இணையதளம் வழியாக நேரடியாக KDU-க்கு விண்ணப்பிக்க வேண்டும். Officer Cadet மற்றும் Day Scholar சேர்க்கைகளுக்குத் தனித்தனி அறிவித்தல்கள் வெளியாகும்."
        }
      },
      {
        "q": {
          "en": "What is the KDU day scholars fees eligibility for Engineering, Law, and IT?",
          "si": "KDU Day Scholars විදියට Engineering, Law සහ IT වලට යන්න ඕනෙ සුදුසුකම් මොනවද?",
          "ta": "Engineering, Law மற்றும் IT பாடங்களுக்கு KDU Day Scholars தகுதி என்ன?"
        },
        "a": {
          "en": "Day Scholars must generally obtain at least 3 'S' passes in one sitting at the GCE A/L exam in the relevant subject stream (matching UGC prerequisites for Engineering, Law, IT, or Allied Health), meet required O/L English/Maths grades, and pass KDU's aptitude test/interview. Always verify exact degree prerequisites and current semester fees on kdu.ac.lk.",
          "si": "සාමාන්‍යයෙන් අදාළ විෂය ධාරාවෙන් එකම වාරයේදී අවම A/L 'S' සාමාර්ථ 3ක් (Engineering, Law, IT හෝ Allied Health සඳහා අදාළ UGC විෂය සුදුසුකම්), අවශ්‍ය O/L English/Maths සාමාර්ථ සහ KDU අභියෝග්‍යතා/සම්මුඛ පරීක්ෂණය සමත් වීම අවශ්‍යයි. නිවැරදි සුදුසුකම් සහ වාර ගාස්තු kdu.ac.lk වෙතින් බලන්න.",
          "ta": "பொதுவாக அந்தந்தப் பாடப் பிரிவில் ஒரே அமர்வில் 3 'S' சித்திகள் (UGC பாடத் தகுதிகளுக்கு ஏற்ப), தேவையான O/L English/Maths சித்திகள் மற்றும் KDU உளச்சார்பு/நேர்முகத் தேர்வில் சித்தியடைவது அவசியம். துல்லியமான தகுதிகள் மற்றும் கட்டணங்களை kdu.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      },
      {
        "q": {
          "en": "Does registering at KDU disqualify me from UGC State Universities on a 2nd Shy?",
          "si": "KDU එකේ ලියාපදිංචි වුණොත් 2nd Shy එකෙන් UGC රජයේ විශ්වවිද්‍යාලයකට යන එක තහනම් වෙනවද?",
          "ta": "KDU-வில் பதிவு செய்தால் 2nd Shy-இல் UGC அரச பல்கலைக்கழகத்திற்குச் செல்ல முடியாதா?"
        },
        "a": {
          "en": "Under Section 1.7 of the UGC Admissions Handbook (2025/2026), registering as an Enlisted Officer Cadet (free education) at KDU permanently disqualifies you from future internal UGC State University admission. If you are considering a fee-levying Day Scholar programme while planning a 2nd Shy, verify the latest Section 1.7 wording directly on ugc.ac.lk before registering.",
          "si": "UGC අත්පොතේ (2025/2026) 1.7 වගන්තිය අනුව, KDU එකේ නොමිලේ ඉගෙනගන්නා කැඩෙට් නිලධාරියෙක් (Enlisted Officer Cadet) විදියට ලියාපදිංචි වුණොත් ආයෙත් UGC රජයේ විශ්වවිද්‍යාලයකට යන්න බැහැ. 2nd Shy ලියන ගමන් ගාස්තු ගෙවා Day Scholar කෙනෙක් වෙන්න හිතනවා නම්, ලියාපදිංචි වෙන්න කලින් ugc.ac.lk හි නවතම 1.7 වගන්තිය පරීක්ෂා කරගන්න.",
          "ta": "UGC கையேட்டின் (2025/2026) பிரிவு 1.7-இன் படி, KDU-வில் இலவச Enlisted Officer Cadet ஆகப் பதிவு செய்தால் எதிர்காலத்தில் இலவச UGC அரச பல்கலைக்கழக அனுமதி கிடைக்காது. 2nd Shy திட்டமிட்டு Day Scholar ஆகச் சேர நினைத்தால், பதிவு செய்யும் முன் ugc.ac.lk-இல் சமீபத்திய பிரிவு 1.7 விதியை உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Compare Your UGC, KDU & Alternative Pathways →",
        "si": "ඔබේ UGC, KDU සහ විකල්ප උපාධි මාර්ග සසඳා බලන්න →",
        "ta": "உங்கள் UGC, KDU & மாற்றுப் பட்ட வழிகளை ஒப்பிடவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "moh-nursing-nts-and-paramedical-guide",
    "image": "/blog/moh-nursing-nts.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lanka Ministry of Health Nurses Training School (NTS) and paramedical careers featuring a nursing cap, laboratory microscope, pharmacy mortar, and government hospital building",
      "si": "ශ්‍රී ලංකා සෞඛ්‍ය අමාත්‍යාංශයේ රජයේ හෙද පුහුණු පාසල් (NTS) සහ අතුරු වෛද්‍ය පාඨමාලා නිරූපණය කරන හෙද හිස්වැසුම, අන්වීක්ෂය, ඖෂධවේදය සහ රජයේ රෝහලක් සහිත රූපසටහන",
      "ta": "இலங்கை சுகாதார அமைச்சின் அரச தாதியர் பயிற்சிப் பாடசாலை (NTS) மற்றும் துணை மருத்துவப் பாடநெறிகளைக் காட்டும் தாதியர் தொப்பி, நுண்ணோக்கி, மருந்தகம் மற்றும் அரச வைத்தியசாலை விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "NTS Nursing Sri Lanka Gazette",
      "MOH paramedical diplomas Pharmacy MLT",
      "government nursing allowance Sri Lanka",
      "රජයේ හෙද පුහුණු පාසල් NTS",
      "அரச தாதியர் பயிற்சி NTS"
    ],
    "title": {
      "en": "NTS Nursing Sri Lanka Gazette & MOH Paramedical Diplomas",
      "si": "රජයේ හෙද පුහුණු පාසල් (NTS) සහ MOH අතුරු වෛද්‍ය ඩිප්ලෝමා මාර්ගෝපදේශය",
      "ta": "அரச தாதியர் பயிற்சி (NTS) & MOH துணை மருத்துவ டிப்ளோமா வழிகாட்டி"
    },
    "excerpt": {
      "en": "Learn NTS Nursing Sri Lanka Gazette rules, MOH paramedical diplomas Pharmacy MLT eligibility, government nursing allowance Sri Lanka & hospital jobs.",
      "si": "රජයේ හෙද පුහුණු පාසල් (NTS) ගැසට් නීති, MOH අතුරු වෛද්‍ය ඩිප්ලෝමා (Pharmacy, MLT, Physio), මාසික දීමනා සහ ස්ථිර රජයේ රැකියා විස්තර මෙතනින් බලන්න.",
      "ta": "அரச தாதியர் பயிற்சி (NTS) வர்த்தமானி விதிகள், MOH துணை மருத்துவ டிப்ளோமாக்கள் (Pharmacy, MLT), மாதாந்தக் கொடுப்பனவு மற்றும் அரச வேலைவாய்ப்புகளை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Why MOH NTS Nursing & Paramedical Diplomas Are Top Bio Stream Pathways",
          "si": "1. රජයේ හෙද පුහුණු පාසල් (NTS) සහ අතුරු වෛද්‍ය ඩිප්ලෝමා මෙච්චර ජනප්‍රිය ඇයි?",
          "ta": "1. அரச தாதியர் பயிற்சி (NTS) & துணை மருத்துவ டிப்ளோமாக்கள் ஏன் சிறந்த தேர்வுகள்?"
        },
        "body": {
          "en": "If you studied GCE A/L Biology (or Physical Science for selected technical roles) and missed a UGC State University cutoff, the Ministry of Health (MOH) offers one of the most secure, respected free career pathways in Sri Lanka. Unlike regular university degrees where you hunt for a job after graduating, MOH Nurses Training Schools (NTS) and Professions Supplementary to Medicine (PSM / Paramedical) diplomas train you directly for Sri Lanka's national hospital system.\n\nEven better, training is 100% FREE—and trainees receive a monthly government nursing allowance Sri Lanka (or paramedical student stipend) throughout the training period. After completing the 2- to 3-year diploma and final Ministry exams, graduates are eligible for permanent, pensionable government healthcare appointments across Sri Lanka's hospitals.",
          "si": "ඔයා A/L ජීව විද්‍යා (Bio) අංශයෙන් (හෝ ඇතැම් පාඨමාලා සඳහා Maths අංශයෙන්) විභාගය පාස් වෙලා, UGC රජයේ කැම්පස් කඩඉම් ලකුණ මඟහැරුණා නම්—සෞඛ්‍ය අමාත්‍යාංශය (MOH) හරහා ලැබෙන රජයේ හෙද පුහුණු පාසල් (NTS) සහ අතුරු වෛද්‍ය (Paramedical / PSM) ඩිප්ලෝමා තමයි ලංකාවේ තියෙන ආරක්ෂිතම සහ ඉහළම පිළිගැනීමක් ඇති රැකියා මාර්ගයක්.\n\nමේ පුහුණුව 100%ක්ම නොමිලේ වගේම, පුහුණුව ලබන වසර 2–3 පුරාවටම සිසුන්ට රජයෙන් මාසික දීමනාවකුත් (Student Allowance) හිමි වෙනවා. පුහුණුව සහ අවසන් විභාග සාර්ථකව ඉවර කළාම රජයේ රෝහල් පද්ධතියේ ස්ථිර, විශ්‍රාම වැටුප් සහිත රජයේ පත්වීමකට සෘජුවම සුදුසුකම් ලබනවා.",
          "ta": "நீங்கள் உயர்தர உயிரியல் (Bio) பிரிவில் (அல்லது சில பாடநெறிகளுக்குக் கணிதப் பிரிவில்) சித்தியடைந்து UGC பல்கலைக்கழக வெட்டுப்புள்ளியைத் தவறவிட்டிருந்தால், சுகாதார அமைச்சு (MOH) வழங்கும் அரச தாதியர் பயிற்சிப் பாடசாலைகள் (NTS) மற்றும் துணை மருத்துவ (Paramedical / PSM) டிப்ளோமாக்கள் இலங்கையின் மிகச்சிறந்த பாதுகாப்பான தொழில் வழியாகும்.\n\nஇந்தப் பயிற்சி 100% இலவசம் என்பதுடன், பயிற்சி பெறும் 2–3 ஆண்டுகளும் மாணவர்களுக்கு அரசாங்கத்தின் மாதாந்தக் கொடுப்பனவும் வழங்கப்படும். பயிற்சி மற்றும் இறுதிப் பரீட்சைகளை வெற்றிகரமாக முடித்த பிறகு, அரச வைத்தியசாலைகளில் நிரந்தர அரச நியமனங்களுக்குத் தகுதி பெறுவீர்கள்."
        },
        "bullets": {
          "en": [
            "100% Free + Monthly Allowance: Trainees receive a monthly student allowance during training (verify exact current allowance rates in the latest MOH Gazette on health.gov.lk).",
            "Direct Government Career: Trains you specifically for Sri Lanka's public health service—plus strong international demand for experienced nurses and allied health staff.",
            "Apply via Official Gazette ONLY: MOH intakes are NOT on the UGC Uni-Code portal; applications open directly via official Gazettes and health.gov.lk."
          ],
          "si": [
            "100% නොමිලේ + මාසික දීමනාව: පුහුණු කාලය පුරාවටම මාසික ශිෂ්‍ය දීමනාවක් හිමි වේ (නවතම දීමනා ප්‍රමාණය health.gov.lk හි නිල ගැසට් එකෙන් බලන්න).",
            "ස්ථිර රජයේ රැකියාව: පුහුණුවෙන් පසු රජයේ රෝහල් සේවයට ඇතුළත් විය හැකි අතර, පළපුරුද්ද සමඟ විදේශීය රැකියා අවස්ථාද බහුලයි.",
            "නිල ගැසට් එකෙන් පමණක් අයදුම් කරන්න: මේවා UGC Uni-Code පෝරමයේ නැහැ—අයදුම්පත් කැඳවන්නේ නිල ගැසට් නිවේදන සහ health.gov.lk හරහා පමණයි."
          ],
          "ta": [
            "100% இலவசம் + மாதாந்தக் கொடுப்பனவு: பயிற்சி காலத்தில் மாதாந்த மாணவர் கொடுப்பனவு வழங்கப்படும் (நடப்புத் தொகையை health.gov.lk வர்த்தமானியில் சரிபார்க்கவும்).",
            "நிரந்தர அரச வேலை: பயிற்சிக்குப் பின் அரச வைத்தியசாலை சேவையில் இணையலாம்; அனுபவத்துடன் வெளிநாட்டு வேலைவாய்ப்புகளும் அதிகம்.",
            "அதிகாரப்பூர்வ வர்த்தமானி மூலம் மட்டுமே விண்ணப்பிக்கவும்: இவை UGC Uni-Code பட்டியலில் இல்லை—health.gov.lk மற்றும் வர்த்தமானி மூலம் தனியாக விண்ணப்பிக்க வேண்டும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. NTS Nursing Sri Lanka Gazette Rules (A/L, O/L, Age & Physical Criteria)",
          "si": "2. රජයේ හෙද පුහුණු පාසල් (NTS Nursing) ගැසට් නීති: A/L, O/L, වයස සහ උස",
          "ta": "2. அரச தாதியர் பயிற்சி (NTS Nursing) வர்த்தமானி விதிகள்: A/L, O/L, வயது & உயரம்"
        },
        "body": {
          "en": "The 3-year Diploma in Nursing is conducted across Sri Lanka's islandwide Nurses Training Schools (NTS)—including Colombo, Kandy, Galle, Jaffna, Batticaloa, Kurunegala, Anuradhapura, Badulla, Ratnapura, Kalutara, Matara, Ampara, Vavuniya, and more. Because thousands of students apply for every intake, the NTS Nursing Sri Lanka Gazette enforces strict academic, age, marital status, and physical eligibility rules.\n\nTypically, applicants must have passed 3 GCE A/L subjects in ONE sitting in the Bio Science stream (specific Gazette intakes may also accept Physics/Chemistry/Biology or Agriculture combinations—always check the exact Gazette wording), plus 6 GCE O/L passes in not more than 2 sittings including Credit passes, and mandatory passes in O/L Mathematics, Science, English, and First Language (Sinhala/Tamil). Unmarried status, age limits (typically 18–28 years), and minimum height requirements are also strictly checked at the interview.",
          "si": "වසර 3ක රජයේ හෙද ඩිප්ලෝමාව කොළඹ, මහනුවර, ගාල්ල, යාපනය, මඩකලපුව, කුරුණෑගල, අනුරාධපුරය, බදුල්ල, රත්නපුර, කළුතර, මාතර, අම්පාර, වවුනියාව ඇතුළු දිවයින පුරා රජයේ හෙද පුහුණු පාසල්වල (NTS) පැවැත්වෙනවා. හැම කණ්ඩායමකටම විශාල පිරිසක් අයදුම් කරන නිසා ගැසට් නිවේදනයේ සඳහන් නීති ඉතාම තදින් පරීක්ෂා කරනවා.\n\nසාමාන්‍යයෙන් ජීව විද්‍යා විෂය ධාරාවෙන් එකම වාරයේදී A/L විෂයයන් 3ක් සමත් වී තිබීම (සහ නිල ගැසට් එකේ සඳහන් විෂය සංයෝජන), සහ දෙවරකට නොවැඩි වාර ගණනකදී O/L Maths, Science, English සහ මව්බස ඇතුළුව විෂයයන් 6ක් සමත් වී තිබීම අනිවාර්යයි. ඊට අමතරව අවිවාහක බව, වයස් සීමාව (සාමාන්‍යයෙන් අවුරුදු 18–28) සහ අවම උස ප්‍රමාණය සම්මුඛ පරීක්ෂණයේදී හරියටම මනිනවා—හැම වසරකම නිවැරදි කොන්දේසි health.gov.lk ගැසට් එකෙන් තහවුරු කරගන්න.",
          "ta": "3 ஆண்டு தாதியர் டிப்ளோமா கொழும்பு, கண்டி, காலி, யாழ்ப்பாணம், மட்டக்களப்பு, குருநாகல், அனுராதபுரம், பதுளை, இரத்தினபுரி, களுத்துறை, மாத்தறை, அம்பாறை, வவுனியா உள்ளிட்ட நாடளாவிய தாதியர் பயிற்சிப் பாடசாலைகளில் (NTS) நடத்தப்படுகிறது. ஒவ்வொரு சேர்க்கைக்கும் அதிகமானோர் விண்ணப்பிப்பதால் வர்த்தமானி நிபந்தனைகள் கண்டிப்பாகப் பின்பற்றப்படும்.\n\nபொதுவாக உயிரியல் பிரிவில் ஒரே அமர்வில் 3 A/L பாடங்களில் சித்தியடைந்திருக்க வேண்டும்; மேலும் 2 அமர்வுகளுக்கு மிகாமல் O/L Maths, விஞ்ஞானம், English மற்றும் தாய்மொழி உட்பட 6 பாடங்களில் சித்தியடைந்திருக்க வேண்டும். திருமணமாகாதவராக இருத்தல், வயது வரம்பு (பொதுவாக 18–28) மற்றும் குறைந்தபட்ச உயரம் ஆகியவையும் நேர்முகத் தேர்வில் சரிபார்க்கப்படும்—நடப்பு விதிகளை எப்போதும் health.gov.lk வர்த்தமானியில் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "A/L & Z-Score selection: Selection among qualified applicants is generally merit/district Z-Score based for the specific A/L exam years called in that Gazette.",
            "Strict O/L gate: Missing O/L Mathematics, Science, English, or First Language automatically disqualifies you from NTS Nursing.",
            "Age, height & medical: Confirm exact minimum height (typically ~4'10\" / 147.3 cm for females and taller for males—varies by Gazette), age cap, and unmarried rule directly on health.gov.lk."
          ],
          "si": [
            "A/L සහ Z-Score තෝරාගැනීම: ගැසට් නිවේදනයේ කැඳවන A/L වර්ෂවල සුදුසුකම් ලත් අයදුම්කරුවන් අතරින් සාමාන්‍යයෙන් Z-Score පිළිවෙළ අනුව තෝරා ගැනේ.",
            "O/L අනිවාර්යයි: O/L Maths, Science, English හෝ මව්බස අසමත් නම් NTS හෙද පාඨමාලාවට අයදුම් කරන්න බැහැ.",
            "වයස, උස සහ වෛද්‍ය පරීක්ෂණය: අදාළ වසරේ ගැසට් නිවේදනයේ ඇති අවම උස, වයස් සීමාව සහ අවිවාහක කොන්දේසිය health.gov.lk වෙතින් හරියටම බලන්න."
          ],
          "ta": [
            "A/L & Z-Score தெரிவு: வர்த்தமானியில் கோரப்படும் A/L ஆண்டுகளின் தகுதியான விண்ணப்பதாரர்களிடையே Z-Score அடிப்படையில் தெரிவு நடைபெறும்.",
            "O/L கட்டாயம்: O/L Maths, விஞ்ஞானம், English அல்லது தாய்மொழி இல்லாவிட்டால் NTS-க்கு விண்ணப்பிக்க முடியாது.",
            "வயது, உயரம் & மருத்துவம்: நடப்பு வர்த்தமானியில் குறிப்பிடப்படும் குறைந்தபட்ச உயரம், வயது மற்றும் திருமணமாகாத நிலை ஆகியவற்றை health.gov.lk-இல் உறுதிப்படுத்தவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. MOH Paramedical Diplomas: Pharmacy, MLT, Radiography, Physiotherapy & PHI",
          "si": "3. MOH අතුරු වෛද්‍ය ඩිප්ලෝමා (Paramedical): Pharmacy, MLT, Radiography, Physio සහ PHI",
          "ta": "3. MOH துணை மருத்துவ டிப்ளோமாக்கள்: Pharmacy, MLT, Radiography, Physio & PHI"
        },
        "body": {
          "en": "Beyond nursing, the Ministry of Health gazettes a major intake for MOH paramedical diplomas Pharmacy MLT and related Professions Supplementary to Medicine (PSM) plus Paramedical Services (such as Public Health Inspectors - PHI and Public Health Midwives - PHM). These 2-year (or 1.5–2 year) full-time government diplomas are among Sri Lanka's highest-demand healthcare qualifications.\n\nCrucially, different MOH paramedical diplomas enforce different A/L subject-grade rules! For example, Pharmacist and Medical Laboratory Technologist (MLT) diplomas typically require Bio Science passes with specific Credit ('C') passes in Chemistry or Biology, while Radiographer diplomas often require Physics (open to both Bio and Physical Science candidates), and Occupational Therapy / Physiotherapy have their own specific subject criteria. Always read the exact Gazette table for each post on health.gov.lk.",
          "si": "හෙද පාඨමාලාවට අමතරව සෞඛ්‍ය අමාත්‍යාංශය මගින් කැඳවන අනිත් ඉහළම පිළිගැනීමක් ඇති පාඨමාලා තමයි MOH අතුරු වෛද්‍ය ඩිප්ලෝමා (Paramedical / PSM). ඖෂධවේදී (Pharmacist), වෛද්‍ය රසායනාගාර තාක්ෂණවේදී (MLT), විකිරණවේදී (Radiographer), භෞතචිකිත්සක (Physiotherapist), වෘත්තීය චිකිත්සක (Occupational Therapist) සහ මහජන සෞඛ්‍ය පරීක්ෂක (PHI) කියන වසර 2ක පූර්ණ කාලීන ඩිප්ලෝමා මෙයට ඇතුළත්.\n\nහැබැයි හොඳට මතක තියාගන්න: මේ එක එක පාඨමාලාවට ඉල්ලන A/L සාමාර්ථ වෙනස්! උදාහරණයක් විදියට, Pharmacy සහ MLT වලට සාමාන්‍යයෙන් Chemistry හෝ Biology වලට 'C' සාමාර්ථයක් අවශ්‍ය වෙනවා. Radiographer පාඨමාලාවට Physics අවශ්‍ය නිසා Bio වගේම Maths සිසුන්ටත් අයදුම් කරන්න පුළුවන්. හැම පාඨමාලාවකම නිවැරදි විෂය නීති health.gov.lk ගැසට් නිවේදනයෙන් බලාගන්න.",
          "ta": "தாதியர் பயிற்சியைத் தவிர, சுகாதார அமைச்சு MOH துணை மருத்துவ டிப்ளோமாக்களுக்கான (PSM / Paramedical) முக்கிய சேர்க்கைகளை வர்த்தமானியில் அறிவிக்கிறது. மருந்தாளுநர் (Pharmacist), மருத்துவ ஆய்வகத் தொழில்நுட்பவியலாளர் (MLT), கதிரியக்கவியலாளர் (Radiographer), இயன்மருத்துவர் (Physiotherapist), தொழில்சார் சிகிச்சையாளர் மற்றும் பொது சுகாதாரப் பரிசோதகர் (PHI) ஆகிய 2 ஆண்டு முழுநேர டிப்ளோமாக்கள் இதில் அடங்கும்.\n\nமுக்கியமாக, ஒவ்வொரு துணை மருத்துவ டிப்ளோமாவுக்கும் வெவ்வேறு A/L பாட நிபந்தனைகள் உள்ளன! உதாரணமாக Pharmacy மற்றும் MLT ஆகியவற்றுக்கு Chemistry அல்லது Biology-இல் 'C' சித்தி தேவைப்படலாம்; Radiographer-க்கு Physics அவசியம் என்பதால் Bio மற்றும் Maths மாணவர்கள் இருவரும் விண்ணப்பிக்கலாம். ஒவ்வொரு பதவிக்குமான சரியான விதிகளை health.gov.lk வர்த்தமானியில் பார்க்கவும்."
        },
        "bullets": {
          "en": [
            "PSM Diplomas (2 Years): Pharmacist, Medical Laboratory Technologist (MLT), Physiotherapist, Radiographer, Occupational Therapist, and Dental Therapist.",
            "Paramedical & Public Health (1.5–2 Years): Public Health Inspector (PHI - male candidates), Public Health Midwife (PHM - female candidates), Cardiographer, and EEG/ECG Recordist.",
            "Check Chemistry/Physics 'C' rules: Several PSM courses require a Credit ('C') in Chemistry, Biology, or Physics—verify every post's exact requirement in the official MOH Gazette."
          ],
          "si": [
            "PSM ඩිප්ලෝමා (වසර 2): ඖෂධවේදී (Pharmacist), MLT, භෞතචිකිත්සක (Physiotherapist), විකිරණවේදී (Radiographer), වෘත්තීය චිකිත්සක සහ දන්ත චිකිත්සක.",
            "මහජන සෞඛ්‍ය පාඨමාලා: මහජන සෞඛ්‍ය පරීක්ෂක (PHI - පිරිමි), පවුල් සෞඛ්‍ය සේවා නිලධාරිනී (PHM - ගැහැනු) සහ ECG කාර්මික ශිල්පී.",
            "'C' සාමාර්ථ නීති බලන්න: බොහෝ PSM පාඨමාලාවලට Chemistry, Biology හෝ Physics 'C' සාමාර්ථයක් අවශ්‍ය නිසා නිල ගැසට් වගුව හරියටම කියවන්න."
          ],
          "ta": [
            "PSM டிப்ளோமாக்கள் (2 ஆண்டுகள்): Pharmacist, MLT, Physiotherapist, Radiographer, Occupational Therapist மற்றும் Dental Therapist.",
            "பொது சுகாதாரப் பாடநெறிகள்: பொது சுகாதாரப் பரிசோதகர் (PHI - ஆண்கள்), குடும்ப நல சுகாதார உத்தியோகத்தர் (PHM - பெண்கள்) மற்றும் ECG தொழில்நுட்பவியலாளர்.",
            "'C' சித்தி விதிகள்: பல PSM பாடநெறிகளுக்கு Chemistry, Biology அல்லது Physics 'C' தேவை—அதிகாரப்பூர்வ வர்த்தமானி அட்டவணையைக் கவனமாகப் படிக்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. How to Apply & Upgrade Your MOH Diploma to a Degree Later",
          "si": "4. අයදුම් කරන හැටි සහ පසුව ඔයාගේ ඩිප්ලෝමාව උපාධියක් (Degree) කරගන්නා හැටි",
          "ta": "4. விண்ணப்பிக்கும் முறை & பின்னர் டிப்ளோமாவை பட்டமாக (Degree) உயர்த்தும் வழி"
        },
        "body": {
          "en": "Ministry of Health intakes do not follow the same calendar as the UGC—they are announced separately in the Sri Lanka Government Gazette and on the Ministry of Health official portal (health.gov.lk), often covering one or two recent A/L cohorts at a time. When an intake opens, you apply online through the official MOH recruitment portal and attend a document/physical verification interview if shortlisted.\n\nA fantastic long-term advantage many students don't know: completing an MOH NTS Nursing diploma does NOT stop you from earning a state university degree later! Once you become a registered nurse, you can apply for the Open University of Sri Lanka's (OUSL) BSc Honours in Nursing (ou.ac.lk) while working in your permanent government job—giving you both a pensionable career and a full Honours degree.",
          "si": "සෞඛ්‍ය අමාත්‍යාංශයේ අයදුම්පත් කැඳවන්නේ UGC දින දර්ශනයට අනුව නෙවෙයි—ශ්‍රී ලංකා රජයේ ගැසට් පත්‍රයේ සහ සෞඛ්‍ය අමාත්‍යාංශයේ නිල වෙබ් අඩවියේ (health.gov.lk) වෙනම නිවේදන මගිනුයි. සමහර අවස්ථාවලදී පසුගිය A/L වර්ෂ දෙකක් එකවර කැඳවනවා. අයදුම්පත් විවෘත වුණාම health.gov.lk හරහා ඔන්ලයින් අයදුම් කරලා, තේරුණාම ලියකියවිලි සහ ශාරීරික සුදුසුකම් පරීක්ෂා කරන සම්මුඛ පරීක්ෂණයට සහභාගී වෙන්න ඕනෙ.\n\nඒ වගේම ගොඩක් සිසුන් නොදන්න සුපිරි වාසියක් තියෙනවා: NTS හෙද ඩිප්ලෝමාව කරලා රජයේ රැකියාවට ගියා කියලා ඔයාගේ උපාධි සිහිනය නතර වෙන්නේ නැහැ! ලියාපදිංචි හෙද නිලධාරියෙක් වුණාට පස්සේ, රජයේ ස්ථිර රැකියාව කරන ගමන්ම ශ්‍රී ලංකා විවෘත විශ්වවිද්‍යාලයේ (OUSL - ou.ac.lk) BSc Nursing ගෞරව උපාධිය සම්පූර්ණ කරන්න පුළුවන්.",
          "ta": "சுகாதார அமைச்சின் சேர்க்கைகள் UGC அட்டவணைப்படி நடைபெறுவதில்லை—அவை இலங்கை அரச வர்த்தமானியிலும் health.gov.lk இணையதளத்திலும் தனியாக அறிவிக்கப்படும். விண்ணப்பங்கள் திறக்கப்பட்டதும் அதிகாரப்பூர்வ MOH இணையதளம் மூலம் விண்ணப்பித்து, தெரிவானால் ஆவண/உடற்தகுதி நேர்முகத் தேர்வில் கலந்துகொள்ள வேண்டும்.\n\nபல மாணவர்கள் அறியாத சிறந்த நன்மை என்னவென்றால்: NTS தாதியர் டிப்ளோமாவை முடித்த பிறகும் உங்கள் பட்டக் கனவை நனவாக்கலாம்! பதிவு செய்யப்பட்ட தாதியராக அரச வேலையில் சேர்ந்த பிறகு, வேலை செய்தவாறே இலங்கை திறந்த பல்கலைக்கழகத்தில் (OUSL - ou.ac.lk) BSc Nursing கௌரவப் பட்டத்தைப் பெற முடியும்."
        },
        "bullets": {
          "en": [
            "Monitor health.gov.lk regularly: Never miss a Gazette closing date—rely only on official Ministry of Health notices, never social media rumors.",
            "Check UGC Section 1.7 if planning a 2nd Shy: Before signing a bond or registering full-time for a state training programme while aiming for UGC Medicine/Allied Health next year, verify current UGC Section 1.7 rules on ugc.ac.lk and MOH bond rules.",
            "Upgrade later via OUSL: Registered nurses can earn a state BSc (Hons) in Nursing at OUSL (ou.ac.lk) while earning a full government salary."
          ],
          "si": [
            "health.gov.lk නිතර බලන්න: සමාජ මාධ්‍ය කටකතා විශ්වාස නොකර, නිල ගැසට් දින සහ ඔන්ලයින් අයදුම්පත් health.gov.lk වෙතින්ම පරීක්ෂා කරන්න.",
            "2nd Shy යනවා නම් ප්‍රවේශම් වෙන්න: ලබන පාර UGC Medicine හෝ Allied Health යන්න ඉන්නවා නම්, රජයේ පුහුණු ගිවිසුමකට අත්සන් කරන්න කලින් ugc.ac.lk 1.7 නීතිය සහ MOH බැඳුම්කර නීති බලන්න.",
            "පසුව OUSL උපාධිය ගන්න: රජයේ වැටුපක් ලබන ගමන්ම OUSL (ou.ac.lk) හරහා BSc Nursing ගෞරව උපාධියට උසස් විය හැකිය."
          ],
          "ta": [
            "health.gov.lk-ஐத் தொடர்ந்து கண்காணிக்கவும்: சமூக வலைத்தள வதந்திகளை நம்பாமல் அதிகாரப்பூர்வ வர்த்தமானித் திகதிகளை health.gov.lk-இல் சரிபார்க்கவும்.",
            "2nd Shy திட்டமிட்டால் கவனம்: அடுத்த ஆண்டு UGC மருத்துவம்/Allied Health செல்ல நினைத்தால், MOH பயிற்சி ஒப்பந்தத்தில் கையொப்பமிடும் முன் ugc.ac.lk பிரிவு 1.7 மற்றும் MOH ஒப்பந்த விதிகளைச் சரிபார்க்கவும்.",
            "OUSL மூலம் பட்டம் உயர்த்தலாம்: அரச சம்பளத்துடன் பணியாற்றியவாறே OUSL (ou.ac.lk) மூலம் BSc Nursing கௌரவப் பட்டம் பெறலாம்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What are the O/L and A/L rules in the NTS Nursing Sri Lanka Gazette?",
          "si": "රජයේ හෙද පුහුණු පාසල් (NTS) ගැසට් එකේ තියෙන A/L සහ O/L නීති මොනවද?",
          "ta": "அரச தாதியர் பயிற்சி (NTS) வர்த்தமானியில் உள்ள A/L மற்றும் O/L விதிகள் என்ன?"
        },
        "a": {
          "en": "Applicants generally need 3 GCE A/L passes in ONE sitting in the Bio Science stream (from the specific exam years called in that Gazette), plus 6 GCE O/L passes in not more than 2 sittings including Credit passes and mandatory passes in O/L Mathematics, Science, English, and First Language—along with age, unmarried status, and height criteria. Verify exact details in the latest Gazette on health.gov.lk.",
          "si": "සාමාන්‍යයෙන් ගැසට් එකේ කැඳවන වර්ෂවල ජීව විද්‍යා අංශයෙන් එකම වර A/L විෂයයන් 3ක් සමත් වීම, සහ දෙවරකට නොවැඩිව O/L Maths, Science, English සහ මව්බස ඇතුළුව විෂයයන් 6ක් සමත් වීම අවශ්‍යයි (ඊට අමතරව වයස, අවිවාහක බව සහ උස බලයි). නවතම නිවැරදි නීති health.gov.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "பொதுவாக வர்த்தமானியில் கோரப்படும் ஆண்டுகளில் உயிரியல் பிரிவில் ஒரே அமர்வில் 3 A/L சித்திகள், மற்றும் 2 அமர்வுகளுக்கு மிகாமல் O/L Maths, விஞ்ஞானம், English, தாய்மொழி உட்பட 6 O/L சித்திகள் (மேலும் வயது, உயரம் மற்றும் திருமணமாகாத நிலை) அவசியம். நடப்பு விதிகளை health.gov.lk-இல் உறுதிப்படுத்தவும்."
        }
      },
      {
        "q": {
          "en": "Do students receive a government nursing allowance Sri Lanka during NTS and MOH paramedical training?",
          "si": "NTS හෙද සහ MOH අතුරු වෛද්‍ය පුහුණු කාලයේදී සිසුන්ට මාසික දීමනාවක් ලැබෙනවද?",
          "ta": "NTS தாதியர் மற்றும் MOH துணை மருத்துவப் பயிற்சியின்போது மாதாந்தக் கொடுப்பனவு வழங்கப்படுமா?"
        },
        "a": {
          "en": "Yes! Both NTS Nursing and MOH Paramedical (PSM) training programmes are 100% free of tuition fees, and trainees receive a monthly government student allowance throughout their training period. Because allowance amounts are updated by government circulars, check the exact current rate in the latest MOH Gazette on health.gov.lk.",
          "si": "ඔව්! NTS හෙද පාඨමාලාව සහ MOH අතුරු වෛද්‍ය (PSM) පාඨමාලා 100%ක්ම නොමිලේ වන අතර, පුහුණු කාලය පුරාවටම සිසුන්ට රජයෙන් මාසික ශිෂ්‍ය දීමනාවක් හිමි වෙනවා. රජයේ චක්‍රලේඛ අනුව දීමනා වෙනස් වෙන නිසා වත්මන් මුදල health.gov.lk ගැසට් එකෙන් බලාගන්න.",
          "ta": "ஆம்! NTS தாதியர் மற்றும் MOH துணை மருத்துவப் பயிற்சிகள் 100% இலவசமானவை; மேலும் பயிற்சி காலம் முழுவதும் அரச மாதாந்த மாணவர் கொடுப்பனவு வழங்கப்படும். நடப்புக் கொடுப்பனவுத் தொகையை health.gov.lk வர்த்தமானியில் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "Can Physical Science (Maths) students apply for MOH paramedical diplomas Pharmacy MLT?",
          "si": "Maths (භෞතික විද්‍යා) කරපු සිසුන්ට MOH අතුරු වෛද්‍ය ඩිප්ලෝමා වලට අයදුම් කරන්න පුළුවන්ද?",
          "ta": "கணிதப் (Maths) பிரிவு மாணவர்கள் MOH துணை மருத்துவ டிப்ளோமாக்களுக்கு விண்ணப்பிக்க முடியுமா?"
        },
        "a": {
          "en": "While Pharmacy, MLT, Nursing, and Physiotherapy are primarily for Bio Science candidates, selected MOH paramedical diplomas—most notably Radiographer (which emphasizes Physics) and certain technical posts like Cardiographer/ECG—also accept Physical Science (Maths) candidates depending on the Gazette. Always check the subject eligibility column of each post in the official Gazette on health.gov.lk.",
          "si": "Pharmacy, MLT, Nursing සහ Physiotherapy ප්‍රධාන වශයෙන් Bio සිසුන්ට වෙන් වුණත්, විකිරණවේදී (Radiographer - Physics මූලික) සහ ECG/Cardiographer වැනි ඇතැම් MOH පාඨමාලා සඳහා ගැසට් කොන්දේසි අනුව Maths සිසුන්ටත් අයදුම් කරන්න පුළුවන්. හැම පාඨමාලාවකම විෂය සුදුසුකම් health.gov.lk ගැසට් එකෙන් බලන්න.",
          "ta": "Pharmacy, MLT, Nursing மற்றும் Physiotherapy முக்கியமாக Bio மாணவர்களுக்கானவை என்றாலும், Radiographer (Physics அடிப்படையிலானது) மற்றும் சில தொழில்நுட்பப் பாடநெறிகளுக்கு வர்த்தமானி விதிகளின்படி Maths மாணவர்களும் விண்ணப்பிக்கலாம்—health.gov.lk வர்த்தமானியில் ஒவ்வொரு பதவியின் தகுதியையும் சரிபார்க்கவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Check Your UGC, NTS Nursing & Paramedical Eligibility →",
        "si": "ඔබේ UGC, NTS හෙද සහ අතුරු වෛද්‍ය සුදුසුකම් පරීක්ෂා කරන්න →",
        "ta": "உங்கள் UGC, NTS தாதியர் & துணை மருத்துவத் தகுதியைச் சரிபார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "ncoe-vidyapeeta-teaching-diploma-guide",
    "image": "/blog/ncoe-vidyapeeta.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lanka National Colleges of Education (NCoE / Vidyapeeta) teaching pathway showing a classroom chalkboard, graduation diploma, trilingual books, and a government school building",
      "si": "ශ්‍රී ලංකා ජාතික අධ්‍යාපන විද්‍යාපීඨ (NCoE) ගුරු පුහුණු මාර්ගය, පන්ති කාමරයක්, ශික්ෂණ විද්‍යා ඩිප්ලෝමාවක් සහ රජයේ පාසලක් නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கை தேசிய கல்வியியற் கல்லூரிகள் (NCoE) ஆசிரியர் பயிற்சிப் பாதை, வகுப்பறைப் பலகை, டிப்ளோமா மற்றும் அரச பாடசாலையைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "NCoE Vidyapeeta Sri Lanka Gazette",
      "National Colleges of Education 49 courses",
      "government teaching diploma Sri Lanka",
      "විද්‍යාපීඨ අයදුම්පත් NCoE",
      "தேசிய கல்வியியற் கல்லூரிகள் NCoE"
    ],
    "title": {
      "en": "NCoE Vidyapeeta Sri Lanka Gazette: 49 Free Teaching Diplomas",
      "si": "විද්‍යාපීඨ අයදුම්පත් (NCoE): නොමිලේ ගුරු ඩිප්ලෝමා 49, වයස් සීමා සහ රජයේ පත්වීම්",
      "ta": "தேசிய கல்வியியற் கல்லூரிகள் (NCoE): 49 இலவச ஆசிரியர் டிப்ளோமா வழிகாட்டி"
    },
    "excerpt": {
      "en": "Explore the NCoE Vidyapeeta Sri Lanka Gazette for National Colleges of Education 49 courses. Check age limit (≤25), mediums & govt teaching diploma jobs.",
      "si": "විද්‍යාපීඨ අයදුම්පත් (NCoE) ගැසට් නීති දැනගන්න. නොමිලේ ගුරු ඩිප්ලෝමා 49, වයස් සීමාව (25ට අඩු), O/L-A/L සුදුසුකම්, රජයේ ගුරු පත්වීම් සහ UGC 1.7 නීතිය බලන්න.",
      "ta": "தேசிய கல்வியியற் கல்லூரிகள் (NCoE) 49 இலவச ஆசிரியர் டிப்ளோமாக்களின் வர்த்தமானி விதிகள், வயது வரம்பு (≤25), மொழிமூலம் & அரச ஆசிரியர் நியமனங்களை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Why NCoE (Vidyapeeta) Is Sri Lanka's #1 Direct Path to Government Teaching",
          "si": "1. රජයේ ගුරු පත්වීමකට යන්න තියෙන හොඳම පාර විද්‍යාපීඨ (NCoE) වෙන්නේ ඇයි?",
          "ta": "1. அரச ஆசிரியர் நியமனத்திற்கு NCoE (கல்வியியற் கல்லூரிகள்) ஏன் சிறந்த வழி?"
        },
        "body": {
          "en": "If you passed your GCE A/Ls with 3 'S' passes and dream of a respected, permanent, pensionable career in Sri Lanka's public school system, the National Colleges of Education (NCoE—popularly known as Vidyapeeta) offer one of the strongest free higher-education pathways in the country. Administered by the Ministry of Education (ncoe.moe.gov.lk / moe.gov.lk), Sri Lanka's network of 19+ National Colleges of Education trains future teachers across every major school subject.\n\nEach government teaching diploma Sri Lanka awards through NCoE is a 3-year National Diploma in Teaching (NDT): 2 years of free residential training (with free hostel accommodation and a monthly meal/student allowance) followed by a 1-year supervised teaching internship in a government school. Graduates enter the Sri Lanka Teachers' Service directly upon successful completion.",
          "si": "ඔයා A/L විෂයයන් 3ම සමත් වෙලා (3S), රජයේ පාසල් පද්ධතියේ ගෞරවනීය, ස්ථිර, විශ්‍රාම වැටුප් සහිත ගුරු වෘත්තියකට යන්න හීන දකිනවා නම්—ජාතික අධ්‍යාපන විද්‍යාපීඨ (NCoE / Vidyapeeta) තමයි ලංකාවේ තියෙන හොඳම නොමිලේ රජයේ මාර්ගය. අධ්‍යාපන අමාත්‍යාංශය (ncoe.moe.gov.lk / moe.gov.lk) යටතේ දිවයින පුරා පිහිටි විද්‍යාපීඨ හරහා පාසල් විෂය පද්ධතියේ හැම අංශයකින්ම ගුරුවරුන් පුහුණු කරනවා.\n\nමෙහිදී ලැබෙන වසර 3ක ශික්ෂණ විද්‍යා ජාතික ඩිප්ලෝමාව (National Diploma in Teaching) 100%ක්ම නොමිලේ! පළමු වසර 2 නේවාසිකව විද්‍යාපීඨයේ පුහුණුව (නොමිලේ නේවාසිකාගාර සහ මාසික ආහාර දීමනාව සමඟ) ලැබෙන අතර, 3වන වසර රජයේ පාසලක සීමාවාසික (Internship) පුහුණුව ලබනවා. අවසන් විභාග සමත් වුණාම ශ්‍රී ලංකා ගුරු සේවයට කෙළින්ම ඇතුළත් වෙන්න සුදුසුකම් ලැබෙනවා.",
          "ta": "நீங்கள் GCE A/L-இல் 3 'S' சித்திகளைப் பெற்று, இலங்கை அரச பாடசாலைகளில் நிரந்தரமான, மதிப்புமிக்க அரச ஆசிரியர் பணியைக் கனவு காண்கிறீர்கள் என்றால், தேசிய கல்வியியற் கல்லூரிகள் (NCoE / Vidyapeeta) மிகச்சிறந்த இலவச வழியாகும். கல்வி அமைச்சின் (ncoe.moe.gov.lk / moe.gov.lk) கீழ் நாடளாவிய ரீதியில் இயங்கும் கல்வியியற் கல்லூரிகள் அனைத்துப் பாடங்களிலும் ஆசிரியர்களைப் பயிற்றுவிக்கின்றன.\n\nஇந்த 3 ஆண்டு தேசிய கற்பித்தல் டிப்ளோமா (National Diploma in Teaching) 100% இலவசமானது: முதல் 2 ஆண்டுகள் இலவச விடுதி வசதி மற்றும் மாதாந்த உணவுக் கொடுப்பனவுடன் உறைவிடப் பயிற்சியும், 3-ஆம் ஆண்டு அரச பாடசாலையில் பயிற்சியும் (Internship) வழங்கப்படும். முடித்தவுடன் இலங்கை ஆசிரியர் சேவையில் இணையத் தகுதி பெறுவீர்கள்."
        },
        "bullets": {
          "en": [
            "100% Free Residential Training: 2 years in-campus residential training + 1-year school internship, with government meal/training allowance.",
            "Direct Teachers' Service Pathway: Graduates qualify for permanent government school teaching appointments across Sri Lanka.",
            "Apply separately from UGC: NCoE is NOT on the UGC Uni-Code form—applications open strictly via the official NCoE Vidyapeeta Sri Lanka Gazette and ncoe.moe.gov.lk."
          ],
          "si": [
            "100% නොමිලේ නේවාසික පුහුණුව: වසර 2ක නේවාසික පුහුණුව (නේවාසිකාගාර + ආහාර දීමනාව) සහ වසර 1ක පාසල් සීමාවාසික පුහුණුව.",
            "රජයේ ගුරු පත්වීම: පුහුණුව සාර්ථකව අවසන් කළ පසු රජයේ පාසල්වල ස්ථිර ගුරු සේවයට ඇතුළත් විය හැකිය.",
            "UGC වලින් වෙනම අයදුම් කරන්න: විද්‍යාපීඨ UGC Uni-Code පෝරමයේ නැහැ—නිල ගැසට් නිවේදනය සහ ncoe.moe.gov.lk හරහා වෙනම අයදුම් කළ යුතුයි."
          ],
          "ta": [
            "100% இலவச உறைவிடப் பயிற்சி: 2 ஆண்டுகள் இலவச விடுதி & உணவுக் கொடுப்பனவுடன் பயிற்சி + 1 ஆண்டு பாடசாலைப் பயிற்சி.",
            "அரச ஆசிரியர் நியமனம்: வெற்றிகரமாக முடித்த பிறகு அரச பாடசாலைகளில் நிரந்தர ஆசிரியர் நியமனம் பெறத் தகுதி.",
            "UGC-யிலிருந்து தனி விண்ணப்பம்: NCoE விண்ணப்பங்கள் UGC படிவத்தில் இல்லை—அதிகாரப்பூர்வ வர்த்தமானி மற்றும் ncoe.moe.gov.lk மூலம் விண்ணப்பிக்க வேண்டும்."
          ]
        }
      },
      {
        "heading": {
          "en": "2. The 49 Free NCoE Courses & Mediums (Sinhala, Tamil & English)",
          "si": "2. නොමිලේ විද්‍යාපීඨ ගුරු ඩිප්ලෝමා පාඨමාලා 49 සහ භාෂා මාධ්‍යයන්",
          "ta": "2. 49 இலவச NCoE பாடநெறிகள் & மொழிமூலங்கள் (தமிழ், சிங்களம், ஆங்கிலம்)"
        },
        "body": {
          "en": "One reason NCoE is so accessible is that the National Colleges of Education 49 courses cover EVERY single A/L stream—Arts, Commerce, Bio Science, Physical Science, and Technology—across Sinhala, Tamil, and English mediums. In fact, many students don't realize that English-medium Science, Mathematics, ICT, and English Language teaching courses often have strong placement opportunities nationwide.\n\nPopular NCoE diploma streams include Primary Education, Science, Mathematics, Information & Communication Technology (ICT), English, Second National Language (Sinhala/Tamil), Commerce, Engineering Technology (ET), Bio-Systems Technology (BST), Agriculture & Food Tech, Home Economics, Physical Education, Special Education, Art, Dancing, Music, Drama, and Religious Studies (Buddhism, Hinduism, Islam, Christianity/Catholicism).",
          "si": "විද්‍යාපීඨ මෙච්චර ජනප්‍රිය වෙන්න ලොකුම හේතුවක් තමයි, නොමිලේ ගුරු ඩිප්ලෝමා පාඨමාලා 49 තුළ කලා, වාණිජ, ජීව විද්‍යා, ගණිත සහ තාක්ෂණ කියන හැම A/L විෂය ධාරාවක්ම ආවරණය වෙනවා. ඒ වගේම සිංහල, දෙමළ සහ ඉංග්‍රීසි යන භාෂා මාධ්‍ය තුනෙන්ම මේ පාඨමාලා පැවැත්වෙනවා. විශේෂයෙන්ම ඉංග්‍රීසි මාධ්‍ය විද්‍යාව, ගණිතය, ICT සහ ඉංග්‍රීසි භාෂා පාඨමාලා සඳහා තේරී පත්වීමේ ඉඩකඩ ඉතා හොඳයි.\n\nප්‍රධාන විද්‍යාපීඨ පාඨමාලා අතරට ප්‍රාථමික අධ්‍යාපනය (Primary), විද්‍යාව, ගණිතය, ICT, ඉංග්‍රීසි, දෙවන ජාතික භාෂාව (සිංහල/දෙමළ), වාණිජ, ඉංජිනේරු තාක්ෂණවේදය (ET), ජෛව පද්ධති තාක්ෂණවේදය (BST), කෘෂිකර්මය, ගෘහ ආර්ථික විද්‍යාව, ශාරීරික අධ්‍යාපනය, විශේෂ අධ්‍යාපනය, චිත්‍ර, නැටුම්, සංගීතය, නාට්‍ය හා රංග කලාව සහ ආගම් විෂයයන් ඇතුළත් වෙනවා.",
          "ta": "தேசிய கல்வியியற் கல்லூரிகளின் 49 பாடநெறிகள் கலை, வர்த்தகம், உயிரியல், கணிதம் மற்றும் தொழில்நுட்பம் என அனைத்து A/L பிரிவுகளையும்—தமிழ், சிங்களம் மற்றும் ஆங்கில மொழிமூலங்களில்—உள்ளடக்கியுள்ளன. குறிப்பாக ஆங்கில மொழிமூல விஞ்ஞானம், கணிதம், ICT மற்றும் ஆங்கில மொழிப் பாடநெறிகளுக்கு நாடளாவிய ரீதியில் சிறந்த வாய்ப்புகள் உள்ளன.\n\nமுக்கிய பாடநெறிகளில் ஆரம்பக் கல்வி (Primary), விஞ்ஞானம், கணிதம், ICT, ஆங்கிலம், இரண்டாம் தேசிய மொழி, வர்த்தகம், பொறியியல் தொழில்நுட்பம் (ET), உயிர்முறைமைத் தொழில்நுட்பம் (BST), விவசாயம், மனையியல், உடற்கல்வி, விசேட கல்வி, சித்திரம், நடனம், சங்கீதம், நாடகம் மற்றும் சமயப் பாடங்கள் ஆகியவை அடங்கும்."
        },
        "bullets": {
          "en": [
            "All 5 A/L streams welcome: Dedicated courses exist for Bio, Maths, Commerce, Arts, and Technology (ET & BST) students.",
            "Trilingual mediums: Sinhala, Tamil, and English-medium courses—English-medium courses typically require a Credit ('C') or Distinction in O/L English (or qualifying A/L English).",
            "Multiple choices allowed: The online portal on ncoe.moe.gov.lk typically lets you apply for up to 3 preferred courses in priority order—verify exact limits in the current Gazette."
          ],
          "si": [
            "හැම A/L විෂය ධාරාවකටම අවස්ථා: Bio, Maths, Commerce, Arts සහ Technology (ET & BST) හැමෝටම වෙනම පාඨමාලා තියෙනවා.",
            "භාෂා මාධ්‍ය 3ම ඇත: සිංහල, දෙමළ සහ ඉංග්‍රීසි මාධ්‍ය පාඨමාලා—ඉංග්‍රීසි මාධ්‍ය පාඨමාලා සඳහා O/L English 'C' හෝ ඊට වැඩි සාමාර්ථයක් අවශ්‍යයි.",
            "පාඨමාලා 3ක් දක්වා ඉල්ලන්න පුළුවන්: ncoe.moe.gov.lk හරහා සාමාන්‍යයෙන් ඔයා කැමතිම පාඨමාලා 3ක් පිළිවෙළට අයදුම් කරන්න අවස්ථාව දෙනවා—නවතම ගැසට් එක බලන්න."
          ],
          "ta": [
            "அனைத்து 5 A/L பிரிவுகளுக்கும் வாய்ப்பு: Bio, Maths, Commerce, Arts மற்றும் Technology (ET & BST) மாணவர்களுக்குத் தனிப் பாடநெறிகள் உள்ளன.",
            "மும்மொழி வாய்ப்புகள்: தமிழ், சிங்களம் மற்றும் ஆங்கில மொழிமூலம்—ஆங்கில மொழிமூலப் பாடநெறிகளுக்கு O/L English 'C' அல்லது அதற்கு மேல் தேவைப்படும்.",
            "பல தெரிவுகள்: ncoe.moe.gov.lk இணையதளத்தில் பொதுவாக விருப்ப ஒழுங்கில் 3 பாடநெறிகள் வரை விண்ணப்பிக்கலாம்—நடப்பு வர்த்தமானியைச் சரிபார்க்கவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Eligibility Rules: Age Limit (≤25), A/L, O/L & District Merit Selection",
          "si": "3. විද්‍යාපීඨ සුදුසුකම්: වයස් සීමාව (25ට අඩු), A/L, O/L සහ තෝරාගැනීමේ ක්‍රමය",
          "ta": "3. தகுதி விதிகள்: வயது வரம்பு (≤25), A/L, O/L & மாவட்டத் தெரிவு முறை"
        },
        "body": {
          "en": "The NCoE Vidyapeeta Sri Lanka Gazette enforces very specific personal and academic eligibility rules. First, applicants must be Sri Lankan citizens, unmarried, and generally aged 25 years or below as of the official Gazette cutoff date (slightly higher age caps—such as up to 28—may apply for clergy/monks or specific categories as stated in the Gazette). Note that you must remain unmarried throughout the entire 3-year training period.\n\nAcademically, you must have passed 3 GCE A/L subjects in ONE sitting (excluding General English & Common General Test) in the exact A/L year(s) called by that Gazette, AND hold 6 GCE O/L passes in not more than 2 sittings including Credit passes, with mandatory passes in O/L First Language (Sinhala/Tamil) and Mathematics (plus O/L English for English-medium/English courses). Selection is competitive based on Z-Score at the district and national level—followed by an interview (and practical tests for Physical Education, Music, Dancing, or Art).",
          "si": "විද්‍යාපීඨ අයදුම්පත් NCoE ගැසට් නිවේදනයේ පෞද්ගලික සහ අධ්‍යාපන සුදුසුකම් ඉතාම පැහැදිලිව සඳහන් වෙනවා. මුලින්ම, අයදුම්කරු ශ්‍රී ලාංකික පුරවැසියෙක්, අවිවාහකයෙක් සහ ගැසට් නිවේදනයේ දක්වා ඇති දිනට වයස අවුරුදු 25 හෝ ඊට අඩු (පූජ්‍ය පක්ෂය සඳහා වෙනම වයස් සීමා ඇත) විය යුතුයි. පුහුණුව ලබන වසර 3ම අවිවාහකව සිටීමත් අනිවාර්යයි.\n\nඅධ්‍යාපන සුදුසුකම් විදියට, ගැසට් එකේ කැඳවන A/L වර්ෂයේදී එකම වාරයේදී විෂයයන් 3ක් සමත් වී තිබීම (3S) සහ දෙවරකට නොවැඩි වාර ගණනකදී O/L මව්බස සහ ගණිතය (Maths) ඇතුළුව විෂයයන් 6ක් සමත් වී තිබීම අනිවාර්යයි (ඉංග්‍රීසි පාඨමාලා සඳහා O/L English 'C' හෝ ඊට වැඩි). තෝරාගැනීම සිදුවන්නේ දිස්ත්‍රික් හා ජාතික Z-Score කුසලතාව සහ සම්මුඛ පරීක්ෂණ (ශාරීරික අධ්‍යාපන, සංගීත, නැටුම් සඳහා ප්‍රායෝගික පරීක්ෂණ) මතයි.",
          "ta": "தேசிய கல்வியியற் கல்லூரிகளின் வர்த்தமானி மிகவும் தெளிவான தனிப்பட்ட மற்றும் கல்வித் தகுதிகளைக் கொண்டுள்ளது. விண்ணப்பதாரர் இலங்கைப் பிரஜையாகவும், திருமணமாகாதவராகவும், வர்த்தமானியில் குறிப்பிடப்படும் திகதிக்கு 25 வயது அல்லது அதற்குக் குறைந்தவராகவும் இருக்க வேண்டும் (துறவிகளுக்குத் தனி வயது வரம்பு உண்டு). பயிற்சி பெறும் 3 ஆண்டுகளும் திருமணமாகாமல் இருக்க வேண்டும்.\n\nகல்வித் தகுதியாக, வர்த்தமானியில் கோரப்படும் A/L ஆண்டில் ஒரே அமர்வில் 3 பாடங்களில் சித்தி (3S) மற்றும் 2 அமர்வுகளுக்கு மிகாமல் O/L தாய்மொழி மற்றும் கணிதம் (Maths) உட்பட 6 O/L சித்திகள் அவசியம். தெரிவு மாவட்ட மற்றும் தேசிய Z-Score அடிப்படையிலும் நேர்முகத் தேர்வு (உடற்கல்வி, சங்கீதம், நடனம் ஆகியவற்றுக்குச் செய்முறைப் பரீட்சை) மூலமும் நடைபெறும்."
        },
        "bullets": {
          "en": [
            "Age & Marital Rule: Generally ≤ 25 years old (as of the Gazette cutoff date) and unmarried throughout the 3-year diploma.",
            "A/L & O/L Gate: 3 A/L 'S' passes in one sitting + 6 O/L passes (max 2 sittings) including mandatory O/L Mathematics and First Language.",
            "Verify exact Gazette year: Check ncoe.moe.gov.lk and moe.gov.lk to confirm which A/L exam cohort(s) are eligible for the current intake."
          ],
          "si": [
            "වයස සහ අවිවාහක බව: ගැසට් දිනයට අවුරුදු 25 හෝ ඊට අඩු විය යුතු අතර පුහුණු වසර 3ම අවිවාහකව සිටිය යුතුය.",
            "A/L සහ O/L සීමාව: එකම වර A/L 3S සහ දෙවරකට නොවැඩිව O/L ගණිතය සහ මව්බස ඇතුළුව විෂයයන් 6ක් සමත් වීම අනිවාර්යයි.",
            "නිවැරදි ගැසට් වර්ෂය බලන්න: මේ අවුරුද්දේ කැඳවන A/L වර්ෂය සහ අවසන් දිනය ncoe.moe.gov.lk සහ moe.gov.lk වෙතින් තහවුරු කරගන්න."
          ],
          "ta": [
            "வயது & திருமண விதி: வர்த்தமானித் திகதிக்கு 25 வயது அல்லது அதற்குக் கீழ் இருக்க வேண்டும்; 3 ஆண்டுகளும் திருமணமாகாமல் இருக்க வேண்டும்.",
            "A/L & O/L நிபந்தனை: ஒரே அமர்வில் A/L 3 'S' + 2 அமர்வுகளுக்குள் O/L கணிதம் & தாய்மொழி உட்பட 6 O/L சித்திகள்.",
            "நடப்பு வர்த்தமானியைச் சரிபார்க்கவும்: எந்த A/L ஆண்டு மாணவர்கள் விண்ணப்பிக்கலாம் என்பதை ncoe.moe.gov.lk-இல் உறுதிப்படுத்தவும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. CRITICAL WARNING: The UGC Section 1.7 Rule (No 2nd-Shy UGC After Registering!)",
          "si": "4. අනිවාර්ය අවවාදය: විද්‍යාපීඨ ලියාපදිංචි වුණොත් UGC කැම්පස් වරම සදාකාලිකවම අහිමි වේ! (UGC 1.7)",
          "ta": "4. மிக முக்கிய எச்சரிக்கை: NCoE-இல் பதிவு செய்தால் UGC பல்கலைக்கழக வாய்ப்பு நிரந்தரமாகப் போய்விடும்!"
        },
        "body": {
          "en": "Every year, dozens of students treat NCoE as a temporary 'backup' while sitting a 2nd Shy for a UGC State University—and fall straight into Sri Lanka's biggest university admission trap. Under Section 1.7 of the official Sri Lanka UGC Admissions Handbook (2025/2026), National Colleges of Education (NCoE) are strictly listed as a disqualifying free state placement.\n\nUnlike SLIATE (which has a 60-day withdrawal concession), NCoE has NO 60-day escape clause! The moment you complete official registration as an internal trainee at an NCoE, you permanently lose eligibility to enter ANY free UGC State University in the future—even if you drop out of NCoE a week later and score 3 A's on your 2nd Shy. (Applying or attending the interview does NOT disqualify you; only official registration does.) Plus, note that NCoE graduates can still earn a full Bachelor of Education (BEd) degree later through OUSL (ou.ac.lk) or NIE while teaching!",
          "si": "හැම අවුරුද්දකම සිසුන් ගණනාවක් නොදැනුවත්වම වැටෙන ලොකුම උගුල තමයි මේක: 2nd Shy ලියලා රජයේ කැම්පස් යන්න හිතාගෙන ඉන්න ගමන් 'නිකම් ඉන්න එකේ' කියලා විද්‍යාපීඨයකට ලියාපදිංචි වෙනවා. නිල UGC අත්පොතේ (2025/2026) 1.7 වගන්තියට අනුව, ඔයා ජාතික අධ්‍යාපන විද්‍යාපීඨයක (NCoE) අභ්‍යන්තර ශිෂ්‍යයෙක් විදියට ලියාපදිංචි වුණු මොහොතේම ඔයාගේ අනාගත UGC කැම්පස් වරම සදාකාලිකවම අහිමි වෙනවා!\n\nSLIATE වලට තියෙන දින 60 ඉවත් වීමේ සහනය විද්‍යාපීඨවලට නැහැ! ඒ නිසා ඔයා සතියකින් විද්‍යාපීඨයෙන් අස්වෙලා 2nd Shy එකෙන් 3 A's ගත්තත් ආයෙත් UGC රජයේ විශ්වවිද්‍යාලයකට යන්න බැහැ. (අයදුම් කිරීමෙන් හෝ සම්මුඛ පරීක්ෂණයට යාමෙන් ප්‍රශ්නයක් නැහැ—සුදුසුකම් අහිමි වෙන්නේ නිල වශයෙන් ලියාපදිංචි වුණොත් විතරයි.) හැබැයි සතුටුදායක ආරංචිය තමයි, විද්‍යාපීඨයෙන් පස්සේ ගුරු පත්වීම ගත්තාම රැකියාව කරන ගමන්ම OUSL (ou.ac.lk) හෝ NIE හරහා BEd උපාධියක් ලබාගන්න පුළුවන්!",
          "ta": "ஒவ்வொரு ஆண்டும் பல மாணவர்கள் 2nd Shy எழுதி அரச பல்கலைக்கழகம் செல்லத் திட்டமிட்டுக்கொண்டே, ஒரு 'பாதுகாப்பான மாற்றாக' NCoE-இல் பதிவு செய்து மிகப்பெரிய சிக்கலில் மாட்டிக்கொள்கிறார்கள். அதிகாரப்பூர்வ UGC அனுமதி கையேட்டின் (2025/2026) பிரிவு 1.7-இன் கீழ், NCoE-இல் உள்வாரி மாணவராகப் பதிவு செய்தவுடன் உங்கள் எதிர்கால UGC அரச பல்கலைக்கழகத் தகுதி நிரந்தரமாக ரத்தாகிவிடும்!\n\nSLIATE-க்கு உள்ள 60 நாள் விலகல் சலுகை NCoE-க்கு கிடையாது! ஒரு வாரத்தில் விலகி 2nd Shy-இல் 3 A's எடுத்தாலும் மீண்டும் UGC பல்கலைக்கழகம் செல்ல முடியாது. (விண்ணப்பிப்பதோ நேர்முகத் தேர்வில் பங்கேற்பதோ உங்களைத் தகுதியிழக்கச் செய்யாது; அதிகாரப்பூர்வப் பதிவு மட்டுமே!) ஆனால் NCoE முடித்து ஆசிரியரான பிறகு, வேலை செய்தவாறே OUSL (ou.ac.lk) அல்லது NIE மூலம் BEd பட்டம் பெற முடியும்!"
        },
        "bullets": {
          "en": [
            "Applying is safe; registering is final: You can safely apply and attend the NCoE interview while waiting for UGC results—just don't sign official NCoE registration if you plan to enter a UGC university.",
            "No 60-day rule for NCoE: Unlike SLIATE HND, registering at NCoE immediately and permanently ends future UGC internal eligibility under Section 1.7.",
            "Upgrade to a BEd degree later: NCoE graduates can complete a recognized Bachelor of Education (BEd) at OUSL (ou.ac.lk) or NIE while earning a government teacher's salary."
          ],
          "si": [
            "අයදුම් කිරීම ආරක්ෂිතයි; ලියාපදිංචි වීම අවසන් තීරණයයි: UGC ප්‍රතිඵල එනකම් විද්‍යාපීඨ අයදුම් කරන්න සහ සම්මුඛ පරීක්ෂණයට යන්න පුළුවන්—හැබැයි කැම්පස් යන්න ඉන්නවා නම් ලියාපදිංචි වෙන්න එපා.",
            "දින 60 සහනය නැත: SLIATE මෙන් නොව, විද්‍යාපීඨ ලියාපදිංචියත් සමඟ UGC 1.7 නීතිය වහාම ක්‍රියාත්මක වේ.",
            "පසුව BEd උපාධිය ගන්න පුළුවන්: ගුරු පත්වීම ලැබුණාට පසු වැටුපක් ලබන ගමන්ම OUSL (ou.ac.lk) හෝ NIE හරහා BEd උපාධිය සම්පූර්ණ කළ හැකිය."
          ],
          "ta": [
            "விண்ணப்பிப்பது பாதுகாப்பானது; பதிவு செய்வது இறுதியானது: UGC பெறுபேறுகளுக்காகக் காத்திருக்கும்போது விண்ணப்பிக்கலாம்—ஆனால் UGC செல்ல விரும்பினால் பதிவு செய்ய வேண்டாம்.",
            "60 நாள் சலுகை இல்லை: SLIATE போலன்றி, NCoE பதிவு உடனடியாக UGC பிரிவு 1.7 தகுதியிழப்பை ஏற்படுத்தும்.",
            "பின்னர் BEd பட்டம் பெறலாம்: அரச ஆசிரியர் சம்பளத்துடன் பணியாற்றியவாறே OUSL (ou.ac.lk) அல்லது NIE மூலம் BEd பட்டம் பெறலாம்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Where do I apply when the NCoE Vidyapeeta Sri Lanka Gazette is released?",
          "si": "විද්‍යාපීඨ අයදුම්පත් NCoE ගැසට් එක ආවම අයදුම් කරන්නේ කොහෙන්ද?",
          "ta": "தேசிய கல்வியியற் கல்லூரிகள் (NCoE) வர்த்தமானி வெளியானதும் எவ்வாறு விண்ணப்பிப்பது?"
        },
        "a": {
          "en": "Applications are submitted online exclusively through the Ministry of Education's official NCoE portal at ncoe.moe.gov.lk (with official Gazette PDFs published on moe.gov.lk). Never use unofficial links or pay third-party agents—always confirm exact closing dates directly on ncoe.moe.gov.lk.",
          "si": "අධ්‍යාපන අමාත්‍යාංශයේ නිල ncoe.moe.gov.lk වෙබ් අඩවිය හරහා ඔන්ලයින් අයදුම් කළ යුතුයි (නිල ගැසට් පත්‍රය moe.gov.lk හි පළ වේ). අවසන් දින සහ උපදෙස් හැමවිටම නිල වෙබ් අඩවියෙන්ම බලන්න.",
          "ta": "கல்வி அமைச்சின் அதிகாரப்பூர்வ ncoe.moe.gov.lk இணையதளம் வழியாக மட்டுமே இணையவழியில் விண்ணப்பிக்க வேண்டும் (வர்த்தமானி moe.gov.lk-இல் வெளியாகும்). எப்போதும் அதிகாரப்பூர்வத் திகதிகளைச் சரிபார்க்கவும்."
        }
      },
      {
        "q": {
          "en": "What is the age limit for the National Colleges of Education 49 courses?",
          "si": "විද්‍යාපීඨ ගුරු ඩිප්ලෝමා පාඨමාලා 49 සඳහා තියෙන වයස් සීමාව කීයද?",
          "ta": "தேசிய கல்வியியற் கல்லூரிகளின் 49 பாடநெறிகளுக்கான வயது வரம்பு என்ன?"
        },
        "a": {
          "en": "Under standard NCoE Gazette rules, lay applicants must be 25 years of age or younger as of the official cutoff date specified in the Gazette (slightly higher age limits apply for clergy/monks). Applicants must also be unmarried at admission and remain unmarried during the 3-year training.",
          "si": "සාමාන්‍ය අයදුම්කරුවන් ගැසට් නිවේදනයේ සඳහන් දිනට වයස අවුරුදු 25 හෝ ඊට අඩු විය යුතුයි (පූජ්‍ය පක්ෂය සඳහා වෙනම වයස් සීමා ඇත). ඒ වගේම පුහුණු වසර 3ම අවිවාහකව සිටීම අනිවාර්යයි.",
          "ta": "பொதுவான விண்ணப்பதாரர்கள் வர்த்தமானியில் குறிப்பிடப்படும் திகதிக்கு 25 வயது அல்லது அதற்குக் குறைந்தவராக இருக்க வேண்டும் (துறவிகளுக்குத் தனி வரம்பு உண்டு). மேலும் 3 ஆண்டு பயிற்சி காலமும் திருமணமாகாமல் இருக்க வேண்டும்."
        }
      },
      {
        "q": {
          "en": "If I register for a government teaching diploma Sri Lanka at NCoE, can I still sit a 2nd Shy for UGC?",
          "si": "විද්‍යාපීඨයක (NCoE) ලියාපදිංචි වුණොත්, 2nd Shy ලියලා UGC රජයේ විශ්වවිද්‍යාලයකට යන්න පුළුවන්ද?",
          "ta": "NCoE-இல் பதிவு செய்த பிறகு 2nd Shy எழுதி UGC அரச பல்கலைக்கழகம் செல்ல முடியுமா?"
        },
        "a": {
          "en": "No. Under Section 1.7 of the UGC Admissions Handbook (2025/2026), registering as an internal trainee at an NCoE permanently disqualifies you from future internal admission to any UGC State University—and there is NO 60-day withdrawal rule for NCoE. Confirm your final decision before signing NCoE registration.",
          "si": "බැහැ. UGC අත්පොතේ (2025/2026) 1.7 වගන්තිය අනුව විද්‍යාපීඨයක අභ්‍යන්තර ශිෂ්‍යයෙක් විදියට ලියාපදිංචි වුණාම ආයෙත් UGC රජයේ විශ්වවිද්‍යාලයකට යන්න බැහැ—ඒකට දින 60 සහනයකුත් නැහැ. ඒ නිසා ලියාපදිංචි වෙන්න කලින් හොඳට හිතලා තීරණය කරන්න.",
          "ta": "முடியாது. UGC கையேட்டின் (2025/2026) பிரிவு 1.7-இன் கீழ், NCoE-இல் உள்வாரி மாணவராகப் பதிவு செய்தவுடன் எதிர்கால UGC அரச பல்கலைக்கழக அனுமதி நிரந்தரமாகத் தடைபடும்—இதற்கு 60 நாள் சலுகையும் கிடையாது."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Match Your A/L & O/L Results to NCoE Courses →",
        "si": "ඔබේ A/L සහ O/L ප්‍රතිඵල වලට ගැලපෙන විද්‍යාපීඨ පාඨමාලා බලන්න →",
        "ta": "உங்கள் A/L & O/L சித்திகளுக்குப் பொருந்தும் NCoE பாடநெறிகளைப் பார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "dtet-nvq-to-univotec-btech-pathway",
    "image": "/blog/dtet-nvq-univotec.jpg",
    "imageAlt": {
      "en": "Illustration of the Sri Lankan vocational education ladder showing a student stepping from a free DTET Technical College NVQ Level 4-6 diploma up to a UNIVOTEC B.Tech degree",
      "si": "ශ්‍රී ලංකාවේ නොමිලේ DTET තාක්ෂණ විද්‍යාල NVQ 4–6 ඩිප්ලෝමාවෙන් UNIVOTEC B.Tech උපාධිය දක්වා යන වෘත්තීය අධ්‍යාපන ඉණිමඟ නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கையின் இலவச DTET தொழில்நுட்பக் கல்லூரி NVQ 4–6 டிப்ளோமாவிலிருந்து UNIVOTEC B.Tech பட்டம் வரை செல்லும் தொழிற்கல்விப் படிக்கட்டைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "after failing A/L Sri Lanka",
      "DTET free NVQ technical colleges",
      "NVQ 5 to UNIVOTEC B.Tech",
      "A/L අසමත් සිසුන්ට නොමිලේ NVQ",
      "A/L தோல்விக்குப் பின் இலவச NVQ"
    ],
    "title": {
      "en": "After Failing A/L Sri Lanka: Free DTET NVQ to UNIVOTEC B.Tech",
      "si": "A/L අසමත් සිසුන්ට නොමිලේ NVQ: DTET තාක්ෂණ විද්‍යාල සිට UNIVOTEC B.Tech දක්වා",
      "ta": "A/L தோல்விக்குப் பின் இலவச NVQ: DTET கல்லூரி முதல் UNIVOTEC B.Tech வரை"
    },
    "excerpt": {
      "en": "Explore what to do after failing A/L Sri Lanka. Join DTET free NVQ technical colleges (Levels 4-6) and progress via NVQ 5 to UNIVOTEC B.Tech degrees.",
      "si": "A/L අසමත් වුණත් රජයේ උපාධියක් ගන්න පුළුවන්! A/L අසමත් සිසුන්ට නොමිලේ NVQ 4–6 DTET තාක්ෂණ විද්‍යාල සහ UNIVOTEC B.Tech උපාධි මග මෙතනින් බලන්න.",
      "ta": "A/L தோல்வியடைந்தாலும் அரச பட்டம் பெறலாம்! இலவச DTET NVQ 4–6 தொழில்நுட்பக் கல்லூரிகள் மூலம் UNIVOTEC B.Tech பட்டம் பெறும் வழியை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Failing A/L Is NOT the End: The Free State Degree Ladder Nobody Talks About",
          "si": "1. A/L අසමත් වුණා කියලා ජීවිතේ ඉවර නැහැ! නොමිලේ රජයේ උපාධියකට යන NVQ පාර",
          "ta": "1. A/L தோல்வி முடிவல்ல: இலவச அரச பட்டத்திற்கு வழிகாட்டும் NVQ பாதை"
        },
        "body": {
          "en": "Every year, thousands of Sri Lankan students get fewer than 3 'S' passes—or fail GCE A/Ls—and feel like their chance at a respected, free government degree is gone forever. If you are wondering what to do after failing A/L Sri Lanka, there is a completely official, 100% free state education ladder built specifically for hands-on learners: the National Vocational Qualification (NVQ) pathway.\n\nOperated by the Department of Technical Education and Training (DTET — dtet.gov.lk) and regulated by TVEC (tvec.gov.lk), this ladder lets you start with just your O/L results (or partial A/L results), earn free NVQ Level 4, 5, and 6 qualifications at a Government Technical College, and step directly into a free Bachelor of Technology (B.Tech) degree at the University of Vocational Technology (UNIVOTEC — univotec.ac.lk).",
          "si": "හැම අවුරුද්දකම A/L වලින් S 3ක් නොලැබුණු, නැත්නම් විභාගය අසමත් වුණු සිසුන් දහස් ගණනක් හිතන්නේ තමන්ට ආයෙත් රජයේ උපාධියක් ගන්න කවදාවත් බැහැ කියලා. ඇත්තටම ඒක සම්පූර්ණයෙන්ම වැරදියි! කාර්මික අධ්‍යාපන හා පුහුණු කිරීමේ දෙපාර්තමේන්තුව (DTET - dtet.gov.lk) සහ TVEC (tvec.gov.lk) හරහා ක්‍රියාත්මක වෙන NVQ (ජාතික වෘත්තීය සුදුසුකම්) ක්‍රමය යටතේ, A/L අසමත් සිසුන්ට නොමිලේ NVQ හදාරලා රජයේ උපාධියක් දක්වාම යන්න පුළුවන්.\n\nමේකෙ තියෙන ලොකුම වාසිය තමයි, ඔයාට O/L ප්‍රතිඵල වලින්ම (හෝ අසම්පූර්ණ A/L ප්‍රතිඵල වලින්) රජයේ තාක්ෂණ විද්‍යාලයකට ඇතුළත් වෙලා, නොමිලේ NVQ 4, 5 සහ 6 ඩිප්ලෝමා සම්පූර්ණ කරලා, කෙළින්ම රජයේ වෘත්තීය තාක්ෂණ විශ්වවිද්‍යාලයේ (UNIVOTEC - univotec.ac.lk) නොමිලේ B.Tech උපාධියකට ඇතුළත් වෙන්න පුළුවන්!",
          "ta": "ஒவ்வொரு ஆண்டும் A/L பரீட்சையில் 3 'S' சித்திகள் கிடைக்காத அல்லது தோல்வியடைந்த ஆயிரக்கணக்கான மாணவர்கள் தமது இலவச அரச பட்டக் கனவு முடிந்துவிட்டதாக நினைக்கின்றனர். ஆனால் அது உண்மையல்ல! தொழில்நுட்பக் கல்வி மற்றும் பயிற்சித் திணைக்களம் (DTET - dtet.gov.lk) மற்றும் TVEC (tvec.gov.lk) ஊடாகச் செயல்படும் தேசிய தொழிற் தகைமை (NVQ) பாதை, A/L தோல்விக்குப் பின் இலவச NVQ கற்று முழுமையான அரச பட்டம் பெறுவதற்காகவே உருவாக்கப்பட்டுள்ளது.\n\nஉங்கள் O/L பெறுபேறுகளைக் கொண்டே அரச தொழில்நுட்பக் கல்லூரியில் சேர்ந்து, இலவசமாக NVQ மட்டம் 4, 5 மற்றும் 6 டிப்ளோமாக்களை முடித்து, தொழில்நுட்பவியல் பல்கலைக்கழகத்தில் (UNIVOTEC - univotec.ac.lk) இலவச B.Tech பட்டத்தைப் பெற முடியும்!"
        },
        "bullets": {
          "en": [
            "100% Free Tuition: DTET Colleges of Technology, Technical Colleges, and full-time UNIVOTEC B.Tech degrees are state-funded.",
            "Zero Z-Score needed: Admission to DTET NVQ courses is based on O/L passes (or partial A/Ls) and an aptitude/interview process—not A/L Z-Scores.",
            "Globally recognized NVQ certificates: NVQ Levels 4, 5, and 6 are internationally recognized for skilled jobs in Sri Lanka, the Middle East, Europe, Japan, and Australia."
          ],
          "si": [
            "100% නොමිලේ: DTET රජයේ තාක්ෂණ විද්‍යාල සහ UNIVOTEC පූර්ණ කාලීන B.Tech උපාධි සඳහා කිසිම පාඨමාලා ගාස්තුවක් අය කරන්නේ නැහැ.",
            "Z-Score අවශ්‍ය නැත: DTET NVQ පාඨමාලා සඳහා බඳවා ගන්නේ O/L ප්‍රතිඵල සහ සම්මුඛ පරීක්ෂණ මතයි—A/L Z-Score බලන්නේ නැහැ.",
            "ජාත්‍යන්තර පිළිගැනීම: NVQ 4, 5 සහ 6 සහතිකවලට ලංකාවේ වගේම මැදපෙරදිග, යුරෝපය, ජපානය සහ ඕස්ට්‍රේලියාවේ ඉහළ වැටුප් සහිත රැකියා අවස්ථා තියෙනවා."
          ],
          "ta": [
            "100% இலவசக் கல்வி: DTET தொழில்நுட்பக் கல்லூரிகள் மற்றும் UNIVOTEC முழுநேர B.Tech பட்டங்களுக்குக் கட்டணம் எதுவும் இல்லை.",
            "Z-Score தேவையில்லை: O/L சித்திகள் மற்றும் நேர்முகத் தேர்வு அடிப்படையிலேயே சேர்க்கை நடைபெறும்.",
            "சர்வதேச அங்கீகாரம்: NVQ 4, 5 மற்றும் 6 சான்றிதழ்களுக்கு இலங்கையிலும் மத்திய கிழக்கு, ஐரோப்பா, ஜப்பான் மற்றும் அவுஸ்திரேலியாவிலும் அதிக வேலைவாய்ப்புகள் உள்ளன."
          ]
        }
      },
      {
        "heading": {
          "en": "2. DTET Free NVQ Technical Colleges: 39 Centres & Top Courses (NVQ 4–6)",
          "si": "2. දිවයින පුරා පිහිටි DTET තාක්ෂණ විද්‍යාල 39 සහ ඉහළ ඉල්ලුමක් ඇති NVQ 4–6 පාඨමාලා",
          "ta": "2. நாடளாவிய 39 DTET இலவச தொழில்நுட்பக் கல்லூரிகள் & சிறந்த NVQ 4–6 பாடநெறிகள்"
        },
        "body": {
          "en": "DTET free NVQ technical colleges operate across every single province in Sri Lanka—consisting of 9 major Colleges of Technology (in Maradana, Kandy, Galle, Jaffna, Anuradhapura, Kurunegala, Badulla, Ratnapura, and Ampara) and 30 Technical Colleges nationwide. That means there is almost certainly a free government technical college near your hometown.\n\nIf you have O/Ls (including Maths/Science/English depending on the trade), you can enter NVQ Level 4 National Certificate courses (typically 1 year + 6 months on-the-job training). If you already passed 2 or 3 A/L subjects—or once you complete NVQ Level 4—you can enter NVQ Level 5 (National Diploma) and NVQ Level 6 (Higher National Diploma) directly at Colleges of Technology. Always check exact entry criteria and course lists on dtet.gov.lk.",
          "si": "ලංකාවේ හැම පළාතක්ම ආවරණය වෙන විදියට රජයේ තාක්ෂණ විද්‍යාල 39ක් ක්‍රියාත්මක වෙනවා—මෙයට ප්‍රධාන තාක්ෂණ විද්‍යාල 9ක් (Colleges of Technology: මරදාන, මහනුවර, ගාල්ල, යාපනය, අනුරාධපුරය, කුරුණෑගල, බදුල්ල, රත්නපුර සහ අම්පාර) සහ කාර්මික විද්‍යාල 30ක් ඇතුළත්. ඒ නිසා ඔයාගේ ගමට ළඟම නගරයේත් අනිවාර්යයෙන්ම නොමිලේ ඉගෙනගන්න පුළුවන් රජයේ තාක්ෂණ විද්‍යාලයක් තියෙනවා.\n\nO/L ප්‍රතිඵල වලින් කෙළින්ම NVQ Level 4 (වසර 1ක පුහුණුව + මාස 6ක කර්මාන්තශාලා පුහුණුව) ආරම්භ කරන්න පුළුවන්. NVQ 4 අවසන් කළාම—නැත්නම් ඔයාට අදාළ A/L විෂයයන් සමත් නම්—කෙළින්ම NVQ Level 5 (ජාතික ඩිප්ලෝමා) සහ NVQ Level 6 (උසස් ජාතික ඩිප්ලෝමා) පාඨමාලා හදාරන්න පුළුවන්. හැම පාඨමාලාවකම නිවැරදි සුදුසුකම් dtet.gov.lk වෙතින් බලාගන්න.",
          "ta": "இலங்கையின் அனைத்து மாகாணங்களிலும் 39 இலவச DTET தொழில்நுட்பக் கல்லூரிகள் இயங்குகின்றன—9 பிரதான தொழில்நுட்பக் கல்லூரிகள் (மருதானை, கண்டி, காலி, யாழ்ப்பாணம், அனுராதபுரம், குருநாகல், பதுளை, இரத்தினபுரி, அம்பாறை) மற்றும் 30 தொழில்நுட்பக் கல்லூரிகள் இதில் அடங்கும்.\n\nO/L சித்திகளுடன் நேரடியாக NVQ மட்டம் 4 (1 ஆண்டு + 6 மாதத் தொழிற்பயிற்சி) பாடநெறியில் இணையலாம். NVQ 4 முடித்தவுடன்—அல்லது உரிய A/L பாடங்களில் சித்தியடைந்திருந்தால்—நேரடியாக NVQ மட்டம் 5 (தேசிய டிப்ளோமா) மற்றும் NVQ மட்டம் 6 (உயர் தேசிய டிப்ளோமா) ஆகியவற்றில் சேரலாம். துல்லியமான தகுதிகளை dtet.gov.lk-இல் சரிபார்க்கவும்."
        },
        "bullets": {
          "en": [
            "High-demand Tech & Engineering fields: Information & Communication Technology (ICT), Mechatronics, Quantity Surveying (QS), Civil/Construction, Electrical & Electronics, Automobile Technology, and Refrigeration & Air Conditioning.",
            "Business, Media & Hospitality fields: Accounting Technicians, Graphic Design & Multimedia, Hotel & Hospitality, and Tourism.",
            "Other free NVQ providers: Alongside DTET (dtet.gov.lk), check VTA (vtasl.gov.lk), NAITA (naita.gov.lk), and NYSC for additional free NVQ Level 4–5 courses."
          ],
          "si": [
            "ඉහළ ඉල්ලුමක් ඇති තාක්ෂණික ක්ෂේත්‍ර: ICT (පරිගණක), Mechatronics, Quantity Surveying (QS), සිවිල්/ඉදිකිරීම්, විදුලි හා ඉලෙක්ට්‍රොනික, මෝටර් රථ තාක්ෂණය සහ වායු සමීකරණ තාක්ෂණය.",
            "ව්‍යාපාර හා මාධ්‍ය ක්ෂේත්‍ර: ගණකාධිකරණ, Graphic Design & Multimedia, හෝටල් හා සංචාරක ක්ෂේත්‍රය.",
            "වෙනත් නොමිලේ NVQ ආයතන: DTET (dtet.gov.lk) වලට අමතරව VTA (vtasl.gov.lk) සහ NAITA (naita.gov.lk) හරහාද නොමිලේ NVQ 4–5 හැදෑරිය හැකිය."
          ],
          "ta": [
            "அதிக தேவை உள்ள தொழில்நுட்பத் துறைகள்: ICT, Mechatronics, Quantity Surveying (QS), சிவில்/கட்டுமானம், மின் மற்றும் இலத்திரனியல், வாகனத் தொழில்நுட்பம் மற்றும் குளிரூட்டல்.",
            "வணிகம் & ஊடகத் துறைகள்: கணக்கீடு, Graphic Design & Multimedia, ஹோட்டல் மற்றும் சுற்றுலாத் துறை.",
            "ஏனைய இலவச NVQ நிறுவனங்கள்: DTET (dtet.gov.lk) தவிர VTA (vtasl.gov.lk) மற்றும் NAITA (naita.gov.lk) மூலமும் இலவச NVQ 4–5 பயிலலாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Stepping Up: How NVQ 5 to UNIVOTEC B.Tech Unlocks a Free State Degree",
          "si": "3. NVQ 5/6 සිට UNIVOTEC B.Tech දක්වා: නොමිලේ රජයේ උපාධියක් ලබාගන්නා හැටි",
          "ta": "3. NVQ 5/6 முதல் UNIVOTEC B.Tech வரை: இலவச அரச பட்டம் பெறும் வழி"
        },
        "body": {
          "en": "Here is the game-changer that makes the NVQ 5 to UNIVOTEC B.Tech pathway so powerful: once you complete a recognized NVQ Level 5 (National Diploma) or NVQ Level 6 (Higher National Diploma) in a relevant field, you become eligible to apply for a Bachelor of Technology (B.Tech — NVQ Level 7) degree at the University of Vocational Technology (UNIVOTEC) in Ratmalana.\n\nUNIVOTEC is a full Sri Lankan State University established by Parliament (Act No. 31 of 2008) with UGC-recognized degrees. Even better, UNIVOTEC offers BOTH free full-time weekday B.Tech batches AND affordable weekend B.Tech batches designed specifically so NVQ 5/6 graduates who are already working in industry can earn their state degree without quitting their jobs! Always check current entry pathways and closing dates on univotec.ac.lk.",
          "si": "NVQ පාරේ තියෙන සුපිරිම පියවර තමයි මේක: ඔයා DTET හෝ පිළිගත් ආයතනයකින් NVQ Level 5 (ජාතික ඩිප්ලෝමා) හෝ NVQ Level 6 (උසස් ජාතික ඩිප්ලෝමා) සම්පූර්ණ කළාම, රත්මලානේ පිහිටි රජයේ වෘත්තීය තාක්ෂණ විශ්වවිද්‍යාලයේ (UNIVOTEC) Bachelor of Technology (B.Tech - NVQ Level 7) උපාධියට අයදුම් කරන්න සුදුසුකම් ලබනවා!\n\nUNIVOTEC කියන්නේ පාර්ලිමේන්තු පනතකින් පිහිටුවපු පූර්ණ රජයේ විශ්වවිද්‍යාලයක්. ඒ වගේම UNIVOTEC හි නොමිලේ පැවැත්වෙන සතියේ දින පූර්ණ කාලීන කණ්ඩායම් (Weekday Batches) වගේම, රැකියාවක් කරන ගමන් උපාධිය ගන්න පුළුවන් සති අන්ත කණ්ඩායම් (Weekend Batches) ද පැවැත්වෙනවා! හැම වසරකම නිවැරදි ප්‍රවේශ නීති සහ අයදුම්පත් කැඳවන දින univotec.ac.lk වෙතින් බලාගන්න.",
          "ta": "NVQ 5 முதல் UNIVOTEC B.Tech வரையிலான பாதையின் மிகப்பெரிய பலம் இதுதான்: நீங்கள் அங்கீகரிக்கப்பட்ட NVQ மட்டம் 5 (தேசிய டிப்ளோமா) அல்லது NVQ மட்டம் 6 (உயர் தேசிய டிப்ளோமா) முடித்தவுடன், இரத்மலானையில் அமைந்துள்ள தொழில்நுட்பவியல் பல்கலைக்கழகத்தின் (UNIVOTEC) Bachelor of Technology (B.Tech - NVQ Level 7) பட்டத்திற்கு விண்ணப்பிக்கத் தகுதி பெறுவீர்கள்!\n\nUNIVOTEC என்பது பாராளுமன்றச் சட்டத்தால் நிறுவப்பட்ட முழுமையான அரச பல்கலைக்கழகமாகும். இங்கு இலவச முழுநேர வாரநாள் (Weekday) பிரிவுகளும், வேலை செய்தவாறே படிக்கக்கூடிய வார இறுதி (Weekend) பிரிவுகளும் உள்ளன! நடப்பு சேர்க்கை விதிகள் மற்றும் திகதிகளை எப்போதும் univotec.ac.lk-இல் சரிபார்க்கவும்."
        },
        "bullets": {
          "en": [
            "Popular UNIVOTEC B.Tech degrees: Software Technology, Network Technology, Multimedia & Web Technology, Mechatronics, Building Services, Construction Technology, Quantity Surveying, Manufacturing, Food Process Technology, and Film & TV Production.",
            "Faster graduation for NVQ 6 holders: NVQ Level 5 holders enter the standard 3-year B.Tech track, while NVQ Level 6 holders may qualify for exemptions—verify on univotec.ac.lk.",
            "Same state degree value: A UNIVOTEC B.Tech (NVQ Level 7) is a fully recognized Sri Lankan State University degree valid for public-sector graduate posts, private engineering/IT roles, and MSc/MBA studies."
          ],
          "si": [
            "ජනප්‍රිය UNIVOTEC B.Tech උපාධි: Software Technology, Network Technology, Multimedia & Web, Mechatronics, Building Services, Construction Technology, Quantity Surveying (QS), Manufacturing, Food Process Technology සහ Film & TV Production.",
            "NVQ 6 සමතුන්ට වේගවත් ගමනක්: NVQ 5 ඇති අයට සාමාන්‍ය වසර 3ක B.Tech පාඨමාලාවද, NVQ 6 ඇති අයට අදාළ විෂය නිදහස් කිරීම්ද හිමි වේ—univotec.ac.lk බලන්න.",
            "පූර්ණ රජයේ උපාධි වටිනාකම: UNIVOTEC B.Tech (NVQ Level 7) උපාධිය රජයේ උපාධිධාරී තනතුරු, පෞද්ගලික අංශයේ ඉහළ රැකියා සහ MSc/MBA සඳහා සම්පූර්ණයෙන්ම පිළිගැනේ."
          ],
          "ta": [
            "பிரபல UNIVOTEC B.Tech பட்டங்கள்: Software Technology, Network Technology, Multimedia & Web, Mechatronics, Building Services, Construction Technology, Quantity Surveying (QS), Manufacturing மற்றும் Food Process Technology.",
            "NVQ 6 முடித்தவர்களுக்கு விரைவான வழி: NVQ 5 முடித்தவர்கள் 3 ஆண்டு B.Tech பிரிவிலும், NVQ 6 முடித்தவர்கள் பாட விலக்குகளுடனும் இணையலாம்—univotec.ac.lk பார்க்கவும்.",
            "முழு அரச பட்ட மதிப்பு: UNIVOTEC B.Tech (NVQ Level 7) அரச பட்டதாரிப் பதவிகள், தனியார் துறை மற்றும் MSc/MBA படிப்புகளுக்கு முழுமையாக அங்கீகரிக்கப்பட்டது."
          ]
        }
      },
      {
        "heading": {
          "en": "4. How to Apply & Important UGC Section 1.7 Reminder",
          "si": "4. අයදුම් කරන හැටි සහ 2nd Shy ලියන්න ඉන්න අයට වැදගත් UGC 1.7 අවවාදය",
          "ta": "4. விண்ணப்பிக்கும் முறை & 2nd Shy எழுதுபவர்களுக்கான UGC பிரிவு 1.7 எச்சரிக்கை"
        },
        "body": {
          "en": "Both DTET (dtet.gov.lk) and UNIVOTEC (univotec.ac.lk) call for applications directly through their official websites and Government Gazettes—typically once or twice a year depending on the course. Because popular courses like ICT, Quantity Surveying, Mechatronics, and Automobile Technology fill up quickly, apply as soon as the official notice opens.\n\nOne quick reminder if you are ONLY temporarily taking a course while planning to sit a 2nd Shy for a traditional UGC State University: under UGC Section 1.7, registering for a free full-time internal UNIVOTEC degree or a 3-year free University College diploma under UNIVOTEC disqualifies you from future UGC State University admission. Always verify the latest Section 1.7 clauses on ugc.ac.lk before registering if you still plan to compete for a UGC Z-Score seat.",
          "si": "DTET (dtet.gov.lk) සහ UNIVOTEC (univotec.ac.lk) යන ආයතන දෙකම නිල වෙබ් අඩවි සහ රජයේ ගැසට් නිවේදන මගින් කෙළින්ම අයදුම්පත් කැඳවනවා. ICT, Quantity Surveying, Mechatronics සහ Automobile Technology වගේ ජනප්‍රිය පාඨමාලා ඉක්මනින්ම පිරෙන නිසා ගැසට් එක ආපු ගමන්ම අයදුම් කරන්න.\n\nහැබැයි එක වැදගත් අවවාදයක්: ඔයා ආයෙත් 2nd Shy ලියලා සාමාන්‍ය UGC රජයේ විශ්වවිද්‍යාලයකට යන්න බලාපොරොත්තුවෙන් ඉන්නවා නම්, UGC 1.7 වගන්තිය මතක තියාගන්න—UNIVOTEC නොමිලේ පූර්ණ කාලීන උපාධියකට හෝ UNIVOTEC යටතේ ඇති විශ්වවිද්‍යාල විද්‍යාලවල (University Colleges) වසර 3ක නොමිලේ ඩිප්ලෝමාවකට ලියාපදිංචි වුණොත් ආයෙත් UGC රජයේ විශ්වවිද්‍යාලයකට අයදුම් කරන්න බැහැ. ඒ නිසා ලියාපදිංචි වෙන්න කලින් ugc.ac.lk වෙතින් නවතම 1.7 වගන්තිය තහවුරු කරගන්න.",
          "ta": "DTET (dtet.gov.lk) மற்றும் UNIVOTEC (univotec.ac.lk) ஆகிய இரண்டுமே தமது அதிகாரப்பூர்வ இணையதளங்கள் மற்றும் அரச வர்த்தமானிகள் மூலம் நேரடியாக விண்ணப்பங்களைக் கோருகின்றன. ICT, Quantity Surveying, Mechatronics மற்றும் Automobile Technology போன்ற பாடநெறிகளுக்குப் போட்டி அதிகம் என்பதால் அறிவித்தல் வந்தவுடன் விண்ணப்பிக்கவும்.\n\nநீங்கள் மீண்டும் 2nd Shy எழுதி வழக்கமான UGC அரச பல்கலைக்கழகம் செல்லத் திட்டமிட்டிருந்தால், UGC பிரிவு 1.7-ஐ நினைவில் கொள்ளவும்: UNIVOTEC இலவச முழுநேரப் பட்டத்திலோ அல்லது UNIVOTEC கீழ் உள்ள பல்கலைக்கழகக் கல்லூரிகளின் 3 ஆண்டு இலவச டிப்ளோமாவிலோ பதிவு செய்தால் எதிர்கால UGC அனுமதி தடைபடும்—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Check official portals only: Monitor dtet.gov.lk for the 39 Technical Colleges and univotec.ac.lk for B.Tech intakes.",
            "Start at the right NVQ level: O/L passers start at NVQ 3/4; NVQ 4 completers (or eligible A/L passers) move straight into NVQ 5/6 National Diplomas.",
            "Earn while you learn: After NVQ 4 or 5, you can enter skilled employment and still finish your UNIVOTEC B.Tech degree via the weekend batch."
          ],
          "si": [
            "නිල වෙබ් අඩවි පමණක් බලන්න: තාක්ෂණ විද්‍යාල 39 සඳහා dtet.gov.lk ද, B.Tech උපාධි සඳහා univotec.ac.lk ද නිතර පරීක්ෂා කරන්න.",
            "නිවැරදි මට්ටමෙන් පටන් ගන්න: O/L සමතුන්ට NVQ 3/4 සිටද, NVQ 4 සමතුන්ට (හෝ සුදුසුකම් ලත් A/L සමතුන්ට) NVQ 5/6 ඩිප්ලෝමා වෙතද ඇතුළත් විය හැකිය.",
            "රැකියාවක් කරන ගමන්ම උපාධිය: NVQ 4 හෝ 5 අවසන් කරලා රැකියාවකට ගිහින්, සති අන්ත කණ්ඩායමෙන් UNIVOTEC B.Tech උපාධිය සම්පූර්ණ කරන්න පුළුවන්."
          ],
          "ta": [
            "அதிகாரப்பூர்வ இணையதளங்களைப் பார்க்கவும்: 39 தொழில்நுட்பக் கல்லூரிகளுக்கு dtet.gov.lk மற்றும் B.Tech பட்டங்களுக்கு univotec.ac.lk.",
            "சரியான மட்டத்தில் தொடங்குங்கள்: O/L சித்தியடைந்தவர்கள் NVQ 3/4-இலும், NVQ 4 முடித்தவர்கள் NVQ 5/6 டிப்ளோமாவிலும் சேரலாம்.",
            "வேலை செய்தவாறே பட்டம்: NVQ 4 அல்லது 5 முடித்து வேலையில் சேர்ந்த பின், வார இறுதிப் பிரிவில் UNIVOTEC B.Tech பட்டத்தை முடிக்கலாம்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What is the best free degree option after failing A/L Sri Lanka?",
          "si": "A/L අසමත් සිසුන්ට නොමිලේ රජයේ උපාධියක් ලබාගන්න තියෙන හොඳම ක්‍රමය මොකක්ද?",
          "ta": "A/L தோல்விக்குப் பின் இலவசமாக அரச பட்டம் பெறுவதற்கான சிறந்த வழி எது?"
        },
        "a": {
          "en": "The strongest free state pathway after failing A/L Sri Lanka is enrolling in DTET free NVQ technical colleges (dtet.gov.lk) using your O/L results to complete NVQ Level 4 and then NVQ Level 5/6—which directly qualifies you for a free Bachelor of Technology (B.Tech) state degree at UNIVOTEC (univotec.ac.lk).",
          "si": "A/L අසමත් වුණත් නොමිලේ රජයේ උපාධියක් ගන්න තියෙන හොඳම මාර්ගය තමයි O/L ප්‍රතිඵල වලින් DTET රජයේ තාක්ෂණ විද්‍යාලයකට (dtet.gov.lk) ගිහින් නොමිලේ NVQ 4 සහ NVQ 5/6 සම්පූර්ණ කරලා, රජයේ වෘත්තීය තාක්ෂණ විශ්වවිද්‍යාලයේ (UNIVOTEC - univotec.ac.lk) නොමිලේ B.Tech උපාධියට ඇතුළත් වෙන එක.",
          "ta": "A/L தோல்விக்குப் பின் O/L பெறுபேறுகளுடன் DTET இலவச தொழில்நுட்பக் கல்லூரியில் (dtet.gov.lk) NVQ 4 மற்றும் NVQ 5/6 முடித்து, UNIVOTEC-இல் (univotec.ac.lk) இலவச B.Tech அரச பட்டப்படிப்பில் சேர்வதே மிகச்சிறந்த வழியாகும்."
        }
      },
      {
        "q": {
          "en": "How long does the NVQ 5 to UNIVOTEC B.Tech pathway take?",
          "si": "NVQ 5 සිට UNIVOTEC B.Tech උපාධිය සම්පූර්ණ කරන්න කොච්චර කාලයක් යනවද?",
          "ta": "NVQ 5 முதல் UNIVOTEC B.Tech பட்டத்தை முடிக்க எவ்வளவு காலம் எடுக்கும்?"
        },
        "a": {
          "en": "Once you hold a recognized NVQ Level 5 National Diploma, a standard UNIVOTEC B.Tech degree takes 3 academic years (full-time weekday or weekend batch, including industrial training). If you start from NVQ Level 4 after O/Ls, expect roughly 1–1.5 years for NVQ 4, 1–1.5 years for NVQ 5, and 3 years for B.Tech—often while gaining paid industry experience along the way.",
          "si": "ඔයාට NVQ Level 5 ඩිප්ලෝමාව තියෙනවා නම්, UNIVOTEC B.Tech උපාධිය සම්පූර්ණ කරන්න සාමාන්‍යයෙන් අවුරුදු 3ක් යනවා (කර්මාන්තශාලා පුහුණුවත් එක්ක). O/L වලින් NVQ 4 පටන් ගන්න කෙනෙක්ට NVQ 4 වලට අවුරුදු 1–1.5ක්, NVQ 5 වලට අවුරුදු 1–1.5ක් සහ B.Tech වලට අවුරුදු 3ක් ගත වෙනවා—හැබැයි ඒ අතරතුරේම රැකියා පළපුරුද්ද සහ ආදායමත් ලබාගන්න පුළුවන්.",
          "ta": "NVQ மட்டம் 5 டிப்ளோமா முடித்த பிறகு, UNIVOTEC B.Tech பட்டத்திற்கு 3 ஆண்டுகள் ஆகும். O/L முடித்து NVQ 4-இலிருந்து தொடங்கினால் NVQ 4-க்கு ~1.5 ஆண்டுகள், NVQ 5-க்கு ~1.5 ஆண்டுகள், B.Tech-க்கு 3 ஆண்டுகள் எடுக்கும்—இதற்கிடையில் வேலை அனுபவமும் வருமானமும் பெற முடியும்."
        }
      },
      {
        "q": {
          "en": "Are DTET free NVQ technical colleges really free, and do they accept students with 1 or 2 A/L passes?",
          "si": "DTET තාක්ෂණ විද්‍යාල ඇත්තටම නොමිලේද? A/L විෂයයන් 1ක් හෝ 2ක් පාස් අයටත් යන්න පුළුවන්ද?",
          "ta": "DTET தொழில்நுட்பக் கல்லூரிகள் உண்மையிலேயே இலவசமா? 1 அல்லது 2 A/L சித்தி பெற்றவர்கள் சேரலாமா?"
        },
        "a": {
          "en": "Yes! Full-time daytime courses at all 39 DTET Colleges of Technology and Technical Colleges are 100% free of tuition fees (only minor registration/exam fees may apply—verify on dtet.gov.lk). Students who failed A/Ls or have 1–2 'S' passes are fully eligible to apply using their O/L qualifications.",
          "si": "ඔව්! දිවයින පුරා ඇති DTET තාක්ෂණ විද්‍යාල 39ම පූර්ණ කාලීන දිවා පාඨමාලා 100%ක්ම නොමිලේ (ඉතා සුළු ලියාපදිංචි/විභාග ගාස්තු පමණක් තිබිය හැක—dtet.gov.lk බලන්න). A/L අසමත් හෝ S 1–2ක් පමණක් ඇති සිසුන්ට O/L සුදුසුකම් මත සම්පූර්ණයෙන්ම අයදුම් කළ හැකිය.",
          "ta": "ஆம்! 39 DTET தொழில்நுட்பக் கல்லூரிகளின் முழுநேரப் பகல் பாடநெறிகள் 100% இலவசமானவை (dtet.gov.lk-இல் சரிபார்க்கவும்). A/L தோல்வியடைந்தவர்கள் அல்லது 1–2 'S' சித்தி பெற்றவர்கள் தமது O/L தகுதியுடன் தாராளமாக விண்ணப்பிக்கலாம்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Match Your O/L & A/L Results to Free DTET NVQ Courses →",
        "si": "ඔබේ O/L සහ A/L ප්‍රතිඵල වලට ගැලපෙන නොමිලේ DTET NVQ පාඨමාලා බලන්න →",
        "ta": "உங்கள் O/L & A/L சித்திகளுக்குப் பொருந்தும் இலவச DTET NVQ பாடநெறிகளைப் பார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "sliate-hnd-courses-career-guide",
    "image": "/blog/sliate-hnd-guide.jpg",
    "imageAlt": {
      "en": "Illustration of Sri Lanka Institute of Advanced Technological Education (SLIATE) HND programmes showing an IT laptop for HNDIT, accounting ledger for HNDA, English books for HNDE, and islandwide ATI centres",
      "si": "ශ්‍රී ලංකා උසස් තාක්ෂණ අධ්‍යාපන ආයතනයේ (SLIATE) HNDIT, HNDA සහ HNDE පාඨමාලා සහ දිවයින පුරා පිහිටි ATI මධ්‍යස්ථාන නිරූපණය කරන රූපසටහන",
      "ta": "இலங்கை உயர் தொழில்நுட்பக் கல்வி நிறுவனத்தின் (SLIATE) HNDIT, HNDA, HNDE பாடநெறிகள் மற்றும் நாடளாவிய ATI நிலையங்களைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 5,
    "category": "Alternatives",
    "keywords": [
      "SLIATE HND courses Sri Lanka",
      "HNDIT HNDA HNDE eligibility",
      "free government IT diploma Sri Lanka",
      "SLIATE HND පාඨමාලා විස්තර",
      "SLIATE HND பாடநெறிகள்"
    ],
    "title": {
      "en": "SLIATE HND Courses Sri Lanka: Free HNDIT, HNDA & HNDE Guide",
      "si": "SLIATE HND පාඨමාලා විස්තර: HNDIT, HNDA, HNDE නොමිලේ ඩිප්ලෝමා සහ උපාධි මග",
      "ta": "SLIATE HND பாடநெறிகள்: இலவச HNDIT, HNDA, HNDE & Top-Up பட்ட வழிகாட்டி"
    },
    "excerpt": {
      "en": "Explore SLIATE HND courses Sri Lanka: free government IT diploma Sri Lanka (HNDIT), HNDA & HNDE eligibility, ATI centres, top-up degrees & 60-day rule.",
      "si": "SLIATE HND පාඨමාලා විස්තර දැනගන්න. HNDIT, HNDA, HNDE සුදුසුකම්, දිවයින පුරා ATI මධ්‍යස්ථාන, රජයේ පිළිගැනීම, Top-Up උපාධි සහ UGC දින 60 නීතිය බලන්න.",
      "ta": "SLIATE HND பாடநெறிகள் (HNDIT, HNDA, HNDE) தகுதிகள், நாடளாவிய ATI நிலையங்கள், இலவச அரச IT டிப்ளோமா, Top-Up பட்டங்கள் மற்றும் UGC 60 நாள் விதியை அறிக."
    },
    "sections": [
      {
        "heading": {
          "en": "1. Why SLIATE HND Courses Are Sri Lanka's Best Free Career Diplomas",
          "si": "1. රජයේ කැම්පස් මඟහැරුණත් හොඳම රැකියාවකට යන්න SLIATE HND පාඨමාලා සුපිරිම තේරීමක් වෙන්නේ ඇයි?",
          "ta": "1. அரச பல்கலைக்கழகம் தவறினாலும் SLIATE HND பாடநெறிகள் ஏன் சிறந்த தெரிவு?"
        },
        "body": {
          "en": "If you passed your GCE A/Ls with 3 'S' passes but missed a UGC State University cutoff, the Sri Lanka Institute of Advanced Technological Education (SLIATE — sliate.ac.lk) offers one of the highest-employability free higher education networks in the country. Operating under the Ministry of Higher Education, SLIATE runs Advanced Technological Institutes (ATIs) across Sri Lanka offering 100% free full-time Higher National Diplomas (HNDs) taught in English medium.\n\nBecause every SLIATE HND programme combines classroom theory with a mandatory 6-month industrial training placement in real companies, SLIATE HND courses Sri Lanka graduates are widely hired by software companies, banks, audit firms, hotels, engineering firms, and government departments right after completing their diploma.",
          "si": "ඔයා A/L විෂයයන් 3ම සමත් වෙලා (3S), UGC රජයේ කැම්පස් කඩඉම් ලකුණ මඟහැරුණා නම්—ශ්‍රී ලංකා උසස් තාක්ෂණ අධ්‍යාපන ආයතනයේ (SLIATE - sliate.ac.lk) නොමිලේ පූර්ණ කාලීන HND ඩිප්ලෝමා කියන්නේ ලංකාවේ තියෙන ඉහළම රැකියා නියුක්තියක් ඇති රජයේ පාඨමාලා පෙළක්. උසස් අධ්‍යාපන අමාත්‍යාංශය යටතේ දිවයින පුරා පිහිටි උසස් තාක්ෂණ ආයතන (ATIs) හරහා මේ හැම පාඨමාලාවක්ම ඉංග්‍රීසි මාධ්‍යයෙන් 100%ක්ම නොමිලේ උගන්වනවා.\n\nමේ SLIATE HND පාඨමාලා විස්තර බලද්දී තියෙන ලොකුම වාසිය තමයි හැම පාඨමාලාවකටම අවසානයේ මාස 6ක අනිවාර්ය ආයතනික පුහුණුවක් (Industrial Training) ඇතුළත් වෙනවා. ඒ නිසා ඩිප්ලෝමාව ඉවර වෙද්දීම මෘදුකාංග සමාගම්, බැංකු, විගණන ආයතන, හෝටල් සහ රජයේ සේවයේ හොඳ රැකියාවකට යන්න ලොකු ඉඩක් ලැබෙනවා.",
          "ta": "நீங்கள் A/L-இல் 3 'S' சித்தி பெற்று UGC அரச பல்கலைக்கழக வெட்டுப்புள்ளியைத் தவறவிட்டிருந்தால், இலங்கை உயர் தொழில்நுட்பக் கல்வி நிறுவனம் (SLIATE - sliate.ac.lk) வழங்கும் இலவச முழுநேர HND டிப்ளோமாக்கள் மிகச்சிறந்த தேர்வாகும். உயர்கல்வி அமைச்சின் கீழ் நாடளாவிய ரீதியில் உள்ள உயர் தொழில்நுட்ப நிறுவனங்கள் (ATIs) மூலம் இவை அனைத்தும் ஆங்கில மொழிமூலத்தில் 100% இலவசமாகக் கற்பிக்கப்படுகின்றன.\n\nஒவ்வொரு SLIATE HND பாடநெறியிலும் 6 மாத கட்டாயத் தொழில்துறைப் பயிற்சி (Industrial Training) உள்ளடக்கப்பட்டுள்ளதால், டிப்ளோமா முடித்தவுடனேயே மென்பொருள் நிறுவனங்கள், வங்கிகள், கணக்காய்வு நிறுவனங்கள், ஹோட்டல்கள் மற்றும் அரச துறைகளில் சிறந்த வேலைவாய்ப்புகளைப் பெற முடியும்."
        },
        "bullets": {
          "en": [
            "100% Free Full-Time Tuition: Weekday full-time HND programmes at all ATI centres are state-funded (affordable weekend/part-time batches are also available for working students).",
            "English-medium career boost: Studying in English medium builds the workplace communication skills Sri Lankan private and international employers look for.",
            "Islandwide ATI network: Centres operate across Colombo (Dehiwala & Mattakkuliya), Gampaha, Kandy, Galle, Jaffna, Kurunegala, Badulla, Ratnapura, Anuradhapura, Kegalle, Trincomalee, Ampara, Batticaloa, Tangalle, Sammanthurai, Vavuniya, and more."
          ],
          "si": [
            "100% නොමිලේ පූර්ණ කාලීන පාඨමාලා: දිවයින පුරා ATI මධ්‍යස්ථානවල සතියේ දින පාඨමාලා සම්පූර්ණයෙන්ම නොමිලේ (රැකියා කරන අයට සාධාරණ ගාස්තුවකට සති අන්ත පාඨමාලාද ඇත).",
            "ඉංග්‍රීසි මාධ්‍ය වාසිය: සම්පූර්ණයෙන්ම ඉංග්‍රීසි මාධ්‍යයෙන් ඉගෙනගන්න නිසා පෞද්ගලික හා විදේශීය රැකියා වෙළඳපොළට පහසුවෙන්ම යා හැකිය.",
            "දිවයින පුරා ATI මධ්‍යස්ථාන: කොළඹ (දෙහිවල සහ මට්ටක්කුලිය), ගම්පහ, මහනුවර, ගාල්ල, යාපනය, කුරුණෑගල, බදුල්ල, රත්නපුර, අනුරාධපුර, කෑගල්ල, ත්‍රිකුණාමලය, අම්පාර, මඩකලපුව, තංගල්ල, සමන්තුරෙයි, වවුනියාව ඇතුළු ප්‍රදේශ රැසක ඇත."
          ],
          "ta": [
            "100% இலவச முழுநேரக் கல்வி: அனைத்து ATI நிலையங்களிலும் வாரநாள் பாடநெறிகள் முற்றிலும் இலவசம் (வேலை செய்வோருக்குக் குறைந்த கட்டணத்தில் வார இறுதி வகுப்புகளும் உண்டு).",
            "ஆங்கில மொழிமூலப் பலம்: ஆங்கிலத்தில் கற்பதால் தனியார் மற்றும் சர்வதேச நிறுவனங்களில் வேலை பெறுவது எளிதாகிறது.",
            "நாடளாவிய ATI நிலையங்கள்: கொழும்பு, கம்பஹா, கண்டி, காலி, யாழ்ப்பாணம், குருநாகல், பதுளை, இரத்தினபுரி, அனுராதபுரம், கேகாலை, திருகோணமலை, அம்பாறை, மட்டக்களப்பு, தங்காலை, சம்மாந்துறை, வவுனியா உள்ளிட்ட பல இடங்களில் உள்ளன."
          ]
        }
      },
      {
        "heading": {
          "en": "2. Flagship Programmes: HNDIT, HNDA, HNDE & Engineering Eligibility",
          "si": "2. ප්‍රධානම SLIATE පාඨමාලා: HNDIT, HNDA, HNDE සහ ඉංජිනේරු සුදුසුකම්",
          "ta": "2. முதன்மைப் பாடநெறிகள்: HNDIT, HNDA, HNDE & பொறியியல் தகுதிகள்"
        },
        "body": {
          "en": "SLIATE offers over a dozen specialized Higher National Diplomas across IT, Business, Languages, Engineering, Agriculture, and Hospitality. The three most popular courses nationwide are HNDIT (Information Technology—widely regarded as the #1 free government IT diploma Sri Lanka offers), HNDA (Accountancy—a prestigious 4-year programme recognized alongside a BCom equivalent for many public-sector promotions and CA/CIMA exemptions), and HNDE (English—a 2.5-year gateway to English teaching, corporate communications, and journalism).\n\nUnderstanding HNDIT HNDA HNDE eligibility is straightforward: you generally need 3 GCE A/L 'S' passes in ONE sitting in the relevant stream (for example, HNDIT is open to ANY A/L stream with O/L Maths & English; HNDA is for Commerce stream or other streams with specific accounting/maths criteria; HNDE accepts any stream with strong O/L or A/L English). Always check the exact annual Gazette criteria on sliate.ac.lk.",
          "si": "SLIATE ආයතනයෙන් IT, ගණකාධිකරණ, ඉංග්‍රීසි, ඉංජිනේරු, කෘෂිකර්ම සහ සංචාරක ක්ෂේත්‍රවල HND ඩිප්ලෝමා දුසිමකට වඩා පිරිනමනවා. ඒ අතරින් වැඩිම ඉල්ලුමක් තියෙන පාඨමාලා තුන තමයි HNDIT (තොරතුරු තාක්ෂණය - නොමිලේ රජයේ IT ඩිප්ලෝමාව), HNDA (ගණකාධිකරණය - වසර 4ක ඉහළ පිළිගැනීමක් ඇති, රජයේ සේවයේ BCom උපාධියකට සමාන පිළිගැනීමක් සහ CA/CIMA නිදහස් කිරීම් ලැබෙන පාඨමාලාව) සහ HNDE (ඉංග්‍රීසි - වසර 2.5ක ඉංග්‍රීසි ගුරු හා ආයතනික සන්නිවේදන පාඨමාලාව).\n\nමේවායේ සුදුසුකම් සරලවම බැලුවොත්, සාමාන්‍යයෙන් එකම වාරයේදී A/L 'S' සාමාර්ථ 3ක් තියෙන්න ඕනෙ. විශේෂයෙන්ම HNDIT පාඨමාලාව O/L Maths සහ English තියෙන ඕනෙම A/L විෂය ධාරාවක සිසුවෙක්ට විවෘතයි! HNDA වාණිජ සිසුන්ටත්, HNDE හොඳ O/L හෝ A/L ඉංග්‍රීසි සාමාර්ථයක් ඇති ඕනෙම විෂය ධාරාවකටත් විවෘතයි. හැම පාඨමාලාවකම නිවැරදි වාර්ෂික ගැසට් සුදුසුකම් sliate.ac.lk වෙතින් බලාගන්න.",
          "ta": "SLIATE நிறுவனம் IT, வணிகம், மொழிகள், பொறியியல், விவசாயம் மற்றும் சுற்றுலாத் துறைகளில் பத்திற்கும் மேற்பட்ட HND டிப்ளோமாக்களை வழங்குகிறது. இவற்றில் மிகவும் பிரபலமானவை: HNDIT (தகவல் தொழில்நுட்பம் - இலங்கையின் சிறந்த இலவச அரச IT டிப்ளோமா), HNDA (கணக்கீடு - 4 ஆண்டுகள், அரச துறையில் BCom-க்கு இணையான அங்கீகாரம் மற்றும் CA/CIMA விலக்குகள் கொண்டது), மற்றும் HNDE (ஆங்கிலம் - 2.5 ஆண்டுகள், ஆங்கில ஆசிரியர் மற்றும் ஊடகத் துறைக்குச் சிறந்தது).\n\nஇவற்றுக்குப் பொதுவாக ஒரே அமர்வில் 3 A/L 'S' சித்திகள் அவசியம். HNDIT-க்கு O/L Maths மற்றும் English இருந்தால் எந்த A/L பிரிவினரும் விண்ணப்பிக்கலாம்! HNDA வர்த்தகப் பிரிவினருக்கும், HNDE சிறந்த O/L அல்லது A/L ஆங்கிலச் சித்தி கொண்ட எந்தப் பிரிவினருக்கும் திறந்துள்ளது. துல்லியமான வர்த்தமானி விதிகளை எப்போதும் sliate.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "HNDIT (2.5 Years): Open to ALL A/L streams (3 'S' passes in one sitting + O/L English & Maths); leads to Software Engineer, QA, Network, and UI/UX roles.",
            "HNDA (4 Years) & HNDM (Management - 3 Years): Premier Commerce/Business diplomas with strong corporate, banking, and public-sector recognition.",
            "HNDE (English), HND in Engineering (Civil / Electrical / Mechanical - 3.5 Years for Maths/ET), HNDTHM (Tourism & Hospitality), HNDT (Agriculture), HNDQS (Quantity Surveying), and HNDBF (Business Finance)."
          ],
          "si": [
            "HNDIT (වසර 2.5): ඕනෙම A/L විෂය ධාරාවකට විවෘතයි (එකම වර 3S + O/L Maths & English); Software Engineer, QA, Networking සහ UI/UX රැකියාවලට කෙළින්ම යොමු කරයි.",
            "HNDA (වසර 4) සහ HNDM (කළමනාකරණ - වසර 3): බැංකු, විගණන සහ රජයේ සේවයේ ඉහළම පිළිගැනීමක් ඇති වාණිජ ඩිප්ලෝමා වේ.",
            "අනෙකුත් ප්‍රධාන HND පාඨමාලා: HNDE (ඉංග්‍රීසි), HND ඉංජිනේරු (Civil/Electrical/Mechanical - Maths/ET සිසුන්ට), HNDTHM (සංචාරක), HNDT (කෘෂිකර්ම), HNDQS (Quantity Surveying) සහ HNDBF."
          ],
          "ta": [
            "HNDIT (2.5 ஆண்டுகள்): அனைத்து A/L பிரிவினருக்கும் திறந்துள்ளது (3 'S' + O/L Maths & English); Software Engineer, QA மற்றும் Network வேலைகளுக்குச் சிறந்தது.",
            "HNDA (4 ஆண்டுகள்) & HNDM (முகாமைத்துவம் - 3 ஆண்டுகள்): வங்கி, கணக்காய்வு மற்றும் அரச துறைகளில் மிகச்சிறந்த அங்கீகாரம் கொண்டவை.",
            "ஏனைய முக்கிய பாடநெறிகள்: HNDE (ஆங்கிலம்), HND பொறியியல் (Civil/Electrical/Mechanical), HNDTHM (சுற்றுலா), HNDT (விவசாயம்), HNDQS (Quantity Surveying) மற்றும் HNDBF."
          ]
        }
      },
      {
        "heading": {
          "en": "3. Top-Up Degrees: Turning Your Free SLIATE HND Into a Full Bachelor's Degree",
          "si": "3. SLIATE HND එකෙන් පස්සේ ඉක්මනින්ම පූර්ණ උපාධියක් (Top-Up Degree) ගන්න විදිය",
          "ta": "3. Top-Up பட்டங்கள்: உங்கள் இலவச SLIATE HND-ஐ முழுப் பட்டமாக உயர்த்தும் வழி"
        },
        "body": {
          "en": "One of the biggest strengths of SLIATE HND courses Sri Lanka is that an HND is mapped to Level 6 of the Sri Lanka Qualifications Framework (SLQF)—meaning you are already two-thirds of the way to a full Honours Bachelor's degree! You do NOT have to start a 4-year degree from Year 1 after finishing SLIATE.\n\nInstead, SLIATE HND graduates can claim substantial credit exemptions to enter the final year (1-year or 1.5-year Top-Up) of recognized local state universities—such as the Open University of Sri Lanka (OUSL — ou.ac.lk) or UNIVOTEC (univotec.ac.lk)—or approved foreign/private university top-up degree programmes in Sri Lanka. That means you can work in your first IT, accounting, or engineering job while finishing a full Bachelor's degree in just 1 to 2 years!",
          "si": "SLIATE HND ඩිප්ලෝමාවක තියෙන ලොකුම වාසියක් තමයි මේක SLQF (ශ්‍රී ලංකා සුදුසුකම් රාමුවේ) 6 වන මට්ටමට අයිති වෙනවා—ඒ කියන්නේ ඔයා දැනටමත් උපාධියකින් තුනෙන් දෙකක් සම්පූර්ණ කරලා ඉවරයි! SLIATE ඉවර කළාට පස්සේ උපාධියක් ගන්න ආයෙත් 1 වන වසරේ ඉඳන් පටන් ගන්න ඕනෙ නැහැ.\n\nSLIATE HND සමතුන්ට විෂය නිදහස් කිරීම් (Exemptions) අරගෙන, ශ්‍රී ලංකා විවෘත විශ්වවිද්‍යාලය (OUSL - ou.ac.lk) හෝ UNIVOTEC (univotec.ac.lk) වැනි රජයේ විශ්වවිද්‍යාලවලට—නැත්නම් පිළිගත් පෞද්ගලික/විදේශීය විශ්වවිද්‍යාලවල අවසන් වසරට (1-Year Top-Up Degree)—කෙළින්ම ඇතුළත් වෙන්න පුළුවන්. ඒ කියන්නේ රැකියාවක් කරලා පඩියක් ගන්න ගමන්ම අවුරුදු 1–2කින් පූර්ණ උපාධිධාරියෙක් වෙන්න පුළුවන්!",
          "ta": "SLIATE HND டிப்ளோமாக்களின் மிகப்பெரிய பலம் என்னவென்றால், அவை இலங்கைத் தகைமைச் சட்டகத்தின் (SLQF) மட்டம் 6-க்கு நிகரானவை—அதாவது நீங்கள் ஏற்கனவே முழுப் பட்டப்படிப்பில் மூன்றில் இரண்டு பங்கை முடித்துவிட்டீர்கள்! SLIATE முடித்த பின் மீண்டும் முதலாம் ஆண்டிலிருந்து பட்டப்படிப்பைத் தொடங்க வேண்டியதில்லை.\n\nSLIATE HND பட்டதாரிகள் பாட விலக்குகளைப் (Exemptions) பெற்று, இலங்கை திறந்த பல்கலைக்கழகம் (OUSL - ou.ac.lk), UNIVOTEC (univotec.ac.lk) அல்லது அங்கீகரிக்கப்பட்ட வெளிநாட்டு/தனியார் பல்கலைக்கழகங்களின் இறுதி ஆண்டில் (1-Year Top-Up Degree) நேரடியாக இணையலாம். இதன் மூலம் வேலையில் இருந்தவாறே 1–2 ஆண்டுகளில் முழுமையான பட்டதாரியாகலாம்!"
        },
        "bullets": {
          "en": [
            "State University pathways: OUSL (ou.ac.lk) and UNIVOTEC (univotec.ac.lk) offer exemption-based degree progression for qualified SLIATE HND graduates.",
            "1-Year Top-Up Degrees: Recognized UK/local final-year top-up degrees in Software Engineering, IT, Accounting, and Engineering let you earn a BSc/BEng while working.",
            "Professional exemptions: HNDA graduates receive significant exam exemptions from CA Sri Lanka, CIMA, ACCA, and AAT (verify current tables on each body's official website)."
          ],
          "si": [
            "රජයේ විශ්වවිද්‍යාල මාර්ග: සුදුසුකම් ලත් SLIATE HND සමතුන්ට OUSL (ou.ac.lk) සහ UNIVOTEC (univotec.ac.lk) හරහා විෂය නිදහස් කිරීම් සහිතව රජයේ උපාධිවලට යා හැකිය.",
            "වසර 1ක Top-Up උපාධි: රැකියාවක් කරන ගමන්ම පිළිගත් විදේශීය/දේශීය විශ්වවිද්‍යාලයකින් වසර 1කින් BSc/BEng උපාධිය සම්පූර්ණ කළ හැකිය.",
            "වෘත්තීය විභාග නිදහස් කිරීම්: HNDA සමතුන්ට CA Sri Lanka, CIMA, ACCA සහ AAT විභාගවලින් විශාල නිදහස් කිරීම් (Exemptions) හිමි වේ."
          ],
          "ta": [
            "அரச பல்கலைக்கழக வழிகள்: தகுதியான SLIATE HND பட்டதாரிகள் OUSL (ou.ac.lk) மற்றும் UNIVOTEC (univotec.ac.lk) ஆகியவற்றில் பாட விலக்குகளுடன் பட்டம் தொடரலாம்.",
            "1 ஆண்டு Top-Up பட்டங்கள்: வேலையில் இருந்தவாறே அங்கீகரிக்கப்பட்ட BSc/BEng பட்டங்களை 1 ஆண்டில் முடிக்கலாம்.",
            "தொழிற்சார் விலக்குகள்: HNDA பட்டதாரிகளுக்கு CA Sri Lanka, CIMA, ACCA மற்றும் AAT பரீட்சைகளில் அதிக விலக்குகள் கிடைக்கும்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. How to Apply & The Crucial UGC Section 1.7 (60-Day Withdrawal Rule)",
          "si": "4. අයදුම් කරන හැටි සහ 2nd Shy ලියන අයට අනිවාර්ය UGC දින 60 නීතිය (Section 1.7)",
          "ta": "4. விண்ணப்பிக்கும் முறை & UGC பிரிவு 1.7 (60 நாள் விலகல் விதி)"
        },
        "body": {
          "en": "SLIATE calls for applications annually via the Sri Lanka Government Gazette and its official online portal at sliate.ac.lk (typically opening after GCE A/L results are released). Selection is based on GCE A/L Z-Score / subject grades (plus an aptitude/selection test for selected courses like HNDE or HNDIT depending on the Gazette). Never pay third-party agents—apply strictly online at sliate.ac.lk.\n\nFinally, if you are planning to sit a 2nd Shy or waiting for a UGC State University selection, remember the famous UGC Section 1.7 SLIATE 60-day rule! Under the UGC Admissions Handbook (2025/2026), if you register for a full-time 3+ year SLIATE HND (such as HNDA, HNDM, or HND Engineering), you MUST officially cancel your registration within 60 days from the final registration date given for that intake—and obtain an official written cancellation letter from SLIATE—to keep your future UGC State University eligibility alive. Always verify current Section 1.7 rules on ugc.ac.lk.",
          "si": "SLIATE පාඨමාලා සඳහා හැම අවුරුද්දකම ශ්‍රී ලංකා රජයේ ගැසට් පත්‍රය සහ නිල sliate.ac.lk වෙබ් අඩවිය හරහා ඔන්ලයින් අයදුම්පත් කැඳවනවා. තෝරාගැනීම සිදුවන්නේ A/L Z-Score / විෂය සාමාර්ථ (සහ HNDE වැනි ඇතැම් පාඨමාලා සඳහා තෝරාගැනීමේ පරීක්ෂණයක්) මතයි.\n\nඒ වගේම ඔයා 2nd Shy ලියලා රජයේ කැම්පස් යන්න හිතාගෙන ඉන්නවා නම්, ප්‍රසිද්ධ UGC 1.7 වගන්තියේ 'දින 60 නීතිය' අනිවාර්යයෙන්ම මතක තියාගන්න! UGC අත්පොත (2025/2026) අනුව, ඔයා SLIATE හි වසර 3ක් හෝ ඊට වැඩි පූර්ණ කාලීන ඩිප්ලෝමාවකට (උදා: HNDA, HNDM, HND Engineering) ලියාපදිංචි වුණොත්, එම පාඨමාලාවේ ලියාපදිංචි අවසන් දිනයේ සිට දින 60ක් ඇතුළත නිල වශයෙන් ඉවත් වෙලා ලිඛිත අවලංගු කිරීමේ ලිපියක් (Cancellation Letter) ලබා නොගත්තොත් ඔයාගේ අනාගත UGC කැම්පස් වරම අහිමි වෙනවා. හැමවිටම නවතම 1.7 කොන්දේසි ugc.ac.lk වෙතින් තහවුරු කරගන්න.",
          "ta": "SLIATE ஆண்டுதோறும் அரச வர்த்தமானி மற்றும் sliate.ac.lk அதிகாரப்பூர்வ இணையதளம் வழியாக விண்ணப்பங்களைக் கோருகிறது. A/L Z-Score / பாடச் சித்திகள் (மற்றும் HNDE போன்ற சில பாடநெறிகளுக்குத் தெரிவுப் பரீட்சை) அடிப்படையில் தெரிவு நடைபெறும்.\n\nநீங்கள் 2nd Shy எழுதி UGC அரச பல்கலைக்கழகம் செல்லத் திட்டமிட்டிருந்தால், UGC பிரிவு 1.7-இன் 'SLIATE 60 நாள் விதியை' நினைவில் கொள்ளுங்கள்! 3 ஆண்டுகள் அல்லது அதற்கு மேற்பட்ட முழுநேர SLIATE HND பாடநெறியில் (எ.கா: HNDA, HNDM, HND Engineering) பதிவு செய்தால், அந்தப் பாடநெறியின் இறுதிப் பதிவுத் திகதியிலிருந்து 60 நாட்களுக்குள் அதிகாரப்பூர்வமாக விலகி இரத்து செய்தல் கடிதத்தைப் (Cancellation Letter) பெறாவிட்டால் உங்கள் எதிர்கால UGC தகுதி ரத்தாகிவிடும்—நடப்பு விதிகளை ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        },
        "bullets": {
          "en": [
            "Apply directly at sliate.ac.lk: Monitor official Gazette dates and apply online for your preferred ATI centres and courses.",
            "Remember the 60-day rule: If planning a 2nd Shy, withdraw within 60 days of the final registration date for 3+ year full-time SLIATE HNDs and keep the official cancellation letter.",
            "Part-time / Weekend batches: Fee-levying part-time HND batches are ideal if you want to work weekdays or keep your full-time schedule free."
          ],
          "si": [
            "sliate.ac.lk හරහා කෙළින්ම අයදුම් කරන්න: නිල ගැසට් දින බලලා ඔයාට ළඟම ATI මධ්‍යස්ථාන සහ පාඨමාලා ඔන්ලයින් තෝරන්න.",
            "දින 60 නීතිය මතක තියාගන්න: 2nd Shy යනවා නම්, වසර 3+ පූර්ණ කාලීන SLIATE HND පාඨමාලාවලින් දින 60 ඇතුළත නිල වශයෙන් ඉවත් වී අවලංගු කිරීමේ ලිපිය තබා ගන්න.",
            "සති අන්ත පාඨමාලා: සතියේ දිනවල රැකියාවක් කරනවා නම් සාධාරණ ගාස්තුවකට සති අන්ත (Part-Time) HND කණ්ඩායමකට සම්බන්ධ වෙන්න පුළුවන්."
          ],
          "ta": [
            "sliate.ac.lk-இல் நேரடியாக விண்ணப்பிக்கவும்: அதிகாரப்பூர்வ வர்த்தமானித் திகதிகளைக் கண்காணித்து உங்களுக்கு அருகிலுள்ள ATI நிலையங்களைத் தேர்ந்தெடுக்கவும்.",
            "60 நாள் விதியை நினைவில் கொள்ளுங்கள்: 2nd Shy திட்டமிட்டால் 3+ ஆண்டு முழுநேர HND-இலிருந்து 60 நாட்களுக்குள் விலகி இரத்துக் கடிதத்தைப் பாதுகாப்பாக வைத்திருக்கவும்.",
            "வார இறுதி வகுப்புகள்: வார நாட்களில் வேலை செய்வோருக்குக் குறைந்த கட்டணத்தில் வார இறுதி HND பிரிவுகள் சிறந்தவை."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "What is the HNDIT HNDA HNDE eligibility for SLIATE HND courses Sri Lanka?",
          "si": "SLIATE HNDIT, HNDA සහ HNDE පාඨමාලාවලට අවශ්‍ය අවම සුදුසුකම් මොනවද?",
          "ta": "SLIATE HNDIT, HNDA மற்றும் HNDE பாடநெறிகளுக்கான தகுதிகள் என்ன?"
        },
        "a": {
          "en": "Generally, you need 3 GCE A/L 'S' passes in ONE sitting. HNDIT is open to ALL A/L streams (with O/L English and Mathematics passes), HNDA is primarily for Commerce stream candidates (or other streams meeting specific Gazette criteria), and HNDE is open to any stream with qualifying O/L or A/L English grades. Verify exact criteria in the latest Gazette on sliate.ac.lk.",
          "si": "සාමාන්‍යයෙන් එකම වාරයේදී A/L 'S' සාමාර්ථ 3ක් අවශ්‍යයි. HNDIT පාඨමාලාව O/L English සහ Maths සමත් ඕනෙම A/L විෂය ධාරාවකට විවෘතයි; HNDA ප්‍රධාන වශයෙන් වාණිජ සිසුන්ටද, HNDE අවශ්‍ය O/L හෝ A/L ඉංග්‍රීසි සාමාර්ථ ඇති ඕනෙම විෂය ධාරාවකටද විවෘතයි. නවතම නිවැරදි නීති sliate.ac.lk ගැසට් එකෙන් බලන්න.",
          "ta": "பொதுவாக ஒரே அமர்வில் 3 A/L 'S' சித்திகள் அவசியம். HNDIT அனைத்து A/L பிரிவினருக்கும் (O/L English & Maths சித்தியுடன்), HNDA முக்கியமாக வர்த்தகப் பிரிவினருக்கும், HNDE தகுதியான O/L அல்லது A/L ஆங்கிலச் சித்தி கொண்ட எந்தப் பிரிவினருக்கும் திறந்துள்ளது—sliate.ac.lk வர்த்தமானியில் உறுதிப்படுத்தவும்."
        }
      },
      {
        "q": {
          "en": "Is HNDIT really a free government IT diploma Sri Lanka offers, and can I do a degree after it?",
          "si": "HNDIT ඇත්තටම නොමිලේද? ඒක ඉවර කළාට පස්සේ IT උපාධියක් (Degree) කරන්න පුළුවන්ද?",
          "ta": "HNDIT உண்மையிலேயே இலவச அரச IT டிப்ளோமாவா? அதன் பிறகு பட்டம் (Degree) படிக்கலாமா?"
        },
        "a": {
          "en": "Yes! Full-time weekday HNDIT at all SLIATE ATI centres is 100% free of tuition fees. Because HNDIT is an SLQF Level 6 qualification, graduates can enter the final year (1-year Top-Up) of recognized IT/Software Engineering degrees or apply for exemption-based state degree pathways at OUSL (ou.ac.lk) and UNIVOTEC (univotec.ac.lk).",
          "si": "ඔව්! සියලුම SLIATE ATI මධ්‍යස්ථානවල සතියේ දින පූර්ණ කාලීන HNDIT පාඨමාලාව 100%ක්ම නොමිලේ. HNDIT කියන්නේ SLQF Level 6 සුදුසුකමක් නිසා, එය අවසන් කළාට පස්සේ වසර 1ක Top-Up උපාධියකට හෝ OUSL (ou.ac.lk) / UNIVOTEC (univotec.ac.lk) රජයේ උපාධිවලට විෂය නිදහස් කිරීම් සහිතව ඇතුළත් වෙන්න පුළුවන්.",
          "ta": "ஆம்! அனைத்து ATI நிலையங்களிலும் வாரநாள் முழுநேர HNDIT 100% இலவசம். இது SLQF மட்டம் 6 தகுதி என்பதால், முடித்தவுடன் 1 ஆண்டு Top-Up பட்டத்திலோ அல்லது OUSL (ou.ac.lk) / UNIVOTEC (univotec.ac.lk) அரச பட்டங்களிலோ பாட விலக்குகளுடன் இணையலாம்."
        }
      },
      {
        "q": {
          "en": "Does registering for a SLIATE HND block my 2nd-Shy UGC State University admission?",
          "si": "SLIATE HND පාඨමාලාවක ලියාපදිංචි වුණොත්, 2nd Shy එකෙන් UGC රජයේ විශ්වවිද්‍යාලයකට යන්න බැරි වෙනවද?",
          "ta": "SLIATE HND-இல் பதிவு செய்தால் 2nd Shy மூலம் UGC அரச பல்கலைக்கழகம் செல்ல முடியாதா?"
        },
        "a": {
          "en": "Under UGC Section 1.7, registering for a full-time 3-year or longer SLIATE HND (like HNDA or HND Engineering) disqualifies you from future UGC State University admission UNLESS you officially cancel your registration within 60 days of the course's final registration date and keep the official cancellation letter. Always confirm exact Section 1.7 rules on ugc.ac.lk.",
          "si": "UGC 1.7 වගන්තිය අනුව, වසර 3ක් හෝ ඊට වැඩි පූර්ණ කාලීන SLIATE HND පාඨමාලාවක (HNDA, HND Engineering වැනි) ලියාපදිංචි වී, ලියාපදිංචි අවසන් දිනයේ සිට දින 60ක් ඇතුළත නිල වශයෙන් ඉවත් නොවුණොත් අනාගත UGC කැම්පස් වරම අහිමි වේ. ඉවත් වෙනවා නම් නිල අවලංගු කිරීමේ ලිපිය තබාගෙන ugc.ac.lk නීති තහවුරු කරගන්න.",
          "ta": "UGC பிரிவு 1.7-இன் கீழ், 3 ஆண்டு அல்லது அதற்கு மேற்பட்ட முழுநேர SLIATE HND-இல் பதிவு செய்தால், இறுதிப் பதிவுத் திகதியிலிருந்து 60 நாட்களுக்குள் அதிகாரப்பூர்வமாக விலகி இரத்துக் கடிதம் பெறாவிட்டால் எதிர்கால UGC அனுமதி கிடைக்காது—ugc.ac.lk-இல் உறுதிப்படுத்தவும்."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Check Your SLIATE HND & Free Government Pathways →",
        "si": "ඔබට ගැලපෙන SLIATE HND සහ නොමිලේ රජයේ පාඨමාලා බලන්න →",
        "ta": "உங்களுக்குப் பொருந்தும் SLIATE HND & இலவச அரச வழிகளைப் பார்க்கவும் →"
      },
      "href": "/finder"
    }
  },
  {
    "slug": "2nd-shy-vs-private-degree-decision-guide",
    "image": "/blog/2nd-shy-vs-degree.jpg",
    "imageAlt": {
      "en": "Illustration of a Sri Lankan A/L student at a crossroads comparing a 2nd Shy exam study desk and a private university or IFSLS 0% loan graduation pathway with a timeline calendar",
      "si": "ශ්‍රී ලාංකික A/L සිසුවෙකු 2nd Shy විභාග සූදානම සහ පෞද්ගලික උපාධියක් හෝ 0% IFSLS ශිෂ්‍ය ණය මාර්ගයක් අතර තීරණයක් ගන්නා ආකාරය දැක්වෙන රූපසටහන",
      "ta": "இலங்கை உயர்தர மாணவர் ஒருவர் 2nd Shy பரீட்சைத் தயாரிப்பு மற்றும் தனியார் பல்கலைக்கழகம் அல்லது IFSLS 0% கடன் பாதைக்கு இடையே முடிவெடுப்பதைக் காட்டும் விளக்கப்படம்"
    },
    "publishedAt": "2026-12-28",
    "readTimeMin": 6,
    "category": "Re-Scrutiny",
    "keywords": [
      "2nd shy vs private degree Sri Lanka",
      "should I do 2nd shy A/L",
      "IFSLS 0% student loan vs 2nd shy",
      "2nd Shy ද පෞද්ගලික උපාධියක්ද",
      "2nd Shy vs தனியார் பட்டம்"
    ],
    "title": {
      "en": "2nd Shy vs Private Degree Sri Lanka: Smart Decision Guide",
      "si": "2nd Shy ද පෞද්ගලික උපාධියක්ද? A/L වලින් පස්සේ හරිම තීරණය ගන්න හැටි",
      "ta": "2nd Shy vs தனியார் பட்டம்: A/L-க்குப் பின் சரியான முடிவை எடுப்பது எப்படி?"
    },
    "excerpt": {
      "en": "Deciding between 2nd shy vs private degree Sri Lanka? Compare Z-Score gaps, IFSLS 0% loans, OUSL, UGC Section 1.7 rules & career timelines clearly.",
      "si": "2nd Shy ද පෞද්ගලික උපාධියක්ද කියලා හිතාගන්න බැරිද? Z-Score පරතරය, 0% IFSLS ශිෂ්‍ය ණය, OUSL, UGC 1.7 නීතිය සහ කාලය සසඳලා හරිම තීරණය ගන්න.",
      "ta": "2nd Shy எழுதுவதா அல்லது தனியார் பட்டம் படிப்பதா? Z-Score இடைவெளி, IFSLS 0% கடன், OUSL மற்றும் UGC பிரிவு 1.7 விதிகளை ஒப்பிட்டுச் சரியான முடிவை எடுங்கள்."
    },
    "sections": [
      {
        "heading": {
          "en": "1. The Big Question After A/L Results: Repeat for Free UGC or Start a Degree Now?",
          "si": "1. A/L ප්‍රතිඵල ආවම එන ලොකුම ප්‍රශ්නය: 2nd Shy ලියනවද? දැන්ම උපාධියක් පටන් ගන්නවද?",
          "ta": "1. A/L பெறுபேறுகளுக்குப் பின் எழும் பெரிய கேள்வி: 2nd Shy-ஆ அல்லது இப்போதே பட்டமா?"
        },
        "body": {
          "en": "Right after GCE A/L results are released, almost every student who narrowly missed a UGC State University cutoff faces the same tough crossroads: 2nd shy vs private degree Sri Lanka. Relatives, friends, and tuition teachers all give conflicting advice—some tell you a free state degree is worth waiting a year for, while others warn that repeating wastes precious youth.\n\nThe truth is there is no single 'right' answer for everyone. The smartest decision depends on four practical factors: your exact Z-Score gap from your target degree, your family's financial comfort (including whether you qualify for the government's 0% IFSLS student loan or OUSL), your career field, and your honest energy to study hard for another year.",
          "si": "A/L ප්‍රතිඵල ආපු ගමන්ම කඩඉම් ලකුණ චුට්ටෙන් මඟහැරුණු හැම සිසුවෙක්ටම වගේම දෙමාපියන්ටත් එන ලොකුම ප්‍රශ්නය තමයි '2nd Shy ද පෞද්ගලික උපාධියක්ද?' කියන එක. නෑදෑයෝ, යාළුවෝ, ටියුෂන් ගුරුවරු එක එක කතා කියනවා—සමහරු කියනවා තව අවුරුද්දක් ඉඳලා නොමිලේ රජයේ කැම්පස් යන එක තමයි හොඳම කියලා, තවත් අය කියනවා අවුරුද්දක් නාස්ති නොකර දැන්ම උපාධියක් පටන් ගන්න කියලා.\n\nඇත්තම කතාව නම්, හැමෝටම හරියන එකම උත්තරයක් මේකට නැහැ. හරිම තීරණය ගන්න ඕනෙ කරුණු හතරක් දිහා බුද්ධිමත්ව බලලා: ඔයාගේ Z-Score එක ඉලක්කගත උපාධියට කොච්චර ළඟද, පවුලේ ආර්ථික තත්ත්වය (සහ 0% IFSLS ණය හෝ OUSL වගේ විකල්ප), ඔයා යන්න කැමති ක්ෂේත්‍රය මොකක්ද, සහ ඇත්තටම තව අවුරුද්දක් මහන්සි වෙලා පාඩම් කරන්න ඔයාට හිතේ ශක්තිය තියෙනවද කියන එකයි.",
          "ta": "A/L பெறுபேறுகள் வெளியானவுடன் UGC வெட்டுப்புள்ளியைச் சிறிது வித்தியாசத்தில் தவறவிட்ட பல மாணவர்கள் 2nd Shy எழுதுவதா அல்லது தனியார் பட்டம் படிப்பதா என்ற குழப்பத்தில் சிக்கிக்கொள்கின்றனர். உறவினர்களும் நண்பர்களும் வெவ்வேறு ஆலோசனைகளை வழங்குவார்கள்.\n\nஉண்மையில் அனைவருக்கும் பொருந்தும் ஒரே பதில் இல்லை. சரியான முடிவு நான்கு நடைமுறைக் காரணிகளைச் சார்ந்துள்ளது: உங்கள் இலக்குப் பட்டத்திற்கான Z-Score இடைவெளி, குடும்பத்தின் பொருளாதார நிலை (0% IFSLS கடன் அல்லது OUSL உட்பட), நீங்கள் விரும்பும் தொழிற்துறை, மற்றும் மீண்டும் ஓர் ஆண்டு தீவிரமாகப் படிப்பதற்கான உங்கள் மனவுறுதி."
        },
        "bullets": {
          "en": [
            "Don't decide emotionally: Wait a few days after results, check your exact multi-year district cutoffs, and compare real numbers before deciding.",
            "Check Re-Scrutiny first: If you missed a required 'C' grade or the 30% Common General Test by a hair, apply for re-scrutiny on onlineexams.gov.lk before ruling out this year.",
            "Look at all free & low-cost paths too: It isn't only 2nd Shy vs expensive private universities—OUSL, SLIATE HND, NCoE, DTET NVQ, and 0% IFSLS loans sit right in the middle."
          ],
          "si": [
            "හදිසි වෙලා තීරණ ගන්න එපා: ප්‍රතිඵල ආපු ගමන් කලබල නොවී, දවස් කීපයක් අරන් ඔයාගේ දිස්ත්‍රික්කයේ පසුගිය කඩඉම් ලකුණු හරියටම බලන්න.",
            "මුලින්ම Re-Scrutiny බලන්න: අනිවාර්ය 'C' සාමාර්ථයක් හෝ Common General Test 30% ලකුණු කීපයකින් මඟහැරුණා නම් onlineexams.gov.lk හරහා Re-Scrutiny දාන්න.",
            "මැද තියෙන විකල්පත් බලන්න: මේක 2nd Shy සහ ලක්ෂ ගණන් ගෙවන පෞද්ගලික කැම්පස් අතර තේරීමක් විතරක් නෙවෙයි—OUSL, SLIATE, NCoE, DTET NVQ සහ 0% IFSLS ණයත් තියෙනවා."
          ],
          "ta": [
            "அவசர முடிவு எடுக்க வேண்டாம்: பெறுபேறுகள் வந்ததும் சில நாட்கள் எடுத்து உங்கள் மாவட்டத்தின் கடந்தகால வெட்டுப்புள்ளிகளைத் துல்லியமாக ஒப்பிடுங்கள்.",
            "முதலில் Re-Scrutiny பார்க்கவும்: கட்டாய 'C' அல்லது Common General Test 30% சிறிது வித்தியாசத்தில் தவறியிருந்தால் onlineexams.gov.lk மூலம் Re-Scrutiny விண்ணப்பிக்கவும்.",
            "இடைநிலை வழிகளையும் கவனிக்கவும்: OUSL, SLIATE HND, NCoE, DTET NVQ மற்றும் IFSLS 0% மாணவர் கடன் ஆகிய சிறந்த மாற்று வழிகளும் உள்ளன."
          ]
        }
      },
      {
        "heading": {
          "en": "2. When Sitting a 2nd Shy Clearly Makes Sense",
          "si": "2. 2nd Shy ලියන එක ඇත්තටම වටින්නේ මොන වගේ අවස්ථාවලද?",
          "ta": "2. எப்போது 2nd Shy எழுதுவது மிகச்சிறந்த முடிவாக இருக்கும்?"
        },
        "body": {
          "en": "If you are asking yourself 'should I do 2nd shy A/L?', there are several situations where investing one extra year pays off massively for the rest of your life. The clearest example is high-cost professional degrees—especially Medicine (MBBS), Dental Surgery, Veterinary Science, or Engineering (008)—where studying privately or overseas can cost millions of rupees, whereas a UGC State University gives you a world-class degree 100% free.\n\nA 2nd Shy is also a strong move if you missed your target Z-Score by a narrow margin (for example, within 0.15–0.30 of the cutoff), if illness or personal setbacks disrupted your 1st Shy, or if you scored under 30% on the Common General Test / missed one mandatory subject grade. Most importantly, be honest with yourself: a 2nd Shy only works if you have a clear plan to fix the exact weak subjects from your 1st Shy.",
          "si": "'මම 2nd Shy ලියන්න ඕනෙද?' කියලා හිතන ඔයාට, තව අවුරුද්දක් මහන්සි වෙන එක ජීවිත කාලෙටම වටින අවස්ථා කිහිපයක් තියෙනවා. හොඳම උදාහරණය තමයි Medicine (MBBS), Dental Surgery, Veterinary Science සහ Engineering (008) වගේ උපාධි—මේවා පෞද්ගලිකව හෝ පිටරට ගිහින් කරන්න රුපියල් ලක්ෂ සිය ගණනක් යනවා, හැබැයි රජයේ කැම්පස් එකෙන් 100%ක්ම නොමිලේ ඉහළම පිළිගැනීමක් ඇති උපාධිය ලැබෙනවා.\n\nඒ වගේම ඔයාට ඉලක්කගත Z-Score එක මඟහැරුණේ පොඩි පරතරයකින් නම් (උදා: 0.15–0.30 වගේ), 1st Shy එකේදී අසනීපයක් හෝ පෞද්ගලික ගැටලුවක් නිසා හරියට ලියන්න බැරි වුණා නම්, නැත්නම් 1st Shy එකේදී හරියට පාඩම් කළේ නැහැ කියලා ඔයාටම තේරෙනවා නම් 2nd Shy යන එක ගොඩක් වටිනවා. හැබැයි අවංකවම හිතන්න: කලින් පාර දුර්වල වුණු විෂයයන් හදාගන්න නිශ්චිත සැලැස්මක් ඇතුව විතරක් 2nd Shy තෝරගන්න.",
          "ta": "'நான் 2nd Shy எழுத வேண்டுமா?' எனக் கேட்கும் மாணவர்களுக்கு, ஓர் ஆண்டு கூடுதலாக முயற்சிப்பது வாழ்நாள் முழுவதும் பெரும் பலன் தரும் சூழ்நிலைகள் உள்ளன. மருத்துவம் (MBBS), பல் மருத்துவம், கால்நடை மருத்துவம் அல்லது பொறியியல் (008) போன்ற பட்டங்களைத் தனியாரிலோ வெளிநாட்டிலோ படிக்கக் கோடிக்கணக்கில் செலவாகும்—ஆனால் UGC பல்கலைக்கழகத்தில் அவை 100% இலவசம்!\n\nமேலும், சிறிய Z-Score இடைவெளியில் (எ.கா: 0.15–0.30) வாய்ப்பு தவறியிருந்தால், 1st Shy-இல் உடல்நலக்குறைவு அல்லது வேறு காரணங்களால் சரியாக எழுத முடியாமல் போயிருந்தால் 2nd Shy மிகச்சிறந்த முடிவாகும். ஆனால், 1st Shy-இல் பலவீனமாக இருந்த பாடங்களைச் சரிசெய்யத் தெளிவான திட்டம் இருந்தால் மட்டுமே 2nd Shy வெற்றி தரும்."
        },
        "bullets": {
          "en": [
            "High-cost dream degrees: Medicine, Dental, Vet, Engineering (008), Law (LLB), and Top Management faculties justify a focused 2nd Shy.",
            "Small Z-Score gap or disrupted 1st Shy: If you know exactly why you dropped marks and have the discipline to fix it, 2nd Shy Z-Score jumps are very common.",
            "Protect your UGC Section 1.7 eligibility: Never register for restricted free courses (like NCoE, UNIVOTEC, or Ocean University) while preparing for your 2nd Shy—check ugc.ac.lk."
          ],
          "si": [
            "වියදම අධික සිහින උපාධි: Medicine, Dental, Vet, Engineering (008), Law (LLB) සහ ප්‍රමුඛ Management පීඨ වෙනුවෙන් අවුරුද්දක් කැප කරන එක ඇත්තටම වටිනවා.",
            "පොඩි Z-Score පරතරය: ලකුණු අඩු වුණේ ඇයි කියලා හරියටම දන්නවා නම්, 2nd Shy එකෙන් Z-Score එක ලොකුවටම උස්සගන්න සිසුන් ඕනෙ තරම් ඉන්නවා.",
            "UGC 1.7 වගන්තියෙන් පරිස්සම් වෙන්න: 2nd Shy ලියන අතරේ NCoE, UNIVOTEC, Ocean University වගේ තහනම් නොමිලේ පාඨමාලාවල ලියාපදිංචි වෙන්න එපා."
          ],
          "ta": [
            "அதிக செலவாகும் கனவுப் பட்டங்கள்: மருத்துவம், பல் மருத்துவம், பொறியியல் (008), சட்டம் (LLB) மற்றும் முன்னணி முகாமைத்துவப் பீடங்களுக்காக 2nd Shy எழுதுவது மிகுந்த பலன் தரும்.",
            "சிறிய Z-Score இடைவெளி: தவறுகளைச் சரிசெய்து மீண்டும் படிக்க மனவுறுதி இருந்தால் 2nd Shy-இல் Z-Score-ஐப் பெரிதும் உயர்த்தலாம்.",
            "UGC பிரிவு 1.7-ஐப் பாதுகாக்கவும்: 2nd Shy-க்குத் தயாராகும்போது NCoE, UNIVOTEC, Ocean University போன்ற தடைசெய்யப்பட்ட இலவசப் பாடநெறிகளில் பதிவு செய்ய வேண்டாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "3. When Starting a Private Degree, IFSLS 0% Loan, or OUSL/SLIATE Wins",
          "si": "3. 2nd Shy නොලියා දැන්ම උපාධියක් (Private, 0% IFSLS ණය, OUSL හෝ SLIATE) පටන් ගන්න එක වාසි වෙන්නේ කවදාද?",
          "ta": "3. எப்போது தனியார் பட்டம், IFSLS 0% கடன் அல்லது OUSL/SLIATE சிறந்தது?"
        },
        "body": {
          "en": "On the other hand, repeating A/Ls is NOT automatically the best choice—especially in fast-moving fields like Software Engineering, IT, Data Science, Accounting/Finance, Design, or Hospitality where skills, projects, and early work experience matter just as much as which university name is on your certificate.\n\nIf you already have 3 'S' passes, feel completely burned out by A/L exams, and want to graduate faster, starting immediately can put you 2 to 3 years ahead in your career! You don't even need huge family savings: compare IFSLS 0% student loan vs 2nd shy (via studentloans.mohe.gov.lk for eligible students with 3 'S' passes), affordable state degrees at OUSL (ou.ac.lk), KDU Day Scholar degrees (kdu.ac.lk), or free SLIATE HND programmes (sliate.ac.lk) followed by a 1-year Top-Up degree.",
          "si": "හැබැයි හැමෝම 2nd Shy ලියන්නම ඕනෙ නැහැ! විශේෂයෙන්ම Software Engineering, IT, Data Science, Accounting/Finance, Design සහ Hospitality වගේ වේගයෙන් දියුණු වෙන ක්ෂේත්‍රවල බලන්නේ කැම්පස් එකේ නම විතරක් නෙවෙයි—ඔයාගේ ප්‍රායෝගික හැකියාව, ප්‍රොජෙක්ට් සහ රැකියා පළපුරුද්දයි.\n\nඔයාට දැනටමත් S 3ක් තියෙනවා නම්, ආයෙත් A/L පීඩනය විඳින්න කැමති නැත්නම්, දැන්ම උපාධියක් පටන් ගැනීමෙන් ඔයාට අවුරුදු 2–3ක් කලින් රැකියා ලෝකයට යන්න පුළුවන්! ඒකට ලොකු මුදලක් අතේ තියෙන්නම ඕනෙත් නැහැ: රජයේ 0% IFSLS පොලී රහිත ශිෂ්‍ය ණය ක්‍රමය (studentloans.mohe.gov.lk), අඩු වියදම් රජයේ උපාධි දෙන OUSL (ou.ac.lk), KDU Day Scholar (kdu.ac.lk) හෝ නොමිලේ SLIATE HND (sliate.ac.lk) + Top-Up උපාධි මාර්ග හරිම ප්‍රායෝගිකයි.",
          "ta": "மறுபுறம், Software Engineering, IT, Data Science, Accounting/Finance, Design அல்லது Hospitality போன்ற வேகமாக வளரும் துறைகளில், பல்கலைக்கழகத்தின் பெயரை விட உங்கள் நடைமுறைத் திறமையும் அனுபவமுமே அதிகம் முக்கியத்துவம் பெறுகின்றன.\n\nஉங்களிடம் ஏற்கனவே 3 'S' சித்திகள் இருந்து, மீண்டும் A/L அழுத்தத்தை எதிர்கொள்ள விரும்பாவிட்டால், இப்போதே பட்டப்படிப்பைத் தொடங்குவது உங்களை 2–3 ஆண்டுகள் முன்னோக்கி அழைத்துச் செல்லும்! இதற்குப் பெரும் பணம் தேவையில்லை: அரசாங்கத்தின் 0% IFSLS வட்டியில்லா மாணவர் கடன் (studentloans.mohe.gov.lk), OUSL (ou.ac.lk), KDU Day Scholar (kdu.ac.lk) அல்லது இலவச SLIATE HND (sliate.ac.lk) + Top-Up பட்டம் ஆகிய சிறந்த வழிகள் உள்ளன."
        },
        "bullets": {
          "en": [
            "Faster career head start: Starting a 3- to 4-year IT/Business degree right after 1st Shy means you can enter the workforce 2+ years before your 2nd-Shy peers graduate.",
            "IFSLS 0% Student Loan (studentloans.mohe.gov.lk): Government-backed interest-free loans for eligible 3 'S' students who didn't get a UGC seat, repaid only after graduation.",
            "Safe hybrid option: Start a flexible, UGC-safe pathway (like OUSL, CIMA/AAT, or an IT/English diploma) while preparing for a 2nd Shy if you are still undecided."
          ],
          "si": [
            "ඉක්මන් වෘත්තීය ආරම්භය: 1st Shy ඉවර වුණු ගමන් IT/ව්‍යාපාර උපාධියක් පටන් ගත්තොත්, 2nd Shy ලියන යාළුවන්ට වඩා අවුරුදු 2+ කලින් රැකියාවකට ගිහින් පළපුරුද්ද හදාගන්න පුළුවන්.",
            "0% IFSLS පොලී රහිත ණය (studentloans.mohe.gov.lk): UGC අවස්ථාව නොලැබුණු S 3ක් ඇති සිසුන්ට අනුමත රාජ්‍ය නොවන උපාධි සඳහා පොලී රහිත ණය හිමි වේ.",
            "ආරක්ෂිත මැද මාවත: තාම හරියටම තීරණයක් නැත්නම්, UGC 1.7 ට බාධාවක් නැති OUSL, CIMA/AAT හෝ ඉංග්‍රීසි/IT පාඨමාලාවක් කරන ගමන් 2nd Shy සූදානම් වෙන්න."
          ],
          "ta": [
            "விரைவான தொழில் தொடக்கம்: 1st Shy முடிந்தவுடன் IT/வணிகப் பட்டம் தொடங்கினால் 2nd Shy மாணவர்களை விட 2+ ஆண்டுகள் முன்னதாகவே வேலையில் சேரலாம்.",
            "IFSLS 0% மாணவர் கடன் (studentloans.mohe.gov.lk): UGC இடம் கிடைக்காத 3 'S' மாணவர்களுக்கு அரசாங்கத்தின் வட்டியில்லா கடன் திட்டம்.",
            "பாதுகாப்பான இடைநிலை வழி: முடிவெடுக்கத் தயங்கினால், UGC பிரிவு 1.7-ஐப் பாதிக்காத OUSL, CIMA/AAT அல்லது IT/ஆங்கிலப் பாடநெறியைப் படித்தவாறே 2nd Shy-க்குத் தயாராகலாம்."
          ]
        }
      },
      {
        "heading": {
          "en": "4. Crucial Check Before Paying Any Private University Fee in Sri Lanka",
          "si": "4. පෞද්ගලික උපාධියකට සල්ලි ගෙවන්න කලින් අනිවාර්යයෙන්ම පරීක්ෂා කරන්න ඕනෙ දේවල්",
          "ta": "4. தனியார் பல்கலைக்கழகக் கட்டணம் செலுத்தும் முன் அவசியம் சரிபார்க்க வேண்டியவை"
        },
        "body": {
          "en": "If you choose a non-state (private) degree in Sri Lanka, never sign up purely based on flashy ads or sales promises. Before paying a single rupee, verify that the specific degree programme—not just the institute name—is officially recognized by the University Grants Commission (UGC — ugc.ac.lk) or approved as a Degree Awarding Institute by the Ministry of Higher Education (mohe.gov.lk).\n\nFor regulated professions, check professional body accreditation too: IESL (iesl.lk) for Engineering, SLMC for Medicine, Sri Lanka Law College (sllc.ac.lk) for Law, and IQSSL for Quantity Surveying. Also calculate the FULL 3- to 4-year cost (including foreign university registration/exam fees in GBP/AUD/USD, which can fluctuate with exchange rates) so there are zero financial surprises halfway through.",
          "si": "ඔයා පෞද්ගලික විශ්වවිද්‍යාල උපාධියක් තෝරගන්නවා නම්, ලස්සන දැන්වීම් වලට රැවටිලා කිසිම වෙලාවක එකපාරටම සල්ලි ගෙවන්න එපා! රුපියලක්වත් ගෙවන්න කලින්, ඒ ආයතනයේ නම විතරක් නෙවෙයි, ඔයා තෝරගන්න නිශ්චිත උපාධි පාඨමාලාවට UGC (ugc.ac.lk) හෝ උසස් අධ්‍යාපන අමාත්‍යාංශයේ (mohe.gov.lk) නිල අනුමැතිය තියෙනවද කියලා අනිවාර්යයෙන්ම පරීක්ෂා කරන්න.\n\nවෘත්තීය උපාධි සඳහා අදාළ වෘත්තීය ආයතනවල පිළිගැනීමත් බලන්න—ඉංජිනේරු සඳහා IESL (iesl.lk), නීතිය සඳහා ශ්‍රී ලංකා නීති විද්‍යාලය (sllc.ac.lk), වෛද්‍ය සඳහා SLMC වගේ. ඒ වගේම සම්පූර්ණ වසර 3–4ටම යන මුළු වියදම (විදේශීය විභාග/ලියාපදිංචි ගාස්තු ඇතුළුව) කලින්ම ගණන් හදලා බලන්න—එතකොට අතරමගදී ආර්ථික ගැටලු එන්නේ නැහැ.",
          "ta": "இலங்கையில் தனியார் பட்டப்படிப்பைத் தேர்ந்தெடுத்தால், கவர்ச்சியான விளம்பரங்களை மட்டும் நம்பிப் பணம் செலுத்த வேண்டாம்! ஒரு ரூபாய் செலுத்தும் முன்பே, அந்தக் குறிப்பிட்ட பட்டப்படிப்பு UGC (ugc.ac.lk) அல்லது உயர்கல்வி அமைச்சால் (mohe.gov.lk) அதிகாரப்பூர்வமாக அங்கீகரிக்கப்பட்டுள்ளதா என்பதை உறுதிப்படுத்தவும்.\n\nதொழிற்சார் பட்டங்களுக்கு உரிய நிறுவன அங்கீகாரத்தையும் சரிபார்க்கவும்—பொறியியலுக்கு IESL (iesl.lk), சட்டத்திற்குச் சட்டக் கல்லூரி (sllc.ac.lk), மருத்துவத்திற்கு SLMC. மேலும், வெளிநாட்டுப் பதிவு/பரீட்சைக் கட்டணங்கள் உட்பட முழு 3–4 ஆண்டுகளுக்கான மொத்தச் செலவையும் முன்கூட்டியே கணக்கிட்டுக் கொள்ளுங்கள்."
        },
        "bullets": {
          "en": [
            "Verify UGC / MOHE recognition: Confirm the exact degree title and awarding university on ugc.ac.lk and mohe.gov.lk before paying.",
            "Check professional accreditation: Verify IESL (Engineering), SLLC (Law), SLMC (Medicine), or IQSSL (QS) recognition if entering a licensed profession.",
            "Ask for the TOTAL 4-year cost breakdown: Include semester tuition, foreign university fees, exam fees, and graduation fees in writing."
          ],
          "si": [
            "UGC / MOHE අනුමැතිය බලන්න: ගෙවීම් කරන්න කලින් ugc.ac.lk සහ mohe.gov.lk වෙතින් අදාළ උපාධියේ නිල අනුමැතිය තහවුරු කරගන්න.",
            "වෘත්තීය පිළිගැනීම බලන්න: Engineering (IESL), Law (SLLC), Medicine (SLMC), QS (IQSSL) වැනි වෘත්තීය ආයතන පිළිගැනීම පරීක්ෂා කරන්න.",
            "සම්පූර්ණ වියදම ලිඛිතව ගන්න: වාර ගාස්තු, විදේශීය විශ්වවිද්‍යාල ගාස්තු සහ විභාග ගාස්තු ඇතුළු මුළු වසර 3–4ක වියදම කලින්ම දැනගන්න."
          ],
          "ta": [
            "UGC / MOHE அங்கீகாரத்தைச் சரிபார்க்கவும்: கட்டணம் செலுத்தும் முன் ugc.ac.lk மற்றும் mohe.gov.lk-இல் பட்டத்தின் அங்கீகாரத்தை உறுதிப்படுத்தவும்.",
            "தொழிற்சார் அங்கீகாரம்: பொறியியல் (IESL), சட்டம் (SLLC), மருத்துவம் (SLMC), QS (IQSSL) அங்கீகாரங்களைச் சரிபார்க்கவும்.",
            "முழு 4 ஆண்டு செலவு விவரம்: வெளிநாட்டுப் பல்கலைக்கழகக் கட்டணங்கள் உட்பட மொத்தச் செலவை எழுத்துமூலமாகப் பெற்றுக்கொள்ளுங்கள்."
          ]
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "In 2nd shy vs private degree Sri Lanka, do employers prefer state university graduates over private degree holders?",
          "si": "ලංකාවේ රැකියා වෙළඳපොළේදී රජයේ උපාධිධාරීන්ට වඩා පෞද්ගලික උපාධිධාරීන්ට අඩු සැලකිල්ලක් තියෙනවද?",
          "ta": "இலங்கையில் வேலைவாய்ப்பில் அரச பல்கலைக்கழகப் பட்டதாரிகளுக்கும் தனியார் பட்டதாரிகளுக்கும் இடையே வேறுபாடு உள்ளதா?"
        },
        "a": {
          "en": "In fields like IT, Software Engineering, Business, Finance, and Marketing, Sri Lankan and global private-sector employers hire heavily from BOTH UGC State Universities and top UGC-recognized private universities—focusing strongly on skills, English communication, and internships. For public-sector jobs, Medicine, and traditional Engineering, a free UGC State University degree still carries major cost and prestige advantages.",
          "si": "IT, Software Engineering, Business, Finance සහ Marketing වගේ පෞද්ගලික අංශයේ රැකියාවලදී රජයේ විශ්වවිද්‍යාල වගේම UGC අනුමත ප්‍රමුඛ පෞද්ගලික විශ්වවිද්‍යාල උපාධිධාරීන්ටත් ඉහළ ඉල්ලුමක් තියෙනවා—එතනදී වැඩිපුරම බලන්නේ දක්ෂතාව, ඉංග්‍රීසි සහ පළපුරුද්දයි. හැබැයි Medicine, Engineering සහ රජයේ සේවය වගේ ක්ෂේත්‍රවලට නොමිලේ රජයේ කැම්පස් උපාධියකින් ලොකු වාසියක් තියෙනවා.",
          "ta": "IT, Software Engineering, Business மற்றும் Finance போன்ற தனியார் துறைகளில், அரச பல்கலைக்கழக மற்றும் UGC அங்கீகரிக்கப்பட்ட முன்னணி தனியார் பல்கலைக்கழகப் பட்டதாரிகள் இருவருக்கும் சிறந்த வேலைவாய்ப்புகள் உள்ளன—திறமையும் ஆங்கில அறிவுமே முக்கியம். மருத்துவம், பொறியியல் மற்றும் அரச துறைக்கு இலவச அரச பட்டம் பெரும் நன்மையைத் தரும்."
        }
      },
      {
        "q": {
          "en": "How do I compare IFSLS 0% student loan vs 2nd shy if my family can't afford private tuition?",
          "si": "පෞද්ගලික උපාධියකට ගෙවන්න සල්ලි නැත්නම්, 2nd Shy ලියන එකයි 0% IFSLS ශිෂ්‍ය ණය ගන්න එකයි සසඳන්නේ කොහොමද?",
          "ta": "தனியார் கட்டணம் செலுத்த முடியாத நிலையில், 2nd Shy மற்றும் IFSLS 0% மாணவர் கடனை எவ்வாறு ஒப்பிடுவது?"
        },
        "a": {
          "en": "If you have 3 'S' passes in one sitting (and met the Common General Test requirement) but didn't get a UGC seat, the Interest-Free Student Loan Scheme (IFSLS via studentloans.mohe.gov.lk) lets you study an approved non-state degree at 0% interest and repay only after graduating. Compare that against a 2nd Shy (100% free if you enter UGC) plus completely free alternatives like SLIATE HND (sliate.ac.lk), NCoE, and low-cost OUSL degrees (ou.ac.lk).",
          "si": "ඔයාට එකම වර S 3ක් (සහ අදාළ CGT සුදුසුකම) තියෙනවා නම්, studentloans.mohe.gov.lk හරහා 0% IFSLS පොලී රහිත ණය අරන් අනුමත රාජ්‍ය නොවන උපාධියක් හදාරලා, උපාධියෙන් පස්සේ රැකියාවක් කරලා ගෙවන්න පුළුවන්. ඊට අමතරව 2nd Shy (නොමිලේ UGC), නොමිලේ SLIATE HND (sliate.ac.lk), NCoE සහ අඩු වියදම් OUSL උපාධි (ou.ac.lk) එක්ක මේක සසඳලා හොඳම විකල්පය තෝරගන්න.",
          "ta": "ஒரே அமர்வில் 3 'S' சித்தி பெற்று UGC இடம் கிடைக்காதவர்கள், studentloans.mohe.gov.lk மூலம் 0% IFSLS வட்டியில்லா கடன் பெற்று அங்கீகரிக்கப்பட்ட பட்டத்தைப் படித்து, பட்டம் முடித்த பின் திருப்பிச் செலுத்தலாம். இதனை 2nd Shy, இலவச SLIATE HND (sliate.ac.lk) மற்றும் குறைந்த கட்டண OUSL (ou.ac.lk) ஆகியவற்றுடன் ஒப்பிட்டு முடிவெடுங்கள்."
        }
      },
      {
        "q": {
          "en": "Should I do 2nd shy A/L while enrolled in a private degree at the same time?",
          "si": "පෞද්ගලික උපාධියක් පටන් ගන්න ගමන්ම 2nd Shy ලියන්න පුළුවන්ද? ඒකෙන් UGC සුදුසුකම් නැති වෙනවද?",
          "ta": "தனியார் பட்டம் படித்துக்கொண்டே 2nd Shy எழுதலாமா? இதனால் UGC தகுதி பாதிக்குமா?"
        },
        "a": {
          "en": "Under UGC Section 1.7, fee-levying private degrees (and OUSL) do NOT disqualify you from entering a free UGC State University on your 2nd Shy. However, juggling full-time university lectures and intense A/L 2nd-Shy preparation is exhausting—if your goal is a competitive UGC degree like Medicine or Engineering, focusing 100% on your 2nd Shy usually produces a much higher Z-Score.",
          "si": "UGC 1.7 වගන්තිය අනුව ගාස්තු ගෙවා හදාරන පෞද්ගලික උපාධියක් (හෝ OUSL) නිසා ඔයාගේ 2nd Shy UGC සුදුසුකම අහිමි වෙන්නේ නැහැ. හැබැයි පූර්ණ කාලීන උපාධියකුයි A/L පාඩම් වැඩයි දෙකම එකට කරන්න ගියාම දෙකම අමාරු වෙන්න පුළුවන්—ඔයාගේ ඉලක්කය Medicine හෝ Engineering වගේ ඉහළ Z-Score උපාධියක් නම්, 100%ක්ම 2nd Shy එකට අවධානය දෙන එක තමයි වඩාත් සාර්ථක.",
          "ta": "UGC பிரிவு 1.7-இன் கீழ், கட்டணம் செலுத்திப் படிக்கும் தனியார் பட்டங்கள் (மற்றும் OUSL) உங்கள் 2nd Shy UGC தகுதியைத் தடுக்காது. ஆனால் முழுநேரப் பட்டப்படிப்பையும் A/L 2nd Shy தயாரிப்பையும் ஒரே நேரத்தில் செய்வது கடினமாக இருக்கலாம்—மருத்துவம் அல்லது பொறியியல் உங்கள் இலக்கானால், 2nd Shy-இல் 100% கவனம் செலுத்துவதே சிறந்தது."
        }
      }
    ],
    "cta": {
      "label": {
        "en": "Compare Your UGC, Free Diploma & Loan Options Now →",
        "si": "ඔබේ UGC, නොමිලේ ඩිප්ලෝමා සහ ණය විකල්ප දැන්ම සසඳා බලන්න →",
        "ta": "உங்கள் UGC, இலவச டிப்ளோமா & கடன் வாய்ப்புகளை இப்போதே ஒப்பிடவும் →"
      },
      "href": "/finder"
    }
  },
];

// Curated order of highest-demand evergreen guides shown in the "Top Reads" sidebar.
// Automatically skips whichever post is currently featured as the newest Hero article.
export const TOP_READ_SLUGS: string[] = [
  'ugc-2nd-shy-trap-section-1-7',
  'how-to-order-ugc-uni-codes-boat-rule',
  'ugc-40-55-5-quota-explained',
  'best-free-pathways-for-3-s-passes',
  'al-re-scrutiny-worth-it-2026',
];

/** Returns posts sorted newest-first (by publishedAt desc, then latest added in BLOG_POSTS). */
export function getPostsByNewest(): BlogPost[] {
  return BLOG_POSTS.map((post, index) => ({ post, index }))
    .sort((a, b) => {
      const dateDiff = b.post.publishedAt.localeCompare(a.post.publishedAt);
      if (dateDiff !== 0) return dateDiff;
      return b.index - a.index;
    })
    .map((entry) => entry.post);
}

/** Returns up to `count` Top Read posts, excluding the featured hero slug. */
export function getTopReadPosts(excludeSlug?: string, count = 4): BlogPost[] {
  const bySlug = new Map(BLOG_POSTS.map((p) => [p.slug, p]));
  const picked: BlogPost[] = [];
  const seen = new Set<string>(excludeSlug ? [excludeSlug] : []);

  for (const slug of TOP_READ_SLUGS) {
    if (picked.length >= count) break;
    const post = bySlug.get(slug);
    if (post && !seen.has(post.slug)) {
      seen.add(post.slug);
      picked.push(post);
    }
  }

  // Fallback fill from newest posts if fewer than `count`
  if (picked.length < count) {
    for (const post of getPostsByNewest()) {
      if (picked.length >= count) break;
      if (!seen.has(post.slug)) {
        seen.add(post.slug);
        picked.push(post);
      }
    }
  }

  return picked;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
