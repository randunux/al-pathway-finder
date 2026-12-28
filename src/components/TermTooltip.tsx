'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Info } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export type TooltipTerm = 'edd' | 'quota' | 'cgt' | 'unicode';

interface TermCopy {
  title: { en: string; si: string; ta: string };
  body: { en: string; si: string; ta: string };
}

const TERM_COPY: Record<TooltipTerm, TermCopy> = {
  edd: {
    title: {
      en: 'EDD — Extra 5% District Quota',
      si: 'EDD — අමතර 5% දිස්ත්‍රික් කෝටාව',
      ta: 'EDD — கூடுதல் 5% மாவட்ட ஒதுக்கீடு',
    },
    body: {
      en: 'Educationally Disadvantaged Districts: 16 designated Sri Lankan districts that share an extra 5% of UGC university seats on top of the 40% Merit and 55% District pools.',
      si: 'අධ්‍යාපනික වශයෙන් පසුගාමී දිස්ත්‍රික්ක 16 සඳහා 40% කුසලතා සහ 55% දිස්ත්‍රික් කෝටාවට අමතරව වෙන් කරන විශේෂ 5% UGC ආසන කොටසයි.',
      ta: 'கல்வியில் பின்தங்கிய 16 மாவட்டங்களுக்கு 40% திறமை மற்றும் 55% மாவட்ட ஒதுக்கீட்டிற்கு மேல் வழங்கப்படும் கூடுதல் 5% UGC ஆசன ஒதுக்கீடு.',
    },
  },
  quota: {
    title: {
      en: 'UGC 40 / 55 / 5 Seat Allocation',
      si: 'UGC 40 / 55 / 5 ආසන බෙදීම',
      ta: 'UGC 40 / 55 / 5 ஆசனப் பகிர்வு',
    },
    body: {
      en: '40% of seats go to the highest Z-Scores islandwide (Merit), 55% are divided across all 25 districts by population, and 5% are reserved exclusively for the 16 EDD districts.',
      si: 'ආසන 40%ක් සමස්ත දිවයින් කුසලතාව මතද, 55%ක් දිස්ත්‍රික්ක 25 අතර ජනගහන අනුපාතයටද, 5%ක් EDD දිස්ත්‍රික්ක 16 සඳහාද වෙන් කෙරේ.',
      ta: '40% அகில இலங்கை திறமை, 55% 25 மாவட்டங்களின் மக்கள்தொகை விகிதம் மற்றும் 5% 16 EDD மாவட்டங்களுக்கு ஒதுக்கப்படுகிறது.',
    },
  },
  cgt: {
    title: {
      en: 'Common General Test (CGT ≥ 30%)',
      si: 'සාමාන්‍ය පොදු පරීක්ෂණය (CGT ≥ 30%)',
      ta: 'பொதுப் பரீட்சை (CGT ≥ 30%)',
    },
    body: {
      en: 'Mandatory UGC requirement: you must score at least 30% in the Common General Test within your 3 eligible A/L attempts to qualify for any State University degree.',
      si: 'රාජ්‍ය විශ්වවිද්‍යාල ප්‍රවේශය සඳහා විභාග වාර 3ක් ඇතුළත සාමාන්‍ය පොදු පරීක්ෂණයෙන් අවම වශයෙන් 30% ලකුණු ලබාගැනීම අනිවාර්ය වේ.',
      ta: 'அரச பல்கலைக்கழக அனுமதிக்கு 3 A/L முயற்சிகளுக்குள் பொதுப் பரீட்சையில் குறைந்தது 30% புள்ளிகள் பெறுவது கட்டாயம்.',
    },
  },
  unicode: {
    title: {
      en: 'UGC Uni-Code (Course + Campus)',
      si: 'UGC Uni-Code (පාඨමාලාව + විශ්වවිද්‍යාලය)',
      ta: 'UGC Uni-Code (பாடநெறி + பல்கலைக்கழகம்)',
    },
    body: {
      en: 'A 4-character code combining the 3-digit Course of Study (e.g., 001 = Medicine) and 1-letter University code (e.g., A = Colombo, B = Peradeniya, G = Moratuwa).',
      si: 'මුල් ඉලක්කම් 3න් උපාධි පාඨමාලාව (උදා: 001 = Medicine) ද, අග අකුරෙන් විශ්වවිද්‍යාලය ද (උදා: A = කොළඹ, G = මොරටුව) හඳුනාගන්නා නිල කේතයයි.',
      ta: 'முதல் 3 இலக்கங்கள் பட்டப்படிப்பையும் (எ.கா: 001), இறுதி எழுத்து பல்கலைக்கழகத்தையும் (A = கொழும்பு, G = மொரட்டுவ) குறிக்கும் குறியீடு.',
    },
  },
};

const POPOVER_WIDTH = 264;

interface Coords {
  top: number;
  left: number;
  placement: 'top' | 'bottom';
}

export default function TermTooltip({
  term,
  className = '',
}: {
  term: TooltipTerm;
  className?: string;
}) {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<Coords | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const width = Math.min(POPOVER_WIDTH, vw - 24);
    const left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, vw - width - 12));
    const preferTop = rect.top > 150;
    const top = preferTop ? rect.top - 8 : rect.bottom + 8;
    setCoords({ top, left, placement: preferTop ? 'top' : 'bottom' });
  }, []);

  const openPopover = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    updatePosition();
    setOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const handleScrollOrResize = () => updatePosition();

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open, updatePosition]);

  const copy = TERM_COPY[term];

  return (
    <span className={`inline-flex items-center align-middle ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={copy.title[lang]}
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (open) {
            setOpen(false);
          } else {
            openPopover();
          }
        }}
        onMouseEnter={openPopover}
        onMouseLeave={scheduleClose}
        onFocus={openPopover}
        onBlur={scheduleClose}
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[#584ED4]/70 transition hover:bg-[#ECEAFE] hover:text-[#584ED4] focus:outline-none focus:ring-2 focus:ring-[#584ED4]/30"
      >
        <Info className="h-3.5 w-3.5" />
      </button>

      {mounted &&
        open &&
        coords &&
        createPortal(
          <div
            ref={popoverRef}
            role="tooltip"
            onMouseEnter={openPopover}
            onMouseLeave={scheduleClose}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: Math.min(POPOVER_WIDTH, window.innerWidth - 24),
              transform: coords.placement === 'top' ? 'translateY(-100%)' : undefined,
              zIndex: 9999,
            }}
            className="glass-floating max-w-[calc(100vw-2rem)] rounded-2xl p-3 text-left text-[11px] leading-relaxed text-[#3C3656]"
          >
            <div className="font-extrabold text-[#1A172B]">{copy.title[lang]}</div>
            <p className="mt-1">{copy.body[lang]}</p>
          </div>,
          document.body
        )}
    </span>
  );
}
