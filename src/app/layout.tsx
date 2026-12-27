import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/i18n/LanguageContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#6258DC',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://zcore.randunu.com'),
  applicationName: 'A/L Pathway Finder',
  title: 'A/L Pathway Finder — Sri Lanka UGC Z-Score & Degree Guide',
  description:
    'Match your A/L Z-Score to 255 UGC degrees (2022–2025 cutoffs), compare courses side-by-side & build your Uni-Code list in EN, සිංහල & தமிழ்.',
  keywords: [
    'Sri Lanka UGC',
    'A/L Z-Score',
    'UGC Cutoffs 2025',
    'UGC Z-Score Cutoff Marks Sri Lanka',
    'Uni-Code Sri Lanka',
    'UGC University Admission 2025 2026',
    'UGC Handbook 2025 2026',
    'State University Courses Sri Lanka',
    'Degree Guide Sri Lanka',
    'Z Score Calculator University Sri Lanka',
    'SLIATE HNDIT HNDA',
    'NTS Nursing Sri Lanka',
    'IFSLS Interest Free Student Loan',
    'විශ්වවිද්‍යාල කඩඉම් ලකුණු',
    'උසස් පෙළ Z-Score උපාධි',
    'பல்கலைக்கழக வெட்டுப்புள்ளிகள்',
  ],
  category: 'education',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com',
    siteName: 'A/L Pathway Finder',
    title: 'A/L Pathway Finder — Match Your Z-Score to 255 UGC Degrees',
    description:
      'Check 2022–2025 UGC Z-Score cutoffs, compare 255 degrees & build your Uni-Code list free in EN, සිංහල & தமிழ்.',
    locale: 'en_LK',
    alternateLocale: ['si_LK', 'ta_LK'],
    images: [
      {
        url: '/og-image.png?v=2',
        width: 1200,
        height: 630,
        alt: 'A/L Pathway Finder — Sri Lanka UGC University & Career Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A/L Pathway Finder — Match Your Z-Score to 255 UGC Degrees',
    description:
      'Check 2022–2025 UGC Z-Score cutoffs, compare 255 degrees & build your Uni-Code list free in EN, සිංහල & தமிழ்.',
    images: ['/og-image.png?v=2'],
  },
};

const rootJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://zcore.randunu.com/#website',
      url: 'https://zcore.randunu.com/',
      name: 'A/L Pathway Finder',
      description:
        'Sri Lanka GCE A/L Z-Score University Matcher, Career Guide, Degree Comparator, and UGC Uni-Code Preference Builder.',
      inLanguage: ['en', 'si', 'ta'],
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://zcore.randunu.com/#webapp',
      name: 'A/L Pathway Finder — Sri Lanka UGC Z-Score & Degree Guide',
      url: 'https://zcore.randunu.com/',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      inLanguage: ['en', 'si', 'ta'],
      areaServed: {
        '@type': 'Country',
        name: 'Sri Lanka',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'LKR',
      },
      featureList: [
        'Match GCE A/L Z-Scores across 255 UGC Uni-Codes and 25 Sri Lankan districts (2022–2025 cutoffs)',
        'Degree & Career Guide with year-by-year syllabi, accreditation (SLMC, IESL, IQSSL, CA), and Direct vs. Year-2 GPA entry',
        'Directory of all 20 Sri Lankan state universities and campuses',
        'Side-by-side Degree vs. Degree Comparator (up to 3 Uni-Codes)',
        'Official UGC Uni-Code Preference Table Builder (up to 125 choices) with CSV/PDF export',
        'Alternative free government diplomas (NTS Nursing, SLIATE, UNIVOTEC, ITUM, NCoE) & 0% IFSLS degree loans',
        'Full trilingual interface in English, Sinhala (සිංහල), and Tamil (தமிழ்)',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://zcore.randunu.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How should I order my 125 Uni-Code preferences for Sri Lanka UGC university admission?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Always order your UGC Uni-Codes strictly by true preference from Dream/Stretch courses at the top (#1 downward) to Safe 4/4-year backup courses at the bottom. UGC checks your list from #1 downward and permanently stops at the first course whose district Z-Score cutoff you clear.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the minimum qualification for Sri Lanka UGC state university admission?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Candidates must obtain at least three Simple Passes (S) in approved GCE A/L subjects in one and the same sitting (within 3 attempts) and score at least 30% (30 marks) in the Common General Test.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the UGC vacancy filling ("Boat") upgrade system work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'If you are selected for a lower preference (for example #6), you must register online with the UGC and pay the registration fee for that offer before the deadline in order to remain eligible for automatic "Boat" upgrades to your higher preferences (#1–#5) when vacancies arise.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does registering at SLIATE, NCoE, or UNIVOTEC affect 2nd shy UGC university admission?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Under UGC Handbook Section 1.7, registering as a full-time internal student at a State University, NCoE, UNIVOTEC, ITUM, or Ocean University disqualifies you from future UGC state university admission. SLIATE allows withdrawal only within 60 days of the registration closing date, while Open University (OUSL) and External Degrees remain safe during a 2nd or 3rd A/L attempt.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-[#7B74E4]/20 selection:text-[#1E1B2E]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
