'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  Building2,
  CornerDownLeft,
  GraduationCap,
  Search,
  X,
} from 'lucide-react';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import { BLOG_POSTS } from '@/data/blogPosts';
import { getUniversityLocation } from '@/data/careerBriefs';
import { useLanguage } from '@/i18n/LanguageContext';
import { trCategory, trCourseName, trUniversity } from '@/i18n/sinhala';

export const OPEN_COMMAND_SEARCH_EVENT = 'open-command-search';

type ResultKind = 'degree' | 'university' | 'blog';

interface SearchEntry {
  id: string;
  kind: ResultKind;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  searchText: string;
}

function slugifyUniversity(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getUniversityShortCodes(name: string): string {
  const u = name.toUpperCase();
  if (u.includes('COLOMBO SCHOOL OF COMPUTING') || u.includes('UCSC')) return 'UCSC';
  if (u.includes('COLOMBO')) return 'UOC';
  if (u.includes('PERADENIYA')) return 'UOP PDN';
  if (u.includes('SRI JAYEWARDENEPURA')) return 'USJ SJP JAPURA';
  if (u.includes('KELANIYA')) return 'UOK KLN';
  if (u.includes('MORATUWA')) return 'UOM MRT';
  if (u.includes('JAFFNA')) return 'UOJ JFN';
  if (u.includes('RUHUNA')) return 'UOR RUH';
  if (u.includes('OPEN UNIVERSITY')) return 'OUSL';
  if (u.includes('TRINCOMALEE')) return 'TRINCO EUSL';
  if (u.includes('EASTERN')) return 'EUSL ESN';
  if (u.includes('SOUTH EASTERN')) return 'SEUSL SEU';
  if (u.includes('RAJARATA')) return 'RUSL RJT';
  if (u.includes('SABARAGAMUWA')) return 'SUSL SAB';
  if (u.includes('WAYAMBA')) return 'WUSL WYB';
  if (u.includes('UVA WELLASSA')) return 'UWU';
  if (u.includes('VISUAL') && u.includes('PERFORMING')) return 'UVPA VPA';
  if (u.includes('GAMPAHA WICKRAMARACHCHI')) return 'GWUIM GWU';
  if (u.includes('VAVUNIYA')) return 'UOV VAU';
  if (u.includes('SRIPALEE')) return 'SRIPALEE UOC';
  if (u.includes('VIPULANANDA')) return 'SVIAS EUSL';
  return '';
}

export default function CommandSearchModal() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Build unified index once
  const allEntries = useMemo<SearchEntry[]>(() => {
    const degreeMap = new Map<
      string,
      { name: string; category: string; count: number }
    >();
    const uniMap = new Map<string, { name: string; count: number }>();

    for (const c of ugcCoursesRaw as any[]) {
      const code = String(c.courseCode);
      const existingDeg = degreeMap.get(code);
      if (existingDeg) {
        existingDeg.count += 1;
      } else {
        degreeMap.set(code, {
          name: c.name.en,
          category: c.category,
          count: 1,
        });
      }

      const uniName = String(c.university.en);
      const slug = slugifyUniversity(uniName);
      const existingUni = uniMap.get(slug);
      if (existingUni) {
        existingUni.count += 1;
      } else {
        uniMap.set(slug, { name: uniName, count: 1 });
      }
    }

    const degreeEntries: SearchEntry[] = Array.from(degreeMap.entries())
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([code, d]) => ({
        id: `deg-${code}`,
        kind: 'degree',
        title: trCourseName(d.name, lang),
        subtitle: `${trCategory(d.category, lang)} · ${
          lang === 'si'
            ? `විශ්වවිද්‍යාල ${d.count}`
            : lang === 'ta'
            ? `${d.count} பல்கலை.`
            : `${d.count} ${d.count === 1 ? 'University' : 'Universities'}`
        }`,
        badge: code,
        href: `/degrees/${code}`,
        searchText: `${code} ${d.name} ${trCourseName(d.name, 'si')} ${trCourseName(d.name, 'ta')} ${d.category}`.toLowerCase(),
      }));

    const uniEntries: SearchEntry[] = Array.from(uniMap.entries())
      .sort(([, a], [, b]) => b.count - a.count)
      .map(([slug, u]) => {
        const loc = getUniversityLocation(u.name);
        const shorts = getUniversityShortCodes(u.name);
        return {
          id: `uni-${slug}`,
          kind: 'university',
          title: trUniversity(u.name, lang),
          subtitle: `${loc.city} · ${
            lang === 'si'
              ? `උපාධි ${u.count}`
              : lang === 'ta'
              ? `${u.count} பட்டங்கள்`
              : `${u.count} Degrees`
          }`,
          badge: shorts.split(' ')[0] || 'UNI',
          href: `/universities/${slug}`,
          searchText: `${u.name} ${trUniversity(u.name, 'si')} ${trUniversity(u.name, 'ta')} ${shorts} ${loc.city} ${loc.province}`.toLowerCase(),
        };
      });

    const blogEntries: SearchEntry[] = BLOG_POSTS.map((p) => ({
      id: `blog-${p.slug}`,
      kind: 'blog',
      title: p.title[lang] || p.title.en,
      subtitle: `${p.category} · ${p.readTimeMin} ${
        lang === 'si' ? 'මිනිත්තු' : lang === 'ta' ? 'நிமிடம்' : 'min read'
      }`,
      badge: lang === 'si' ? 'ලිපිය' : lang === 'ta' ? 'வழிகாட்டி' : 'Guide',
      href: `/blog/${p.slug}`,
      searchText: `${p.title.en} ${p.title.si} ${p.title.ta} ${p.excerpt.en} ${p.category} ${p.keywords.join(' ')}`.toLowerCase(),
    }));

    return [...degreeEntries, ...uniEntries, ...blogEntries];
  }, [lang]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Quick curated suggestions across all 3 categories
      const topDegrees = allEntries.filter((e) => e.kind === 'degree').slice(0, 4);
      const topUnis = allEntries.filter((e) => e.kind === 'university').slice(0, 3);
      const topBlogs = allEntries.filter((e) => e.kind === 'blog').slice(0, 3);
      return [...topDegrees, ...topUnis, ...topBlogs];
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const scored: { entry: SearchEntry; score: number }[] = [];

    for (const entry of allEntries) {
      if (!tokens.every((t) => entry.searchText.includes(t))) continue;
      let score = 0;
      if (entry.badge.toLowerCase() === q) score += 100;
      if (entry.title.toLowerCase().startsWith(q)) score += 50;
      if (entry.title.toLowerCase().includes(q)) score += 20;
      scored.push({ entry, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 14).map((s) => s.entry);
  }, [allEntries, query]);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K / '/') + custom open event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape' && open) {
        e.preventDefault();
        setOpen(false);
        return;
      }

      if (e.key === '/' && !open && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const el = document.activeElement as HTMLElement | null;
        const tag = el?.tagName;
        const isEditable =
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          Boolean(el?.isContentEditable);
        if (!isEditable) {
          e.preventDefault();
          setOpen(true);
        }
      }
    };

    const handleCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener(OPEN_COMMAND_SEARCH_EVENT, handleCustomOpen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener(OPEN_COMMAND_SEARCH_EVENT, handleCustomOpen);
    };
  }, [open]);

  // Focus input & reset state when opened
  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setQuery('');
    }
  }, [open]);

  // Clamp activeIndex when results change
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const selectEntry = (entry: SearchEntry) => {
    setOpen(false);
    router.push(entry.href);
  };

  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
      return;
    }
    if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      selectEntry(results[activeIndex]);
    }
  };

  // Scroll active result into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-result-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-start justify-center bg-[#1A172B]/45 px-2 pt-[8vh] sm:px-4 sm:pt-[10vh] print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search degrees, universities, and guides"
      onClick={() => setOpen(false)}
      onKeyDown={handleModalKeyDown}
    >
      <div
        className="glass-floating flex max-h-[85dvh] w-full max-w-xl flex-col overflow-hidden rounded-[24px] sm:mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[#EAE4F8] px-4 py-3.5">
          <Search className="h-4.5 w-4.5 shrink-0 text-[#584ED4]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'si'
                ? 'උපාධි (001, Medicine), විශ්වවිද්‍යාල (UOM), හෝ ලිපි සොයන්න...'
                : lang === 'ta'
                ? 'பட்டங்கள் (001), பல்கலைக்கழகங்கள் (UOM) அல்லது வழிகாட்டிகள்...'
                : 'Search UGC degrees (001, Medicine), universities (UOM), or guides...'
            }
            className="w-full bg-transparent text-sm text-[#1A172B] placeholder-[#857FA0] outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F4F1FC] text-[#534D6B] hover:bg-[#ECEAFE] hover:text-[#1A172B]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results List */}
        <div ref={listRef} className="max-h-[58vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-xs text-[#6E6886]">
              {lang === 'si'
                ? `"${query}" සඳහා ගැලපෙන උපාධි, විශ්වවිද්‍යාල හෝ ලිපි හමු නොවීය.`
                : lang === 'ta'
                ? `"${query}"-க்கு பொருந்தும் பட்டங்கள், பல்கலைக்கழகங்கள் அல்லது கட்டுரைகள் இல்லை.`
                : `No matching degrees, universities, or guides for "${query}".`}
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((entry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    data-result-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectEntry(entry)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition ${
                      isActive ? 'bg-[#ECEAFE]/85' : 'hover:bg-[#F7F5FD]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          entry.kind === 'degree'
                            ? 'bg-[#ECEAFE] text-[#584ED4]'
                            : entry.kind === 'university'
                            ? 'bg-[#E1F7EC] text-[#176B46]'
                            : 'bg-[#FFF2DD] text-[#9A5B0C]'
                        }`}
                      >
                        {entry.kind === 'degree' && <GraduationCap className="h-4 w-4" />}
                        {entry.kind === 'university' && <Building2 className="h-4 w-4" />}
                        {entry.kind === 'blog' && <BookOpen className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#1A172B] sm:text-sm">
                          {entry.title}
                        </div>
                        <div className="truncate text-[11px] text-[#6E6886]">
                          {entry.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-md bg-[#1A172B] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        {entry.badge}
                      </span>
                      {isActive && (
                        <CornerDownLeft className="hidden h-3.5 w-3.5 text-[#584ED4] sm:block" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="flex items-center justify-between border-t border-[#EAE4F8] bg-[#FAF8FF] px-4 py-2 text-[10px] font-semibold text-[#7A7492]">
          <div className="flex items-center gap-3">
            <span>{lang === 'si' ? '↑↓ තෝරන්න' : lang === 'ta' ? '↑↓ நகர்த்த' : '↑↓ Navigate'}</span>
            <span>{lang === 'si' ? '↵ විවෘත කරන්න' : lang === 'ta' ? '↵ திறக்க' : '↵ Open'}</span>
            <span>{lang === 'si' ? 'Esc වසන්න' : lang === 'ta' ? 'Esc மூட' : 'Esc Close'}</span>
          </div>
          <span>Cmd+K / Ctrl+K / /</span>
        </div>
      </div>
    </div>
  );
}
