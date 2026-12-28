'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  FileCheck2,
  GraduationCap,
  Search,
  Sparkles,
} from 'lucide-react';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import HeroAuroraBackground from '@/components/HeroAuroraBackground';
import UniversityMarquee from '@/components/UniversityMarquee';
import { OPEN_COMMAND_SEARCH_EVENT } from '@/components/CommandSearchModal';
import HomeSeoFaq from '@/components/HomeSeoFaq';
import Footer from '@/components/Footer';
import { useLanguage } from '@/i18n/LanguageContext';
import { trCourseName } from '@/i18n/sinhala';
import { Language } from '@/types';

type Tri = { en: string; si: string; ta: string };

const LANGS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'si', label: 'සිං' },
  { code: 'ta', label: 'தமி' },
];

const DEGREE_NAME_BY_CODE = new Map<string, string>();
for (const c of ugcCoursesRaw as any[]) {
  const code = String(c.courseCode).padStart(3, '0');
  if (!DEGREE_NAME_BY_CODE.has(code)) {
    DEGREE_NAME_BY_CODE.set(code, String(c.name.en));
  }
}

const TOTAL_DEGREES = DEGREE_NAME_BY_CODE.size;

const POPULAR_DEGREE_CODES = [
  '001', // Medicine
  '002', // Dental Surgery
  '008', // Engineering
  '012', // Computer Science
  '099', // Software Engineering
  '016', // Management
  '018', // Commerce
  '025', // Law
  '023', // Architecture
  '037', // Nursing
  '051', // Pharmacy
  '019', // Arts
] as const;

interface PlatformCard {
  href: string;
  icon: React.ReactNode;
  accentClass: string;
  title: Tri;
  desc: Tri;
  cta: Tri;
}

