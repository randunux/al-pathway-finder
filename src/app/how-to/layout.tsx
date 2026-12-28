import type { Metadata } from 'next';
import { HOWTO_STEPS } from '@/data/howToPlaybook';

export const metadata: Metadata = {
  title: 'How to Use A/L Pathway Finder (12-Step UGC Guide) | zcore.randunu.com',
  description:
    'Beginner-friendly 12-step visual guide to checking Sri Lanka A/L Z-Scores, using the 25-district EDD map, comparing UGC degrees, and printing your A4 Uni-Code sheet in EN, සිංහල & தமிழ்.',
  alternates: {
    canonical: '/how-to',
  },
  openGraph: {
    type: 'article',
    url: 'https://zcore.randunu.com/how-to',
    siteName: 'A/L Pathway Finder',
    title: 'How to Use A/L Pathway Finder — 12-Step Sri Lanka UGC Guide',
    description:
      'Step-by-step screenshots covering Z-Score matching, the 25-district Sri Lanka map, university profiles, Compare, Saved shortlist & A4 PDF printing.',
    locale: 'en_LK',
    images: [
      {
        url: '/og-image.png?v=2',
        width: 1200,
        height: 630,
        alt: 'How to Use A/L Pathway Finder — 12-Step Sri Lanka UGC Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Use A/L Pathway Finder — 12-Step Sri Lanka UGC Guide',
    description:
      '12 simple visual steps to match your A/L Z-Score, explore degrees & maps, and print your UGC Uni-Code sheet.',
    images: ['/og-image.png?v=2'],
  },
};

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'A/L Pathway Finder',
          item: 'https://zcore.randunu.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'How to Use (12-Step Guide)',
          item: 'https://zcore.randunu.com/how-to',
        },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'How to Use A/L Pathway Finder — 12-Step Sri Lanka UGC Admissions Guide',
      description:
        'Follow 12 simple visual steps across 3 sections to match your GCE A/L Z-Score, inspect the 25-district EDD map, compare degrees, save your shortlist, and print your A4 Uni-Code sheet.',
      totalTime: 'PT3M',
      inLanguage: ['en', 'si', 'ta'],
      step: HOWTO_STEPS.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.title.en,
        text: s.subtitle.en,
        image: `https://zcore.randunu.com${s.image}`,
      })),
    },
  ],
};

export default function HowToLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      {children}
    </>
  );
}
