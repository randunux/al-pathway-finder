'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { StudentInput } from '@/engine/matcher';
import { analyzeMissedByOneGrade } from '@/engine/reScrutinyHint';
import { useLanguage } from '@/i18n/LanguageContext';
import { getBalancedGridCols } from '@/lib/balancedGrid';

interface Props {
  studentInput: StudentInput;
}

export default function MissedByOneGradeCard({ studentInput }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [expanded, setExpanded] = useState(false);

  const report = useMemo(
    () => analyzeMissedByOneGrade(studentInput),
    [studentInput]
  );

  const totalAlerts =
    report.items.length +
    (report.failedOneSubject ? 1 : 0) +
    (report.cgtBelowMin !== null ? 1 : 0);

  if (totalAlerts === 0) return null;

  return (
    <section className="glass-panel overflow-hidden rounded-[22px] border border-[#F5D6A8] bg-[#FFFBF2]/95 transition-all">
      {/* Compact Clickable Header Bar (Default View) */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#FFF5E2]/70 sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0D6] text-[#C4710E]">
            <Sparkles className="h-4 w-4" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-extrabold text-[#1A172B] sm:text-[15px]">
                {isSi
                  ? 'එක් සාමාර්ථයකින් මගහැරුණු අවස්ථා (Re-Scrutiny)'
                  : isTa
                  ? '1 சித்தியில் தவறிய வாய்ப்புகள் (Re-Scrutiny)'
                  : 'Missed by 1 Grade — Re-Scrutiny Hints'}
              </h3>
              <span className="rounded-full bg-[#C4710E] px-2 py-0.5 text-[10px] font-bold text-white">
                {isSi
                  ? `අවස්ථා ${totalAlerts}`
                  : isTa
                  ? `${totalAlerts} வாய்ப்புகள்`
                  : `${totalAlerts} ${totalAlerts === 1 ? 'Pathway' : 'Pathways'}`}
              </span>
            </div>

            <p className="mt-0.5 truncate text-[11px] text-[#6E5632] sm:text-xs">
              {report.estimatedFeeRs > 0
                ? isSi
                  ? `විෂයන්: ${report.recommendedSubjects.join(', ')} · ~රු. ${report.estimatedFeeRs}`
                  : isTa
                  ? `பாடங்கள்: ${report.recommendedSubjects.join(', ')} · ~ரூ. ${report.estimatedFeeRs}`
                  : `Recheck: ${report.recommendedSubjects.join(', ')} · Est. ~Rs. ${report.estimatedFeeRs}`
                : isSi
                ? 'විස්තර බැලීමට ක්ලික් කරන්න'
                : isTa
                ? 'விவரங்களைப் பார்க்க தட்டவும்'
                : 'Tap to see which courses a single grade upgrade unlocks'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFF0D6] px-3 py-1.5 text-[11px] font-bold text-[#9A5508]">
          <span className="hidden sm:inline">
            {expanded
              ? isSi
                ? 'හකුළන්න'
                : isTa
                ? 'மறை'
                : 'Hide'
              : isSi
              ? 'බලන්න'
              : isTa
              ? 'பார்க்க'
              : 'View'}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </div>
      </button>

      {/* Expanded Details Panel */}
      {expanded && (
        <div className="border-t border-[#F1E2C6] px-4 pb-5 pt-4 sm:px-5">
          <p className="text-xs leading-relaxed text-[#6E5632]">
            {isSi
              ? 'පහත විෂයන් 1ක් ඉහළ ගියහොත් මෙම පාඨමාලා ඔබට විවෘත විය හැකිය. නැවත සමීක්ෂණයට (Re-Correction) අයදුම් කිරීමට පෙර විෂය ගුරුවරයා සමඟ සාකච්ඡා කරන්න.'
              : isTa
              ? 'கீழே உள்ள ஒரு பாடத்தில் 1 நிலை உயர்ந்தால் இந்தப் பட்டங்கள் திறக்கும். மீள்பரிசீலனைக்கு விண்ணப்பிக்கும் முன் ஆசிரியருடன் ஆலோசிக்கவும்.'
              : 'A single grade upgrade in the subject(s) below could unlock these pathways. Check with your subject teacher before applying for DoE re-scrutiny.'}
          </p>

          {/* Special Alert: Failed 1 Subject */}
          {report.failedOneSubject && (
            <div className="mt-3.5 flex items-start gap-2.5 rounded-2xl border border-[#F8C6D4] bg-[#FFF3F6] p-3.5 text-xs leading-relaxed text-[#7D193F]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C82850]" />
              <div>
                <strong>
                  {report.failedOneSubject.subject} ({report.failedOneSubject.grade} → S):
                </strong>{' '}
                {isSi
                  ? 'ඔබ අනෙක් විෂයන් 2 සමත් වී ඇත. මෙම විෂය නැවත සමීක්ෂණයෙන් "S" බවට පත් වුවහොත් UGC රාජ්‍ය විශ්වවිද්‍යාල සහ සියලුම රජයේ ඩිප්ලෝමා සඳහා සුදුසුකම් ලැබේ.'
                  : isTa
                  ? 'மற்ற 2 பாடங்களில் சித்தியடைந்துள்ளீர்கள். இப்பாடம் "S" ஆனால் UGC & அரச டிப்ளோமாக்களுக்குத் தகுதி பெறுவீர்கள்.'
                  : 'You already passed your other 2 A/L subjects. Upgrading this single paper to an "S" unlocks UGC university eligibility and all 3-pass government pathways.'}
              </div>
            </div>
          )}

          {/* Special Alert: Common General Test < 30 */}
          {report.cgtBelowMin !== null && (
            <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-[#F5D6A8] bg-white/90 p-3.5 text-xs leading-relaxed text-[#6E4009]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D98218]" />
              <div>
                <strong>Common General Test ({report.cgtBelowMin}% → 30%):</strong>{' '}
                {isSi
                  ? 'UGC, KDU Cadet සහ IFSLS 0% ණය සඳහා සාමාන්‍ය පොදු පරීක්ෂණයට ලකුණු 30% අනිවාර්ය වේ. පසුගිය වසරේ මෙම විෂය (Subject 12) සඳහාද නැවත සමීක්ෂණයට අයදුම් කිරීමට අවසර ලබා දෙන ලදී.'
                  : isTa
                  ? 'UGC, KDU & IFSLS 0% கடனுக்கு பொதுப் பரீட்சையில் 30% அவசியம். கடந்த முறை இப்பாடத்திற்கும் (Subject 12) மீள்பரிசீலனைக்கு அனுமதி வழங்கப்பட்டது.'
                  : 'UGC, KDU Cadet, and IFSLS 0% loans require at least 30% in the Common General Test. In the last round, DoE allowed re-scrutiny for Subject 12 when candidates missed university entry due to CGT.'}
              </div>
            </div>
          )}

          {/* Missed Courses Grid */}
          {report.items.length > 0 && (
            <div className={`mt-3.5 grid gap-3 ${getBalancedGridCols(report.items.length, 2)}`}>
              {report.items.map((item, idx) => {
                const isOddLast =
                  report.items.length > 1 &&
                  report.items.length % 2 === 1 &&
                  idx === report.items.length - 1;
                return (
                <div
                  key={item.id}
                  className={`rounded-2xl border border-[#F1E2C6] bg-white/95 p-3.5 shadow-2xs ${
                    isOddLast ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        item.source === 'UGC'
                          ? 'bg-[#ECEAFE] text-[#534AC9]'
                          : 'bg-[#E1F7EC] text-[#176B46]'
                      }`}
                    >
                      {item.source === 'UGC'
                        ? `UGC Degree${item.code ? ` · ${item.code}` : ''}`
                        : 'Section B Pathway'}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0D6] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#9A5508]">
                      {item.currentGrade}
                      <ArrowRight className="h-3 w-3" />
                      {item.requiredGrade}
                    </span>
                  </div>

                  <h4 className="mt-2 text-sm font-bold text-[#1A172B]">
                    {item.title}
                  </h4>
                  <div className="text-[11px] font-medium text-[#6E6886]">
                    {item.institution}
                  </div>

                  <div className="mt-2 rounded-xl bg-[#FAF7F0] px-3 py-2 text-[11px] text-[#4E3E22]">
                    <strong>
                      {isSi
                        ? 'පරීක්ෂා කළ යුතු විෂය:'
                        : isTa
                        ? 'மீள்பரிசீலனைப் பாடம்:'
                        : 'Recheck:'}
                    </strong>{' '}
                    {item.subjectToRecheck}
                    <div className="mt-0.5 text-[#7A6340]">{item.ruleQuote}</div>
                  </div>
                </div>
                );
              })}
            </div>
          )}

          {/* Official DoE Portal Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1E2C6] pt-3.5 text-[11px] text-[#6E5632]">
            <span>
              {isSi
                ? 'සටහන: 2026 A/L නැවත සමීක්ෂණ දින සහ ගාස්තු නිල විභාග දෙපාර්තමේන්තු නිවේදනය (doenets.lk) අනුව තහවුරු කරගන්න. ප්‍රතිඵල ඉහළ යාම, පහළ යාම හෝ නොවෙනස්ව පැවතිය හැකිය.'
                : isTa
                ? 'குறிப்பு: 2026 A/L மீள்பரிசீலனை திகதி & கட்டணத்தை doenets.lk இல் உறுதிப்படுத்தவும். புள்ளிகள் கூடலாம், குறையலாம் அல்லது மாறாமல் இருக்கலாம்.'
                : 'Note: Confirm official 2026 A/L re-scrutiny dates & fees on doenets.lk once announced. Re-scrutiny grades can increase, decrease, or remain unchanged.'}
            </span>

            <a
              href="https://onlineexams.gov.lk/eic/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1A172B] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#312C4E]"
            >
              <span>DoE Portal (onlineexams.gov.lk)</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
