'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { FaqContext, getContextualFaqs } from '@/lib/contextualFaqs';

interface Props {
  context?: FaqContext;
  /** Emit FAQPage JSON-LD only on dedicated static URLs that do not already emit one */
  emitJsonLd?: boolean;
}

export default function HomeSeoFaq({
  context = { kind: 'home' },
  emitJsonLd = true,
}: Props) {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const contextKey =
    context.kind === 'degree'
      ? `degree:${context.courseCode}`
      : context.kind === 'university'
      ? `university:${context.university}`
      : context.kind;

  const faqSet = useMemo(() => getContextualFaqs(context), [contextKey]);

  // Reset first item open whenever user navigates to a new tab, degree, or university
  useEffect(() => {
    setOpenIdx(0);
  }, [contextKey]);

  const faqLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqSet.items.map((item) => ({
        '@type': 'Question',
        name: item.q.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a.en,
        },
      })),
    }),
    [faqSet]
  );

  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 pb-8 pt-6 sm:px-6 lg:px-8 print:hidden">
      {emitJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E6E0F5] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
            {isSi ? 'නිතර අසන ප්‍රශ්න' : isTa ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'FAQ'}
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#1A172B] sm:text-2xl">
            {faqSet.title[lang]}
          </h2>
        </div>

        <Link
          href="/blog"
          className="text-xs font-bold text-[#584ED4] hover:underline"
        >
          {isSi
            ? 'සියලු මාර්ගෝපදේශ කියවන්න →'
            : isTa
            ? 'அனைத்து வழிகாட்டிகளும் →'
            : 'Read all guides →'}
        </Link>
      </div>

      <div className="divide-y divide-[#E6E0F5]">
        {faqSet.items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={`${contextKey}-${idx}`} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-bold text-[#1A172B] sm:text-[15px]">
                  {item.q[lang]}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#6E6886] transition-transform ${
                    isOpen ? 'rotate-180 text-[#584ED4]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-2.5 pr-6 text-xs leading-relaxed text-[#534D6B] sm:text-sm">
                  {item.a[lang]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