const PLATFORM_CARDS: PlatformCard[] = [
  {
    href: '/finder',
    icon: <Search className="h-5 w-5" />,
    accentClass: 'bg-[#ECEAFE] text-[#584ED4]',
    title: {
      en: 'Z-Score & Pathway Finder',
      si: 'Z-Score සහ මාර්ග ගැලපුම්කරු',
      ta: 'Z-Score & பாதை தேடல்',
    },
    desc: {
      en: 'Match your A/L stream, district & Z-Score to UGC degrees, Re-Scrutiny hints, and free government alternatives.',
      si: 'ඔබේ A/L විෂය ධාරාව, දිස්ත්‍රික්කය සහ Z-Score අනුව UGC උපාධි, නැවත සමීක්ෂණ ඉඟි සහ නොමිලේ රජයේ විකල්ප ගලපන්න.',
      ta: 'உங்கள் உ/த பிரிவு, மாவட்டம் மற்றும் Z-Score மூலம் UGC பட்டங்கள், மீள்பரிசீலனை குறிப்புகள் & இலவச மாற்று வழிகளைப் பொருத்துங்கள்.',
    },
    cta: {
      en: 'Open Z-Score Finder',
      si: 'ගැලපුම්කරු විවෘත කරන්න',
      ta: 'Z-Score தேடலைத் திற',
    },
  },
  {
    href: '/degrees',
    icon: <GraduationCap className="h-5 w-5" />,
    accentClass: 'bg-[#E1F7EC] text-[#176B46]',
    title: {
      en: `${TOTAL_DEGREES} UGC Degrees`,
      si: `UGC උපාධි ${TOTAL_DEGREES}`,
      ta: `${TOTAL_DEGREES} UGC பட்டங்கள்`,
    },
    desc: {
      en: 'Full syllabus, Reality Check, 40/55/5 seat splits & interactive 25-district cutoff maps for every UGC course.',
      si: 'සෑම UGC උපාධියකම විෂය නිර්දේශය, Reality Check, 40/55/5 ආසන බෙදීම සහ දිස්ත්‍රික් 25 කඩඉම් සිතියම් බලන්න.',
      ta: 'ஒவ்வொரு UGC பட்டத்திற்கும் முழு பாடத்திட்டம், Reality Check, 40/55/5 இட ஒதுக்கீடு & 25 மாவட்ட வெட்டுப்புள்ளி வரைபடம்.',
    },
    cta: {
      en: 'Browse All Degrees',
      si: 'සියලුම උපාධි බලන්න',
      ta: 'அனைத்து பட்டங்களையும் பார்',
    },
  },
  {
    href: '/universities',
    icon: <Building2 className="h-5 w-5" />,
    accentClass: 'bg-[#E5F2FF] text-[#1D5CA8]',
    title: {
      en: 'State Universities',
      si: 'රාජ්‍ය විශ්වවිද්‍යාල',
      ta: 'அரச பல்கலைக்கழகங்கள்',
    },
    desc: {
      en: 'Explore all Sri Lankan state universities and campuses, official websites, Google Maps locations & offered courses.',
      si: 'ශ්‍රී ලංකාවේ සියලුම රාජ්‍ය විශ්වවිද්‍යාල, නිල වෙබ් අඩවි, Google Maps පිහිටීම් සහ පිරිනමන පාඨමාලා ගවේෂණය කරන්න.',
      ta: 'இலங்கையின் அனைத்து அரச பல்கலைக்கழகங்கள், அதிகாரப்பூர்வ தளங்கள், Google Maps இடங்கள் & வழங்கப்படும் பாடநெறிகள்.',
    },
    cta: {
      en: 'Explore Campuses',
      si: 'විශ්වවිද්‍යාල බලන්න',
      ta: 'பல்கலைக்கழகங்களை ஆராய்',
    },
  },
  {
    href: '/how-to',
    icon: <Compass className="h-5 w-5" />,
    accentClass: 'bg-[#FFF3DC] text-[#8E530B]',
    title: {
      en: 'Step-by-Step Guide',
      si: 'පියවරෙන් පියවර මාර්ගෝපදේශය',
      ta: 'படிப்படி வழிகாட்டி',
    },
    desc: {
      en: 'Simple 12-step visual walkthrough of how to use every tool, compare courses, and prepare your Uni-Code list.',
      si: 'සෑම මෙවලමක්ම භාවිතා කරන ආකාරය, පාඨමාලා සැසඳීම සහ Uni-Code ලැයිස්තුව සකසන ආකාරය පියවර 12කින්.',
      ta: 'ஒவ்வொரு கருவியையும் பயன்படுத்தி பாடநெறிகளை ஒப்பிட்டு Uni-Code பட்டியலைத் தயாரிக்கும் எளிய 12-படி வழிகாட்டி.',
    },
    cta: {
      en: 'View 12-Step Tutorial',
      si: 'පියවර 12 මාර්ගෝපදේශය',
      ta: '12-படி வழிகாட்டியைப் பார்',
    },
  },
  {
    href: '/ugc-handbook',
    icon: <FileCheck2 className="h-5 w-5" />,
    accentClass: 'bg-[#E1F6F8] text-[#0E6470]',
    title: {
      en: 'UGC Handbook & Rules',
      si: 'UGC අත්පොත සහ නීති',
      ta: 'UGC கையேடு & விதிகள்',
    },
    desc: {
      en: 'Official 2025/2026 admissions rules, 40/55/5 district quotas, CGT 30% rule & interactive application readiness checklist.',
      si: 'නිල 2025/2026 ප්‍රවේශ නීති, 40/55/5 කෝටා, CGT 30% නීතිය සහ අයදුම්පත් සූදානම් කිරීමේ පිරික්සුම් ලැයිස්තුව.',
      ta: 'அதிகாரப்பூர்வ 2025/2026 அனுமதி விதிகள், 40/55/5 ஒதுக்கீடு, CGT 30% விதி & விண்ணப்பத் தயார்நிலை சரிபார்ப்புப் பட்டியல்.',
    },
    cta: {
      en: 'Open Handbook & Checklist',
      si: 'අත්පොත සහ ලැයිස්තුව',
      ta: 'கையேடு & பட்டியலைத் திற',
    },
  },
  {
    href: '/blog',
    icon: <BookOpen className="h-5 w-5" />,
    accentClass: 'bg-[#FDEBF3] text-[#9D2258]',
    title: {
      en: 'Guides & Blog',
      si: 'ලිපි සහ මාර්ගෝපදේශ',
      ta: 'வழிகாட்டிகள் & கட்டுரைகள்',
    },
    desc: {
      en: 'Trilingual articles on Section 1.7 2nd-shy rules, Uni-Code ordering, Aptitude Tests, NCoE, SLIATE & alternatives.',
      si: '1.7 වගන්තියේ 2nd-shy නීති, Uni-Code පිළිවෙළ, අභියෝග්‍යතා පරීක්ෂණ, විද්‍යාපීඨ, SLIATE සහ විකල්ප පිළිබඳ ලිපි.',
      ta: 'பிரிவு 1.7 2nd-shy விதிகள், Uni-Code வரிசை, உளச்சார்பு பரீட்சைகள், NCoE, SLIATE & மாற்று வழிகள் குறித்த கட்டுரைகள்.',
    },
    cta: {
      en: 'Read Trilingual Guides',
      si: 'ලිපි කියවන්න',
      ta: 'கட்டுரைகளைப் படி',
    },
  },
];

