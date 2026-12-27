import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How to Apply for UGC & Check Z-Scores — A/L Pathway Finder',
  description:
    '9-step visual guide to matching Sri Lanka A/L Z-Scores, ordering 125 UGC Uni-Codes, Boat vacancy rules, Aptitude Tests & 2nd-shy rules in EN, සිංහල & தமிழ்.',
  alternates: {
    canonical: '/how-to',
  },
  openGraph: {
    type: 'article',
    url: 'https://zcore.randunu.com/how-to',
    siteName: 'A/L Pathway Finder',
    title: 'How to Match Your A/L Z-Score & Order Your UGC Uni-Code List',
    description:
      'Step-by-step screenshots & official Sri Lanka UGC rules: Dream-to-Safe ordering, Boat upgrades, Aptitude Tests & backup diplomas.',
    locale: 'en_LK',
    images: [
      {
        url: '/og-image.png?v=2',
        width: 1200,
        height: 630,
        alt: 'How to Use A/L Pathway Finder — Sri Lanka UGC Guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Match Your A/L Z-Score & Order Your UGC Uni-Code List',
    description:
      'Step-by-step screenshots & official Sri Lanka UGC rules: Dream-to-Safe ordering, Boat upgrades & Aptitude Tests.',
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
          name: 'How to Use & Official UGC Rules',
          item: 'https://zcore.randunu.com/how-to',
        },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'How to Match Your Sri Lanka A/L Z-Score and Build Your UGC Uni-Code Preference List',
      description:
        'Follow 9 visual steps to check 2022–2025 Sri Lanka UGC district Z-Score cutoffs, compare state university degrees, and order your 125 Uni-Code preferences accurately.',
      totalTime: 'PT3M',
      inLanguage: ['en', 'si', 'ta'],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Enter A/L Stream, District, Z-Score & 3 Subjects',
          text: 'Choose English, Sinhala, or Tamil, then enter your GCE A/L stream, exam district, exact Z-Score, and 3 subject grades.',
          image: 'https://zcore.randunu.com/howto/path-01-input.png',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Add O/L Grades & Search 255 UGC Uni-Codes',
          text: 'Toggle O/L grades for Law, Nursing, and IT checks, verify Section 6.2 sports status, and tap Find My Best Pathways.',
          image: 'https://zcore.randunu.com/howto/path-02-options.png',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Read Safe vs. Stretch Cutoffs & Missed by 1 Grade Hints',
          text: 'Inspect 2022–2025 official district Z-Score cutoffs, 4-year consistency badges, and the collapsible Missed by 1 Grade Re-Scrutiny hint bar with DoE fee estimates.',
          image: 'https://zcore.randunu.com/howto/path-03-results.png',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Check Inside the Degree for 40/55/5 Quotas & Aptitude Hurdles',
          text: 'Expand Inside the Degree to verify duration, proposed intake seats, the 40% Merit / 55% District / 5% EDD Quota Breakdown for your district, teaching medium, and separate university aptitude tests.',
          image: 'https://zcore.randunu.com/howto/path-04-inside.png',
        },
        {
          '@type': 'HowToStep',
          position: 5,
          name: 'Explore Degree Syllabi & Direct vs. Year-2 GPA Entry',
          text: 'Review year-by-year subjects, accreditation (IESL, SLMC, IQSSL, CA), and whether specialization depends on Year-1 GPA.',
          image: 'https://zcore.randunu.com/howto/path-05-degrees.png',
        },
        {
          '@type': 'HowToStep',
          position: 6,
          name: 'Verify State University Campuses & Faculty Cities',
          text: 'Filter all 20 Sri Lankan state universities and institutes by province and confirm exact faculty cities.',
          image: 'https://zcore.randunu.com/howto/path-06-universities.png',
        },
        {
          '@type': 'HowToStep',
          position: 7,
          name: 'Compare Up to 3 Compatible Degrees Side-by-Side',
          text: 'Compare admission odds, batch sizes, and career demand side-by-side with Smart Stream Lock.',
          image: 'https://zcore.randunu.com/howto/path-07-compare.png',
        },
        {
          '@type': 'HowToStep',
          position: 8,
          name: 'Order Your Final Uni-Code List (#1 to #125) & Export',
          text: 'Place Dream/Stretch courses at the top and Safe 4/4 backups at the bottom, then export CSV or PDF for ugc.ac.lk.',
          image: 'https://zcore.randunu.com/howto/path-08-unicodes.png',
        },
        {
          '@type': 'HowToStep',
          position: 9,
          name: 'Match Vidyapeeta (49 Courses), Free DTET NVQ & Section B Rules',
          text: 'Expand the Vidyapeeta (NCoE) 49-Course Matcher and nearest Free Government Technical Colleges (DTET / NVQ 4–6) by district, review grade-filtered NTS Nursing, split MOH diplomas, SLIATE, UNIVOTEC, ITUM, KDU, Law College & IFSLS 0% loans, and check UGC Section 1.7 2nd-shy rules.',
          image: 'https://zcore.randunu.com/howto/path-09-backups.png',
        },
      ],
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
