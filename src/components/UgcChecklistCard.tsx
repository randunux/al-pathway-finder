'use client';

import React, { useEffect, useState } from 'react';
import { Check, ClipboardCheck, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { getBalancedGridCols } from '@/lib/balancedGrid';

const STORAGE_KEY = 'ugc_readiness_checklist_v1';

interface ChecklistItem {
  id: string;
  title: { en: string; si: string; ta: string };
  hint: { en: string; si: string; ta: string };
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'nic-birth',
    title: {
      en: 'NIC & Birth Certificate copies',
      si: 'ජාතික හැඳුනුම්පත (NIC) සහ උප්පැන්න සහතිකයේ පිටපත්',
      ta: 'தேசிய அடையாள அட்டை (NIC) & பிறப்புச் சான்றிதழ் நகல்கள்',
    },
    hint: {
      en: 'Keep clear photocopies & PDF scans ready for the UGC online upload.',
      si: 'UGC මාර්ගගත අයදුම්පතට පැහැදිලි පිටපත් සහ PDF ස්කෑන් සූදානම් කරගන්න.',
      ta: 'UGC இணைய விண்ணப்பத்திற்கு தெளிவான நகல்கள் மற்றும் PDF ஸ்கேன்களைத் தயாரிக்கவும்.',
    },
  },
  {
    id: 'al-result',
    title: {
      en: 'Official A/L Result Sheet & Index Number',
      si: 'නිල උසස් පෙළ (A/L) ප්‍රතිඵල ලේඛනය සහ විභාග අංකය',
      ta: 'அதிகாரப்பூர்வ A/L பெறுபேற்றுத் தாள் & சுட்டெண்',
    },
    hint: {
      en: 'Verify your Z-Score, subject grades, and Common General Test (≥ 30%) marks.',
      si: 'ඔබේ Z-Score, විෂය සාමාර්ථ සහ සාමාන්‍ය පොදු පරීක්ෂණ (≥ 30%) ලකුණු තහවුරු කරගන්න.',
      ta: 'உங்கள் Z-Score, பாடச் சித்திகள் மற்றும் பொதுப் பரீட்சை (≥ 30%) புள்ளிகளைச் சரிபார்க்கவும்.',
    },
  },
  {
    id: 'ol-cert',
    title: {
      en: 'O/L Certificate (English / Maths / Science verification)',
      si: 'සාමාන්‍ය පෙළ (O/L) සහතිකය (ඉංග්‍රීසි / ගණිතය / විද්‍යාව තහවුරු කිරීම)',
      ta: 'O/L சான்றிதழ் (ஆங்கிலம் / கணிதம் / விஞ்ஞானம் சரிபார்ப்பு)',
    },
    hint: {
      en: 'Required for degrees with O/L English, Mathematics, or Science prerequisites.',
      si: 'O/L ඉංග්‍රීසි, ගණිතය හෝ විද්‍යාව අනිවාර්ය උපාධි සඳහා සහතික කළ පිටපතක් අවශ්‍යයි.',
      ta: 'O/L ஆங்கிலம், கணிதம் அல்லது விஞ்ஞானம் தேவைப்படும் பட்டங்களுக்கு அவசியம்.',
    },
  },
  {
    id: 'school-dates',
    title: {
      en: '3-Year School Attendance dates (for District Quota)',
      si: 'වසර 3ක පාසල් පැමිණීමේ දිනයන් (දිස්ත්‍රික් කෝටාව සඳහා)',
      ta: '3 ஆண்டு பாடசாலை வரவுத் திகதிகள் (மாவட்ட ஒதுக்கீட்டிற்கு)',
    },
    hint: {
      en: 'Exact admission & leaving dates determine your official UGC district.',
      si: 'ඔබේ නිල UGC දිස්ත්‍රික්කය තීරණය වන්නේ පාසල් ඇතුළත් වීමේ හා ඉවත් වීමේ දින මතයි.',
      ta: 'பாடசாலை சேர்க்கை மற்றும் விலகல் திகதிகள் உங்கள் UGC மாவட்டத்தை தீர்மானிக்கும்.',
    },
  },
  {
    id: 'principal-jp',
    title: {
      en: 'School Principal / JP Certification',
      si: 'විදුහල්පති හෝ සාමදාන විනිශ්චයකාර (JP) සහතික කිරීම',
      ta: 'பாடசாலை அதிபர் / சமாதான நீதவான் (JP) அத்தாட்சிப்படுத்தல்',
    },
    hint: {
      en: 'School candidates certify through the Principal; private candidates via a JP.',
      si: 'පාසල් අයදුම්කරුවන් විදුහල්පතිගෙන් ද, පෞද්ගලික අයදුම්කරුවන් JP මගින් ද සහතික කරගන්න.',
      ta: 'பாடசாலை விண்ணப்பதாரர்கள் அதிபரிடமும், தனிப்பட்டவர்கள் JP இடமும் அத்தாட்சி பெறவும்.',
    },
  },
  {
    id: 'aptitude-tests',
    title: {
      en: 'Separate University Aptitude Test applications (if applicable)',
      si: 'විශ්වවිද්‍යාල අභියෝග්‍යතා (Aptitude) පරීක්ෂණ අයදුම්පත් (අදාළ නම්)',
      ta: 'தனிப்பட்ட பல்கலைக்கழக உளச்சார்பு (Aptitude) பரீட்சை விண்ணப்பங்கள்',
    },
    hint: {
      en: 'Architecture, Design, ITM, Sport Science & Arts require separate campus forms.',
      si: 'Architecture, Design, ITM, Sport Science වැනි උපාධි සඳහා විශ්වවිද්‍යාලයට වෙනම අයදුම් කළ යුතුය.',
      ta: 'Architecture, Design, ITM, Sport Science ஆகியவற்றுக்கு தனித்தனி விண்ணப்பங்கள் தேவை.',
    },
  },
  {
    id: 'unicode-order',
    title: {
      en: 'Ordered Stretch → Target → Safe Uni-Code list finalized',
      si: 'Stretch → Target → Safe පිළිවෙළට Uni-Code ලැයිස්තුව සකසා අවසන් කිරීම',
      ta: 'Stretch → Target → Safe வரிசையில் Uni-Code பட்டியல் இறுதி செய்தல்',
    },
    hint: {
      en: 'Place dream courses at the top and safe backups below to use the Boat Rule.',
      si: 'ඉහළින්ම කැමතිම උපාධි ද, පහළින් ආරක්ෂිත විකල්ප ද තබා පුරප්පාඩු (Boat Rule) වාසිය ගන්න.',
      ta: 'விருப்பமான பட்டங்களை மேலேயும், பாதுகாப்பானவற்றை கீழேயும் வரிசைப்படுத்தவும்.',
    },
  },
];

