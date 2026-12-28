import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/i18n/LanguageContext';
import CommandSearchModal from '@/components/CommandSearchModal';
import SavedDrawer from '@/components/SavedDrawer';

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
  title: 'Z-Score Course Finder & Calculator Sri Lanka (2022–2025 UGC Cutoffs) | A/L Pathway Finder',
  description:
    'Free trilingual Sri Lanka GCE A/L Z-Score finder. Match your grades against 4 years of official UGC cutoffs (2022–2025), 40/55/5 district quotas, Re-Scrutiny hints, NCoE & DTET NVQ pathways. (Z-Score කඩඉම් ලකුණු 2025 | UGC Z-Score வெட்டுப்புள்ளி)',
  keywords: [
    'Z-Score calculator Sri Lanka',
    'Z-Score course finder Sri Lanka',
    'UGC cutoffs 2025',
    'UGC handbook 2025/2026',
    'A/L pathway finder',
    'Z-Score කඩඉම් ලකුණු 2025',
    'විශ්වවිද්‍යාල ප්‍රවේශ අත්පොත',
    'UGC Z-Score வெட்டுப்புள்ளி',
    'Uni-Code Sri Lanka',
    'State University Courses Sri Lanka',
    'SLIATE HNDIT HNDA',
    'NTS Nursing Sri Lanka',
    'IFSLS Interest Free Student Loan',
  ],
  category: 'education',
  alternates: {
    canonical: 'https://zcore.randunu.com',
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
        'Alternative free government diplomas (NTS Nursing, SLIATE, UNIVOTEC, ITUM, NCoE, DTET NVQ) & 0% IFSLS degree loans',
        'Full trilingual interface in English, Sinhala (සිංහල), and Tamil (தமிழ்)',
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
        <LanguageProvider>
          {children}
          <CommandSearchModal />
          <SavedDrawer />
        </LanguageProvider>
      </body>
    </html>
  );
}