export default function HomeLandingClient() {
  const { lang, setLang, t } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Rich Multi-Tone Aurora Mesh + Mouse-Following Spotlight */}
      <HeroAuroraBackground />

      {/* 1. Full-Viewport (100dvh) Interactive Hero */}
      <section className="relative flex min-h-[100dvh] flex-col justify-between px-4 pb-6 sm:px-6">
        {/* Transparent Top Corner Anchors (NO white Navbar pill box) */}
        <div className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 px-4 py-5 sm:px-8">
          {/* Top-Left: Bare Z Logo Mark + Site Name */}
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              aria-hidden="true"
              className="h-8 w-8 shrink-0 rounded-xl shadow-xs sm:h-9 sm:w-9"
            >
              <defs>
                <linearGradient id="hero-z-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#958CF7" />
                  <stop offset="100%" stopColor="#584ED4" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="16" fill="url(#hero-z-bg)" />
              <text
                x="50%"
                y="53%"
                textAnchor="middle"
                dominantBaseline="central"
                fill="#FFFFFF"
                fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                fontSize="40"
                fontWeight="800"
              >
                Z
              </text>
            </svg>
            <span className="truncate whitespace-nowrap text-xs font-extrabold tracking-tight text-[#1E193B] sm:text-base">
              {t.appTitle}
            </span>
          </Link>

          {/* Top-Right: Subtle ⌘K Search + Compact Frosted Language Switcher */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent(OPEN_COMMAND_SEARCH_EVENT))}
              title="Quick Search (Cmd+K or /)"
              aria-label="Quick Search"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/75 bg-white/60 text-[#584ED4] shadow-2xs backdrop-blur-md transition hover:border-[#584ED4]/40 hover:bg-white/90 sm:h-9 sm:w-auto sm:px-3"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden text-[11px] font-bold text-[#534D6B] md:inline">⌘K</span>
            </button>

            <div className="flex shrink-0 items-center rounded-full border border-white/75 bg-white/60 p-0.5 shadow-2xs backdrop-blur-md">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`min-h-[28px] cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-bold transition sm:min-h-[30px] sm:px-3 sm:text-xs ${
                    lang === l.code
                      ? 'bg-[#584ED4] text-white shadow-xs'
                      : 'text-[#534D6B] hover:text-[#1E193B]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Flex Child 1: Top Spacer for Absolute Corner Header */}
        <div className="h-16 shrink-0" aria-hidden="true" />

        {/* Flex Child 2: Single Vertically Centered Hero Content Stack */}
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-6 text-center">
          {/* Compact Frosted Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/65 px-3.5 py-1.5 text-[11px] font-bold text-[#584ED4] shadow-2xs backdrop-blur-md sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>
              {isSi
                ? 'නිල 2022–2025 UGC දත්ත · 100% නොමිලේ සහ පෞද්ගලිකයි'
                : isTa
                ? 'அதிகாரப்பூர்வ 2022–2025 UGC தரவு · 100% இலவசம் & தனியுரிமை'
                : 'Official 2022–2025 UGC Data · 100% Free & Private'}
            </span>
          </div>

          {/* Bold Editorial H1 with Balanced 2-Line Desktop Layout & Safari-Safe Gradient */}
          <h1 className="mx-auto mt-5 max-w-6xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1A172B] sm:text-5xl lg:text-6xl xl:text-[68px]">
            <span className={`block ${!isSi && !isTa ? 'lg:whitespace-nowrap' : ''}`}>
              {isSi
                ? 'ශ්‍රී ලංකා උසස් පෙළ Z-Score'
                : isTa
                ? 'இலங்கை உ/த Z-Score'
                : 'Sri Lanka A/L Z-Score & UGC'}
            </span>
            <span
              className="mt-1 inline-block bg-gradient-to-r from-[#584ED4] via-[#7C3AED] to-[#4F46E5] pb-1 text-transparent"
              style={{
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {isSi
                ? 'UGC විශ්වවිද්‍යාල මාර්ග සොයන්නා'
                : isTa
                ? 'UGC பல்கலைக்கழக வழிகாட்டி'
                : 'University Pathway Finder'}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4B4466] sm:text-lg">
            {isSi
              ? 'ඔබේ උසස් පෙළ Z-Score සහ විෂය ප්‍රතිඵල 2022–2025 නිල UGC දිස්ත්‍රික් කඩඉම් සමඟ සසඳා සුදුසු රාජ්‍ය විශ්වවිද්‍යාල උපාධි, නොමිලේ රජයේ පාඨමාලා සහ Uni-Code ලැයිස්තුව එකම තැනකින් සකසා ගන්න.'
              : isTa
              ? 'உங்கள் உ/த Z-Score மற்றும் பெறுபேறுகளை 2022–2025 அதிகாரப்பூர்வ UGC மாவட்ட வெட்டுப்புள்ளிகளுடன் ஒப்பிட்டு, அரச பல்கலைக்கழகப் பட்டங்கள், இலவச மாற்று வழிகள் மற்றும் Uni-Code பட்டியலை ஒரே இடத்தில் உருவாக்குங்கள்.'
              : 'Match your GCE A/L results against 4 years of official UGC district cutoffs, explore syllabi and career realities across every state degree, and build your ordered Uni-Code sheet.'}
          </p>

          {/* Vertical Hero CTA Stack (Dominant Primary + Lighter Secondary Below) */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5">
            <Link
              href="/finder"
              className="inline-flex min-h-[64px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#584ED4] px-10 py-5 text-lg font-bold tracking-tight text-white shadow-[0_14px_34px_-6px_rgba(88,78,212,0.58)] transition-all hover:-translate-y-0.5 hover:bg-[#493FC2] hover:shadow-[0_18px_40px_-6px_rgba(88,78,212,0.72)] sm:text-xl"
            >
              <span>
                {isSi
                  ? 'මගේ Z-Score පරීක්ෂා කරන්න →'
                  : isTa
                  ? 'எனது Z-Score சரிபார் →'
                  : 'Check My Z-Score →'}
              </span>
            </Link>

            <Link
              href="/degrees"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#584ED4]/20 bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#3B3363] shadow-xs backdrop-blur-md transition-all hover:border-[#584ED4]/45 hover:bg-white/95"
            >
              <span>
                {isSi
                  ? `උපාධි ${TOTAL_DEGREES} ගවේෂණය කරන්න`
                  : isTa
                  ? `${TOTAL_DEGREES} பட்டங்களை ஆராய்க`
                  : `Explore ${TOTAL_DEGREES} Degrees`}
              </span>
            </Link>
          </div>

          {/* Compact Stats Line */}
          <p className="mt-6 text-xs font-semibold tracking-wide text-[#534D6B] sm:text-sm">
            {isSi
              ? `${TOTAL_DEGREES} UGC උපාධි · රාජ්‍ය විශ්වවිද්‍යාල 17+ · දිස්ත්‍රික්ක 25 · 2022–2025 නිල කඩඉම් ලකුණු`
              : isTa
              ? `${TOTAL_DEGREES} UGC பட்டங்கள் · 17+ அரச பல்கலைக்கழகங்கள் · 25 மாவட்டங்கள் · 2022–2025 அதிகாரப்பூர்வ வெட்டுப்புள்ளிகள்`
              : `${TOTAL_DEGREES} UGC Degrees · 17+ State Universities · 25 Districts · 2022–2025 Official Cutoffs`}
          </p>
        </div>

        {/* Flex Child 3: Bottom University Crests Marquee + Centered Scroll Cue */}
        <div className="w-full shrink-0 space-y-3">
          <UniversityMarquee />

          <div className="flex justify-center">
            <a
              href="#explore-platform"
              aria-label={
                isSi
                  ? 'පහළට අනුචලනය කරන්න'
                  : isTa
                  ? 'கீழே உருட்டவும்'
                  : 'Scroll down to explore the platform'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD5FA]/80 bg-white/65 text-[#584ED4] shadow-2xs backdrop-blur-xs transition hover:bg-white hover:text-[#4338CA]"
            >
              <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
            </a>
          </div>
        </div>
      </section>

      {/* Below-the-Fold Sections (Revealed on Scroll) */}
      <main
        id="explore-platform"
        className="mx-auto w-full max-w-[1600px] scroll-mt-6 space-y-14 px-4 pb-10 pt-12 sm:px-6 lg:px-8"
      >
        {/* 2. Explore the Platform (Uniform 3x2 Card Grid) */}
        <section>
          <div className="mb-5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
              {isSi ? 'වේදිකාව ගවේෂණය කරන්න' : isTa ? 'தளத்தை ஆராயுங்கள்' : 'Explore the Platform'}
            </div>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#1A172B] sm:text-2xl">
              {isSi
                ? 'A/L ප්‍රතිඵලයේ සිට UGC අයදුම්පත දක්වා සියලුම මෙවලම්'
                : isTa
                ? 'உ/த பெறுபேறு முதல் UGC விண்ணப்பம் வரை அனைத்து கருவிகளும்'
                : 'Everything You Need From A/L Results to UGC Admission'}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="glass-card group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
              >
                <div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.accentClass}`}
                  >
                    {card.icon}
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-[#1A172B] group-hover:text-[#584ED4] sm:text-lg">
                    {card.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#534D6B] sm:text-sm">
                    {card.desc[lang]}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 border-t border-[#EFEBF9] pt-3.5 text-xs font-bold text-[#584ED4]">
                  <span>{card.cta[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Quick Popular Degrees Strip */}
        <section className="border-t border-[#E6E0F5] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#534D6B]">
              {isSi
                ? 'වැඩියෙන්ම සෙවූ UGC උපාධි'
                : isTa
                ? 'அதிகம் தேடப்படும் UGC பட்டங்கள்'
                : 'Popular UGC Degrees'}
            </h2>
            <Link
              href="/degrees"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#584ED4] hover:underline"
            >
              <span>
                {isSi
                  ? `සියලුම උපාධි ${TOTAL_DEGREES} →`
                  : isTa
                  ? `அனைத்து ${TOTAL_DEGREES} பட்டங்கள் →`
                  : `View all ${TOTAL_DEGREES} degrees →`}
              </span>
            </Link>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-2">
            {POPULAR_DEGREE_CODES.map((code) => {
              const name = DEGREE_NAME_BY_CODE.get(code);
              if (!name) return null;
              return (
                <Link
                  key={code}
                  href={`/degrees/${code}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DCD5FA] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#2E294E] shadow-2xs transition hover:border-[#584ED4] hover:bg-white hover:text-[#584ED4]"
                >
                  <span className="font-mono text-[11px] font-bold text-[#584ED4]">{code}</span>
                  <span>{trCourseName(name, lang)}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <HomeSeoFaq context={{ kind: 'home' }} emitJsonLd />
      <Footer />
    </div>
  );
}
