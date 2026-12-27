'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const HOME_FAQS = [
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
];

export default function HomeSeoFaq() {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a.en,
      },
    })),
  };

  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 pb-12 pt-10 sm:px-6 lg:px-8 print:hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E6E0F5] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
            {isSi ? 'නිතර අසන ප්‍රශ්න' : isTa ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'FAQ'}
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#1A172B] sm:text-2xl">
            {isSi
              ? 'Z-Score සහ UGC විශ්වවිද්‍යාල ප්‍රවේශය පිළිබඳ ගැටළු'
              : isTa
              ? 'Z-Score & UGC பல்கலைக்கழக அனுமதி கேள்விகள்'
              : 'Sri Lanka Z-Score & UGC Admissions FAQ'}
          </h2>
        </div>

        <Link
          href="/blog"
          className="text-xs font-bold text-[#584ED4] hover:underline"
        >
          {isSi ? 'සියලු මාර්ගෝපදේශ කියවන්න →' : isTa ? 'அனைத்து வழிகாட்டிகளும் →' : 'Read all guides →'}
        </Link>
      </div>

      <div className="divide-y divide-[#E6E0F5]">
        {HOME_FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-bold text-[#1A172B] sm:text-[15px]">
                  {item.q[lang]}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#6E6886] transition-transform ${
                    isOpen ? 'rotate-180 text-[#584ED4]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-2.5 pr-6 text-xs leading-relaxed text-[#534D6B] sm:text-sm">
                  {item.a[lang]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
