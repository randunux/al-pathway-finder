'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Search,
  MapPin,
  GraduationCap,
  Briefcase,
  Scale,
  Plus,
  Check,
  ArrowUpRight,
  ExternalLink,
  X,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import BookmarkButton from '@/components/BookmarkButton';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import { getUniversityLocation, CampusLocation } from '@/data/careerBriefs';
import { getUniversityMeta } from '@/data/universitiesMeta';
import { getDegreeVisual } from '@/data/degreeVisuals';
import { getBalancedCardSpan } from '@/lib/balancedGrid';
import { DegreeArtBackdrop } from '@/components/DegreeVisuals';
import {
  UniCampusBackdrop,
  UniLinksRow,
  UniLogoAvatar,
} from '@/components/UniversityVisuals';
import { MatchedUGCCourse } from '@/engine/matcher';
import { useLanguage } from '@/i18n/LanguageContext';
import { getLocalized } from '@/i18n/translations';
import {
  SI_CITIES,
  SI_PROVINCES,
  SI_UI,
  trCategory,
  trCourseName,
  trMediums,
  trUniversity,
} from '@/i18n/sinhala';
import { trUniversityHighlight } from '@/i18n/universityI18n';
import { TA_CITIES, TA_PROVINCES } from '@/i18n/tamil';

interface Props {
  focusedUniversity?: string | null;
  onClearFocus?: () => void;
  onSelectUniversity?: (universityName: string) => void;
  onOpenCareerBrief: (courseCode: string) => void;
  compareCodes: string[];
  onToggleCompare: (uniCode: string) => void;
  selectedUniCodes: string[];
  onToggleCourse: (course: MatchedUGCCourse) => void;
}

interface UniversityProfile {
  name: string;
  location: CampusLocation;
  highlight: string;
  courses: any[];
  categories: string[];
  totalSeats: number;
}

function getUniversityHighlight(universityName: string): string {
  const u = universityName.toUpperCase();
  if (u.includes('UCSC') || u.includes('SCHOOL OF COMPUTING')) {
    return 'Sri Lanka’s pioneer computing institute — flagship Computer Science & Information Systems degrees with top tech-industry placement.';
  }
  if (u.includes('MORATUWA')) {
    return 'Premier engineering, IT, architecture, quantity surveying, facilities management & design university with strong corporate ties.';
  }
  if (u.includes('PERADENIYA')) {
    return 'Sri Lanka’s largest residential campus — the only state university offering Dental Surgery and Veterinary Science alongside Medicine, Engineering & Arts.';
  }
  if (u.includes('COLOMBO') && !u.includes('SRIPALEE') && !u.includes('INDIGENOUS')) {
    return 'Historic metropolitan university in Colombo — renowned for Medicine, Law, Science, Management, and Arts.';
  }
  if (u.includes('JAYEWARDENEPURA')) {
    return 'Home to Sri Lanka’s largest Management & Commerce faculty, alongside strong Medical, Engineering, Technology & Applied Sciences faculties.';
  }
  if (u.includes('KELANIYA')) {
    return 'Well-rounded Western Province university known for Software Engineering, MIT, Medicine, Speech Therapy, Commerce & Humanities.';
  }
  if (u.includes('RUHUNA')) {
    return 'Leading Southern university spanning Matara and Galle (Karapitiya & Hapugala) — strong in Engineering, Medicine, Agriculture, Fisheries & Science.';
  }
  if (u.includes('JAFFNA')) {
    return 'Northern Province flagship university offering Medicine, Engineering (Kilinochchi), Computer Science, Law, Agriculture & Performing Arts.';
  }
  if (u.includes('SABARAGAMUWA')) {
    return 'Scenic Belihuloya campus — sole state university for Surveying Sciences, plus strong Software Engineering, Food Science, Tourism & Medicine.';
  }
  if (u.includes('WAYAMBA')) {
    return 'North Western university across Kuliyapitiya and Makandura — known for Food Science & Nutrition, Agriculture, Applied Sciences, Technology & Medicine.';
  }
  if (u.includes('RAJARATA')) {
    return 'Mihintale-based North Central university offering Medicine, Agriculture, Technology, Applied Sciences, and Tourism & Hospitality.';
  }
  if (u.includes('UVA WELLASSA')) {
    return 'Industry-focused Badulla university specializing in value-addition degrees — IIT, Export Agriculture, Animal Science, Entrepreneurship & Tourism.';
  }
  if (u.includes('EASTERN') && !u.includes('SOUTH') && !u.includes('TRINCOMALEE')) {
    return 'Eastern Province university in Batticaloa offering Healthcare, Agriculture, Science, Commerce, Arts & Technology.';
  }
  if (u.includes('SOUTH EASTERN')) {
    return 'Oluvil campus in Ampara offering Engineering, Applied Sciences, Management, Technology & Islamic/Arabic studies.';
  }
  if (u.includes('VAVUNIYA')) {
    return 'Focused Northern state university offering IT, Applied Sciences, Business Studies & Technology programs.';
  }
  if (u.includes('GAMPAHA') || u.includes('WICKRAMARACHCHI')) {
    return 'Dedicated university in Yakkala specializing in Indigenous Medicine (Ayurveda), Health Sciences, and Indigenous Technology.';
  }
  if (u.includes('INDIGENOUS MEDICINE')) {
    return 'Colombo-based national institute specializing in Ayurveda and Unani Medicine & Surgery.';
  }
  if (u.includes('VISUAL') && u.includes('PERFORMING')) {
    return 'Colombo’s dedicated state university for Music, Dance, Drama, and Visual Arts.';
  }
  if (u.includes('SRIPALEE')) {
    return 'Horana campus of the University of Colombo dedicated exclusively to Mass Media and Performing Arts.';
  }
  if (u.includes('TRINCOMALEE')) {
    return 'Coastal Eastern University campus known for Communication Studies, Computer Science, Languages & Siddha Medicine.';
  }
  if (u.includes('VIPULANANDA')) {
    return 'Batticaloa aesthetic institute under Eastern University specializing in Carnatic Music, Bharathanatyam, Drama & Visual Arts.';
  }
  return 'UGC-recognized Sri Lankan state higher education institution offering free undergraduate degree programs.';
}

