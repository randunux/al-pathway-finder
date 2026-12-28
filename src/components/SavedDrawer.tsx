'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Building2,
  GraduationCap,
  Trash2,
  X,
} from 'lucide-react';
import ugcCoursesRaw from '@/data/ugcCourses.json';
import { BLOG_POSTS } from '@/data/blogPosts';
import { useBookmarks } from '@/hooks/useBookmarks';
import { useLanguage } from '@/i18n/LanguageContext';
import { trCategory, trCourseName, trUniversity } from '@/i18n/sinhala';

export const OPEN_SAVED_DRAWER_EVENT = 'open-saved-drawer';

type SavedTab = 'degrees' | 'universities' | 'posts';

function slugifyUni(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function SavedDrawer() {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<SavedTab>('degrees');

  const {
    degrees,
    universities,
    posts,
    totalSaved,
    toggleDegree,
    toggleUniversity,
    togglePost,
    clearAll,
  } = useBookmarks();

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener(OPEN_SAVED_DRAWER_EVENT, handleOpen);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener(OPEN_SAVED_DRAWER_EVENT, handleOpen);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  // Lookup maps for degrees & universities
  const { degreeByCode, uniBySlug } = useMemo(() => {
    const dMap = new Map<string, { code: string; name: string; category: string }>();
    const uMap = new Map<string, { slug: string; name: string; count: number }>();

    for (const c of ugcCoursesRaw as any[]) {
      const code = String(c.courseCode).padStart(3, '0');
      if (!dMap.has(code)) {
        dMap.set(code, { code, name: c.name.en, category: c.category });
      }
      const uName = String(c.university.en);
      const uSlug = slugifyUni(uName);
      const existing = uMap.get(uSlug);
      if (existing) {
        existing.count += 1;
      } else {
        uMap.set(uSlug, { slug: uSlug, name: uName, count: 1 });
      }
    }
    return { degreeByCode: dMap, uniBySlug: uMap };
  }, []);

  const savedDegreeItems = useMemo(
    () =>
      degrees
        .map((code) => degreeByCode.get(code))
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [degrees, degreeByCode]
  );

  const savedUniItems = useMemo(
    () =>
      universities
        .map((slug) => uniBySlug.get(slug))
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [universities, uniBySlug]
  );

  const savedPostItems = useMemo(
    () => BLOG_POSTS.filter((p) => posts.includes(p.slug)),
    [posts]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9997] flex justify-end bg-[#1A172B]/40 backdrop-blur-[2px] print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Shortlist"
      onClick={() => setOpen(false)}
    >
      <aside
        className="flex h-full w-full flex-col bg-white shadow-2xl sm:max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE4F8] px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECEAFE] text-[#584ED4]">
              <Bookmark className="h-4 w-4 fill-[#584ED4]" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-[#1A172B]">
                {isSi ? 'සුරකින ලද ලැයිස්තුව' : isTa ? 'சேமித்த பட்டியல்' : 'Saved Shortlist'}
              </h2>
              <p className="text-[11px] text-[#6E6886]">
                {isSi
                  ? `ඔබේ උපාංගයේ අයිතම ${totalSaved}ක් සුරැකී ඇත`
                  : isTa
                  ? `உங்கள் சாதனத்தில் ${totalSaved} சேமிக்கப்பட்டுள்ளன`
                  : `${totalSaved} ${totalSaved === 1 ? 'item' : 'items'} saved on this device`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close Saved drawer"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F4F1FC] text-[#534D6B] hover:bg-[#ECEAFE] hover:text-[#1A172B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Tabs */}
        <div className="grid grid-cols-3 gap-1 border-b border-[#EAE4F8] bg-[#FAF8FF] p-2">
          <button
            type="button"
            onClick={() => setTab('degrees')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition ${
              tab === 'degrees'
                ? 'bg-white text-[#584ED4] shadow-2xs'
                : 'text-[#6E6886] hover:text-[#1A172B]'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>
              {isSi
                ? `උපාධි (${savedDegreeItems.length})`
                : isTa
                ? `பட்டங்கள் (${savedDegreeItems.length})`
                : `Degrees (${savedDegreeItems.length})`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('universities')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition ${
              tab === 'universities'
                ? 'bg-white text-[#584ED4] shadow-2xs'
                : 'text-[#6E6886] hover:text-[#1A172B]'
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>
              {isSi
                ? `විශ්වවිද්‍යාල (${savedUniItems.length})`
                : isTa
                ? `பல்கலை. (${savedUniItems.length})`
                : `Unis (${savedUniItems.length})`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('posts')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition ${
              tab === 'posts'
                ? 'bg-white text-[#584ED4] shadow-2xs'
                : 'text-[#6E6886] hover:text-[#1A172B]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              {isSi
                ? `ලිපි (${savedPostItems.length})`
                : isTa
                ? `கட்டுரைகள் (${savedPostItems.length})`
                : `Articles (${savedPostItems.length})`}
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4">
          {tab === 'degrees' &&
            (savedDegreeItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#6E6886]">
                {isSi
                  ? 'තවම උපාධි කිසිවක් සුරකින ලදී නැත. ඕනෑම උපාධි කාඩ්පතක Bookmark අයිකනය ක්ලික් කර මෙහි සුරකින්න.'
                  : isTa
                  ? 'இன்னும் பட்டங்கள் எதுவும் சேமிக்கப்படவில்லை. எந்தப் பட்டத்திலும் Bookmark ஐகானை அழுத்திச் சேமிக்கவும்.'
                  : 'No saved degrees yet. Tap the bookmark icon on any degree card or page to save it here.'}
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedDegreeItems.map((d) => (
                  <div
                    key={d.code}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#EAE4F8] bg-[#FAF8FF] p-3"
                  >
                    <Link
                      href={`/degrees/${d.code}`}
                      onClick={() => setOpen(false)}
                      className="min-w-0 flex-1 group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#1A172B] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          {d.code}
                        </span>
                        <span className="truncate text-xs font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                          {trCourseName(d.name, lang)}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#6E6886]">
                        {trCategory(d.category, lang)}
                      </div>
                    </Link>
                    <div className="flex shrink-0 items-center gap-1">
                      <Link
                        href={`/degrees/${d.code}`}
                        onClick={() => setOpen(false)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#584ED4] hover:bg-[#ECEAFE]"
                        aria-label={`Open ${d.name}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleDegree(d.code)}
                        aria-label={`Remove ${d.name}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FFE6EC] text-[#C82850] hover:bg-[#FFD4DF]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}

          {tab === 'universities' &&
            (savedUniItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#6E6886]">
                {isSi
                  ? 'තවම විශ්වවිද්‍යාල කිසිවක් සුරකින ලදී නැත. ඕනෑම විශ්වවිද්‍යාලයක Bookmark අයිකනය ක්ලික් කර සුරකින්න.'
                  : isTa
                  ? 'இன்னும் பல்கலைக்கழகங்கள் எதுவும் சேமிக்கப்படவில்லை.'
                  : 'No saved universities yet. Tap the bookmark icon on any university card or header to save it here.'}
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedUniItems.map((u) => (
                  <div
                    key={u.slug}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#EAE4F8] bg-[#FAF8FF] p-3"
                  >
                    <Link
                      href={`/universities/${u.slug}`}
                      onClick={() => setOpen(false)}
                      className="min-w-0 flex-1 group"
                    >
                      <div className="truncate text-xs font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                        {trUniversity(u.name, lang)}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#6E6886]">
                        {isSi
                          ? `UGC උපාධි ${u.count}`
                          : isTa
                          ? `${u.count} UGC பட்டங்கள்`
                          : `${u.count} UGC Degrees`}
                      </div>
                    </Link>
                    <div className="flex shrink-0 items-center gap-1">
                      <Link
                        href={`/universities/${u.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#584ED4] hover:bg-[#ECEAFE]"
                        aria-label={`Open ${u.name}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleUniversity(u.slug)}
                        aria-label={`Remove ${u.name}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FFE6EC] text-[#C82850] hover:bg-[#FFD4DF]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}

          {tab === 'posts' &&
            (savedPostItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#6E6886]">
                {isSi
                  ? 'තවම ලිපි කිසිවක් සුරකින ලදී නැත. ඕනෑම මාර්ගෝපදේශ ලිපියක සුරකින්න බොත්තම ක්ලික් කරන්න.'
                  : isTa
                  ? 'இன்னும் கட்டுரைகள் எதுவும் சேமிக்கப்படவில்லை.'
                  : 'No saved articles yet. Tap the Save button on any A/L & UGC guide to keep it here.'}
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedPostItems.map((p) => (
                  <div
                    key={p.slug}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#EAE4F8] bg-[#FAF8FF] p-3"
                  >
                    <Link
                      href={`/blog/${p.slug}`}
                      onClick={() => setOpen(false)}
                      className="min-w-0 flex-1 group"
                    >
                      <div className="line-clamp-2 text-xs font-bold text-[#1A172B] group-hover:text-[#584ED4]">
                        {p.title[lang]}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#6E6886]">
                        {p.category} · {p.readTimeMin} min read
                      </div>
                    </Link>
                    <div className="flex shrink-0 items-center gap-1">
                      <Link
                        href={`/blog/${p.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#584ED4] hover:bg-[#ECEAFE]"
                        aria-label={`Read ${p.title.en}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => togglePost(p.slug)}
                        aria-label={`Remove ${p.title.en}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FFE6EC] text-[#C82850] hover:bg-[#FFD4DF]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
        </div>

        {/* Footer */}
        {totalSaved > 0 && (
          <div className="border-t border-[#EAE4F8] px-5 py-3">
            <button
              type="button"
              onClick={clearAll}
              className="w-full cursor-pointer rounded-full border border-[#F5C2CE] bg-[#FFF5F7] py-2 text-xs font-bold text-[#C82850] transition hover:bg-[#FFE6EC]"
            >
              {isSi
                ? `සුරකින ලද සියල්ල මකන්න (${totalSaved})`
                : isTa
                ? `அனைத்தையும் அழி (${totalSaved})`
                : `Clear All Saved (${totalSaved})`}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
