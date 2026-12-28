'use client';

import React, { useState } from 'react';
import { ExternalLink, Globe, MapPin } from 'lucide-react';
import { UniversityMeta } from '@/data/universitiesMeta';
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

export function UniLogoAvatar({
  meta,
  lang = 'en',
  size = 'card',
}: {
  meta: UniversityMeta;
  lang?: Language;
  size?: 'card' | 'hero';
}) {
  const [failed, setFailed] = useState(false);

  const sizeClass =
    size === 'hero'
      ? 'h-20 w-20 p-1 shadow-md sm:h-24 sm:w-24'
      : 'h-12 w-12 p-0.5 shadow-sm';

  const textClass =
    size === 'hero' ? 'text-sm sm:text-base' : 'text-[11px]';

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-white ${sizeClass}`}
    >
      {!failed && meta.logo ? (
        <img
          src={`${meta.logo}?v=2`}
          alt={meta.logoAlt[lang]}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full scale-[1.06] object-contain"
        />
      ) : (
        <span className={`font-extrabold tracking-tight text-[#584ED4] ${textClass}`}>
          {meta.shortCode}
        </span>
      )}
    </div>
  );
}

export function UniCampusBackdrop({
  meta,
  lang = 'en',
  variant = 'card',
}: {
  meta: UniversityMeta;
  lang?: Language;
  variant?: 'card' | 'hero';
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !meta.photo) return null;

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
          src={`${meta.photo}?v=2`}
          alt={meta.photoAlt[lang]}
          loading="lazy"
          onError={() => setFailed(true)}
          className={imgClass}
        />
      </div>
    </div>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.4H7.7v3.2h2.7V21h3.1z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.2V8.8l5.3 3.2-5.3 3.2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9.5H5V10zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v5.1h-3v-4.5c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6h-3V10z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M7.8 3h8.4A4.8 4.8 0 0 1 21 7.8v8.4a4.8 4.8 0 0 1-4.8 4.8H7.8A4.8 4.8 0 0 1 3 16.2V7.8A4.8 4.8 0 0 1 7.8 3zm0 1.8A3 3 0 0 0 4.8 7.8v8.4a3 3 0 0 0 3 3h8.4a3 3 0 0 0 3-3V7.8a3 3 0 0 0-3-3H7.8zm8.9 1.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 1.8A2.7 2.7 0 1 0 14.7 12 2.7 2.7 0 0 0 12 9.3z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.2 3.5h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4-5.6 6.4H2.6l7.3-8.3L2.2 3.5h6.5l4.4 5.8 5.1-5.8zm-1.1 16.2h1.7L7.7 5.2H5.8l11.3 14.5z" />
    </svg>
  );
}

export function UniLinksRow({
  meta,
  lang = 'en',
}: {
  meta: UniversityMeta;
  lang?: Language;
}) {
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const socials = meta.socials;

  return (
    <div className="no-scrollbar relative z-20 mt-4 flex flex-nowrap items-center gap-2 overflow-x-auto py-1">
      <a
        href={meta.website}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DCD5FA] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#1A172B] shadow-2xs transition hover:border-[#584ED4] hover:text-[#584ED4]"
      >
        <Globe className="h-3.5 w-3.5 text-[#584ED4]" />
        <span>
          {isSi
            ? 'නිල වෙබ් අඩවිය'
            : isTa
            ? 'அதிகாரப்பூர்வ இணையதளம்'
            : 'Official Website'}
        </span>
        <ExternalLink className="h-3 w-3 opacity-70" />
      </a>

      {meta.mapUrl && (
        <a
          href={meta.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#CBECE7] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#0E6D77] shadow-2xs transition hover:border-[#0E8A96] hover:bg-white"
        >
          <MapPin className="h-3.5 w-3.5 text-[#0E8A96]" />
          <span>{isSi ? 'Google සිතියම' : isTa ? 'Google வரைபடம்' : 'Google Maps'}</span>
          <ExternalLink className="h-3 w-3 opacity-70" />
        </a>
      )}

      {socials?.facebook && (
        <a
          href={socials.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2DCF2] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3C3656] transition hover:border-[#1877F2] hover:bg-white hover:text-[#1877F2]"
        >
          <FacebookIcon />
          <span>Facebook</span>
        </a>
      )}

      {socials?.youtube && (
        <a
          href={socials.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2DCF2] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3C3656] transition hover:border-[#FF0000] hover:bg-white hover:text-[#FF0000]"
        >
          <YouTubeIcon />
          <span>YouTube</span>
        </a>
      )}

      {socials?.linkedin && (
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2DCF2] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3C3656] transition hover:border-[#0A66C2] hover:bg-white hover:text-[#0A66C2]"
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
        </a>
      )}

      {socials?.instagram && (
        <a
          href={socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2DCF2] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3C3656] transition hover:border-[#E4405F] hover:bg-white hover:text-[#E4405F]"
        >
          <InstagramIcon />
          <span>Instagram</span>
        </a>
      )}

      {socials?.x && (
        <a
          href={socials.x}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2DCF2] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3C3656] transition hover:border-[#1A172B] hover:bg-white hover:text-[#1A172B]"
        >
          <XIcon />
          <span>X</span>
        </a>
      )}
    </div>
  );
}
