'use client';

import React from 'react';
import { FileText, ExternalLink, Download, Globe } from 'lucide-react';
import UgcChecklistCard from '@/components/UgcChecklistCard';
import { getBalancedCardSpan } from '@/lib/balancedGrid';

const DOWNLOADABLE_FILES = [
  {
    title: 'UGC University Admissions Handbook (2025/2026)',
    file: '/downloads/2025_handbook.pdf',
    desc: 'Official Uni-Codes, subject rules, O/L requirements & aptitude test guidelines.',
  },
  {
    title: 'UGC District Z-Score Cut-Off Marks (2025)',
    file: '/downloads/2025_zscore.pdf',
    desc: 'Official district-by-district Z-score cutoffs across all 25 districts.',
  },
  {
    title: 'UGC District Z-Score Cut-Off Marks (2024)',
    file: '/downloads/2024_zscore.pdf',
    desc: 'Previous year Z-score cutoffs for trend comparison.',
  },
];

const OFFICIAL_PORTALS = [
  { name: 'UGC Official Admissions Portal', url: 'https://www.ugc.ac.lk', tag: 'State Universities' },
  { name: 'Interest-Free Student Loan Scheme (IFSLS)', url: 'https://studentloans.mohe.gov.lk', tag: 'Govt Loan' },
  { name: 'KDU (Kotelawala Defence University)', url: 'https://www.kdu.ac.lk', tag: 'Cadet / Bond / Civilian' },
  { name: 'Ministry of Health (NTS Nursing & Paramedical)', url: 'https://www.health.gov.lk', tag: 'Free + Stipend' },
  { name: 'SLIATE (HNDIT, HNDA, HNDE)', url: 'https://www.sliate.ac.lk', tag: 'Free NVQ 6' },
  { name: 'UNIVOTEC & University Colleges', url: 'https://univotec.ac.lk', tag: 'Free B.Tech' },
  { name: 'DTET — Colleges of Technology & Technical Colleges', url: 'https://www.dtet.gov.lk', tag: 'Free NVQ 4–6' },
  { name: 'National Colleges of Education (NCoE)', url: 'https://ncoe.moe.gov.lk', tag: 'Teaching Diploma' },
  { name: 'ITUM — National Diploma in Technology (NDT)', url: 'https://itum.mrt.ac.lk', tag: 'Engineering Diploma' },
  { name: 'Ocean University of Sri Lanka', url: 'https://www.ocu.ac.lk', tag: 'Maritime & Fisheries' },
  { name: 'Sri Lanka Law College', url: 'https://www.sllc.ac.lk', tag: 'Attorney-at-Law' },
  { name: 'Open University of Sri Lanka (OUSL)', url: 'https://www.ou.ac.lk', tag: 'Open Degrees' },
];

export default function ResourceHub() {
  return (
    <div className="space-y-10">
      {/* 0. Interactive UGC Application Readiness Checklist */}
      <UgcChecklistCard />

      {/* 1. Direct PDF Downloads */}
      <section className="space-y-5">
        <header className="flex items-center gap-2.5 border-b border-[#E6E0F5] pb-4 pt-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#ECEAFE] text-[#5F57D6]">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-extrabold tracking-tight text-[#1E1B2E] sm:text-xl">
            Student Handbooks &amp; Z-Score PDFs
          </h2>
        </header>

        <div className="grid grid-cols-12 items-stretch gap-4">
          {DOWNLOADABLE_FILES.map((item, idx) => (
            <div
              key={item.file}
              className={getBalancedCardSpan(idx, DOWNLOADABLE_FILES.length)}
            >
            <div
              className="glass-card flex h-full flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <h3 className="text-sm font-bold text-[#1E1B2E]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6E6886]">
                  {item.desc}
                </p>
              </div>
              <a
                href={item.file}
                download
                className="btn-primary-pill mt-4 inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Official Application Portals */}
      <section className="space-y-5">
        <header className="flex items-center gap-2.5 border-b border-[#E6E0F5] pb-4 pt-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#DFF5F7] text-[#116470]">
            <Globe className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-extrabold tracking-tight text-[#1E1B2E] sm:text-xl">
            Official Application Portals (UGC &amp; Section B)
          </h2>
        </header>

        <div className="grid grid-cols-12 items-stretch gap-3">
          {OFFICIAL_PORTALS.map((portal, idx) => (
            <div
              key={portal.url}
              className={getBalancedCardSpan(idx, OFFICIAL_PORTALS.length)}
            >
            <a
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex h-full min-h-[68px] items-center justify-between gap-3 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="text-sm font-bold text-[#1E1B2E]">{portal.name}</div>
                <span className="mt-1 inline-block rounded-full bg-[#ECEAFE] px-2.5 py-0.5 text-[10px] font-semibold text-[#5F57D6]">
                  {portal.tag}
                </span>
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F1FC] text-[#5F57D6]">
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
            </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
