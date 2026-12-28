'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardList,
  Compass,
  ListChecks,
  Scale,
  Search,
  Sparkles,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import HowToBanner from '@/components/HowToBanner';
import Footer from '@/components/Footer';
import HomeSeoFaq from '@/components/HomeSeoFaq';
import ResultInputForm from '@/components/ResultInputForm';
import CourseResults from '@/components/CourseResults';
import DegreeGuide from '@/components/DegreeGuide';
import UniversityDirectory from '@/components/UniversityDirectory';
import DegreeComparator from '@/components/DegreeComparator';
import UniCodeBuilder from '@/components/UniCodeBuilder';
import ResourceHub from '@/components/ResourceHub';
import {
  findPathways,
  MatchedUGCCourse,
  MatchResults,
  StudentInput,
} from '@/engine/matcher';
import { useLanguage } from '@/i18n/LanguageContext';
import { SI_UI } from '@/i18n/sinhala';

type ActiveTab = 'finder' | 'degrees' | 'universities' | 'compare' | 'builder' | 'resources';

const VALID_TABS: ReadonlySet<string> = new Set([
  'finder',
  'degrees',
  'universities',
  'compare',
  'builder',
  'resources',
]);

interface NavSnapshot {
  tab: ActiveTab;
  focusedBriefId: string | null;
  focusedUniversity: string | null;
  scrollY: number;
  label: { en: string; si: string; ta: string };
}

const TAB_BACK_LABELS: Record<ActiveTab, { en: string; si: string; ta: string }> = {
  finder: { en: 'Finder Results', si: 'ප්‍රතිඵල පිටුවට', ta: 'தேடல் முடிவுகளுக்கு' },
  degrees: { en: 'Degree Guide', si: 'උපාධි මාර්ගෝපදේශයට', ta: 'பட்டப்படிப்பு வழிகாட்டிக்கு' },
  universities: { en: 'Universities', si: 'විශ්වවිද්‍යාල වෙත', ta: 'பல்கலைக்கழகங்களுக்கு' },
  compare: { en: 'Comparator', si: 'සැසඳුම් පිටුවට', ta: 'ஒப்பீட்டுப் பக்கத்திற்கு' },
  builder: { en: 'Uni-Code Table', si: 'Uni-Code ලැයිස්තුවට', ta: 'Uni-Code பட்டியலுக்கு' },
  resources: { en: 'Downloads & Guides', si: 'මාර්ගෝපදේශ වෙත', ta: 'வழிகாட்டிகளுக்கு' },
};

const LOADING_STEPS = [
  'Verifying your 3 A/L subject prerequisites...',
  'Comparing 2022–2025 district Z-score cutoffs...',
  'Ranking State Universities & alternative pathways...',
];

