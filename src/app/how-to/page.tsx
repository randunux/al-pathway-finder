'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Lightbulb,
  ListChecks,
  Search,
  Sparkles,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import DynamicSeoFaq from '@/components/DynamicSeoFaq';
import Footer from '@/components/Footer';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  HOWTO_SECTIONS,
  HowToSectionId,
  ORDERING_COMPARISON,
  TriText,
  VISUAL_PATH_STEPS,
  VisualPathStep,
} from '@/data/howToPlaybook';
import { getPageFaqs } from '@/lib/dynamicFaqs';

const IMG_VERSION = '20261229';

const SECTION_ICONS: Record<HowToSectionId, React.ReactNode> = {
  'sec-match': <Search className="h-4 w-4" />,
  'sec-explore': <Compass className="h-4 w-4" />,
  'sec-apply': <ListChecks className="h-4 w-4" />,
};

const RULE_STYLES: Record<VisualPathStep['ugcRuleTone'], { box: string; icon: string }> = {
  purple: {
    box: 'border-[#D9D2FC] bg-[#F5F3FF] text-[#322966]',
    icon: 'text-[#6258DC]',
  },
  green: {
    box: 'border-[#BDEBD4] bg-[#EFFBF5] text-[#154E33]',
    icon: 'text-[#179B63]',
  },
  amber: {
    box: 'border-[#F7DFB9] bg-[#FFF8EC] text-[#6E4009]',
    icon: 'text-[#D98218]',
  },
  rose: {
    box: 'border-[#F8C6D4] bg-[#FFF1F5] text-[#7D193F]',
    icon: 'text-[#C82850]',
  },
};

