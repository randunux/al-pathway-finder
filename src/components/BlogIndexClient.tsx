'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Bookmark, Search } from 'lucide-react';
import {
  BlogCategory,
  BlogPost,
  getPostsByNewest,
  getTopReadPosts,
} from '@/data/blogPosts';
import { useLanguage } from '@/i18n/LanguageContext';
import { useBookmarks } from '@/hooks/useBookmarks';
import { getBalancedCardSpan } from '@/lib/balancedGrid';
import BookmarkButton from '@/components/BookmarkButton';
import Navbar from '@/components/Navbar';
import BlogTopBar from '@/components/BlogTopBar';
import Footer from '@/components/Footer';

const POSTS_PER_PAGE = 6;

const CATEGORIES: ('ALL' | BlogCategory)[] = [
  'ALL',
  'UGC Rules',
  'Z-Score & Quotas',
  'Re-Scrutiny',
  'Alternatives',
];

function getPageItems(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push('ellipsis');
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push('ellipsis');
  items.push(total);
  return items;
}

function CoverImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#ECEAFE] via-[#F4EEFF] to-[#E5F6F8] text-xs font-bold tracking-wide text-[#584ED4]/70 ${className}`}
      >
        A/L PATHWAY GUIDE
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition duration-300 group-hover:scale-[1.02] ${className}`}
    />
  );
}

export default function BlogIndexClient() {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  const [category, setCategory] = useState<'ALL' | 'SAVED' | BlogCategory>('ALL');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const archiveRef = useRef<HTMLElement>(null);
  const { posts: savedPostSlugs, hydrated: bookmarksHydrated } = useBookmarks();
  const savedPostSet = useMemo(() => new Set(savedPostSlugs), [savedPostSlugs]);
  const savedPostsCount = bookmarksHydrated ? savedPostSlugs.length : 0;

  const newestPosts = useMemo(() => getPostsByNewest(), []);
  const featuredPost: BlogPost | undefined = newestPosts[0];
  const sidePosts: BlogPost[] = useMemo(
    () => getTopReadPosts(featuredPost?.slug, 4),
    [featuredPost?.slug]
  );

  const filteredArchive = useMemo(() => {
    const q = query.trim().toLowerCase();
    return newestPosts.filter((post) => {
      if (category === 'SAVED' && !savedPostSet.has(post.slug)) return false;
      if (category !== 'ALL' && category !== 'SAVED' && post.category !== category) return false;
      if (!q) return true;
      const haystack = `${post.title.en} ${post.title.si} ${post.title.ta} ${post.excerpt.en} ${post.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [newestPosts, category, query, savedPostSet]);

  const totalPages = Math.max(1, Math.ceil(filteredArchive.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArchive = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE;
    return filteredArchive.slice(start, start + POSTS_PER_PAGE);
  }, [filteredArchive, safePage]);

  const pageItems = useMemo(
    () => getPageItems(safePage, totalPages),
    [safePage, totalPages]
  );

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    archiveRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const formatMeta = (post: BlogPost) => {
    const year = post.publishedAt.slice(0, 4);
    return `${post.category.toUpperCase()} · ${year} · ${post.readTimeMin} MIN READ`;
  };

  const getLeadSnippet = (post: BlogPost) => {
    const firstPara = post.sections[0]?.body[lang]?.split('\n\n')[0]?.trim();
    return firstPara || post.excerpt[lang];
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        {/* Top Bar with Language Switcher & Check Your Results */}
        <BlogTopBar
          backHref="/"
          backLabel={isSi ? 'මුල් පිටුවට' : isTa ? 'முகப்புக்கு' : 'Home'}
        />

        {/* Section 1: Featured Split (Mark Manson Editorial Stacking) */}
        {featuredPost && (
          <section className="mt-8">
            <h1 className="text-3xl font-black uppercase tracking-tight text-[#1A172B] sm:text-5xl">
              {isSi
                ? 'A/L සහ UGC මාර්ගෝපදේශ'
                : isTa
                ? 'A/L & UGC வழிகாட்டிகள்'
                : 'A/L & UGC GUIDES'}
            </h1>

            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Newest Featured Post */}
              <div className="lg:col-span-7">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
                  {isSi ? 'නවතම ලිපිය' : isTa ? 'புதிய கட்டுரை' : 'Latest Guide'}
                </p>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="group block"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#ECEAFE]">
                    <CoverImage
                      src={featuredPost.image}
                      alt={featuredPost.imageAlt?.[lang] ?? featuredPost.title[lang]}
                    />
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold leading-snug text-[#1A172B] transition group-hover:text-[#584ED4] sm:text-2xl">
                    {featuredPost.title[lang]}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#534D6B]">
                    {getLeadSnippet(featuredPost)}
                  </p>
                  <p className="mt-2.5 text-[11px] font-bold tracking-wider text-[#857FA0]">
                    {formatMeta(featuredPost)}
                  </p>
                </Link>
              </div>

              {/* Right: Top Reads (4 Stacked Thumbnail Rows) */}
              <div className="flex flex-col lg:col-span-5">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
                  {isSi ? 'වැඩියෙන්ම කියවූ ලිපි' : isTa ? 'அதிகம் படிக்கப்பட்டவை' : 'Top Reads'}
                </p>
                <div className="flex flex-1 flex-col justify-between divide-y divide-[#E6E0F5]/70">
                  {sidePosts.map((post, idx) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className={`group flex items-start gap-4 ${
                        idx === 0 ? 'pb-5' : idx === sidePosts.length - 1 ? 'pt-5' : 'py-5'
                      }`}
                    >
                      <div className="aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-xl bg-[#ECEAFE] sm:w-44">
                        <CoverImage
                          src={post.image}
                          alt={post.imageAlt?.[lang] ?? post.title[lang]}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-[#1A172B] transition group-hover:text-[#584ED4] sm:text-[15px]">
                          {post.title[lang]}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#534D6B]">
                          {getLeadSnippet(post)}
                        </p>
                        <p className="mt-2 text-[10px] font-bold tracking-wider text-[#857FA0]">
                          {formatMeta(post)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section 2: Archive Grid */}
        <section ref={archiveRef} className="mt-16 scroll-mt-6 border-t border-[#E6E0F5] pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1A172B] sm:text-3xl">
              {isSi
                ? `සියලු ලිපි (${filteredArchive.length})`
                : isTa
                ? `அனைத்து கட்டுரைகள் (${filteredArchive.length})`
                : `Archive (${filteredArchive.length})`}
            </h2>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#857FA0]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={
                  isSi ? 'ලිපි සොයන්න...' : isTa ? 'தேடு...' : 'Search articles...'
                }
                className="w-full rounded-full border border-[#E2DCF2] bg-white/80 py-2 pl-9 pr-4 text-xs text-[#1A172B] outline-none transition focus:border-[#584ED4] focus:bg-white"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setCurrentPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  category === cat
                    ? 'btn-primary-pill'
                    : 'border border-[#E2DCF2] bg-white/70 text-[#534D6B] hover:bg-white'
                }`}
              >
                {cat === 'ALL'
                  ? isSi
                    ? 'සියල්ල'
                    : isTa
                    ? 'அனைத்தும்'
                    : 'All'
                  : cat}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setCategory('SAVED');
                setCurrentPage(1);
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                category === 'SAVED'
                  ? 'btn-primary-pill'
                  : 'border border-[#E2DCF2] bg-white/70 text-[#534D6B] hover:bg-white'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${
                  category === 'SAVED' ? 'fill-white text-white' : 'text-[#584ED4]'
                }`}
              />
              <span>
                {isSi
                  ? `සුරකින ලද (${savedPostsCount})`
                  : isTa
                  ? `சேமித்தவை (${savedPostsCount})`
                  : `Saved (${savedPostsCount})`}
              </span>
            </button>
          </div>

          {/* 3-Column Image-First Grid (6 per page, Borderless, Baked Into Page) */}
          {paginatedArchive.length === 0 ? (
            <div className="glass-card mt-8 flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center">
              <Bookmark className="h-6 w-6 text-[#857FA0]" />
              <p className="mt-2.5 text-sm font-bold text-[#1A172B]">
                {category === 'SAVED'
                  ? isSi
                    ? 'තවම ලිපි කිසිවක් සුරකින ලදී නැත'
                    : isTa
                    ? 'இன்னும் எந்தக் கட்டுரையும் சேமிக்கப்படவில்லை'
                    : 'No saved articles yet'
                  : isSi
                  ? 'ගැලපෙන ලිපි හමු නොවීය'
                  : isTa
                  ? 'பொருந்தும் கட்டுரைகள் இல்லை'
                  : 'No articles match your search'}
              </p>
              {category === 'SAVED' && (
                <button
                  type="button"
                  onClick={() => setCategory('ALL')}
                  className="btn-primary-pill mt-4 cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold"
                >
                  {isSi ? 'සියලු ලිපි බලන්න' : isTa ? 'அனைத்தையும் பார்' : 'Browse All Articles'}
                </button>
              )}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-12 items-stretch gap-x-6 gap-y-10">
              {paginatedArchive.map((post, idx) => (
                <div
                  key={post.slug}
                  className={`relative ${getBalancedCardSpan(idx, paginatedArchive.length)}`}
                >
                  <div className="absolute right-2.5 top-2.5 z-10">
                    <BookmarkButton type="post" id={post.slug} compact />
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#ECEAFE]">
                      <CoverImage
                        src={post.image}
                        alt={post.imageAlt?.[lang] ?? post.title[lang]}
                      />
                    </div>
                    <h3 className="mt-3 text-base font-extrabold leading-snug text-[#1A172B] transition group-hover:text-[#584ED4]">
                      {post.title[lang]}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#534D6B]">
                      {getLeadSnippet(post)}
                    </p>
                    <p className="mt-2 text-[10px] font-bold tracking-wider text-[#857FA0]">
                      {formatMeta(post)}
                    </p>
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Numbered Pagination (1, 2, ..., Next) in Brand Colors */}
          {totalPages > 1 && (
            <nav
              aria-label="Archive pagination"
              className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
            >
              {safePage > 1 && (
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  aria-label="Previous page"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DDD6F5] bg-white/80 text-sm font-bold text-[#1A172B] shadow-2xs transition hover:border-[#584ED4] hover:bg-white hover:text-[#584ED4]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}

              {pageItems.map((item, idx) =>
                item === 'ellipsis' ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6E0F5] bg-white/55 text-sm font-bold text-[#6E6886]"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    aria-current={safePage === item ? 'page' : undefined}
                    className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-sm font-bold transition ${
                      safePage === item
                        ? 'btn-primary-pill shadow-sm'
                        : 'border border-[#DDD6F5] bg-white/80 text-[#1A172B] shadow-2xs hover:border-[#584ED4] hover:bg-white hover:text-[#584ED4]'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              {safePage < totalPages && (
                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  aria-label="Next page"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DDD6F5] bg-white/80 text-sm font-bold text-[#1A172B] shadow-2xs transition hover:border-[#584ED4] hover:bg-white hover:text-[#584ED4]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </nav>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
