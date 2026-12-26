'use client';

import React, { useEffect, useState } from 'react';
import { Sparkles, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const STORAGE_KEY = 'al_pathway_howto_banner_dismissed_v1';

export default function HowToBanner() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = window.localStorage.getItem(STORAGE_KEY);
      if (!dismissed) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors in private browsers
    }
  };

  if (!visible) return null;

  const text =
    lang === 'si'
      ? 'පළමු වරටද? තත්පර 60න් Z-Score ගැලපෙන උපාධි සහ Uni-Code ලැයිස්තුව සාදාගන්නා ආකාරය බලන්න.'
      : lang === 'ta'
      ? 'புதிதாக வந்தீர்களா? 60 வினாடிகளில் Z-Score மற்றும் Uni-Code பட்டியலை உருவாக்குவது எப்படி என்று பாருங்கள்.'
      : 'First time here? Learn how to match your Z-Score & build your Uni-Code list in 60 seconds.';

  const ctaLabel =
    lang === 'si'
      ? 'භාවිතා කරන හැටි'
      : lang === 'ta'
      ? 'பயன்படுத்தும் முறை'
      : 'How to Use';

  return (
    <div className="w-full border-b border-[#D8D1FA] bg-gradient-to-r from-[#584ED4] via-[#6B61E8] to-[#7C6CEB] text-white shadow-sm print:hidden">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 text-xs sm:text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-[#FFE59E]" />
          <p className="truncate font-medium sm:whitespace-normal">{text}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/how-to"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#534AC9] shadow-sm transition hover:bg-[#F5F3FF]"
          >
            <span>{ctaLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss notification"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
