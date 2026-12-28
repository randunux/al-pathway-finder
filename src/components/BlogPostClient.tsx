'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Share2 } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '@/data/blogPosts';
import { getAutoUsefulLinks } from '@/lib/autoUsefulLinks';
import { getBalancedGridCols } from '@/lib/balancedGrid';
import { useLanguage } from '@/i18n/LanguageContext';
import Navbar from '@/components/Navbar';
import BlogTopBar from '@/components/BlogTopBar';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import BookmarkButton from '@/components/BookmarkButton';
import SriLankaDistrictMap from '@/components/SriLankaDistrictMap';
import Footer from '@/components/Footer';

interface Props {
  post: BlogPost;
}

export default function BlogPostClient({ post }: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [imgFailed, setImgFailed] = useState(false);

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const usefulLinks = getAutoUsefulLinks(post);

  return (
    <div className="min-h-screen flex flex-col">
      <ReadingProgressBar />
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-20 pt-4 sm:px-8">
        {/* Top Bar with Save, WhatsApp, Language Switcher & Check Your Results */}
        <BlogTopBar
          backHref="/blog"
          backLabel={isSi ? 'සියලු ලිපි' : isTa ? 'அனைத்து கட்டுரைகள்' : 'All Articles'}
          rightSlot={
            <>
              <BookmarkButton
                type="post"
                id={post.slug}
                label={isSi ? 'සුරකින්න' : isTa ? 'சேமி' : 'Save'}
                savedLabel={isSi ? 'සුරැකුණා' : isTa ? 'சேமிக்கப்பட்டது' : 'Saved'}
              />
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${post.title[lang]} https://zcore.randunu.com/blog/${post.slug}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1FAF5B] px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#19964D]"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </>
          }
        />

        {/* Wide Editorial Header (No Box, Baked Into Site) */}
        <article className="mt-10">
          <header className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
              {post.category} · {post.publishedAt} · {post.readTimeMin} MIN READ
            </p>

            <h1 className="mt-3 text-3xl font-black leading-[1.18] tracking-tight text-[#1A172B] sm:text-4xl lg:text-[42px]">
              {post.title[lang]}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#534D6B] sm:text-lg">
              {post.excerpt[lang]}
            </p>
          </header>

          {/* Wide 16:9 Hero Cover Image */}
          <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#ECEAFE] via-[#F4EEFF] to-[#E5F6F8]">
            {!imgFailed && post.image ? (
              <img
                src={post.image}
                alt={post.imageAlt?.[lang] ?? post.title[lang]}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-bold tracking-widest text-[#584ED4]/60">
                A/L PATHWAY FINDER GUIDE
              </div>
            )}
          </div>

          {/* Spacious, Uncluttered Reading Column */}
          <div className="mt-12 max-w-3xl space-y-12">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl font-extrabold tracking-tight text-[#1A172B] sm:text-2xl">
                  {section.heading[lang]}
                </h2>

                {section.body[lang].split('\n\n').map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[16px] leading-[1.85] text-[#2D2842] sm:text-[17px]"
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && section.bullets[lang]?.length > 0 && (
                  <ul className="mt-5 space-y-3 border-l-2 border-[#584ED4]/35 pl-5">
                    {section.bullets[lang].map((item, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-[15px] leading-[1.75] text-[#3C3656] sm:text-[16px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Interactive 25-District Quota Map on the 40/55/5 Quota Article */}
            {post.slug === 'ugc-40-55-5-quota-explained' && (
              <div className="pt-2">
                <SriLankaDistrictMap />
              </div>
            )}

            {/* Clean Divider + FAQ */}
            {post.faq.length > 0 && (
              <section className="border-t border-[#E6E0F5] pt-10">
                <h2 className="text-xl font-extrabold tracking-tight text-[#1A172B] sm:text-2xl">
                  {isSi
                    ? 'නිතර අසන ප්‍රශ්න'
                    : isTa
                    ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்'
                    : 'Frequently Asked Questions'}
                </h2>

                <div className="mt-6 space-y-6">
                  {post.faq.map((item, idx) => (
                    <div key={idx}>
                      <h3 className="text-base font-bold text-[#1A172B] sm:text-[17px]">
                        {item.q[lang]}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.8] text-[#534D6B] sm:text-[16px]">
                        {item.a[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Simple Inline CTA */}
            <div className="flex flex-col items-start justify-between gap-4 border-y border-[#E6E0F5] py-7 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#584ED4]">
                  A/L Pathway Finder
                </p>
                <p className="mt-1 text-base font-bold text-[#1A172B]">
                  {isSi
                    ? 'ඔබේ Z-Score සහ A/L ප්‍රතිඵල නොමිලේ ගලපා බලන්න'
                    : isTa
                    ? 'உங்கள் Z-Score & A/L பெறுபேறுகளை இலவசமாகப் பொருத்திப் பார்க்கவும்'
                    : 'Check your exact A/L grades & Z-Score against 2022–2025 cutoffs'}
                </p>
              </div>
              <Link
                href={post.cta.href}
                className="btn-primary-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
              >
                <span>{post.cta.label[lang]}</span>
              </Link>
            </div>

            {/* Optional Useful Links */}
            {usefulLinks.length > 0 && (
              <div className="pt-2">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#857FA0]">
                  {isSi ? 'ප්‍රයෝජනවත් සබැඳි' : isTa ? 'பயனுள்ள இணைப்புகள்' : 'Useful Links'}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {usefulLinks.map((item, idx) =>
                    item.external ? (
                      <a
                        key={idx}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DCF2] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#2D2842] transition hover:border-[#584ED4] hover:text-[#584ED4]"
                      >
                        <span>{item.label[lang]}</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    ) : (
                      <Link
                        key={idx}
                        href={item.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DCF2] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#2D2842] transition hover:border-[#584ED4] hover:text-[#584ED4]"
                      >
                        <span>{item.label[lang]}</span>
                        <ArrowRight className="h-3 w-3 opacity-70" />
                      </Link>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Read Next (3-Column Image Row) */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#6E6886]">
                {isSi ? 'තවත් කියවන්න' : isTa ? 'மேலும் படிக்க' : 'Read Next'}
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#584ED4] hover:underline"
              >
                <span>{isSi ? 'සියල්ල බලන්න' : isTa ? 'அனைத்தும்' : 'View all'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className={`mt-5 grid gap-6 ${getBalancedGridCols(related.length, 3)}`}>
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group block">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#ECEAFE] via-[#F4EEFF] to-[#E5F6F8]">
                    {r.image && (
                      <img
                        src={r.image}
                        alt={r.imageAlt?.[lang] ?? r.title[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <h3 className="mt-2.5 text-sm font-extrabold leading-snug text-[#1A172B] transition group-hover:text-[#584ED4]">
                    {r.title[lang]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#534D6B]">
                    {r.sections[0]?.body[lang]?.split('\n\n')[0]?.trim() || r.excerpt[lang]}
                  </p>
                  <p className="mt-1.5 text-[10px] font-bold tracking-wider text-[#857FA0]">
                    {r.category.toUpperCase()} · {r.readTimeMin} MIN READ
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
