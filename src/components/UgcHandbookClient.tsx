'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Download, ExternalLink, FileText } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import Navbar from '@/components/Navbar';
import BlogTopBar from '@/components/BlogTopBar';
import UgcChecklistCard from '@/components/UgcChecklistCard';
import DynamicSeoFaq from '@/components/DynamicSeoFaq';
import Footer from '@/components/Footer';
import { getPageFaqs } from '@/lib/dynamicFaqs';

export default function UgcHandbookClient() {
  const { lang } = useLanguage();
  const isSi = lang === 'si';
  const isTa = lang === 'ta';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <BlogTopBar
          backHref="/"
          backLabel={isSi ? 'මුල් පිටුවට' : isTa ? 'முகப்புக்கு' : 'Home'}
        />

        <header className="mt-10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#584ED4]">
            {isSi
              ? 'නිල UGC මූලාශ්‍ර'
              : isTa
              ? 'அதிகாரப்பூர்வ UGC ஆதாரங்கள்'
              : 'OFFICIAL UGC RESOURCES'}
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#1A172B] sm:text-4xl">
            {isSi
              ? 'UGC විශ්වවිද්‍යාල ප්‍රවේශ අත්පොත (2025/2026) සහ Z-Score කඩඉම් ලකුණු'
              : isTa
              ? 'UGC பல்கலைக்கழக அனுமதி கையேடு (2025/2026) & Z-Score வெட்டுப்புள்ளிகள்'
              : 'UGC Admissions Handbook (2025/2026) & Z-Score Cutoffs'}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#534D6B]">
            {isSi
              ? 'ශ්‍රී ලංකා විශ්වවිද්‍යාල ප්‍රතිපාදන කොමිෂන් සභාවේ (UGC) නිල අත්පොත, දිස්ත්‍රික් Z-Score කඩඉම් ලකුණු සහ Uni-Code මාර්ගෝපදේශ එකම තැනින්.'
              : isTa
              ? 'இலங்கை பல்கலைக்கழக மானியங்கள் ஆணைக்குழுவின் (UGC) அதிகாரப்பூர்வ கையேடு, மாவட்ட Z-Score வெட்டுப்புள்ளிகள் மற்றும் Uni-Code வழிகாட்டிகள்.'
              : 'Access the official Sri Lanka University Grants Commission (UGC) Admissions Handbook, 2022–2025 district Z-Score cutoff tables, and instant eligibility checking.'}
          </p>
        </header>

        {/* Direct Official Download Links */}
        <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="https://www.ugc.ac.lk/index.php?option=com_content&view=article&id=2573&Itemid=177&lang=en"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex flex-col justify-between rounded-2xl p-5 transition hover:border-[#584ED4]"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#584ED4]">
                <BookOpen className="h-4 w-4" />
                <span>UGC.AC.LK</span>
              </div>
              <h2 className="mt-2.5 text-base font-extrabold text-[#1A172B] group-hover:text-[#584ED4]">
                {isSi
                  ? 'නිල UGC ප්‍රවේශ අත්පොත (2025/2026 PDF)'
                  : isTa
                  ? 'அதிகாரப்பூர்வ UGC கையேடு (2025/2026 PDF)'
                  : 'Official UGC Admissions Handbook (2025/2026)'}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#534D6B]">
                {isSi
                  ? 'සියලුම උපාධි පාඨමාලා, Uni-Codes, 40/55/5 කෝටා සහ 1.7 වගන්තියේ සම්පූර්ණ විස්තර.'
                  : isTa
                  ? 'அனைத்து பட்டப்படிப்புகள், Uni-Codes, 40/55/5 ஒதுக்கீடு மற்றும் பிரிவு 1.7 விதிகள்.'
                  : 'Complete official rules for all UGC degrees, Uni-Codes, subject prerequisites, and Section 1.7.'}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#584ED4]">
              <Download className="h-3.5 w-3.5" />
              <span>{isSi ? 'UGC වෙබ් අඩවියෙන් බාගන්න' : isTa ? 'UGC இணையதளத்தில் பெறுக' : 'Open on ugc.ac.lk'}</span>
              <ExternalLink className="h-3 w-3" />
            </span>
          </a>

          <a
            href="https://www.ugc.ac.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex flex-col justify-between rounded-2xl p-5 transition hover:border-[#584ED4]"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#584ED4]">
                <FileText className="h-4 w-4" />
                <span>Z-SCORE CUTOFFS</span>
              </div>
              <h2 className="mt-2.5 text-base font-extrabold text-[#1A172B] group-hover:text-[#584ED4]">
                {isSi
                  ? 'දිස්ත්‍රික් Z-Score කඩඉම් ලකුණු වගු (2022–2025)'
                  : isTa
                  ? 'மாவட்ட Z-Score வெட்டுப்புள்ளி அட்டவணைகள் (2022–2025)'
                  : 'Official District Z-Score Cutoffs (2022–2025)'}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#534D6B]">
                {isSi
                  ? 'PDF පිටු සිය ගණනක් පෙරළන්නේ නැතිව අපගේ මෙවලමෙන් ඔබේ දිස්ත්‍රික් කඩඉම් ක්ෂණිකව බලන්න.'
                  : isTa
                  ? 'நூற்றுக்கணக்கான PDF பக்கங்களைத் தேடாமல் எமது கருவியில் உங்கள் மாவட்ட வெட்டுப்புள்ளிகளை உடனே பாருங்கள்.'
                  : 'Skip scrolling through 100+ PDF pages—compare 4 years of official cutoffs interactively.'}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#584ED4]">
              <span>{isSi ? 'නිල UGC වෙබ් අඩවියට' : isTa ? 'UGC இணையதளத்திற்கு' : 'Visit ugc.ac.lk'}</span>
              <ExternalLink className="h-3 w-3" />
            </span>
          </a>
        </section>

        {/* Interactive UGC Application Readiness Checklist */}
        <div className="mt-10">
          <UgcChecklistCard />
        </div>

        {/* Quick Links into Your App */}
        <section className="mt-12 border-t border-[#E6E0F5] pt-8">
          <h2 className="text-lg font-extrabold text-[#1A172B]">
            {isSi
              ? 'අත්පොත කියවීමට වඩා ඉක්මනින් ඔබේ උපාධි සොයා ගන්න'
              : isTa
              ? 'கையேட்டை விட விரைவாக உங்கள் பட்டங்களைக் கண்டறியுங்கள்'
              : 'Explore Faster Than the PDF'}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/finder" className="btn-primary-pill inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold">
              <span>{isSi ? 'Z-Score ගලපා බලන්න' : isTa ? 'Z-Score பொருத்திப் பார்' : 'Run Z-Score Finder'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/degrees"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DCF2] bg-white/85 px-4 py-2.5 text-xs font-bold text-[#1A172B] transition hover:border-[#584ED4] hover:text-[#584ED4]"
            >
              <span>{isSi ? 'සියලුම UGC උපාධි' : isTa ? 'அனைத்து UGC பட்டங்கள்' : 'Browse All UGC Degrees'}</span>
            </Link>
            <Link
              href="/universities"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DCF2] bg-white/85 px-4 py-2.5 text-xs font-bold text-[#1A172B] transition hover:border-[#584ED4] hover:text-[#584ED4]"
            >
              <span>{isSi ? 'රජයේ විශ්වවිද්‍යාල' : isTa ? 'அரச பல்கலைக்கழகங்கள்' : 'All State Universities'}</span>
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DCF2] bg-white/85 px-4 py-2.5 text-xs font-bold text-[#1A172B] transition hover:border-[#584ED4] hover:text-[#584ED4]"
            >
              <span>{isSi ? 'UGC නීති බ්ලොග් ලිපි' : isTa ? 'UGC விதிகள் வலைப்பதிவு' : 'Read UGC Rule Guides'}</span>
            </Link>
          </div>
        </section>
      </main>

      <DynamicSeoFaq {...getPageFaqs('ugc-handbook')} />

      <Footer />
    </div>
  );
}
