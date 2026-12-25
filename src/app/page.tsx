'use client';

import React, { useRef, useState } from 'react';
import { Search, ClipboardList, BookOpen, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ResultInputForm from '@/components/ResultInputForm';
import CourseResults from '@/components/CourseResults';
import UniCodeBuilder from '@/components/UniCodeBuilder';
import ResourceHub from '@/components/ResourceHub';
import {
  findPathways,
  MatchedUGCCourse,
  MatchResults,
  StudentInput,
} from '@/engine/matcher';
import { useLanguage } from '@/i18n/LanguageContext';

type ActiveTab = 'finder' | 'builder' | 'resources';

const LOADING_STEPS = [
  'Verifying your 3 A/L subject prerequisites...',
  'Comparing 2022–2025 district Z-score cutoffs...',
  'Ranking State Universities & alternative pathways...',
];

export default function HomePage() {
  const { t } = useLanguage();
  const resultsRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('finder');
  const [results, setResults] = useState<MatchResults | null>(null);
  const [lastInput, setLastInput] = useState<StudentInput | null>(null);
  const [selectedCourses, setSelectedCourses] = useState<MatchedUGCCourse[]>([]);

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

    // Smooth staged loading progression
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

      // Smoothly bring results into view on mobile & desktop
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

  const navItems: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'finder',
      label: `${t.tabUgc} & ${t.tabSectionB}`,
      shortLabel: 'Finder',
      icon: <Search className="h-4 w-4" />,
    },
    {
      id: 'builder',
      label: t.tabBuilder,
      shortLabel: 'Uni-Codes',
      icon: <ClipboardList className="h-4 w-4" />,
      badge: selectedCourses.length,
    },
    {
      id: 'resources',
      label: t.tabResources,
      shortLabel: 'Guides',
      icon: <BookOpen className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen pb-28 md:pb-12">
      <Navbar />

      <main className="mx-auto max-w-6xl px-3.5 pt-5 sm:px-6 sm:pt-7">
        {/* Compact Hero */}
        <div className="mb-5 text-center sm:mb-6 sm:text-left print:hidden">
          <p className="text-sm font-medium text-[#5A5570] sm:text-base">
            {t.appSubtitle}
          </p>
        </div>

        {/* Desktop Pill Tabs */}
        <div className="mb-6 hidden md:flex print:hidden">
          <div className="glass-panel inline-flex items-center gap-1.5 rounded-full p-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
                    active
                      ? 'btn-primary-pill'
                      : 'text-[#5A5570] hover:bg-white/70 hover:text-[#1E1B2E]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        active
                          ? 'bg-white/25 text-white'
                          : 'bg-[#F7C6D0] text-[#7D243C]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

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
                />
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Uni-Code Preference Table Builder */}
        {activeTab === 'builder' && (
          <UniCodeBuilder
            selectedCourses={selectedCourses}
            studentInput={lastInput}
            results={results}
            onMove={handleMoveCourse}
            onRemove={handleRemoveCourse}
            onClear={() => setSelectedCourses([])}
            onGoToFinder={() => setActiveTab('finder')}
          />
        )}

        {/* Tab 3: Downloads & Guides */}
        {activeTab === 'resources' && <ResourceHub />}
      </main>

      {/* Mobile Fixed Frosted Bottom Navigation Dock */}
      <nav className="fixed inset-x-0 bottom-3 z-40 px-4 md:hidden print:hidden">
        <div className="glass-floating mx-auto grid max-w-md grid-cols-3 gap-1 rounded-full p-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold transition ${
                  active ? 'btn-primary-pill' : 'text-[#5A5570]'
                }`}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -right-3 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F2799B] px-1 text-[10px] font-bold text-white shadow">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