function toMatchedCourseStub(raw: any): MatchedUGCCourse {
  return {
    uniCode: raw.uniCode,
    courseCode: raw.courseCode,
    name: raw.name,
    university: raw.university,
    category: raw.category,
    requiresAptitudeTest: Boolean(raw.requiresAptitudeTest),
    handbookPage: raw.handbookPage,
    status: raw.requiresAptitudeTest ? 'APTITUDE' : 'SAFE',
    latestCutoff: null,
    latestYear: null,
    history: {},
    zDiff: null,
    yearsCleared: 0,
    totalValidYears: 0,
    trend: null,
    specialIntakeEligible: false,
    durationYears: raw.durationYears || 4,
    proposedIntake: raw.proposedIntake ?? null,
    mediums: raw.mediums || ['English'],
    mediumMismatch: false,
    specializations: raw.specializations || [],
    olRequirements: raw.olRequirements ?? null,
    physicalRequirement: raw.physicalRequirement ?? null,
    minGradeSummary: raw.minGradeSummary ?? null,
  };
}

export default function UniversityDirectory({
  focusedUniversity,
  onClearFocus,
  onSelectUniversity,
  onOpenCareerBrief,
  compareCodes,
  onToggleCompare,
  selectedUniCodes,
  onToggleCourse,
}: Props) {
  const { lang, t } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const [query, setQuery] = useState('');
  const [activeProvince, setActiveProvince] = useState<string>('ALL');
  const [internalFocusUni, setInternalFocusUni] = useState<string | null>(null);
  const [profileQuery, setProfileQuery] = useState('');

  const effectiveFocusUni = internalFocusUni ?? focusedUniversity ?? null;

  // Build all university profiles automatically from ugcCourses.json
  const { universities, provinces } = useMemo(() => {
    const map = new Map<string, UniversityProfile>();
    const provSet = new Set<string>();

    for (const c of ugcCoursesRaw as any[]) {
      const uName = c.university.en;
      const loc = getUniversityLocation(uName);
      provSet.add(loc.province);

      if (!map.has(uName)) {
        map.set(uName, {
          name: uName,
          location: loc,
          highlight: getUniversityHighlight(uName),
          courses: [],
          categories: [],
          totalSeats: 0,
        });
      }

      const entry = map.get(uName)!;
      entry.courses.push(c);
      if (!entry.categories.includes(c.category)) {
        entry.categories.push(c.category);
      }
      if (typeof c.proposedIntake === 'number') {
        entry.totalSeats += c.proposedIntake;
      }
    }

    const list = Array.from(map.values()).sort((a, b) => b.courses.length - a.courses.length);
    return {
      universities: list,
      provinces: ['ALL', ...Array.from(provSet).sort()],
    };
  }, []);

  const focusedProfile = useMemo(() => {
    if (!effectiveFocusUni) return null;
    return (
      universities.find(
        (u) => u.name.toLowerCase() === effectiveFocusUni.toLowerCase()
      ) ?? null
    );
  }, [universities, effectiveFocusUni]);

  const filteredUniversities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return universities.filter((u) => {
      if (activeProvince !== 'ALL' && u.location.province !== activeProvince) return false;
      if (!q) return true;

      const haystack = [
        u.name,
        trUniversity(u.name, 'si'),
        u.location.city,
        u.location.province,
        u.highlight,
        ...u.courses.map((c) => `${c.uniCode} ${c.name.en} ${c.category}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [universities, activeProvince, query]);

  // Group courses inside the focused University Profile by category
  const groupedProfileCourses = useMemo(() => {
    if (!focusedProfile) return [];
    const q = profileQuery.trim().toLowerCase();
    const groups = new Map<string, any[]>();

    for (const c of focusedProfile.courses) {
      if (q) {
        const hay = `${c.uniCode} ${c.courseCode} ${c.name.en} ${trCourseName(c.name.en, 'si')} ${c.category}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      if (!groups.has(c.category)) groups.set(c.category, []);
      groups.get(c.category)!.push(c);
    }

    return Array.from(groups.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [focusedProfile, profileQuery]);

  const handleCloseProfile = () => {
    setInternalFocusUni(null);
    setProfileQuery('');
    if (onClearFocus) onClearFocus();
  };

  // =========================================================================
  // FOCUSED UNIVERSITY PROFILE VIEW (Baked-In, Box-Free Editorial Header)
  // =========================================================================
  if (focusedProfile) {
    const meta = getUniversityMeta(focusedProfile.name);
    return (
      <div className="space-y-6">
        <header className="relative border-b border-[#E6E0F5] pb-6 pt-2">
          <div className="flex items-center justify-between gap-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6886]">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-semibold text-[#3C3656] shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 text-[#6258DC]" />
                  <span>
                    {isSi
                      ? `${SI_CITIES[focusedProfile.location.city] || focusedProfile.location.city} · ${SI_PROVINCES[focusedProfile.location.province] || focusedProfile.location.province}`
                      : isTa
                      ? `${TA_CITIES[focusedProfile.location.city] || focusedProfile.location.city} · ${TA_PROVINCES[focusedProfile.location.province] || focusedProfile.location.province}`
                      : `${focusedProfile.location.city} · ${focusedProfile.location.province} Province`}
                  </span>
                </span>
                <span className="rounded-full bg-[#ECEAFE] px-2.5 py-0.5 font-bold text-[#534AC9]">
                  {isSi
                    ? `පාඨමාලා ${focusedProfile.courses.length}`
                    : `${focusedProfile.courses.length} UGC Courses`}
                </span>
                <BookmarkButton type="university" id={meta.slug} />
              </div>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl">
                {trUniversity(focusedProfile.name, lang)}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#46405E]">
                {trUniversityHighlight(focusedProfile.name, focusedProfile.highlight, lang)}
              </p>
            </div>

            <UniLogoAvatar meta={meta} lang={lang} size="hero" />
          </div>

          <UniLinksRow meta={meta} lang={lang} />
        </header>

        {/* Search courses within this university (directly below baked-in header) */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#857FA0]" />
          <input
            type="text"
            value={profileQuery}
            onChange={(e) => setProfileQuery(e.target.value)}
            placeholder={
              isSi
                ? 'මෙම විශ්වවිද්‍යාලයේ පාඨමාලා සොයන්න...'
                : `Filter courses offered at ${focusedProfile.name}...`
            }
            className="input-soft min-h-[44px] w-full rounded-2xl py-2 pl-11 pr-4"
          />
        </div>

        {/* Courses Grouped by Category */}
        {groupedProfileCourses.length === 0 ? (
          <div className="glass-panel rounded-[22px] p-8 text-center text-sm text-[#534D6B]">
            No courses match &ldquo;{profileQuery}&rdquo; at this university.
          </div>
        ) : (
          <div className="space-y-5">
            {groupedProfileCourses.map(([cat, courses]) => (
              <section key={cat} className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#584ED4]">
                    {trCategory(cat, lang)}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#7A7492]">
                    {courses.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {courses.map((c) => {
                    const isCompared = compareCodes.includes(c.uniCode);
                    const compareDisabled = !isCompared && compareCodes.length >= 3;
                    const isAdded = selectedUniCodes.includes(c.uniCode);

                    return (
                      <div
                        key={c.uniCode}
                        className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5"
                      >
                        <DegreeArtBackdrop
                          visual={getDegreeVisual(String(c.courseCode), c.category)}
                          lang={lang}
                          variant="card"
                        />

                        <div className="relative z-10">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-lg bg-[#1A172B] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                              {c.uniCode}
                            </span>
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-[#6E6886]">
                              <span className="rounded-full bg-[#F4F1FC]/95 px-2 py-0.5">
                                {isSi
                                  ? SI_UI.yearsUnit(c.durationYears || 4)
                                  : `${c.durationYears || 4} yrs`}
                              </span>
                              {c.proposedIntake && (
                                <span className="rounded-full bg-[#F4F1FC]/95 px-2 py-0.5">
                                  {c.proposedIntake} {isSi ? SI_UI.seats : 'seats'}
                                </span>
                              )}
                              {c.requiresAptitudeTest && (
                                <span className="rounded-full bg-[#F3E8FF]/95 px-2 py-0.5 text-[#6B21A8]">
                                  {isSi ? 'අභියෝග්‍යතා' : 'Aptitude'}
                                </span>
                              )}
                            </div>
                          </div>

                          <h4 className="mt-2 max-w-[78%] text-sm font-bold text-[#1A172B] sm:text-base">
                            <Link
                              href={`/degrees/${String(c.courseCode).padStart(3, '0')}`}
                              className="transition hover:text-[#584ED4] hover:underline"
                            >
                              {isSi || isTa ? trCourseName(c.name.en, lang) : getLocalized(c.name, lang)}
                            </Link>
                          </h4>

                          <div className="mt-1 text-[11px] text-[#6E6886]">
                            {isSi ? SI_UI.medium : 'Medium'}:{' '}
                            <strong className="text-[#3C3656]">
                              {trMediums(c.mediums || ['English'], lang)}
                            </strong>
                          </div>
                        </div>

                        {/* 3 Instant Cross-Link Actions */}
                        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 border-t border-[#EFEBF9] pt-3">
                          <Link
                            href={`/degrees/${String(c.courseCode).padStart(3, '0')}`}
                            className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-full bg-[#F4F1FC] px-3 py-1 text-[11px] font-bold text-[#534AC9] transition hover:bg-[#ECEAFE]"
                          >
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>{isSi ? 'උපාධි විස්තර' : 'Degree Brief'}</span>
                          </Link>

                          <button
                            type="button"
                            disabled={compareDisabled}
                            onClick={() => onToggleCompare(c.uniCode)}
                            className={`inline-flex min-h-[34px] items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition disabled:opacity-40 ${
                              isCompared
                                ? 'bg-[#6258DC] text-white'
                                : 'bg-white/90 text-[#534D6B] hover:bg-white'
                            }`}
                          >
                            <Scale className="h-3.5 w-3.5" />
                            <span>{isCompared ? (isSi ? SI_UI.comparingBtn : 'Comparing') : isSi ? SI_UI.compareBtn : 'Compare'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleCourse(toMatchedCourseStub(c))}
                            className={`inline-flex min-h-[34px] items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                              isAdded
                                ? 'bg-[#179B63] text-white'
                                : 'bg-[#ECEAFE] text-[#534AC9] hover:bg-[#DFDCFD]'
                            }`}
                          >
                            {isAdded ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" />
                            )}
                            <span>{isAdded ? t.addedToTable : t.addToTable}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ALL UNIVERSITIES DIRECTORY VIEW
  // =========================================================================
  return (
    <div className="space-y-6">
      <header className="border-b border-[#E6E0F5] pb-6 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#584ED4]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1A172B]">
                {isSi
                  ? 'ශ්‍රී ලංකා රාජ්‍ය විශ්වවිද්‍යාල'
                  : isTa
                  ? 'இலங்கை அரச பல்கலைக்கழகங்கள்'
                  : 'Sri Lankan State Universities'}
              </h2>
              <p className="text-xs text-[#6E6886]">
                {isSi
                  ? 'සෑම විශ්වවිද්‍යාලයකම පිරිනමන UGC උපාධි, පිහිටීම සහ විශේෂතා බලන්න'
                  : isTa
                  ? 'ஒவ்வொரு பல்கலைக்கழகமும் வழங்கும் UGC பட்டங்கள் மற்றும் விவரங்களைப் பார்க்கவும்'
                  : 'Browse every UGC state university & campus, see all offered degrees, and jump directly to career briefs'}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#584ED4] shadow-sm">
            {isSi
              ? `විශ්වවිද්‍යාල ${universities.length} · Uni-Code 255`
              : `${universities.length} Universities & Campuses`}
          </span>
        </div>

        {/* Search Input */}
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#857FA0]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isSi
                ? 'විශ්වවිද්‍යාලය, නගරය හෝ පාඨමාලාව (උදා: Moratuwa, Kandy, Medicine) සොයන්න...'
                : 'Search by university, city, province, or degree offered (e.g. Moratuwa, Kandy, Medicine)...'
            }
            className="input-soft min-h-[46px] w-full rounded-2xl py-2.5 pl-11 pr-4"
          />
        </div>

        {/* Province Filter Pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {provinces.map((prov) => {
            const isActive = activeProvince === prov;
            return (
              <button
                key={prov}
                type="button"
                onClick={() => setActiveProvince(prov)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  isActive
                    ? 'btn-primary-pill'
                    : 'bg-white/75 text-[#534D6B] hover:bg-white'
                }`}
              >
                {prov === 'ALL'
                  ? isSi
                    ? 'සියලුම පළාත්'
                    : isTa
                    ? 'அனைத்து மாகாணங்கள்'
                    : 'All Provinces'
                  : isSi
                  ? SI_PROVINCES[prov] || prov
                  : isTa
                  ? TA_PROVINCES[prov] || prov
                  : prov}
              </button>
            );
          })}
        </div>
      </header>

      {/* University Cards Grid */}
      {filteredUniversities.length === 0 ? (
        <div className="glass-panel rounded-[22px] p-8 text-center text-sm text-[#534D6B]">
          No universities match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredUniversities.map((u) => {
            const meta = getUniversityMeta(u.name);
            const handleSelectUni = () => {
              if (onSelectUniversity) {
                onSelectUniversity(u.name);
              } else {
                setInternalFocusUni(u.name);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            };
            return (
              <div
                key={u.name}
                role="button"
                tabIndex={0}
                onClick={handleSelectUni}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectUni();
                  }
                }}
                className="glass-card group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <UniCampusBackdrop meta={meta} lang={lang} variant="card" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F1FC]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#534AC9]">
                        <MapPin className="h-3 w-3" />
                        {isSi
                          ? SI_CITIES[u.location.city] || u.location.city
                          : isTa
                          ? TA_CITIES[u.location.city] || u.location.city
                          : u.location.city}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E1F7EC]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#176B46]">
                        <GraduationCap className="h-3 w-3" />
                        {isSi ? `පාඨමාලා ${u.courses.length}` : `${u.courses.length} Degrees`}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <BookmarkButton type="university" id={meta.slug} compact />
                      <UniLogoAvatar meta={meta} lang={lang} size="card" />
                    </div>
                  </div>

                  <h3 className="mt-2.5 pr-4 text-base font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                    {trUniversity(u.name, lang)}
                  </h3>
                  <p className="mt-1.5 max-w-[85%] text-xs leading-relaxed text-[#46405E]">
                    {trUniversityHighlight(u.name, u.highlight, lang)}
                  </p>

                  {/* Category preview pills */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {u.categories.slice(0, 4).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-lg bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-[#534D6B]"
                      >
                        {trCategory(cat, lang)}
                      </span>
                    ))}
                    {u.categories.length > 4 && (
                      <span className="rounded-lg bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-[#7A7492]">
                        +{u.categories.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#EFEBF9] pt-3 text-xs font-bold text-[#584ED4]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    {isSi
                      ? 'සියලුම උපාධි බලන්න'
                      : isTa
                      ? 'அனைத்து பட்டங்களையும் பார்க்க'
                      : 'Explore Offered Degrees'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
