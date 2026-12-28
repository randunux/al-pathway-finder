'use client';

import React, { useMemo, useState } from 'react';
import { MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { EDD_DISTRICTS } from '@/engine/quotaBreakdown';
import {
  SRI_LANKA_DISTRICT_PATHS,
  SRI_LANKA_VIEWBOX,
  SriLankaDistrictPath,
} from '@/data/sriLankaDistrictPaths';
import { District } from '@/types';
import { useLanguage } from '@/i18n/LanguageContext';
import TermTooltip from '@/components/TermTooltip';
import SoftSelect from '@/components/SoftSelect';
import { getUniShortName } from '@/lib/universityShortNames';
import { SI_PROVINCES, trDistrict, trUniversity } from '@/i18n/sinhala';
import { TA_PROVINCES } from '@/i18n/tamil';

export interface DistrictMapOffering {
  uniCode: string;
  university: string;
  historyByDistrict: Record<string, Record<string, number | 'NQC' | null>>;
}

interface Props {
  degreeName?: string;
  offerings?: DistrictMapOffering[];
  defaultDistrict?: District;
}

function formatCutoff(val: number | 'NQC' | null | undefined): string {
  if (typeof val === 'number') return val.toFixed(4);
  if (val === 'NQC') return 'NQC';
  return '—';
}

function getLatestDistrictCutoff(
  offerings: DistrictMapOffering[] | undefined,
  district: District
): string | null {
  if (!offerings || offerings.length === 0) return null;
  const vals: number[] = [];
  for (const o of offerings) {
    const h = o.historyByDistrict[district];
    const v = h?.['2025'] ?? h?.['2024'];
    if (typeof v === 'number') vals.push(v);
  }
  if (vals.length === 0) return null;
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  return min === max ? min.toFixed(4) : `${min.toFixed(4)} – ${max.toFixed(4)}`;
}

export default function SriLankaDistrictMap({
  degreeName,
  offerings,
  defaultDistrict = 'COLOMBO',
}: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [selected, setSelected] = useState<District>(defaultDistrict);
  const [hovered, setHovered] = useState<SriLankaDistrictPath | null>(null);

  const selectedDistrictObj = useMemo(
    () =>
      SRI_LANKA_DISTRICT_PATHS.find((d) => d.id === selected) ??
      SRI_LANKA_DISTRICT_PATHS[4],
    [selected]
  );

  const trProv = (prov: string) =>
    isSi
      ? `${SI_PROVINCES[prov] || prov} පළාත`
      : isTa
      ? `${TA_PROVINCES[prov] || prov} மாகாணம்`
      : `${prov} Province`;

  const eddBadgeShort = isSi
    ? 'EDD (අමතර 5% කෝටාව)'
    : isTa
    ? 'EDD (கூடுதல் 5% ஒதுக்கீடு)'
    : 'EDD (Extra 5% Quota)';

  const nonEddBadgeShort = isSi
    ? 'සාමාන්‍ය (Non-EDD)'
    : isTa
    ? 'சாதாரண (Non-EDD)'
    : 'Non-EDD (Standard)';

  const districtOptions = useMemo(
    () =>
      SRI_LANKA_DISTRICT_PATHS.map((d) => ({
        value: d.id,
        label: `${trDistrict(d.id, lang)} (${EDD_DISTRICTS.has(d.id) ? 'EDD · +5%' : 'Non-EDD'})`,
      })),
    [lang]
  );

  const isSelectedEdd = EDD_DISTRICTS.has(selectedDistrictObj.id);
  const hoveredCutoff = hovered
    ? getLatestDistrictCutoff(offerings, hovered.id)
    : null;
  const offeringCount = offerings?.length ?? 0;

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6">
      <div>
        <h2 className="flex items-center gap-2 text-base font-extrabold tracking-tight text-[#1A172B] sm:text-lg">
          <MapPin className="h-4.5 w-4.5 shrink-0 text-[#584ED4]" />
          <span>
            {degreeName
              ? isSi
                ? `දිස්ත්‍රික් 25 කඩඉම් සිතියම — ${degreeName}`
                : isTa
                ? `25 மாவட்ட வெட்டுப்புள்ளி வரைபடம் — ${degreeName}`
                : `Interactive 25-District Cutoff Map — ${degreeName}`
              : isSi
              ? 'ශ්‍රී ලංකාවේ දිස්ත්‍රික් 25 සහ 40/55/5 කෝටා සිතියම'
              : isTa
              ? 'இலங்கை 25 மாவட்ட & 40/55/5 ஒதுக்கீட்டு வரைபடம்'
              : 'Interactive Sri Lanka 25-District Quota Map'}
          </span>
        </h2>
        <p className="mt-1 text-xs text-[#534D6B]">
          {degreeName
            ? isSi
              ? 'ඕනෑම දිස්ත්‍රික්කයක් මත ක්ලික් කර EDD කෝටා තත්ත්වය සහ 2022–2025 Z-Score කඩඉම් බලන්න.'
              : isTa
              ? 'எந்த மாவட்டத்தையும் தட்டி அதன் EDD நிலை மற்றும் 2022–2025 Z-Score வெட்டுப்புள்ளிகளைப் பாருங்கள்.'
              : 'Hover or tap any Sri Lankan district on the map to inspect its EDD status and 2022–2025 Z-Score cutoffs.'
            : isSi
            ? 'දිස්ත්‍රික්කයක් මත ක්ලික් කර එය අමතර 5% EDD කෝටාව හිමි දිස්ත්‍රික්කයක් දැයි පරීක්ෂා කරන්න.'
            : isTa
            ? 'வரைபடத்தில் எந்த மாவட்டத்தையும் தேர்ந்தெடுத்து அதன் EDD (கூடுதல் 5%) நிலையைப் பாருங்கள்.'
            : 'Hover or tap any district to inspect whether it receives the extra 5% EDD quota.'}
        </p>
      </div>

      {/* Mobile-First Quick District Selector & Legend ABOVE Map (< lg) */}
      <div className="mt-4 space-y-3 rounded-2xl border border-[#EAE4F8] bg-white/85 p-3.5 lg:hidden">
        <div>
          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#7A7492]">
            {isSi
              ? 'දිස්ත්‍රික්කය තෝරන්න'
              : isTa
              ? 'மாவட்டத்தைத் தேர்ந்தெடுக்கவும்'
              : 'Select District'}
          </label>
          <SoftSelect
            value={selected}
            onChange={(val) => setSelected(val as District)}
            options={districtOptions}
            searchable
            ariaLabel="Select Sri Lankan district"
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-bold">
          <span className="inline-flex items-center gap-1.5 text-[#0E6D77]">
            <span className="h-3 w-3 rounded-sm border border-[#14B8A6] bg-[#CCFBF1]" />
            <span>16 {eddBadgeShort}</span>
            <TermTooltip term="edd" />
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#4B42B8]">
            <span className="h-3 w-3 rounded-sm border border-[#A78BFA] bg-[#EDE9FE]" />
            <span>9 {nonEddBadgeShort}</span>
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 items-stretch gap-5 lg:mt-5 lg:grid-cols-12 lg:gap-6">
        {/* Left: Full-Height Stretched Map Card with Sticky Inner SVG + Bottom Legend */}
        <div className="flex flex-col rounded-2xl border border-[#EAE4F8] bg-white/85 p-4 lg:col-span-5 lg:h-full lg:p-5">
          <div className="flex flex-1 flex-col justify-between gap-4 lg:sticky lg:top-24">
            <div className="relative mx-auto flex w-full max-w-[440px] flex-1 items-center justify-center">
              <svg
                viewBox={SRI_LANKA_VIEWBOX}
                width={362}
                height={620}
                preserveAspectRatio="xMidYMid meet"
                className="mx-auto block h-[320px] w-full max-w-[440px] select-none drop-shadow-[0_10px_22px_rgba(88,78,212,0.14)] sm:h-[420px] lg:h-[560px]"
                role="img"
                aria-label="Geographically accurate 25-district map of Sri Lanka highlighting 16 EDD districts and 9 Non-EDD districts"
              >
                {SRI_LANKA_DISTRICT_PATHS.map((dist) => {
                  const isEdd = EDD_DISTRICTS.has(dist.id);
                  const isSelected = selected === dist.id;
                  const isHovered = hovered?.id === dist.id;

                  const fill = isSelected
                    ? '#584ED4'
                    : isHovered
                    ? isEdd
                      ? '#99F6E4'
                      : '#DDD6FE'
                    : isEdd
                    ? '#CCFBF1'
                    : '#EDE9FE';

                  return (
                    <path
                      key={dist.id}
                      d={dist.d}
                      fill={fill}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 1.8 : 1.2}
                      strokeLinejoin="round"
                      role="button"
                      tabIndex={0}
                      aria-label={`${dist.id} district (${isEdd ? 'EDD Extra 5% Quota' : 'Non-EDD'})`}
                      aria-pressed={isSelected}
                      onClick={() => setSelected(dist.id)}
                      onMouseEnter={() => setHovered(dist)}
                      onMouseLeave={() =>
                        setHovered((prev) => (prev?.id === dist.id ? null : prev))
                      }
                      onFocus={() => setHovered(dist)}
                      onBlur={() =>
                        setHovered((prev) => (prev?.id === dist.id ? null : prev))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelected(dist.id);
                        }
                      }}
                      className="cursor-pointer outline-none transition-colors duration-150"
                    />
                  );
                })}
              </svg>

              {/* Floating Hover Tooltip */}
              {hovered && (
                <div
                  style={{
                    left: `${Math.min(Math.max((hovered.cx / 362) * 100, 18), 82)}%`,
                    top: `${Math.max((hovered.cy / 620) * 100 - 4, 4)}%`,
                  }}
                  className="glass-floating pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl px-3 py-2 text-left text-[11px] shadow-md"
                >
                  <div className="font-extrabold text-[#1A172B]">
                    {trDistrict(hovered.id, lang)}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[10px] font-bold">
                    <span
                      className={
                        EDD_DISTRICTS.has(hovered.id)
                          ? 'text-[#0E6D77]'
                          : 'text-[#4B42B8]'
                      }
                    >
                      {EDD_DISTRICTS.has(hovered.id) ? eddBadgeShort : nonEddBadgeShort}
                    </span>
                    {hoveredCutoff && (
                      <span className="font-mono tabular-nums text-[#1A172B]">
                        · {hoveredCutoff}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Compact Bottom Legend & Active District Bar */}
            <div className="hidden border-t border-[#EFEBF9] pt-3.5 lg:block">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-[#0E6D77]">
                  <span className="h-3 w-3 rounded-sm border border-[#14B8A6] bg-[#CCFBF1]" />
                  <span>16 {eddBadgeShort}</span>
                  <TermTooltip term="edd" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#4B42B8]">
                  <span className="h-3 w-3 rounded-sm border border-[#A78BFA] bg-[#EDE9FE]" />
                  <span>9 {nonEddBadgeShort}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#1A172B]">
                  <span className="h-3 w-3 rounded-sm bg-[#584ED4]" />
                  <span>{trDistrict(selectedDistrictObj.id, lang)}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Full-Height Vertical + Horizontal Balanced Cutoffs Panel */}
        <div className="flex flex-col gap-4 lg:col-span-7 lg:h-full">
          {/* Desktop Selector Row */}
          <div className="hidden flex-row items-center justify-between gap-3 rounded-2xl border border-[#EAE4F8] bg-white/85 p-4 lg:flex">
            <div className="w-full max-w-[280px]">
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#7A7492]">
                {isSi
                  ? 'දිස්ත්‍රික්කය තෝරන්න'
                  : isTa
                  ? 'மாவட்டத்தைத் தேர்ந்தெடுக்கவும்'
                  : 'Select District'}
              </label>
              <SoftSelect
                value={selected}
                onChange={(val) => setSelected(val as District)}
                options={districtOptions}
                searchable
                ariaLabel="Select Sri Lankan district"
              />
            </div>

            <div className="text-right text-xs text-[#534D6B]">
              <div className="font-bold text-[#1A172B]">
                {trProv(selectedDistrictObj.province)}
              </div>
              <div className="text-[11px] text-[#6E6886]">
                {isSelectedEdd
                  ? isSi
                    ? '40% කුසලතා + 55% දිස්ත්‍රික් + 5% EDD සඳහා සුදුසුයි'
                    : isTa
                    ? '40% திறமை + 55% மாவட்டம் + 5% EDD தகுதி'
                    : 'Eligible for 40% Merit + 55% District + 5% EDD'
                  : isSi
                  ? '40% කුසලතා + 55% දිස්ත්‍රික් කෝටාව සඳහා සුදුසුයි'
                  : isTa
                  ? '40% திறமை + 55% மாவட்ட ஒதுக்கீட்டிற்கு தகுதி'
                  : 'Eligible for 40% Merit + 55% District Quota'}
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col rounded-2xl border border-[#EAE4F8] bg-white/95 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A7492]">
                  {trProv(selectedDistrictObj.province)}
                </div>
                <h3 className="text-lg font-extrabold text-[#1A172B] sm:text-xl">
                  {trDistrict(selectedDistrictObj.id, lang)}
                </h3>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                  isSelectedEdd
                    ? 'border-[#99F6E4] bg-[#F0FDFA] text-[#0E6D77]'
                    : 'border-[#DDD6FE] bg-[#F5F3FF] text-[#4B42B8]'
                }`}
              >
                {isSelectedEdd ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{eddBadgeShort}</span>
                    <TermTooltip term="edd" />
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>
                      {isSi
                        ? 'Non-EDD (40% කුසලතා + 55% දිස්ත්‍රික්)'
                        : isTa
                        ? 'Non-EDD (40% திறமை + 55% மாவட்டம்)'
                        : 'Non-EDD (40% Merit + 55% District)'}
                    </span>
                    <TermTooltip term="quota" />
                  </>
                )}
              </span>
            </div>

            {offerings && offeringCount > 0 ? (
              <div className="mt-4 flex flex-1 flex-col">
                <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#7A7492]">
                  {isSi
                    ? `${trDistrict(selectedDistrictObj.id, lang)} දිස්ත්‍රික්කයේ 2022–2025 Z-Score කඩඉම්`
                    : isTa
                    ? `${trDistrict(selectedDistrictObj.id, lang)} மாவட்ட 2022–2025 Z-Score வெட்டுப்புள்ளிகள்`
                    : `2022–2025 Z-Score Cutoffs in ${selectedDistrictObj.id}`}
                </div>

                {/* Zero-Blank Vertical + Horizontal Fill Grid:
                    1–3 items -> full-width stacked bands stretching evenly to 100% height on lg:
                    4+ items -> 12-col balanced grid with auto-rows-fr stretching vertically */}
                <div
                  className={
                    offeringCount <= 3
                      ? 'grid flex-1 grid-cols-1 gap-3 sm:gap-4 lg:h-full lg:auto-rows-fr'
                      : 'grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:h-full lg:auto-rows-fr'
                  }
                >
                  {offerings.map((o, idx) => {
                    const hist = o.historyByDistrict[selectedDistrictObj.id] ?? {};
                    const shortName = getUniShortName(o.university);
                    const isStackedTall = offeringCount <= 3;
                    const isOddLastCard =
                      offeringCount >= 4 &&
                      offeringCount % 2 === 1 &&
                      idx === offeringCount - 1;

                    return (
                      <div
                        key={o.uniCode}
                        className={
                          isStackedTall
                            ? 'h-auto lg:h-full'
                            : `${isOddLastCard ? 'sm:col-span-2' : ''} h-auto lg:h-full`
                        }
                      >
                        <div
                          className={`flex h-full flex-col justify-center rounded-xl border border-[#EFEBF9] bg-[#FAF8FF] ${
                            isStackedTall ? 'p-4 lg:p-6' : 'p-3.5'
                          }`}
                        >
                          <div
                            className="flex items-center gap-2"
                            title={`${o.university} (${o.uniCode})`}
                          >
                            <span className="shrink-0 rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                              {o.uniCode}
                            </span>
                            <span className="truncate text-xs font-bold text-[#1A172B] sm:text-sm">
                              <span className="sm:hidden">{shortName}</span>
                              <span className="hidden sm:inline">
                                {trUniversity(o.university, lang)}
                              </span>
                            </span>
                          </div>

                          <div
                            className={`mt-3 grid grid-cols-4 gap-1.5 text-center sm:gap-2 ${
                              isStackedTall ? 'lg:mt-4 lg:gap-3' : ''
                            }`}
                          >
                            {(['2022', '2023', '2024', '2025'] as const).map((yr) => (
                              <div
                                key={yr}
                                className={`rounded-lg border border-[#EAE4F8] bg-white px-1.5 sm:px-2 ${
                                  isStackedTall ? 'py-2 lg:py-3.5' : 'py-1.5'
                                }`}
                              >
                                <div className="text-[10px] font-bold text-[#7A7492]">
                                  {yr}
                                </div>
                                <div
                                  className={`mt-0.5 font-mono font-extrabold tabular-nums text-[#1A172B] ${
                                    isStackedTall ? 'text-xs sm:text-sm' : 'text-xs sm:text-[13px]'
                                  }`}
                                >
                                  {formatCutoff(hist[yr])}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs leading-relaxed text-[#534D6B]">
                {isSelectedEdd
                  ? isSi
                    ? `${trDistrict(selectedDistrictObj.id, lang)} යනු ශ්‍රී ලංකාවේ අධ්‍යාපනිකව පසුගාමී (EDD) දිස්ත්‍රික්ක 16න් එකකි. මෙම දිස්ත්‍රික්කයේ සිසුන්ට 40% කුසලතා සහ 55% දිස්ත්‍රික් කෝටාවට අමතරව විශේෂ 5% EDD කෝටාවද හිමිවේ.`
                    : isTa
                    ? `${trDistrict(selectedDistrictObj.id, lang)} இலங்கையின் 16 EDD மாவட்டங்களில் ஒன்றாகும். 40% திறமை மற்றும் 55% மாவட்ட ஒதுக்கீட்டுடன் கூடுதல் 5% EDD ஒதுக்கீடும் கிடைக்கும்.`
                    : `${selectedDistrictObj.id} is one of Sri Lanka's 16 official Educationally Disadvantaged Districts (EDD). Students sitting A/Ls from ${selectedDistrictObj.id} compete in the 40% All-Island Merit pool, the 55% District Population pool, AND an additional 5% EDD quota reserved exclusively for these 16 districts.`
                  : isSi
                  ? `${trDistrict(selectedDistrictObj.id, lang)} යනු සාමාන්‍ය (Non-EDD) දිස්ත්‍රික්ක 9න් එකකි. සිසුන් 40% සමස්ත දිවයින් කුසලතා සහ 55% දිස්ත්‍රික් ජනගහන කෝටාව යටතේ තරඟ කරයි.`
                  : isTa
                  ? `${trDistrict(selectedDistrictObj.id, lang)} இலங்கையின் 9 சாதாரண (Non-EDD) மாவட்டங்களில் ஒன்றாகும். மாணவர்கள் 40% திறமை மற்றும் 55% மாவட்ட ஒதுக்கீட்டின் கீழ் போட்டியிடுவர்.`
                  : `${selectedDistrictObj.id} is one of Sri Lanka's 9 Non-EDD districts. Students sitting A/Ls from ${selectedDistrictObj.id} compete in the 40% All-Island Merit pool and the 55% District Population Quota pool (proportional to district population).`}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
