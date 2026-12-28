'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

interface Props {
  history: Record<string, number | 'NQC' | null | undefined>;
  userZScore?: number | null;
  label?: string;
  compact?: boolean;
}

const YEARS = ['2022', '2023', '2024', '2025'] as const;

export default function ZScoreSparkline({
  history,
  userZScore = null,
  label,
  compact = false,
}: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const points = YEARS.map((yr, idx) => {
    const raw = history[yr];
    return {
      year: yr,
      idx,
      value: typeof raw === 'number' && Number.isFinite(raw) ? raw : null,
    };
  });

  const valid = points.filter((p): p is { year: (typeof YEARS)[number]; idx: number; value: number } => p.value !== null);
  if (valid.length < 2) return null;

  const width = compact ? 260 : 320;
  const height = compact ? 76 : 92;
  const padX = 24;
  const padTop = 18;
  const padBottom = 20;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const allValues = valid.map((p) => p.value);
  if (typeof userZScore === 'number' && Number.isFinite(userZScore)) {
    allValues.push(userZScore);
  }

  let minV = Math.min(...allValues);
  let maxV = Math.max(...allValues);
  const spread = maxV - minV;
  const margin = spread < 0.05 ? 0.05 : spread * 0.18;
  minV -= margin;
  maxV += margin;

  const xFor = (idx: number) => padX + (idx / (YEARS.length - 1)) * plotW;
  const yFor = (val: number) => padTop + (1 - (val - minV) / (maxV - minV)) * plotH;

  const coords = valid.map((p) => ({
    ...p,
    x: xFor(p.idx),
    y: yFor(p.value),
  }));

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(height - padBottom).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;

  const latestVal = valid[valid.length - 1].value;
  const firstVal = valid[0].value;
  const delta = latestVal - firstVal;
  const strokeColor = delta > 0.03 ? '#C82850' : delta < -0.03 ? '#179B63' : '#584ED4';
  const trendText =
    delta > 0.03
      ? isSi
        ? 'ඉහළ යන'
        : isTa
        ? 'உயரும்'
        : 'Rising'
      : delta < -0.03
      ? isSi
        ? 'පහළ යන'
        : isTa
        ? 'குறையும்'
        : 'Falling'
      : isSi
      ? 'ස්ථාවර'
      : isTa
      ? 'நிலையான'
      : 'Stable';

  const hasUserZ = typeof userZScore === 'number' && Number.isFinite(userZScore);
  const userY = hasUserZ ? yFor(userZScore) : null;
  const userAboveLatest = hasUserZ ? userZScore >= latestVal : false;

  const defaultLabel = isSi
    ? 'වසර 4ක Z-Score ප්‍රවණතාව (2022–2025)'
    : isTa
    ? '4 ஆண்டு Z-Score போக்கு (2022–2025)'
    : 'District Cutoff Trend (2022–2025)';

  return (
    <div className="rounded-xl border border-[#EAE4FA] bg-[#FAF8FF] p-2.5">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
        <span className="font-bold text-[#46405E]">
          {label || defaultLabel}
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className="rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold"
            style={{ color: strokeColor }}
          >
            {trendText}
          </span>
          {hasUserZ && (
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold ${
                userAboveLatest
                  ? 'bg-[#E1F7EC] text-[#176B46]'
                  : 'bg-[#FFF1DC] text-[#8E530B]'
              }`}
            >
              {isSi ? 'ඔබේ Z:' : isTa ? 'உங்கள் Z:' : 'Your Z:'} {userZScore.toFixed(4)}
            </span>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`4-year Z-Score cutoff trend from 2022 to 2025${hasUserZ ? ` compared with your Z-Score ${userZScore.toFixed(4)}` : ''}`}
      >
        <defs>
          <linearGradient id="zspark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.22" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Subtle area fill */}
        <path d={areaPath} fill="url(#zspark-fill)" />

        {/* User Z-Score dashed reference line */}
        {userY !== null && (
          <g>
            <line
              x1={padX - 6}
              y1={userY}
              x2={width - padX + 6}
              y2={userY}
              stroke={userAboveLatest ? '#179B63' : '#D98218'}
              strokeWidth="1.25"
              strokeDasharray="3.5 3"
              opacity="0.85"
            />
          </g>
        )}

        {/* Trend polyline */}
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points + Value Labels */}
        {coords.map((c) => (
          <g key={c.year}>
            <circle
              cx={c.x}
              cy={c.y}
              r="3.2"
              fill="#FFFFFF"
              stroke={strokeColor}
              strokeWidth="2"
            />
            <text
              x={c.x}
              y={Math.max(10, c.y - 7)}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#2D2842"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {c.value.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Year Axis Labels */}
        {YEARS.map((yr, idx) => (
          <text
            key={yr}
            x={xFor(idx)}
            y={height - 4}
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fill="#857FA0"
          >
            {yr}
          </text>
        ))}
      </svg>
    </div>
  );
}
