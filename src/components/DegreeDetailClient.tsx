'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  MapPin,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import QuotaBreakdownBox from '@/components/QuotaBreakdownBox';
import ZScoreSparkline from '@/components/ZScoreSparkline';
import BookmarkButton from '@/components/BookmarkButton';
import SriLankaDistrictMap from '@/components/SriLankaDistrictMap';
import TermTooltip from '@/components/TermTooltip';
import { getCategoryAccentClass } from '@/lib/streamBadge';
import { getUniShortName, getUniShortNameFromUniCode } from '@/lib/universityShortNames';
import { getBalancedCardSpan, getBalancedGridCols } from '@/lib/balancedGrid';
import { DISTRICTS } from '@/data/subjects';
import { StaticDegreeEntry } from '@/lib/seoDirectory';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  SI_CITIES,
  SI_DEMAND,
  SI_INTERNSHIP,
  SI_SECTORS,
  trCategory,
  trCourseName,
  trDistrict,
  trMediums,
  trUniversity,
} from '@/i18n/sinhala';
import { TA_CITIES, TA_DEMAND, TA_INTERNSHIP, TA_SECTORS } from '@/i18n/tamil';
import { localizeCareerBrief } from '@/i18n/briefsI18n';
import { localizeCurriculum } from '@/i18n/curriculumI18n';

interface Props {
  deg: StaticDegreeEntry;
}