export default function FinderWorkspaceClient() {
  const { lang, t } = useLanguage();
  const isSi = lang === 'si';
  const resultsRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('finder');
  const [focusedBriefId, setFocusedBriefId] = useState<string | null>(null);
  const [focusedUniversity, setFocusedUniversity] = useState<string | null>(null);
  const [navHistory, setNavHistory] = useState<NavSnapshot[]>([]);
  const [compareCodes, setCompareCodes] = useState<string[]>([]);
  const [results, setResults] = useState<MatchResults | null>(null);
  const [lastInput, setLastInput] = useState<StudentInput | null>(null);
  const [selectedCourses, setSelectedCourses] = useState<MatchedUGCCourse[]>([]);

  // Sync active tab with URL (?tab=...) so refreshes & browser Back/Forward stay on the same tab
  const syncTabUrl = (tab: ActiveTab, push = true) => {
    if (typeof window === 'undefined') return;
    try {
      const nextUrl = tab === 'finder' ? '/finder' : `/finder?tab=${tab}`;
      const current = `${window.location.pathname}${window.location.search}`;
      if (current === nextUrl) return;
      if (push) {
        window.history.pushState({ tab }, '', nextUrl);
      } else {
        window.history.replaceState({ tab }, '', nextUrl);
      }
    } catch {
      // ignore history errors
    }
  };

  // Honor ?tab=... or #... on initial load & browser Back/Forward (static-export safe)
  useEffect(() => {
    const readTabFromUrl = (): ActiveTab => {
      try {
        const params = new URLSearchParams(window.location.search);
        const fromQuery = params.get('tab')?.toLowerCase() ?? '';
        const fromHash = window.location.hash.replace(/^#/, '').toLowerCase();
        const candidate = VALID_TABS.has(fromQuery)
          ? fromQuery
          : VALID_TABS.has(fromHash)
          ? fromHash
          : '';
        return (candidate as ActiveTab) || 'finder';
      } catch {
        return 'finder';
      }
    };

    const initial = readTabFromUrl();
    if (initial !== 'finder') {
      setActiveTab(initial);
    }

    const onPopState = () => {
      const nextTab = readTabFromUrl();
      setActiveTab(nextTab);
      if (nextTab !== 'degrees') setFocusedBriefId(null);
      if (nextTab !== 'universities') setFocusedUniversity(null);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isExploreTab = activeTab === 'degrees' || activeTab === 'universities';

  const getCurrentNavLabel = (): { en: string; si: string; ta: string } => {
    if (activeTab === 'degrees' && focusedBriefId) {
      return {
        en: `Course ${focusedBriefId}`,
        si: `පාඨමාලා ${focusedBriefId}`,
        ta: `பாடநெறி ${focusedBriefId}`,
      };
    }
    if (activeTab === 'universities' && focusedUniversity) {
      return {
        en: focusedUniversity,
        si: focusedUniversity,
        ta: focusedUniversity,
      };
    }
    return TAB_BACK_LABELS[activeTab];
  };

  const pushCurrentToHistory = () => {
    const snapshot: NavSnapshot = {
      tab: activeTab,
      focusedBriefId,
      focusedUniversity,
      scrollY: typeof window !== 'undefined' ? window.scrollY : 0,
      label: getCurrentNavLabel(),
    };
    setNavHistory((prev) => [...prev.slice(-9), snapshot]);
  };

  const canGoBack =
    navHistory.length > 0 ||
    Boolean(focusedBriefId) ||
    Boolean(focusedUniversity) ||
    activeTab !== 'finder';

  const handleSelectTopTab = (tab: ActiveTab) => {
    if (tab === activeTab && !focusedBriefId && !focusedUniversity) return;
    pushCurrentToHistory();
    if (tab !== 'degrees') setFocusedBriefId(null);
    if (tab !== 'universities') setFocusedUniversity(null);
    setActiveTab(tab);
    syncTabUrl(tab, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCareerBrief = (briefId: string) => {
    pushCurrentToHistory();
    setFocusedBriefId(briefId);
    setActiveTab('degrees');
    syncTabUrl('degrees', true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUniversity = (universityName: string) => {
    pushCurrentToHistory();
    setFocusedUniversity(universityName);
    setActiveTab('universities');
    syncTabUrl('universities', true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    if (navHistory.length > 0) {
      const previous = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, -1));
      setActiveTab(previous.tab);
      syncTabUrl(previous.tab, false);
      setFocusedBriefId(previous.focusedBriefId);
      setFocusedUniversity(previous.focusedUniversity);
      requestAnimationFrame(() => {
        window.scrollTo({ top: previous.scrollY, behavior: 'instant' as ScrollBehavior });
      });
      return;
    }

    if (focusedBriefId) {
      setFocusedBriefId(null);
      return;
    }
    if (focusedUniversity) {
      setFocusedUniversity(null);
      return;
    }
    if (activeTab !== 'finder') {
      setActiveTab('finder');
      syncTabUrl('finder', false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleCompare = (uniCode: string) => {
    setCompareCodes((prev) => {
      if (prev.includes(uniCode)) return prev.filter((c) => c !== uniCode);
      if (prev.length >= 3) return prev;
      return [...prev, uniCode];
    });
  };

  const handleAddCompare = (uniCode: string) => {
    setCompareCodes((prev) =>
      prev.includes(uniCode) || prev.length >= 3 ? prev : [...prev, uniCode]
    );
  };

  const handleRemoveCompare = (uniCode: string) => {
    setCompareCodes((prev) => prev.filter((c) => c !== uniCode));
  };

  // Animated Search Loading Bar States
  const [isSearching, setIsSearching] = useState(false);
  const [loadingPct, setLoadingPct] = useState(0);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);

  const handleSearch = (input: StudentInput) => {
    setLastInput(input);
    setActiveTab('finder');
    setIsSearching(true);
    setLoadingPct(18);
    setLoadingStepIdx(0);

    setTimeout(() => {
      setLoadingPct(58);
      setLoadingStepIdx(1);
    }, 240);

    setTimeout(() => {
      setLoadingPct(90);
      setLoadingStepIdx(2);
    }, 520);

    setTimeout(() => {
      const matched = findPathways(input);
      setLoadingPct(100);
      setResults(matched);
      setIsSearching(false);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }, 780);
  };

  const handleReset = () => {
    setResults(null);
    setLastInput(null);
    setIsSearching(false);
    setLoadingPct(0);
  };

  const handleToggleCourse = (course: MatchedUGCCourse) => {
    setSelectedCourses((prev) => {
      const exists = prev.some((c) => c.uniCode === course.uniCode);
      if (exists) return prev.filter((c) => c.uniCode !== course.uniCode);
      return [...prev, course];
    });
  };

  const handleMoveCourse = (index: number, direction: 'up' | 'down') => {
    setSelectedCourses((prev) => {
      const next = [...prev];
      const target = direction === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleRemoveCourse = (uniCode: string) => {
    setSelectedCourses((prev) => prev.filter((c) => c.uniCode !== uniCode));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <HowToBanner />

      <main className="mx-auto w-full max-w-[1600px] px-4 pb-4 pt-4 sm:px-6 lg:px-8">
        {/* Compact Hero (Single Authoritative H1 for /finder) */}
        <div className="mb-5 text-center sm:mb-6 sm:text-left print:hidden">
          <h1 className="text-sm font-semibold text-[#5A5570] sm:text-base">
            {t.appSubtitle}
          </h1>
        </div>

        {/* Desktop Equal-Width Tab Bar (auto-switches to Phone UI below 1280px) */}
        <div className="mb-5 hidden grid-cols-6 gap-1.5 rounded-full border border-white/80 bg-white/75 p-1.5 shadow-sm backdrop-blur-md xl:grid print:hidden">
          <button
            type="button"
            onClick={() => handleSelectTopTab('finder')}
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 'finder'
                ? 'btn-primary-pill'
                : 'text-[#534D6B] hover:bg-white/80'
            }`}
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {lang === 'si' ? 'විශ්වවිද්‍යාල සොයන්න' : lang === 'ta' ? 'தேடல்' : 'State Universities'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('degrees')}
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 'degrees'
                ? 'btn-primary-pill'
                : 'text-[#534D6B] hover:bg-white/80'
            }`}
          >
            <Briefcase className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {lang === 'si' ? SI_UI.tabDegrees : lang === 'ta' ? 'பட்டப்படிப்புகள்' : 'Degree Guide'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('universities')}
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 'universities'
                ? 'btn-primary-pill'
                : 'text-[#534D6B] hover:bg-white/80'
            }`}
          >
            <Building2 className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {lang === 'si' ? 'විශ්වවිද්‍යාල' : lang === 'ta' ? 'பல்கலைக்கழகங்கள்' : 'Universities'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('compare')}
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 'compare'
                ? 'btn-primary-pill'
                : 'text-[#534D6B] hover:bg-white/80'
            }`}
          >
            <Scale className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {lang === 'si' ? SI_UI.tabCompare : lang === 'ta' ? 'ஒப்பீடு' : 'Compare'}
            </span>
            {compareCodes.length > 0 && (
              <span className="shrink-0 rounded-full bg-white/25 px-1.5 py-0.5 text-[10px] font-bold">
                {compareCodes.length}/3
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('builder')}
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 'builder'
                ? 'btn-primary-pill'
                : 'text-[#534D6B] hover:bg-white/80'
            }`}
          >
            <ListChecks className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {lang === 'si' ? SI_UI.tabBuilder : lang === 'ta' ? 'Uni-Code பட்டியல்' : 'Uni-Code Table'}
            </span>
            {selectedCourses.length > 0 && (
              <span className="shrink-0 rounded-full bg-white/25 px-1.5 py-0.5 text-[10px] font-bold">
                {selectedCourses.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('resources')}
            className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 'resources'
                ? 'btn-primary-pill'
                : 'text-[#534D6B] hover:bg-white/80'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {lang === 'si' ? SI_UI.tabResources : lang === 'ta' ? 'வழிகாட்டிகள்' : 'Guides'}
            </span>
          </button>
        </div>

        {/* Mobile Explore Switcher (Option A: Degrees | Universities) */}
        {isExploreTab && (
          <div className="mb-4 flex rounded-full bg-white/80 p-1 shadow-sm xl:hidden print:hidden">
            <button
              type="button"
              onClick={() => {
                setFocusedBriefId(null);
                setActiveTab('degrees');
                syncTabUrl('degrees', true);
              }}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                activeTab === 'degrees' ? 'btn-primary-pill' : 'text-[#534D6B]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              {lang === 'si' ? 'උපාධි' : lang === 'ta' ? 'பட்டங்கள்' : 'Degrees'}
            </button>
            <button
              type="button"
              onClick={() => {
                setFocusedUniversity(null);
                setActiveTab('universities');
                syncTabUrl('universities', true);
              }}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                activeTab === 'universities' ? 'btn-primary-pill' : 'text-[#534D6B]'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              {lang === 'si' ? 'විශ්වවිද්‍යාල' : lang === 'ta' ? 'பல்கலைக்கழகங்கள்' : 'Universities'}
            </button>
          </div>
        )}

        {/* Universal Back Button */}
        {canGoBack && (
          <div className="mb-4 print:hidden">
            <button
              type="button"
              onClick={handleGoBack}
              className="btn-secondary-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A172B] shadow-sm transition hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4 text-[#584ED4]" />
              <span>{lang === 'si' ? 'ආපසු' : lang === 'ta' ? 'பின்செல்' : 'Back'}</span>
            </button>
          </div>
        )}

        {/* Tab 1: Input Form + Staged Loading Bar + Results */}
        {activeTab === 'finder' && (
          <div className="space-y-6 sm:space-y-8">
            <ResultInputForm
              onSubmit={handleSearch}
              onReset={handleReset}
              isSearching={isSearching}
            />

            {/* Animated Loading Bar + Skeleton */}
            <div ref={resultsRef} className="scroll-mt-24">
              {isSearching && (
                <div className="glass-panel rounded-[24px] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#1E1B2E]">
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 animate-pulse text-[#7B74E4]" />
                      {LOADING_STEPS[loadingStepIdx]}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#6B63DD]">
                      {loadingPct}%
                    </span>
                  </div>

                  {/* Pill Progress Track */}
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#ECE8FA]">
                    <div
                      className="relative h-full rounded-full transition-all duration-300 ease-out"
                      style={{
                        width: `${loadingPct}%`,
                        background: 'linear-gradient(90deg, #8B84F0 0%, #6B63DD 65%, #F2A7C3 100%)',
                      }}
                    >
                      <div className="loading-shimmer absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                    </div>
                  </div>

                  {/* Stepper Dots */}
                  <div className="mt-4 flex items-center justify-between text-[11px] font-medium text-[#7A7492]">
                    {['Subjects', 'Z-Scores', 'Pathways'].map((label, i) => (
                      <div key={label} className="flex items-center gap-1.5">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition ${
                            loadingStepIdx >= i
                              ? 'bg-[#7B74E4] text-white'
                              : 'bg-[#ECE8FA] text-[#8E89A3]'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span className={loadingStepIdx >= i ? 'text-[#1E1B2E]' : ''}>
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Soft Skeleton Cards */}
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-36 animate-pulse rounded-2xl bg-white/60 p-4"
                      >
                        <div className="flex justify-between">
                          <div className="h-5 w-14 rounded-full bg-[#E5E0F8]" />
                          <div className="h-5 w-20 rounded-full bg-[#E4F5E9]" />
                        </div>
                        <div className="mt-3 h-4 w-3/4 rounded-full bg-[#E5E0F8]" />
                        <div className="mt-2 h-3 w-1/2 rounded-full bg-[#EFEBF9]" />
                        <div className="mt-5 h-9 w-full rounded-xl bg-[#F4F1FC]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!isSearching && results && lastInput && (
                <CourseResults
                  studentInput={lastInput}
                  results={results}
                  selectedCourses={selectedCourses}
                  onToggleCourse={handleToggleCourse}
                  onOpenCareerBrief={handleOpenCareerBrief}
                  onOpenUniversity={handleOpenUniversity}
                  compareCodes={compareCodes}
                  onToggleCompare={handleToggleCompare}
                />
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Degree & Career Guide */}
        {activeTab === 'degrees' && (
          <DegreeGuide
            focusedBriefId={focusedBriefId}
            onClearFocus={() => setFocusedBriefId(null)}
            onSelectCourse={handleOpenCareerBrief}
            onOpenUniversity={handleOpenUniversity}
          />
        )}

        {/* Tab 3: Universities Directory */}
        {activeTab === 'universities' && (
          <UniversityDirectory
            focusedUniversity={focusedUniversity}
            onClearFocus={() => setFocusedUniversity(null)}
            onSelectUniversity={handleOpenUniversity}
            onOpenCareerBrief={handleOpenCareerBrief}
            compareCodes={compareCodes}
            onToggleCompare={handleToggleCompare}
            selectedUniCodes={selectedCourses.map((c) => c.uniCode)}
            onToggleCourse={handleToggleCourse}
          />
        )}

        {/* Tab 4: Degree vs. Degree Comparator */}
        {activeTab === 'compare' && (
          <DegreeComparator
            compareCodes={compareCodes}
            onAddCompare={handleAddCompare}
            onRemoveCompare={handleRemoveCompare}
            onClearCompare={() => setCompareCodes([])}
            studentInput={lastInput}
            selectedUniCodes={selectedCourses.map((c) => c.uniCode)}
            onToggleCourse={handleToggleCourse}
            onOpenCareerBrief={handleOpenCareerBrief}
            onOpenUniversity={handleOpenUniversity}
          />
        )}

        {/* Tab 5: Uni-Code Preference Table Builder */}
        {activeTab === 'builder' && (
          <UniCodeBuilder
            selectedCourses={selectedCourses}
            studentInput={lastInput}
            results={results}
            onMove={handleMoveCourse}
            onRemove={handleRemoveCourse}
            onClear={() => setSelectedCourses([])}
            onGoToFinder={() => {
              setActiveTab('finder');
              syncTabUrl('finder', true);
            }}
          />
        )}

        {/* Tab 6: Downloads & Guides */}
        {activeTab === 'resources' && <ResourceHub />}
      </main>

      <HomeSeoFaq
        context={
          activeTab === 'degrees' && focusedBriefId
            ? { kind: 'degree', courseCode: focusedBriefId }
            : activeTab === 'universities' && focusedUniversity
            ? { kind: 'university', university: focusedUniversity }
            : activeTab === 'finder'
            ? { kind: 'home' }
            : { kind: activeTab }
        }
        emitJsonLd={activeTab === 'finder'}
      />

      <Footer withMobileDockOffset />

      {/* Floating Compare Pill */}
      {compareCodes.length > 0 && activeTab !== 'compare' && (
        <div className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 xl:bottom-6 print:hidden">
          <button
            type="button"
            onClick={() => handleSelectTopTab('compare')}
            className="btn-primary-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-xl"
          >
            <Scale className="h-4 w-4" />
            <span>
              {isSi ? SI_UI.compareFloating(compareCodes.length) : `Compare (${compareCodes.length}/3)`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mobile Fixed Frosted Bottom Navigation Dock */}
      <nav className="safe-bottom fixed inset-x-0 bottom-3 z-40 px-4 xl:hidden print:hidden">
        <div className="glass-floating mx-auto grid max-w-md grid-cols-5 gap-1 rounded-full p-1.5">
          <button
            type="button"
            onClick={() => handleSelectTopTab('finder')}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold transition ${
              activeTab === 'finder' ? 'btn-primary-pill' : 'text-[#5A5570]'
            }`}
          >
            <Search className="h-4 w-4" />
            <span>{isSi ? SI_UI.tabFinderShort : 'Finder'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleSelectTopTab(activeTab === 'universities' ? 'universities' : 'degrees')
            }
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold transition ${
              isExploreTab ? 'btn-primary-pill' : 'text-[#5A5570]'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>{lang === 'si' ? 'ගවේෂණය' : lang === 'ta' ? 'ஆய்வு' : 'Explore'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('compare')}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold transition ${
              activeTab === 'compare' ? 'btn-primary-pill' : 'text-[#5A5570]'
            }`}
          >
            <div className="relative">
              <Scale className="h-4 w-4" />
              {compareCodes.length > 0 && (
                <span className="absolute -right-3 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F2799B] px-1 text-[10px] font-bold text-white shadow">
                  {compareCodes.length}
                </span>
              )}
            </div>
            <span>{isSi ? SI_UI.tabCompare : 'Compare'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('builder')}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold transition ${
              activeTab === 'builder' ? 'btn-primary-pill' : 'text-[#5A5570]'
            }`}
          >
            <div className="relative">
              <ClipboardList className="h-4 w-4" />
              {selectedCourses.length > 0 && (
                <span className="absolute -right-3 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F2799B] px-1 text-[10px] font-bold text-white shadow">
                  {selectedCourses.length}
                </span>
              )}
            </div>
            <span>{isSi ? SI_UI.tabBuilderShort : 'Uni-Codes'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectTopTab('resources')}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold transition ${
              activeTab === 'resources' ? 'btn-primary-pill' : 'text-[#5A5570]'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>{isSi ? SI_UI.tabResourcesShort : 'Guides'}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
