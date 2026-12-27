import type { BlogCategory, BlogPost, BlogUsefulLink } from '@/data/blogPosts';

interface LinkRule {
  pattern: RegExp;
  link: BlogUsefulLink;
}

const PORTAL_AND_INTERNAL_RULES: LinkRule[] = [
  {
    pattern: /\b(onlineexams\.gov\.lk|re-scrutiny|re-correction|doenets)\b/i,
    link: {
      label: {
        en: 'DoE Re-Scrutiny Portal (onlineexams.gov.lk)',
        si: 'විභාග දෙපාර්තමේන්තු නැවත සමීක්ෂණ (onlineexams.gov.lk)',
        ta: 'பரீட்சைத் திணைக்கள மீள்பரிசீலனை (onlineexams.gov.lk)',
      },
      href: 'https://onlineexams.gov.lk',
      external: true,
    },
  },
  {
    pattern: /\b(doenets\.lk|department of examinations)\b/i,
    link: {
      label: {
        en: 'Department of Examinations (doenets.lk)',
        si: 'විභාග දෙපාර්තමේන්තුව (doenets.lk)',
        ta: 'இலங்கைப் பரீட்சைத் திணைக்களம் (doenets.lk)',
      },
      href: 'https://www.doenets.lk',
      external: true,
    },
  },
  {
    pattern: /\b(ncoe|vidyapeeta|national colleges? of education)\b/i,
    link: {
      label: {
        en: 'NCoE / Vidyapeeta Portal (ncoe.moe.gov.lk)',
        si: 'විද්‍යාපීඨ අයදුම්පත් (ncoe.moe.gov.lk)',
        ta: 'தேசிய கல்வியியற் கல்லூரிகள் (ncoe.moe.gov.lk)',
      },
      href: 'https://ncoe.moe.gov.lk',
      external: true,
    },
  },
  {
    pattern: /\b(sliate|hndit|hnda|hnde)\b/i,
    link: {
      label: {
        en: 'SLIATE HND Courses (sliate.ac.lk)',
        si: 'SLIATE HND පාඨමාලා (sliate.ac.lk)',
        ta: 'SLIATE HND பாடநெறிகள் (sliate.ac.lk)',
      },
      href: 'https://www.sliate.ac.lk',
      external: true,
    },
  },
  {
    pattern: /\b(dtet|nvq|technical colleges?)\b/i,
    link: {
      label: {
        en: 'DTET Free NVQ Technical Colleges (dtet.gov.lk)',
        si: 'DTET නොමිලේ NVQ තාක්ෂණ විද්‍යාල (dtet.gov.lk)',
        ta: 'DTET இலவச NVQ தொழில்நுட்பக் கல்லூரிகள் (dtet.gov.lk)',
      },
      href: 'https://www.dtet.gov.lk',
      external: true,
    },
  },
  {
    pattern: /\b(ifsls|interest-free student loan|studentloans\.mohe\.gov\.lk)\b/i,
    link: {
      label: {
        en: 'IFSLS 0% Student Loan (studentloans.mohe.gov.lk)',
        si: 'IFSLS 0% ශිෂ්‍ය ණය (studentloans.mohe.gov.lk)',
        ta: 'IFSLS 0% மாணவர் கடன் (studentloans.mohe.gov.lk)',
      },
      href: 'https://studentloans.mohe.gov.lk',
      external: true,
    },
  },
  {
    pattern: /\b(univotec|b\.tech)\b/i,
    link: {
      label: {
        en: 'UNIVOTEC B.Tech Degrees (univotec.ac.lk)',
        si: 'UNIVOTEC B.Tech උපාධි (univotec.ac.lk)',
        ta: 'UNIVOTEC B.Tech பட்டங்கள் (univotec.ac.lk)',
      },
      href: 'https://univotec.ac.lk',
      external: true,
    },
  },
  {
    pattern: /\b(ocean university|ocu\.ac\.lk)\b/i,
    link: {
      label: {
        en: 'Ocean University of Sri Lanka (ocu.ac.lk)',
        si: 'ශ්‍රී ලංකා සාගර විශ්වවිද්‍යාලය (ocu.ac.lk)',
        ta: 'இலங்கை சமுத்திரப் பல்கலைக்கழகம் (ocu.ac.lk)',
      },
      href: 'https://ocu.ac.lk',
      external: true,
    },
  },
  {
    pattern: /\b(ousl|open university)\b/i,
    link: {
      label: {
        en: 'Open University of Sri Lanka (ou.ac.lk)',
        si: 'ශ්‍රී ලංකා විවෘත විශ්වවිද්‍යාලය (ou.ac.lk)',
        ta: 'இலங்கை திறந்த பல்கலைக்கழகம் (ou.ac.lk)',
      },
      href: 'https://ou.ac.lk',
      external: true,
    },
  },
  {
    pattern: /\b(medicine|medical faculty)\b/i,
    link: {
      label: {
        en: 'Medicine (001) Cutoffs & Details',
        si: 'වෛද්‍ය උපාධිය (001) කඩඉම් සහ විස්තර',
        ta: 'மருத்துவம் (001) வெட்டுப்புள்ளிகள்',
      },
      href: '/degrees/001',
    },
  },
  {
    pattern: /\b(engineering)\b/i,
    link: {
      label: {
        en: 'Engineering (008) Cutoffs & Details',
        si: 'ඉංජිනේරු උපාධිය (008) කඩඉම් සහ විස්තර',
        ta: 'பொறியியல் (008) வெட்டுப்புள்ளிகள்',
      },
      href: '/degrees/008',
    },
  },
  {
    pattern: /\b(ugc\.ac\.lk|ugc handbook|uni-code|section 1\.7|40\/55\/5)\b/i,
    link: {
      label: {
        en: 'Official UGC Website & Handbook (ugc.ac.lk)',
        si: 'නිල UGC වෙබ් අඩවිය සහ අත්පොත (ugc.ac.lk)',
        ta: 'அதிகாரப்பூர்வ UGC இணையதளம் (ugc.ac.lk)',
      },
      href: 'https://www.ugc.ac.lk',
      external: true,
    },
  },
];

