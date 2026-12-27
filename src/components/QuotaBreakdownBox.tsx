'use client';

import React, { useMemo } from 'react';
import { Award, MapPin, PieChart } from 'lucide-react';
import { District } from '@/types';
import { calculateQuotaBreakdown } from '@/engine/quotaBreakdown';
import { useLanguage } from '@/i18n/LanguageContext';
import { trDistrict } from '@/i18n/sinhala';

interface Props {
  proposedIntake: number | null | undefined;
  courseCode: string;
  category: string;
  district?: District;
}

export default function QuotaBreakdownBox({
  proposedIntake,
  courseCode,
  category,
  district,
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
      <div className="rounded-xl border border-[#E5DDFD] bg-[#F8F6FF] p-3 text-[11px]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#534AC9]">
            <Award className="h-3.5 w-3.5" />
            {isSi
              ? '100% සමස්ත දිවයිනේ කුසලතා (All-Island Merit)'
              : isTa
              ? '100% அகில இலங்கை திறமை (All-Island Merit)'
              : '100% All-Island Merit Selection'}
          </span>
          <span className="font-mono font-bold text-[#1A172B]">
            {quota.intake} {isSi ? 'ආසන' : isTa ? 'ஆசனங்கள்' : 'seats'}
          </span>
        </div>
        <p className="mt-1 text-[#534D6B]">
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
    <div className="rounded-xl border border-[#E5DDFD] bg-[#F8F6FF] p-3 text-[11px]">
      {/* Title Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-bold text-[#534AC9]">
          <PieChart className="h-3.5 w-3.5" />
          {isSi
            ? 'UGC 40 / 55 / 5 ආසන බෙදීම (ජාතික බඳවාගැනීම)'
            : isTa
            ? 'UGC 40 / 55 / 5 ஆசனப் பகிர்வு (தேசிய சேர்க்கை)'
            : 'UGC 40 / 55 / 5 Seat Split (National Intake)'}
        </span>
        <span className="font-mono font-bold text-[#1A172B]">
          {quota.intake} {isSi ? 'ආසන' : isTa ? 'ஆசனங்கள்' : 'seats'}
        </span>
      </div>

      {/* Visual 3-Part Proportional Bar */}
      <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-white">
        <div className="bg-[#6258DC]" style={{ width: '40%' }} title="40% All-Island Merit" />
        <div className="bg-[#0E8A96]" style={{ width: '55%' }} title="55% District Quota" />
        <div className="bg-[#D98218]" style={{ width: '5%' }} title="5% EDD Quota" />
      </div>

      {/* 3 Pool Numbers */}
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
        <div className="rounded-lg bg-white/90 px-1.5 py-1.5">
          <div className="font-mono text-xs font-extrabold text-[#534AC9]">
            {quota.meritSeats}
          </div>
          <div className="text-[10px] font-semibold text-[#6E6886]">
            {isSi ? '40% කුසලතා' : isTa ? '40% திறமை' : '40% Merit'}
          </div>
        </div>

        <div className="rounded-lg bg-white/90 px-1.5 py-1.5">
          <div className="font-mono text-xs font-extrabold text-[#116470]">
            {quota.districtPoolSeats}
          </div>
          <div className="text-[10px] font-semibold text-[#6E6886]">
            {isSi ? '55% දිස්ත්‍රික්' : isTa ? '55% மாவட்டம்' : '55% District'}
          </div>
        </div>

        <div className="rounded-lg bg-white/90 px-1.5 py-1.5">
          <div className="font-mono text-xs font-extrabold text-[#B4620A]">
            {quota.eddPoolSeats}
          </div>
          <div className="text-[10px] font-semibold text-[#6E6886]">
            {isSi ? '5% දුෂ්කර (EDD)' : isTa ? '5% பின்தங்கிய' : '5% EDD (16)'}
          </div>
        </div>
      </div>

      {/* Personalized District Estimate */}
      {sd && (
        <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-white/95 px-2.5 py-2 text-[11px] leading-snug text-[#2D2842]">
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
