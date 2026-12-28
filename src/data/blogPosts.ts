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