const CATEGORY_DEFAULTS: Record<BlogCategory, BlogUsefulLink[]> = {
  'UGC Rules': [
    {
      label: {
        en: '9-Step UGC Application Guide',
        si: 'පියවර 9ක UGC මාර්ගෝපදේශය',
        ta: '9-படி UGC வழிகாட்டி',
      },
      href: '/how-to',
    },
    {
      label: {
        en: 'Browse All UGC Degrees',
        si: 'සියලුම UGC උපාධි බලන්න',
        ta: 'அனைத்து UGC பட்டங்களையும் பார்',
      },
      href: '/degrees',
    },
  ],
  'Z-Score & Quotas': [
    {
      label: {
        en: 'Browse All UGC Degrees & Cutoffs',
        si: 'සියලුම UGC උපාධි සහ කඩඉම් බලන්න',
        ta: 'அனைத்து UGC பட்டங்கள் & வெட்டுப்புள்ளிகள்',
      },
      href: '/degrees',
    },
    {
      label: {
        en: 'Explore All State Universities',
        si: 'සියලුම රජයේ විශ්වවිද්‍යාල බලන්න',
        ta: 'அனைத்து அரச பல்கலைக்கழகங்களும்',
      },
      href: '/universities',
    },
  ],
  'Re-Scrutiny': [
    {
      label: {
        en: 'DoE Re-Scrutiny Portal (onlineexams.gov.lk)',
        si: 'නැවත සමීක්ෂණ පෝටලය (onlineexams.gov.lk)',
        ta: 'மீள்பரிசீலனை இணையதளம் (onlineexams.gov.lk)',
      },
      href: 'https://onlineexams.gov.lk',
      external: true,
    },
    {
      label: {
        en: '9-Step UGC & Re-Scrutiny Guide',
        si: 'පියවර 9ක UGC මාර්ගෝපදේශය',
        ta: '9-படி UGC வழிகாட்டி',
      },
      href: '/how-to',
    },
  ],
  Alternatives: [
    {
      label: {
        en: 'Explore All State Universities',
        si: 'සියලුම රජයේ විශ්වවිද්‍යාල බලන්න',
        ta: 'அனைத்து அரச பல்கலைக்கழகங்களும்',
      },
      href: '/universities',
    },
    {
      label: {
        en: '9-Step Pathway Guide',
        si: 'පියවර 9ක මාර්ගෝපදේශය',
        ta: '9-படி வழிகாட்டி',
      },
      href: '/how-to',
    },
  ],
};

export function getAutoUsefulLinks(post: BlogPost, maxLinks = 5): BlogUsefulLink[] {
  const seen = new Set<string>();
  const results: BlogUsefulLink[] = [];

  const add = (link: BlogUsefulLink) => {
    if (results.length >= maxLinks) return;
    if (link.href === post.cta.href) return; // avoid duplicating the main CTA
    if (seen.has(link.href)) return;
    seen.add(link.href);
    results.push(link);
  };

  // 1. Manually pinned links always come first
  (post.usefulLinks ?? []).forEach(add);

  // 2. Auto-scan English title, excerpt, keywords, and section content
  const textBlob = [
    post.title.en,
    post.excerpt.en,
    post.keywords.join(' '),
    ...post.sections.map(
      (s) => `${s.heading.en} ${s.body.en} ${(s.bullets?.en ?? []).join(' ')}`
    ),
  ].join(' ');

  for (const rule of PORTAL_AND_INTERNAL_RULES) {
    if (results.length >= maxLinks) break;
    if (rule.pattern.test(textBlob)) {
      add(rule.link);
    }
  }

  // 3. Category fallback if fewer than 2 links matched
  if (results.length < 2) {
    (CATEGORY_DEFAULTS[post.category] ?? []).forEach(add);
  }

  return results;
}