export default function HowToPage() {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const pick = (t: TriText) => (isSi ? t.si : isTa ? t.ta : t.en);

  const [activeId, setActiveId] = useState<string>(VISUAL_PATH_STEPS[0].id);
  const [zoomImg, setZoomImg] = useState<{ src: string; title: string; alt: string } | null>(null);

  // Track which step is currently in view so the top Path Map highlights live
  useEffect(() => {
    const elements = VISUAL_PATH_STEPS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToStep = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Sticky 12-Step Connected Journey Map Bar (Zero Dropdowns — Clear Path at a Glance) */}
      <div className="sticky top-[68px] z-30 border-b border-white/80 bg-[#EEF0FB]/95 py-2.5 backdrop-blur-md print:hidden">
        <div className="no-scrollbar mx-auto flex w-full max-w-[1600px] items-center gap-1.5 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {VISUAL_PATH_STEPS.map((s, idx) => {
            const isActive = activeId === s.id;
            return (
              <React.Fragment key={s.id}>
                <button
                  type="button"
                  onClick={() => scrollToStep(s.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    isActive
                      ? 'btn-primary-pill'
                      : 'bg-white/90 text-[#46405E] shadow-2xs hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-extrabold ${
                      isActive ? 'bg-white/25 text-white' : 'bg-[#ECEAFE] text-[#584ED4]'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span>{pick(s.shortLabel)}</span>
                </button>
                {idx < VISUAL_PATH_STEPS.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9891B5]" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1600px] px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        {/* Top Back Link */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/finder"
            className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B] shadow-2xs transition hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
            <span>
              {isSi
                ? 'Z-Score ගැලපුම්කරුට'
                : isTa
                ? 'Z-Score தேடலுக்கு'
                : 'Go to Z-Score Finder'}
            </span>
          </Link>

          <Link
            href="/ugc-handbook"
            className="text-xs font-bold text-[#584ED4] hover:underline"
          >
            {isSi
              ? 'නිල UGC අත්පොත සහ පිරික්සුම් ලැයිස්තුව →'
              : isTa
              ? 'அதிகாரப்பூர்வ UGC கையேடு & சரிபார்ப்புப் பட்டியல் →'
              : 'Official UGC Handbook & Checklist →'}
          </Link>
        </div>

        {/* Baked-In Hero + 3 Section Jump Pills */}
        <header className="mb-8 border-b border-[#E6E0F5] pb-6 pt-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAFE] px-3 py-1 text-xs font-bold text-[#584ED4]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {isSi
                ? 'පියවර 01 සිට 12 දක්වා සම්පූර්ණ දෘශ්‍ය මාර්ගය'
                : isTa
                ? 'படி 01 முதல் 12 வரையிலான முழுமையான காட்சி வழிகாட்டி'
                : 'Complete 12-Step Visual Path · Annotated Phone Screens + Official UGC Rules'}
            </span>
          </div>

          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl lg:text-4xl">
            {isSi
              ? 'ප්‍රතිඵල පත්‍රයේ සිට නිල UGC Uni-Code ලැයිස්තුව දක්වා පැහැදිලි මග'
              : isTa
              ? 'A/L முடிவுத் தாள் முதல் அதிகாரப்பூர்வ UGC Uni-Code பட்டியல் வரை தெளிவான வழி'
              : 'From Your A/L Result Sheet to a Winning UGC Uni-Code List'}
          </h1>

          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#534D6B] sm:text-sm">
            {isSi
              ? 'පහත පියවර 12 පිළිවෙළින් බලන්න. සෑම පියවරකම සැබෑ දුරකථන තිර රූපයේ ඇති රතු අංක (1, 2, 3) සහ ඊට අදාළ නිල UGC නීතිය පැහැදිලිව දක්වා ඇත.'
              : isTa
              ? 'கீழே உள்ள 12 படிகளையும் வரிசையாகப் பாருங்கள். ஒவ்வொரு படியிலும் உண்மையான திரைப் படத்தின் சிவப்பு எண்கள் (1, 2, 3) மற்றும் முக்கிய UGC விதிகள் விளக்கப்பட்டுள்ளன.'
              : 'Follow the connected path from Step 01 to Step 12 below. Each step pairs a real annotated phone screen (red pins 1, 2, 3) with plain-language actions and the exact UGC rule you need to know.'}
          </p>

          {/* 3 Clean Section Jump Pills */}
          <nav
            aria-label="Tutorial sections"
            className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-3"
          >
            {HOWTO_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToStep(sec.firstStepId)}
                className="glass-card group flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition hover:-translate-y-0.5 hover:border-[#C9C1F6] hover:shadow-md"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECEAFE] text-[#584ED4] transition group-hover:bg-[#584ED4] group-hover:text-white">
                    {SECTION_ICONS[sec.id]}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#584ED4]">
                      {pick(sec.badge)}
                    </div>
                    <div className="truncate text-xs font-extrabold text-[#1A172B] sm:text-sm">
                      {pick(sec.title)}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#857FA0] transition group-hover:translate-x-0.5 group-hover:text-[#584ED4]" />
              </button>
            ))}
          </nav>
        </header>

        {/* Connected Single-Column Vertical Timeline Path (All 12 Steps Open in Sequence) */}
        <div className="relative">
          {/* Continuous Vertical Path Line on Desktop & Tablet */}
          <div
            aria-hidden="true"
            className="absolute bottom-12 left-6 top-8 hidden w-1 rounded-full bg-gradient-to-b from-[#6258DC] via-[#9B93F7] to-[#179B63] md:block"
          />

          <div className="space-y-8">
            {VISUAL_PATH_STEPS.map((step, index) => {
              const actions = isSi
                ? step.actions.si
                : isTa
                ? step.actions.ta
                : step.actions.en;
              const ruleStyle = RULE_STYLES[step.ugcRuleTone];
              const isWarningTone = step.ugcRuleTone === 'rose' || step.ugcRuleTone === 'amber';
              const imgSrc = `${step.image}?v=${IMG_VERSION}`;
              const sectionStart = HOWTO_SECTIONS.find((sec) => sec.firstStepId === step.id);

              return (
                <React.Fragment key={step.id}>
                  {/* Section Divider Header before Steps 01, 05, 09 */}
                  {sectionStart && (
                    <div
                      id={sectionStart.id}
                      className="scroll-mt-36 pt-2 md:pl-16"
                    >
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#584ED4]">
                        {SECTION_ICONS[sectionStart.id]}
                        <span>{pick(sectionStart.badge)}</span>
                      </div>
                      <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#1A172B] sm:text-2xl">
                        {pick(sectionStart.title)}
                      </h2>
                      <p className="mt-1 text-xs text-[#534D6B] sm:text-sm">
                        {pick(sectionStart.subtitle)}
                      </p>
                    </div>
                  )}

                  <div
                    id={step.id}
                    className="relative scroll-mt-36 md:pl-16"
                  >
                    {/* Milestone Purple Square Node on the Vertical Path */}
                    <div className="absolute left-0 top-6 hidden h-12 w-12 items-center justify-center rounded-2xl border-4 border-[#EEF0FB] bg-[#6258DC] font-mono text-sm font-extrabold text-white shadow-md md:flex">
                      {step.num}
                    </div>

                    <article className="glass-panel overflow-hidden rounded-[26px] p-5 sm:p-7">
                      {/* Step Header Pill + Phase Tag */}
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-[#6258DC] px-3 py-1 font-mono text-xs font-extrabold text-white">
                            STEP {step.num} / 12
                          </span>
                          <span className="rounded-full bg-[#ECEAFE] px-3 py-1 text-xs font-bold text-[#534AC9]">
                            {pick(step.phaseBadge)}
                          </span>
                        </div>

                        <Link
                          href={step.ctaHref}
                          className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-[#584ED4] shadow-2xs transition hover:bg-[#584ED4] hover:text-white"
                        >
                          <span>{pick(step.ctaLabel)}</span>
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                        {/* Left: Large Phone Mockup Frame with Dark SCREEN XX + Zoom Bezel */}
                        <div className="lg:col-span-5">
                          <button
                            type="button"
                            onClick={() =>
                              setZoomImg({
                                src: imgSrc,
                                title: `Step ${step.num} — ${pick(step.title)}`,
                                alt: pick(step.imageAlt),
                              })
                            }
                            className="group relative mx-auto block w-full max-w-[340px] cursor-zoom-in overflow-hidden rounded-[26px] border-[5px] border-[#1A172B] bg-[#F5F3FF] text-left shadow-lg transition hover:shadow-xl"
                          >
                            {/* Dark Phone Top Bezel */}
                            <div className="flex items-center justify-between bg-[#1A172B] px-3.5 py-1.5">
                              <span className="font-mono text-[10px] font-bold text-white/75">
                                SCREEN {step.num}
                              </span>
                              <span className="h-1.5 w-12 rounded-full bg-white/25" />
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-white/80 group-hover:text-white">
                                <ZoomIn className="h-3 w-3" />
                                Zoom
                              </span>
                            </div>

                            <img
                              src={imgSrc}
                              alt={pick(step.imageAlt)}
                              loading={index < 2 ? 'eager' : 'lazy'}
                              className="block h-auto w-full"
                            />
                          </button>
                        </div>

                        {/* Right: Step Title + Red Numbered 1-2-3 Actions + Official UGC Rule Box */}
                        <div className="space-y-4 lg:col-span-7">
                          <div>
                            <h3 className="text-lg font-extrabold leading-snug text-[#1A172B] sm:text-xl">
                              {pick(step.title)}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#534D6B] sm:text-sm">
                              {pick(step.subtitle)}
                            </p>
                          </div>

                          {/* 1 · 2 · 3 Matching Red-Pin Actions */}
                          <ol className="space-y-2.5">
                            {actions.map((act, i) => (
                              <li
                                key={act}
                                className="flex items-start gap-3 rounded-2xl bg-white/85 p-3 text-xs leading-relaxed text-[#2D2842] shadow-2xs sm:text-[13.5px]"
                              >
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E11D48] font-mono text-xs font-extrabold text-white shadow-2xs">
                                  {i + 1}
                                </span>
                                <span>{act}</span>
                              </li>
                            ))}
                          </ol>

                          {/* Official UGC Rule / Pro Tip Callout */}
                          <div
                            className={`rounded-2xl border p-4 text-xs leading-relaxed sm:text-[13px] ${ruleStyle.box}`}
                          >
                            <div className="flex items-center gap-2 font-extrabold">
                              {isWarningTone ? (
                                <AlertTriangle className={`h-4 w-4 shrink-0 ${ruleStyle.icon}`} />
                              ) : (
                                <Lightbulb className={`h-4 w-4 shrink-0 ${ruleStyle.icon}`} />
                              )}
                              <span>{pick(step.ugcRuleTitle)}</span>
                            </div>
                            <p className="mt-1.5 opacity-95">{pick(step.ugcRuleBody)}</p>
                          </div>

                          {/* Step 10 Extra Visual: Wrong vs. Winning Uni-Code Order Example */}
                          {step.showOrderingComparison && (
                            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                              <div className="rounded-2xl border border-[#F7C6D2] bg-[#FFF6F8] p-3.5 text-xs">
                                <div className="flex items-center gap-1.5 font-extrabold text-[#B4234B]">
                                  <XCircle className="h-4 w-4 shrink-0" />
                                  <span>{pick(ORDERING_COMPARISON.wrongTitle)}</span>
                                </div>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#6E253B]">
                                  {pick(ORDERING_COMPARISON.wrongDesc)}
                                </p>
                                <div className="mt-2.5 space-y-1.5">
                                  {ORDERING_COMPARISON.wrongItems.map((it, idx) => (
                                    <div
                                      key={it.rank}
                                      className={`flex items-center justify-between gap-2 rounded-xl border bg-white px-2.5 py-1.5 text-[11px] ${
                                        idx === 1
                                          ? 'border-dashed border-[#E8B8C5] opacity-65'
                                          : 'border-[#F5B4C4]'
                                      }`}
                                    >
                                      <span className="truncate font-bold text-[#1A172B]">
                                        {it.rank} <span className="font-mono">{it.code}</span> · {it.name}
                                      </span>
                                      <span className="shrink-0 rounded-full bg-[#FFE3EA] px-2 py-0.5 text-[10px] font-extrabold text-[#B4234B]">
                                        {it.tag}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-2xl border border-[#BDEBD4] bg-[#F2FCF7] p-3.5 text-xs">
                                <div className="flex items-center gap-1.5 font-extrabold text-[#146C43]">
                                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                                  <span>{pick(ORDERING_COMPARISON.rightTitle)}</span>
                                </div>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#1B5138]">
                                  {pick(ORDERING_COMPARISON.rightDesc)}
                                </p>
                                <div className="mt-2.5 space-y-1.5">
                                  {ORDERING_COMPARISON.rightItems.map((it, idx) => (
                                    <div
                                      key={it.rank}
                                      className={`flex items-center justify-between gap-2 rounded-xl border bg-white px-2.5 py-1.5 text-[11px] ${
                                        idx === 1
                                          ? 'border-[#55C58E] shadow-2xs'
                                          : 'border-[#D1F0E0]'
                                      }`}
                                    >
                                      <span className="truncate font-bold text-[#1A172B]">
                                        {it.rank} <span className="font-mono">{it.code}</span> · {it.name}
                                      </span>
                                      <span
                                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                          idx === 1
                                            ? 'bg-[#179B63] text-white'
                                            : 'bg-[#E1F7EC] text-[#176B46]'
                                        }`}
                                      >
                                        {it.tag}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>

                    {/* Clear Visual "Next Step ↓" Connector Between Cards */}
                    {index < VISUAL_PATH_STEPS.length - 1 && (
                      <div className="my-2 flex justify-center md:justify-start md:pl-4">
                        <button
                          type="button"
                          onClick={() => scrollToStep(VISUAL_PATH_STEPS[index + 1].id)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold text-[#584ED4] shadow-2xs transition hover:bg-white"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                          <span>
                            {isSi
                              ? `ඊළඟට: පියවර ${VISUAL_PATH_STEPS[index + 1].num}`
                              : isTa
                              ? `அடுத்து: படி ${VISUAL_PATH_STEPS[index + 1].num}`
                              : `Next: Step ${VISUAL_PATH_STEPS[index + 1].num} — ${pick(
                                  VISUAL_PATH_STEPS[index + 1].shortLabel
                                )}`}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Finish Line CTA Card */}
        <section className="glass-panel mt-10 flex flex-col items-center justify-between gap-4 rounded-[26px] border-2 border-[#BDEBD4] p-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E1F7EC] text-[#179B63]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1A172B] sm:text-lg">
                {isSi
                  ? 'දැන් ඔබ සියලුම මෙවලම් සහ UGC නීති දන්නවා!'
                  : isTa
                  ? 'இப்போது அனைத்துக் கருவிகளையும் UGC விதிகளையும் அறிந்துகொண்டீர்கள்!'
                  : 'You’ve Completed the 12-Step Path — Ready to Build Your List!'}
              </h3>
              <p className="text-xs text-[#534D6B] sm:text-sm">
                {isSi
                  ? 'Z-Score ගැලපුම්කරු වෙත ගොස් ඔබේ ප්‍රතිඵල ඇතුළත් කර ජයග්‍රාහී Uni-Code ලැයිස්තුව සාදාගන්න.'
                  : isTa
                  ? 'Z-Score தேடலுக்குச் சென்று உங்கள் பெறுபேறுகளை உள்ளிட்டு Uni-Code பட்டியலை உருவாக்குங்கள்.'
                  : 'Head to the Z-Score Finder, enter your A/L results, and build your official Uni-Code preference list.'}
              </p>
            </div>
          </div>

          <Link
            href="/finder"
            className="btn-primary-pill inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold"
          >
            <span>
              {isSi
                ? 'දැන් ආරම්භ කරන්න'
                : isTa
                ? 'இப்போது தொடங்கவும்'
                : 'Start Matching Now'}
            </span>
            <ExternalLink className="h-4 w-4" />
          </Link>
        </section>
      </main>

      {/* Full-Size Screenshot Lightbox Modal */}
      {zoomImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-md overflow-hidden rounded-3xl bg-white p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between gap-2 px-1">
              <span className="truncate text-xs font-bold text-[#1A172B]">
                {zoomImg.title}
              </span>
              <button
                type="button"
                onClick={() => setZoomImg(null)}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EFEBF9] text-[#1A172B] hover:bg-[#E2DCFA]"
                aria-label="Close zoom"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-y-auto rounded-2xl border border-[#DFD9F6]">
              <img src={zoomImg.src} alt={zoomImg.alt} className="block h-auto w-full" />
            </div>
          </div>
        </div>
      )}

      <DynamicSeoFaq {...getPageFaqs('how-to')} />
      <Footer />
    </div>
  );
}
