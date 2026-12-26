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
  title: 'A/L Pathway Finder — Sri Lanka UGC University & Career Guide',
  description:
    'Match your A/L Z-Score to 255 UGC state university degrees (2022–2025 cutoffs), compare courses side-by-side, and build your Uni-Code preference list. Available in English, සිංහල & தமிழ்.',
  keywords: [
    'Sri Lanka UGC',
    'A/L Z-Score',
    'UGC Cutoffs 2025',
    'Uni-Code Sri Lanka',
    'State University Courses',
    'Degree Guide Sri Lanka',
  ],
  openGraph: {
    type: 'website',
    url: 'https://zcore.randunu.com',
    siteName: 'A/L Pathway Finder',
    title: 'A/L Pathway Finder — Match Your Z-Score to 255 UGC Degrees',
    description:
      'Free Sri Lankan A/L tool: check 4-year UGC Z-Score cutoffs (2022–2025), explore syllabi & career briefs, compare degrees side-by-side, and build your Uni-Code table in EN / සිංහල / தமிழ்.',
    locale: 'en_LK',
    images: [
      {
        url: '/og-image.png',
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
      'Check 2022–2025 UGC Z-Score cutoffs, compare degrees, and build your Uni-Code list in English, සිංහල & தமிழ்.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-[#7B74E4]/20 selection:text-[#1E1B2E]`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