export default function UgcChecklistCard() {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((x): x is string => typeof x === 'string'));
        }
      }
    } catch {
      // ignore storage read errors
    }
    setHydrated(true);
  }, []);

  const persist = (next: string[]) => {
    setCheckedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage write errors
    }
  };

  const toggleItem = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    persist(next);
  };

  const completed = checkedIds.length;
  const total = CHECKLIST_ITEMS.length;
  const pct = Math.round((completed / total) * 100);

  return (
    <section className="glass-panel rounded-[26px] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#584ED4]">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold tracking-tight text-[#1A172B] sm:text-lg">
              {isSi
                ? 'UGC අයදුම්පත් සූදානම් පිරික්සුම් ලැයිස්තුව'
                : isTa
                ? 'UGC விண்ணப்பத் தயார்நிலை சரிபார்ப்புப் பட்டியல்'
                : 'UGC Application Readiness Checklist'}
            </h2>
            <p className="mt-0.5 text-xs text-[#534D6B]">
              {isSi
                ? 'UGC මාර්ගගත අයදුම්පත පිරවීමට පෙර සියලු ලේඛන සූදානම් දැයි සලකුණු කරගන්න (ඔබේ උපාංගයේම සුරැකේ).'
                : isTa
                ? 'UGC இணைய விண்ணப்பத்திற்கு முன் ஆவணங்களைச் சரிபார்க்கவும் (உங்கள் சாதனத்தில் சேமிக்கப்படும்).'
                : 'Tick off each document before submitting on ugc.ac.lk (saved automatically on your device).'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-extrabold ${
              completed === total
                ? 'bg-[#E1F7EC] text-[#176B46]'
                : 'bg-[#ECEAFE] text-[#584ED4]'
            }`}
          >
            {hydrated ? `${completed} / ${total}` : `0 / ${total}`}{' '}
            {isSi ? 'සූදානම්' : isTa ? 'தயார்' : 'Ready'}
          </span>
          {completed > 0 && (
            <button
              type="button"
              onClick={() => persist([])}
              title={isSi ? 'නැවත සකසන්න' : isTa ? 'மீட்டமை' : 'Reset checklist'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2DCF2] bg-white/85 text-[#534D6B] transition hover:border-[#584ED4] hover:text-[#584ED4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#ECE8FA]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            completed === total ? 'bg-[#179B63]' : 'bg-[#584ED4]'
          }`}
          style={{ width: `${hydrated ? pct : 0}%` }}
        />
      </div>

      {/* 7 Interactive Items */}
      <ul className={`mt-4 grid gap-2.5 ${getBalancedGridCols(CHECKLIST_ITEMS.length, 2)}`}>
        {CHECKLIST_ITEMS.map((item, idx) => {
          const checked = hydrated && checkedIds.includes(item.id);
          const isOddLast =
            CHECKLIST_ITEMS.length > 1 &&
            CHECKLIST_ITEMS.length % 2 === 1 &&
            idx === CHECKLIST_ITEMS.length - 1;
          return (
            <li key={item.id} className={isOddLast ? 'sm:col-span-2' : ''}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(item.id)}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                  checked
                    ? 'border-[#B8EAD0] bg-[#F2FBF6]'
                    : 'border-[#EAE4F8] bg-white/80 hover:border-[#CFC6F5] hover:bg-white'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                    checked
                      ? 'border-[#179B63] bg-[#179B63] text-white'
                      : 'border-[#C9C1E8] bg-white text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-xs font-bold leading-snug sm:text-[13px] ${
                      checked ? 'text-[#176B46] line-through opacity-85' : 'text-[#1A172B]'
                    }`}
                  >
                    {idx + 1}. {item.title[lang]}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#6E6886]">
                    {item.hint[lang]}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