export default function DegreeDetailClient({ deg }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [selectedRowKey, setSelectedRowKey] = useState<string | null>(null);

  const brief = localizeCareerBrief(
    deg.brief,
    deg.courseCode,
    deg.name,
    deg.category,
    lang
  );
  const curriculum = localizeCurriculum(
    deg.curriculum,
    deg.courseCode,
    deg.name,
    deg.category,
    deg.durationYears,
    lang
  );

  const degreeTitle = trCourseName(deg.name, lang);
  const categoryLabel = trCategory(deg.category, lang);
  const allMediumsRaw = Array.from(
    new Set(deg.offerings.flatMap((o) => o.mediums || ['English']))
  );
  const allMediums = trMediums(allMediumsRaw, lang);
  const anyAptitude = deg.offerings.some((o) => o.requiresAptitudeTest);
  const olRules = deg.offerings.find((o) => o.olRequirements)?.olRequirements;
  const olText = olRules
    ? Object.entries(olRules)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ')
    : null;
  const minGradeSummary = deg.offerings.find((o) => o.minGradeSummary)?.minGradeSummary;
  const demandLabel = isSi
    ? SI_DEMAND[brief.demand]
    : isTa
    ? TA_DEMAND[brief.demand]
    : brief.demand;
  const internshipLabel = isSi
    ? SI_INTERNSHIP[brief.internship] || brief.internship
    : isTa
    ? TA_INTERNSHIP[brief.internship] || brief.internship
    : brief.internship;
  const sectorsText = brief.sectors
    .map((s) => (isSi ? SI_SECTORS[s] || s : isTa ? TA_SECTORS[s] || s : s))
    .join(', ');
  const trCity = (city: string) =>
    isSi ? SI_CITIES[city] || city : isTa ? TA_CITIES[city] || city : city;

  return (
    <main className="mx-auto w-full max-w-[1600px] space-y-8 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:pb-10">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/degrees"
          className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B]"
        >
          <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
          {isSi ? 'සියලු UGC උපාධි' : isTa ? 'அனைத்து UGC பட்டங்கள்' : 'All UGC Degrees'}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <BookmarkButton type="degree" id={deg.courseCode} />
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `${degreeTitle} (${deg.courseCode}) UGC Z-Score Cutoffs 2022–2025 https://zcore.randunu.com/degrees/${deg.courseCode}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1FAF5B] px-4 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#19964D]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/finder"
            className="btn-primary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            {isSi
              ? 'මගේ Z-Score ගැලපීම බලන්න →'
              : isTa
              ? 'எனது Z-Score பொருத்தம் பார் →'
              : 'Check My Z-Score Match →'}
          </Link>
        </div>
      </div>

      {/* 1. Clean, Minimal Baked-In Hero Header */}
      <header className="border-b border-[#E6E0F5] pb-6 pt-2">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1A172B] px-3 py-1 font-mono text-xs font-bold text-white">
              {isSi
                ? `UGC පාඨමාලා කේතය ${deg.courseCode}`
                : isTa
                ? `UGC பாடநெறி குறியீடு ${deg.courseCode}`
                : `UGC Course Code ${deg.courseCode}`}
            </span>
            <TermTooltip term="unicode" />
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${getCategoryAccentClass(
                deg.category
              )}`}
            >
              {categoryLabel}
            </span>
            <span className="rounded-full bg-[#E1F7EC] px-3 py-1 text-xs font-bold text-[#176B46]">
              {isSi
                ? `වසර ${deg.durationYears} · ${brief.entryType}`
                : isTa
                ? `${deg.durationYears} ஆண்டுகள் · ${brief.entryType}`
                : `${deg.durationYears} Years · ${brief.entryType}`}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl lg:text-4xl">
            {isSi
              ? `${degreeTitle} — UGC උපාධි මාර්ගෝපදේශය සහ 2025 කඩඉම්`
              : isTa
              ? `${degreeTitle} — UGC பட்டப்படிப்பு வழிகாட்டி & 2025 வெட்டுப்புள்ளிகள்`
              : `${deg.name} — Sri Lanka UGC Degree Guide & 2025 Cutoffs`}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#3C3656]">
            {brief.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5 text-xs text-[#534D6B]">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/85 px-3 py-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-[#179B63]" />
              {brief.accreditation}
            </span>
            <span className="rounded-xl bg-white/85 px-3 py-1.5 font-semibold">
              {isSi ? (
                <>
                  රාජ්‍ය විශ්වවිද්‍යාල <strong>{deg.offerings.length}</strong>ක පිරිනැමේ
                </>
              ) : isTa ? (
                <>
                  <strong>{deg.offerings.length}</strong> அரச பல்கலைக்கழகங்களில் வழங்கப்படுகிறது
                </>
              ) : (
                <>
                  Offered at <strong>{deg.offerings.length}</strong>{' '}
                  {deg.offerings.length === 1 ? 'University' : 'Universities'}
                </>
              )}
            </span>
            <span className="rounded-xl bg-white/85 px-3 py-1.5 font-semibold">
              {isSi ? 'මාධ්‍යය:' : isTa ? 'மொழி:' : 'Medium:'}{' '}
              <strong>{allMediums}</strong>
            </span>
          </div>
        </div>
      </header>

      {/* 2. True Full-Width UGC Seat Split & Key Stats Strip */}
      <section className="w-full">
        <QuotaBreakdownBox
          proposedIntake={deg.proposedIntake}
          courseCode={deg.courseCode}
          category={deg.category}
        />
      </section>

      {/* 3. Equal-Height 2-Column Core Brief: What You Will Study + Career Roles & Reality Check */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {/* Left: What You Will Study */}
        <div className="glass-panel flex h-full flex-col rounded-2xl p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1A172B] sm:text-lg">
            <BookOpen className="h-4.5 w-4.5 text-[#584ED4]" />
            {isSi
              ? 'ඔබ ඉගෙන ගන්නා දේ (විෂය නිර්දේශය)'
              : isTa
              ? 'நீங்கள் கற்கும் பாடங்கள்'
              : 'What You Will Study'}
          </h2>

          {curriculum.coreSubjects.length > 0 && (
            <div className="mt-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A7492]">
                {isSi
                  ? 'ප්‍රධාන විෂයයන් සහ මොඩියුල'
                  : isTa
                  ? 'முக்கிய பாடங்கள் & தொகுதிகள்'
                  : 'Core Subjects & Modules'}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {curriculum.coreSubjects.map((subj) => (
                  <span
                    key={subj}
                    className="rounded-lg bg-[#F4F1FC] px-2.5 py-1 text-xs font-semibold text-[#3C3570]"
                  >
                    {subj}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A7492]">
              {isSi
                ? 'වසරින් වසර අධ්‍යයන සැලැස්ම'
                : isTa
                ? 'ஆண்டு வாரியான கற்றல் திட்டம்'
                : 'Year-by-Year Study Roadmap'}
            </div>
            <div className="mt-2.5 space-y-2.5">
              {curriculum.yearRoadmap.map((yr) => (
                <div
                  key={yr.year}
                  className="flex items-start gap-2.5 rounded-xl border border-[#EFEBF9] bg-white/85 p-3 text-xs leading-relaxed"
                >
                  <span className="mt-0.5 shrink-0 rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    {yr.year}
                  </span>
                  <span className="text-[#3C3656]">{yr.focus}</span>
                </div>
              ))}
            </div>
          </div>

          {curriculum.studyMix.length > 0 && (
            <div className="mt-5 border-t border-[#EFEBF9] pt-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#584ED4]">
                {isSi
                  ? 'දෛනික අධ්‍යයන රටාව'
                  : isTa
                  ? 'கற்றல் முறை'
                  : 'Study Mix'}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {curriculum.studyMix.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#E6F6F9] px-3 py-1 text-[11px] font-bold text-[#116470]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Career Roles & Detailed Reality Check */}
        <div className="glass-panel flex h-full flex-col rounded-2xl p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1A172B] sm:text-lg">
            <Briefcase className="h-4.5 w-4.5 text-[#584ED4]" />
            {isSi
              ? 'රැකියා අවස්ථා සහ යථාර්ථය (Reality Check)'
              : isTa
              ? 'தொழில் வாய்ப்புகள் & உண்மை நிலை (Reality Check)'
              : 'Career Roles & Reality Check'}
          </h2>

          {/* Core Job Roles */}
          <div className="mt-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A7492]">
              {isSi
                ? 'ප්‍රධාන රැකියා තනතුරු'
                : isTa
                ? 'முக்கிய தொழில் பதவிகள்'
                : 'Core Career Roles'}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {brief.jobRoles.map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F1FC] px-2.5 py-1 text-xs font-semibold text-[#2D2842]"
                >
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-[#179B63]" />
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Candid Market Reality Highlight */}
          <div className="mt-5 border-l-4 border-[#E69A28] bg-[#FFFBF2] px-4 py-3 text-xs leading-relaxed text-[#6E4009]">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9A5508]">
              <AlertTriangle className="h-3.5 w-3.5" />
              {isSi
                ? 'වෙළඳපොළ යථාර්ථය'
                : isTa
                ? 'தொழில் சந்தை உண்மை நிலை'
                : 'Candid Market Reality'}
            </div>
            <p className="mt-1 font-medium">{brief.realityCheck}</p>
          </div>

          {/* Structured 3-Point Editorial Breakdown */}
          <div className="mt-4 divide-y divide-[#EFEBF9] border-t border-[#EFEBF9]">
            <div className="flex items-start gap-3 py-3 text-xs leading-relaxed">
              <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-[#584ED4]" />
              <div>
                <div className="font-bold text-[#1A172B]">
                  {isSi
                    ? 'තරඟකාරිත්වය සහ බඳවාගැනීමේ ප්‍රමාණය'
                    : isTa
                    ? 'போட்டி & சேர்க்கை அளவு'
                    : 'Competition & Intake Scale'}
                </div>
                <p className="mt-0.5 text-[#534D6B]">
                  {isSi
                    ? `${deg.proposedIntake ? `යෝජිත ජාතික ආසන සංඛ්‍යාව ${deg.proposedIntake.toLocaleString()}ක් වන අතර ` : ''}රාජ්‍ය විශ්වවිද්‍යාල ${deg.offerings.length}ක පිරිනැමේ. රැකියා ඉල්ලුම: ${demandLabel}.`
                    : isTa
                    ? `${deg.proposedIntake ? `தேசிய சேர்க்கை ${deg.proposedIntake.toLocaleString()} ஆசனங்கள் · ` : ''}${deg.offerings.length} அரச பல்கலைக்கழகங்கள். தேவை: ${demandLabel}.`
                    : `${deg.proposedIntake ? `Proposed national intake is ${deg.proposedIntake.toLocaleString()} seats across ` : 'Offered across '}${deg.offerings.length} state ${deg.offerings.length === 1 ? 'university' : 'universities'}. Graduate demand is rated ${demandLabel}.`}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3 text-xs leading-relaxed">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#179B63]" />
              <div>
                <div className="font-bold text-[#1A172B]">
                  {isSi
                    ? 'ඉහළ රැකියා සඳහා අවශ්‍ය වාසි'
                    : isTa
                    ? 'சிறந்த வேலைகளுக்குத் தேவையானவை'
                    : 'What Unlocks Top Jobs'}
                </div>
                <p className="mt-0.5 text-[#534D6B]">
                  {isSi
                    ? `පිළිගැනීම: ${brief.accreditation}. පුහුණුව (Internship): ${internshipLabel}. ප්‍රධාන ක්ෂේත්‍ර: ${sectorsText}.`
                    : isTa
                    ? `அங்கீகாரம்: ${brief.accreditation}. பயிற்சி: ${internshipLabel}. துறைகள்: ${sectorsText}.`
                    : `Standing: ${brief.accreditation}. Internship / training: ${internshipLabel}. Primary sectors: ${sectorsText}.`}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3 text-xs leading-relaxed">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A96]" />
              <div>
                <div className="font-bold text-[#1A172B]">
                  {isSi
                    ? 'අධ්‍යයන හා සුදුසුකම් සැලකිය යුතු කරුණු'
                    : isTa
                    ? 'கற்றல் & தகுதி குறிப்புகள்'
                    : 'Study & Eligibility Catch'}
                </div>
                <p className="mt-0.5 text-[#534D6B]">
                  {isSi
                    ? `වසර ${deg.durationYears}ක උපාධිය · මාධ්‍යය: ${allMediums}.${minGradeSummary ? ` ${minGradeSummary}.` : ''}${olText ? ` O/L: ${olText}.` : ''} ${anyAptitude ? 'වෙනම අභියෝග්‍යතා පරීක්ෂණයක් (Aptitude Test) අනිවාර්යයි.' : 'වෙනම අභියෝග්‍යතා පරීක්ෂණයක් අවශ්‍ය නොවේ.'}`
                    : isTa
                    ? `${deg.durationYears} ஆண்டு பட்டம் · மொழி: ${allMediums}.${minGradeSummary ? ` ${minGradeSummary}.` : ''}${olText ? ` O/L: ${olText}.` : ''} ${anyAptitude ? 'தனி உளச்சார்புப் பரீட்சை (Aptitude Test) கட்டாயம்.' : 'தனி உளச்சார்புப் பரீட்சை தேவையில்லை.'}`
                    : `${deg.durationYears}-year ${deg.brief.entryType.toLowerCase()} programme taught in ${allMediums}.${minGradeSummary ? ` ${minGradeSummary}.` : ''}${olText ? ` O/L prerequisites: ${olText}.` : ''}${anyAptitude ? ' Separate University Aptitude Test application is mandatory before the university deadline.' : ' No separate university Aptitude Test required.'}`}
                </p>
              </div>
            </div>
          </div>

          {/* Best Fit If You... + Think Twice If... */}
          {curriculum.bestFitFor.length > 0 && (
            <div className="mt-auto border-t border-[#EFEBF9] pt-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#176B46]">
                {isSi
                  ? 'ඔබට වඩාත් ගැළපෙන්නේ...'
                  : isTa
                  ? 'உங்களுக்கு மிகவும் பொருந்தும்...'
                  : 'Best Fit If You...'}
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#2D2842]">
                {curriculum.bestFitFor.slice(0, 3).map((fit) => (
                  <li key={fit} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#179B63]" />
                    <span>{fit}</span>
                  </li>
                ))}
              </ul>
              {curriculum.thinkTwiceIf.length > 0 && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-[#7E4A0B]">
                  <strong className="text-[#9A5508]">
                    {isSi
                      ? 'දෙවරක් සිතා බලන්න:'
                      : isTa
                      ? 'இருமுறை சிந்திக்கவும்:'
                      : 'Think Twice If:'}
                  </strong>{' '}
                  {curriculum.thinkTwiceIf[0]}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. Universities Offering [DEGREE] — Balanced Zero-Blank Grid (Above Map) */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#1A172B] sm:text-lg">
            {isSi
              ? `${degreeTitle} පිරිනමන විශ්වවිද්‍යාල (${deg.offerings.length})`
              : isTa
              ? `${degreeTitle} வழங்கும் பல்கலைக்கழகங்கள் (${deg.offerings.length})`
              : `Universities Offering ${deg.name} (${deg.offerings.length})`}
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-12 items-stretch gap-4">
          {deg.offerings.map((o, idx) => (
            <div
              key={o.uniCode}
              className={getBalancedCardSpan(idx, deg.offerings.length)}
            >
              <Link
                href={`/universities/${o.universitySlug}`}
                className="glass-card flex h-full items-center justify-between gap-3 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {o.uniCode}
                    </span>
                    <span className="truncate text-sm font-bold text-[#1A172B]">
                      {trUniversity(o.university, lang)}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#6E6886]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#6258DC]" />
                      {trCity(o.city)}
                    </span>
                    <span>· {trMediums(o.mediums, lang)}</span>
                    {o.requiresAptitudeTest && (
                      <span className="rounded-full bg-[#F3E8FF] px-2 py-0.5 text-[10px] font-bold text-[#6B21A8]">
                        {isSi ? 'අභියෝග්‍යතා' : isTa ? 'உளச்சார்பு' : 'Aptitude Test'}
                      </span>
                    )}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#584ED4]" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Interactive 25-District Sri Lanka Map + Selected District Cutoffs */}
      <SriLankaDistrictMap
        degreeName={degreeTitle}
        offerings={deg.offerings.map((o) => ({
          uniCode: o.uniCode,
          university: o.university,
          historyByDistrict: o.historyByDistrict,
        }))}
      />

      {/* 6. 4-Year Cutoff Trend Sparklines & Full 25-District Z-Score Table */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6">
        <h2 className="text-base font-extrabold text-[#1A172B] sm:text-lg">
          {isSi
            ? `වසර 4ක Z-Score ප්‍රවණතා සහ 2025 දිස්ත්‍රික් කඩඉම් වගුව (${degreeTitle})`
            : isTa
            ? `4 ஆண்டு Z-Score போக்கு & 2025 மாவட்ட வெட்டுப்புள்ளி அட்டவணை (${degreeTitle})`
            : `4-Year Cutoff Trends & 2025 District Z-Score Table (${deg.name})`}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#6E6886]">
          {isSi ? (
            <>
              දිස්ත්‍රික් 25 පුරා නිල UGC කඩඉම් ලකුණු. සම්පූර්ණ විශ්වවිද්‍යාල නාමය බැලීමට කෙටි නාමය (
              <span className="font-mono font-bold text-[#1A172B]">UOC</span>,{' '}
              <span className="font-mono font-bold text-[#1A172B]">UOP</span>,{' '}
              <span className="font-mono font-bold text-[#1A172B]">USJ</span>) මත hover කරන්න.
            </>
          ) : isTa ? (
            <>
              25 மாவட்டங்களின் அதிகாரப்பூர்வ UGC வெட்டுப்புள்ளிகள். முழுப் பெயரைப் பார்க்க (
              <span className="font-mono font-bold text-[#1A172B]">UOC</span>,{' '}
              <span className="font-mono font-bold text-[#1A172B]">UOP</span>,{' '}
              <span className="font-mono font-bold text-[#1A172B]">USJ</span>) மீது சுட்டியை வைக்கவும்.
            </>
          ) : (
            <>
              Official UGC cutoffs across all 25 Sri Lankan districts. Hover any university short
              code (<span className="font-mono font-bold text-[#1A172B]">UOC</span>,{' '}
              <span className="font-mono font-bold text-[#1A172B]">UOP</span>,{' '}
              <span className="font-mono font-bold text-[#1A172B]">USJ</span>) to see the full
              campus name.
            </>
          )}
        </p>

        {/* 4-Year Z-Score Trend Sparklines (Filtered First -> Exact Balanced Grid) */}
        {(() => {
          const renderedSparklines = deg.offerings
            .filter((o) => {
              const validCount = (['2022', '2023', '2024', '2025'] as const).filter(
                (yr) => typeof o.colomboHistory?.[yr] === 'number' && Number.isFinite(o.colomboHistory[yr])
              ).length;
              return validCount >= 2;
            })
            .slice(0, 3);

          if (renderedSparklines.length === 0) return null;

          return (
            <div className={`mt-4 grid items-stretch gap-3 ${getBalancedGridCols(renderedSparklines.length, 3)}`}>
              {renderedSparklines.map((o) => {
                const shortName = getUniShortName(o.university);
                return (
                  <ZScoreSparkline
                    key={o.uniCode}
                    history={o.colomboHistory}
                    label={`${shortName} (${o.uniCode}) · ${trDistrict('COLOMBO', lang)}`}
                  />
                );
              })}
            </div>
          );
        })()}

        {/* Mobile horizontal scroll hint */}
        {deg.offerings.length > 3 && (
          <div className="mt-4 text-[11px] font-semibold text-[#584ED4] sm:hidden">
            {isSi
              ? '← සියලු විශ්වවිද්‍යාල බැලීමට වගුව දෙපසට අදින්න →'
              : isTa
              ? '← அனைத்து பல்கலைக்கழகங்களையும் பார்க்க பக்கவாட்டில் நகர்த்தவும் →'
              : '← Swipe table sideways to view all universities →'}
          </div>
        )}

        <div className="-mx-4 mt-4 max-h-[72vh] overflow-auto rounded-xl border border-[#EAE4F8] bg-white sm:mx-0">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-white">
                <th className="sticky left-0 top-0 z-30 border-b border-[#E5DDFD] bg-white p-2.5 font-bold text-[#1A172B] shadow-[2px_1px_4px_-1px_rgba(26,23,43,0.1)]">
                  {isSi ? 'දිස්ත්‍රික්කය' : isTa ? 'மாவட்டம்' : 'District'}
                </th>
                {deg.offerings.map((o) => {
                  const { shortName, fullName } = getUniShortNameFromUniCode(o.uniCode);
                  return (
                    <th
                      key={o.uniCode}
                      title={`${fullName} (${o.uniCode})`}
                      className="sticky top-0 z-20 whitespace-nowrap border-b border-[#E5DDFD] bg-white p-2.5 align-bottom shadow-[0_1px_3px_-1px_rgba(26,23,43,0.08)]"
                    >
                      <div className="font-extrabold text-[#1A172B]">{shortName}</div>
                      <div className="font-mono text-[10px] font-semibold text-[#6B6584]">
                        {o.uniCode}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEBF9]">
              {DISTRICTS.map((dist, idx) => {
                const isSelected = selectedRowKey === dist;
                const isEvenRow = idx % 2 === 1;
                return (
                  <tr
                    key={dist}
                    onClick={() =>
                      setSelectedRowKey((prev) => (prev === dist ? null : dist))
                    }
                    className={`group/row cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#584ED4]/[0.14] font-semibold text-[#1E193B]'
                        : 'even:bg-[#F8F7FF]/70 hover:bg-[#584ED4]/[0.09]'
                    }`}
                  >
                    <td
                      className={`sticky left-0 z-10 whitespace-nowrap border-l-2 p-2.5 transition-colors shadow-[2px_0_4px_-2px_rgba(26,23,43,0.06)] ${
                        isSelected
                          ? 'border-l-[#584ED4] bg-[#E3E0FD] font-bold text-[#1E193B]'
                          : `border-l-transparent ${
                              isEvenRow ? 'bg-[#F8F7FF]' : 'bg-white'
                            } font-semibold text-[#1A172B] group-hover/row:border-l-[#584ED4]/50 group-hover/row:bg-[#ECEAFE]`
                      }`}
                    >
                      {trDistrict(dist, lang)}
                    </td>
                    {deg.offerings.map((o) => {
                      const val = o.cutoffs2025[dist];
                      return (
                        <td
                          key={o.uniCode}
                          className={`whitespace-nowrap p-2.5 font-mono tabular-nums ${
                            isSelected ? 'font-bold text-[#1E193B]' : 'text-[#3C3656]'
                          }`}
                        >
                          {typeof val === 'number' ? val.toFixed(4) : val ?? '—'}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
