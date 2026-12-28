'use client';

import React, { useState } from 'react';
import { DegreeVisualMeta, getDegreeVisual } from '@/data/degreeVisuals';
import { Language } from '@/types';

const CARD_FADE_MASK: React.CSSProperties = {
  maskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 28%, rgba(0,0,0,0.85) 68%, black 100%)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 28%, rgba(0,0,0,0.85) 68%, black 100%)',
};

const FOUR_EDGE_FADE_MASK: React.CSSProperties = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 22%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%)',
  maskComposite: 'intersect',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 22%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%)',
  WebkitMaskComposite: 'source-in',
};

interface DegreeCardArtProps {
  visual?: DegreeVisualMeta;
  courseCode?: string;
  category?: string;
  lang?: Language;
  variant?: 'card' | 'hero';
}

export default function DegreeCardArt({
  visual,
  courseCode,
  category,
  lang = 'en',
  variant = 'card',
}: DegreeCardArtProps) {
  const [failed, setFailed] = useState(false);

  const resolved = visual ?? (courseCode ? getDegreeVisual(courseCode, category) : null);
  if (failed || !resolved?.image) return null;

  const isHero = variant === 'hero';
  const wrapperClass = isHero
    ? 'pointer-events-none select-none absolute inset-y-0 right-0 w-full overflow-hidden md:w-[62%]'
    : 'pointer-events-none select-none absolute inset-y-0 right-0 w-full overflow-hidden md:w-[58%]';

  const imgClass = isHero
    ? 'h-full w-full object-cover opacity-25 transition-opacity duration-300 md:opacity-65'
    : 'h-full w-full object-cover opacity-30 transition-opacity duration-300 group-hover:opacity-50';

  return (
    <div className={wrapperClass} aria-hidden="true">
      <div className="h-full w-full" style={isHero ? FOUR_EDGE_FADE_MASK : CARD_FADE_MASK}>
        <img
          src={resolved.image}
          alt={resolved.alt[lang]}
          loading="lazy"
          onError={() => setFailed(true)}
          className={imgClass}
        />
      </div>
    </div>
  );
}
