'use client';

import React, { useMemo } from 'react';
import { Award, MapPin, PieChart } from 'lucide-react';
import { District } from '@/types';
import { calculateQuotaBreakdown } from '@/engine/quotaBreakdown';
import { useLanguage } from '@/i18n/LanguageContext';
import { trDistrict } from '@/i18n/sinhala';
import TermTooltip from '@/components/TermTooltip';

interface Props {
  proposedIntake: number | null | undefined;
  courseCode: string;
  category: string;
  district?: District;
  /** Compact mode for narrow inline drawers like CourseResults */
  compact?: boolean;
}

export default function QuotaBreakdownBox({
  proposedIntake,
  courseCode,
  category,
  district,
  compact = false,
}: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const quota = useMemo(
    () => calculateQuotaBreakdown(proposedIntake, courseCode, category, district),
    [proposedIntake, courseCode, category, district]
  );

  if (!quota) return null;

  // 100% All-Island Merit (Standard Arts courses)
  if (quota.isAllIslandMeritOnly) {
    return (
      <div
        className={`w-full rounded-2xl border border-[#E5DDFD] bg-white/85 ${
          compact ? 'p-3 text-[11px]' : 'p-5 sm:p-6 text-xs'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-extrabold text-[#534AC9]">
            <Award className="h-4 w-4" />
            <span>
              {isSi
                ? '100% සමස්ත දිවයිනේ කුසලතා (All-Island Merit)'
                : isTa
                ? '100% அகில இலங்கை திறமை (All-Island Merit)'
                : '100% All-Island Merit Selection — National Intake'}
            </span>
          </span>
          <span className="rounded-full bg-[#ECEAFE] px-3 py-1 font-mono text-xs font-extrabold text-[#1A172B]">
            {quota.intake.toLocaleString()} {isSi ? 'ආසන' : isTa ? 'ஆசனங்கள்' : 'seats'}
          </span>
        </div>
        <div className={`mt-3 w-full overflow-hidden rounded-full bg-[#ECEAFE] ${compact ? 'h-2' : 'h-3'}`}>
          <div className="h-full w-full bg-[#6258DC]" />
        </div>
        <p className="mt-2.5 text-[#534D6B]">
          {isSi
            ? 'මෙම කලා පාඨමාලාව සඳහා දිස්ත්‍රික් කෝටාව අදාළ නොවේ — සියලුම සිසුන් සමස්ත දිවයිනේ Z-Score අනුව තරඟ කරයි.'
            : isTa
            ? 'இக்கலைப் பட்டத்திற்கு மாவட்ட ஒதுக்கீடு இல்லை — அனைத்து மாணவர்களும் அகில இலங்கை Z-Score அடிப்படையில் தெரிவாகுவர்.'
            : 'No district quota applies to this Arts course — all seats are awarded strictly on All-Island Z-Score rank.'}
        </p>
      </div>
    );
  }

  const sd = quota.selectedDistrict;

  return (
    <div
      className={`w-full rounded-2xl border border-[#E5DDFD] bg-white/85 ${
        compact ? 'p-3 text-[11px]' : 'p-5 sm:p-6 text-xs'
      }`}
    >
      {/* Top Row: Title + Total Intake Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 font-extrabold text-[#1A172B] ${
            compact ? 'text-[11px] text-[#534AC9]' : 'text-sm sm:text-base'
          }`}
        >
          <PieChart className="h-4 w-4 text-[#584ED4]" />
          <span>
            {isSi
              ? 'UGC 40 / 55 / 5 ආසන බෙදීම — ජාතික බඳවාගැනීම'
              : isTa
              ? 'UGC 40 / 55 / 5 ஆசனப் பகிர்வு — தேசிய சேர்க்கை'
              : 'UGC 40 / 55 / 5 Seat Split — National Intake'}
          </span>
          <TermTooltip term="quota" />
        </span>

        <span className="rounded-full bg-[#ECEAFE] px-3 py-1 font-mono text-xs font-extrabold text-[#1A172B]">
          {quota.intake.toLocaleString()} {isSi ? 'ආසන' : isTa ? 'ஆசனங்கள்' : 'seats'}
        </span>
      </div>

      {/* Middle: Full-Width Segmented Progress Bar */}
      <div
        className={`mt-3 flex w-full overflow-hidden rounded-full bg-[#F1EEFA] ${
          compact ? 'h-2' : 'h-3'
        }`}
      >
        <div className="bg-[#6258DC]" style={{ width: '40%' }} title="40% All-Island Merit" />
        <div className="bg-[#0E8A96]" style={{ width: '55%' }} title="55% District Quota" />
        <div className="bg-[#D98218]" style={{ width: '5%' }} title="5% EDD Quota" />
      </div>

      {/* Bottom: 3-Column Horizontal Metrics Strip */}
      <div
        className={`mt-3.5 grid gap-3 ${
          compact ? 'grid-cols-3 gap-1.5 text-center' : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        <div
          className={`rounded-xl border border-[#ECE8FA] bg-[#FAF8FF] ${
            compact ? 'px-1.5 py-1.5' : 'flex items-center justify-between gap-3 px-4 py-3'
          }`}
        >
          <div className={compact ? '' : 'min-w-0'}>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#4B42B8]">
              {!compact && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#6258DC]" />}
              <span>{isSi ? '40% කුසලතා' : isTa ? '40% திறமை' : '40% All-Island Merit'}</span>
            </div>
            {!compact && (
              <p className="mt-0.5 text-[11px] text-[#6E6886]">
                {isSi
                  ? 'දිවයිනේ ඉහළම Z-Score අගයන් සඳහා'
                  : isTa
                  ? 'அகில இலங்கை உயர்ந்த Z-Score மாணவர்களுக்கு'
                  : 'Top Z-Scores islandwide, regardless of district'}
              </p>
            )}
          </div>
          <div
            className={`font-mono font-extrabold text-[#534AC9] ${
              compact ? 'text-xs' : 'shrink-0 text-base sm:text-lg'
            }`}
          >
            {quota.meritSeats.toLocaleString()}
          </div>
        </div>

        <div
          className={`rounded-xl border border-[#DDF3F5] bg-[#F4FCFD] ${
            compact ? 'px-1.5 py-1.5' : 'flex items-center justify-between gap-3 px-4 py-3'
          }`}
        >
          <div className={compact ? '' : 'min-w-0'}>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0E6D77]">
              {!compact && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0E8A96]" />}
              <span>{isSi ? '55% දිස්ත්‍රික් කෝටාව' : isTa ? '55% மாவட்ட ஒதுக்கீடு' : '55% District Quota'}</span>
            </div>
            {!compact && (
              <p className="mt-0.5 text-[11px] text-[#6E6886]">
                {isSi
                  ? 'දිස්ත්‍රික් 25 අතර ජනගහන අනුපාතයට'
                  : isTa
                  ? '25 மாவட்டங்களின் மக்கள்தொகை விகிதப்படி'
                  : 'Shared across all 25 districts by population'}
              </p>
            )}
          </div>
          <div
            className={`font-mono font-extrabold text-[#116470] ${
              compact ? 'text-xs' : 'shrink-0 text-base sm:text-lg'
            }`}
          >
            {quota.districtPoolSeats.toLocaleString()}
          </div>
        </div>

        <div
          className={`rounded-xl border border-[#F8E2C4] bg-[#FFFBF2] ${
            compact ? 'px-1.5 py-1.5' : 'flex items-center justify-between gap-3 px-4 py-3'
          }`}
        >
          <div className={compact ? '' : 'min-w-0'}>
            <div
              className={`flex items-center gap-1 text-[11px] font-bold text-[#9A5508] ${
                compact ? 'justify-center' : ''
              }`}
            >
              {!compact && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#D98218]" />}
              <span>
                {isSi ? '5% EDD (16)' : isTa ? '5% EDD (16)' : '5% EDD (16 Districts)'}
              </span>
              <TermTooltip term="edd" />
            </div>
            {!compact && (
              <p className="mt-0.5 text-[11px] text-[#6E6886]">
                {isSi
                  ? 'අධ්‍යාපනිකව පසුගාමී දිස්ත්‍රික් 16 සඳහා අමතර ආසන'
                  : isTa
                  ? 'பின்தங்கிய 16 மாவட்டங்களுக்கான கூடுதல் ஆசனங்கள்'
                  : 'Extra seats reserved for 16 disadvantaged districts'}
              </p>
            )}
          </div>
          <div
            className={`font-mono font-extrabold text-[#B4620A] ${
              compact ? 'text-xs' : 'shrink-0 text-base sm:text-lg'
            }`}
          >
            {quota.eddPoolSeats.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Personalized District Estimate */}
      {sd && (
        <div className="mt-3 flex items-start gap-1.5 rounded-xl bg-[#F8F6FF] px-3 py-2 text-[11px] leading-snug text-[#2D2842]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E8A96]" />
          <div>
            <strong>{trDistrict(sd.district, lang)}</strong>{' '}
            {sd.isEdd && (
              <span className="mr-1 rounded-full bg-[#FFF1DC] px-1.5 py-0.5 text-[9px] font-bold text-[#9A5508]">
                EDD
              </span>
            )}
            {isSi ? (
              <>
                සඳහා ඇස්තමේන්තු දිස්ත්‍රික් ආසන:{' '}
                <strong>~{sd.totalReservedForDistrict}</strong>
                {sd.isEdd
                  ? ` (${sd.districtQuotaSeats} දිස්ත්‍රික් + ${sd.eddQuotaSeats} EDD)`
                  : ''}{' '}
                + 40% කුසලතා ආසන ({quota.meritSeats}) සඳහාද තරඟ කළ හැක.
              </>
            ) : isTa ? (
              <>
                மாவட்ட மதிப்பீட்டு ஆசனங்கள்:{' '}
                <strong>~{sd.totalReservedForDistrict}</strong>
                {sd.isEdd
                  ? ` (${sd.districtQuotaSeats} மாவட்டம் + ${sd.eddQuotaSeats} EDD)`
                  : ''}{' '}
                + 40% திறமை ({quota.meritSeats}) ஆசனங்களுக்கும் போட்டியிடலாம்.
              </>
            ) : (
              <>
                est. district quota:{' '}
                <strong>~{sd.totalReservedForDistrict} seats</strong>
                {sd.isEdd
                  ? ` (${sd.districtQuotaSeats} District + ${sd.eddQuotaSeats} EDD)`
                  : ''}{' '}
                + eligible for all <strong>{quota.meritSeats}</strong> All-Island Merit seats.
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
