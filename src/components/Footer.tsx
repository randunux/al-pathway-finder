'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, GraduationCap, Lock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface Props {
  /** Adds extra bottom clearance on the Home page so the mobile dock never covers the copyright bar */
  withMobileDockOffset?: boolean;
}

export default function Footer({ withMobileDockOffset = false }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const year = new Date().getFullYear();

  return (
    <footer
      className={`mt-10 w-full border-t border-[#E5DDFD]/80 bg-white/45 backdrop-blur-md print:hidden ${
        withMobileDockOffset ? 'pb-28 pt-8 md:pb-10' : 'pb-24 pt-8 md:pb-8'
      }`}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Column 1: Brand & Privacy Promise */}
          <div className="space-y-3 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="btn-primary-pill flex h-8 w-8 items-center justify-center rounded-xl">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-extrabold text-[#1A172B]">
                  A/L Pathway Finder
                </span>
                <span className="text-[11px] font-medium text-[#6E6886]">
                  zcore.randunu.com
                </span>
              </div>
            </Link>

            <p className="max-w-md text-xs leading-relaxed text-[#534D6B]">
              {isSi
                ? 'ශ්‍රී ලාංකික උසස් පෙළ සිසුන්ට සහ දෙමාපියන්ට නිල 2022–2025 UGC Z-Score කඩඉම් අනුව රාජ්‍ය විශ්වවිද්‍යාල උපාධි 255ක් සහ විකල්ප රජයේ පාඨමාලා නොමිලේ ගැලපීමට නිර්මාණය කළ මාර්ගෝපදේශය.'
                : isTa
                ? 'இலங்கை A/L மாணவர்கள் மற்றும் பெற்றோர்கள் 2022–2025 UGC Z-Score வெட்டுப்புள்ளிகளின் அடிப்படையில் 255 அரச பல்கலைக்கழகப் பட்டங்களையும் மாற்று வழிகளையும் இலவசமாகக் கண்டறிய உதவும் கருவி.'
                : 'Free trilingual guide helping Sri Lankan GCE A/L students and parents match Z-Scores against 4 years of official UGC cutoffs (2022–2025) across 255 Uni-Codes and Section B pathways.'}
            </p>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#176B46]">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isSi
                    ? '100% පුද්ගලිකයි · ඔබේ ප්‍රතිඵල දත්ත කිසිදු සේවාදායකයක සුරකින්නේ නැත'
                    : isTa
                    ? '100% தனியுரிமை · உங்கள் முடிவுகள் எந்த சேவையகத்திலும் சேமிக்கப்படாது'
                    : '100% Private · Your A/L results stay on your device & are never stored'}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD8FA] bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#4B42B8]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#584ED4]" />
                <span>
                  {isSi
                    ? 'නිල UGC අත්පොත 2025/2026 සහ 2022–2025 කඩඉම් ලකුණු අනුව දත්ත තහවුරු කර ඇත'
                    : isTa
                    ? 'அதிகாரப்பூர்வ UGC கையேடு 2025/2026 & 2022–2025 வெட்டுப்புள்ளிகளின்படி சரிபார்க்கப்பட்டது'
                    : 'Data verified against Official UGC Handbook 2025/2026 & 2022–2025 Cutoffs'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Explore & SEO Directory Links */}
          <div className="space-y-2.5 md:col-span-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A172B]">
              {isSi ? 'පිටු සහ නාමාවලි' : isTa ? 'பக்கங்கள்' : 'Explore'}
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#534D6B]">
              <li>
                <Link href="/" className="transition hover:text-[#584ED4]">
                  {isSi ? 'මුල් පිටුව' : isTa ? 'முகப்பு' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href="/finder" className="transition hover:text-[#584ED4]">
                  {isSi ? 'Z-Score ගැලපුම්කරු' : isTa ? 'Z-Score பொருத்தி' : 'Z-Score Pathway Finder'}
                </Link>
              </li>
              <li>
                <Link href="/how-to" className="transition hover:text-[#584ED4]">
                  {isSi ? 'භාවිතා කරන හැටි (පියවර 9)' : isTa ? 'பயன்படுத்தும் முறை (9 படிகள்)' : 'How to Use & UGC Rules'}
                </Link>
              </li>
              <li>
                <Link href="/degrees" className="transition hover:text-[#584ED4]">
                  {isSi ? 'සියලුම UGC උපාධි (255)' : isTa ? 'அனைத்து UGC பட்டங்கள்' : 'All UGC Degrees (2025 Cutoffs)'}
                </Link>
              </li>
              <li>
                <Link href="/universities" className="transition hover:text-[#584ED4]">
                  {isSi ? 'ශ්‍රී ලංකා රාජ්‍ය විශ්වවිද්‍යාල' : isTa ? 'அரச பல்கலைக்கழகங்கள்' : 'Sri Lankan State Universities'}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-[#584ED4]">
                  {isSi ? 'A/L සහ UGC බ්ලොග් ලිපි' : isTa ? 'A/L & UGC வழிகாட்டி வலைப்பதிவு' : 'A/L & UGC Guides Blog'}
                </Link>
              </li>
              <li>
                <Link href="/ugc-handbook" className="transition hover:text-[#584ED4]">
                  {isSi ? 'UGC අත්පොත 2025/2026' : isTa ? 'UGC கையேடு 2025/2026' : 'UGC Handbook (2025/2026)'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Data Sources */}
          <div className="space-y-2.5 md:col-span-4">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A172B]">
              {isSi ? 'නිල දත්ත මූලාශ්‍ර' : isTa ? 'அதிகாரப்பூர்வ ஆதாரங்கள்' : 'Official Sources'}
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#534D6B]">
              <li>
                <a
                  href="https://www.ugc.ac.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-[#584ED4]"
                >
                  <span>University Grants Commission (ugc.ac.lk)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.doenets.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-[#584ED4]"
                >
                  <span>Department of Examinations (doenets.lk)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://studentloans.mohe.gov.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-[#584ED4]"
                >
                  <span>Interest-Free Student Loans (mohe.gov.lk)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="/downloads/2025_handbook.pdf"
                  download
                  className="inline-flex items-center gap-1 transition hover:text-[#584ED4]"
                >
                  <span>UGC Admissions Handbook PDF (2025/2026)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Inline Disclaimer + Copyright Bar (No Nested Box) */}
        <div className="mt-8 space-y-4 border-t border-[#E5DDFD]/70 pt-6">
          <p className="text-[11px] leading-relaxed text-[#6E6886]">
            <strong className="text-[#46405E]">
              {isSi ? 'වියාචනය (Disclaimer):' : isTa ? 'பொறுப்புத் துறப்பு:' : 'Disclaimer:'}
            </strong>{' '}
            {isSi
              ? 'මෙය ස්වාධීන ප්‍රජා සේවා මෙවලමක් වන අතර විශ්වවිද්‍යාල ප්‍රතිපාදන කොමිෂන් සභාව (UGC) හෝ විභාග දෙපාර්තමේන්තුව සමඟ නිල සම්බන්ධතාවයක් නොමැත. සියලුම කඩඉම් ලකුණු 2022–2025 ප්‍රකාශිත දත්ත මත පදනම් වන අතර අවසන් අයදුම්පත ඉදිරිපත් කිරීමට පෙර ugc.ac.lk හි නිල අත්පොත පරීක්ෂා කරන්න.'
              : isTa
              ? 'இது ஒரு சுயாதீன வழிகாட்டி ஆகும்; பல்கலைக்கழக மானியங்கள் ஆணைக்குழுவுடன் (UGC) அதிகாரப்பூர்வ தொடர்பு இல்லை. இறுதி விண்ணப்பத்திற்கு முன் ugc.ac.lk கையேட்டைச் சரிபார்க்கவும்.'
              : 'Independent student tool — not officially affiliated with the University Grants Commission (UGC) or the Department of Examinations, Sri Lanka. Cutoffs reflect published 2022–2025 data for guidance only; always verify final eligibility and Uni-Codes against the official UGC Handbook at ugc.ac.lk.'}
          </p>

          <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-[#6E6886] sm:flex-row">
            <p>
              © {year} <strong className="text-[#1A172B]">A/L Pathway Finder</strong> · Built in Sri Lanka by{' '}
              <a
                href="https://randunu.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#584ED4] hover:underline"
              >
                Randunu Yasarathna
              </a>
            </p>
            <p className="text-center sm:text-right">
              {isSi
                ? 'නිල 2022–2025 UGC දත්ත · නොමිලේ අධ්‍යාපන සේවාවක්'
                : isTa
                ? 'அதிகாரப்பூர்வ 2022–2025 UGC தரவு · இலவச கல்வி சேவை'
                : 'Data: 2022–2025 UGC Cutoffs & Handbook · Free Public Resource'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
