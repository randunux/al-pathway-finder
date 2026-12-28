import { ALStream } from '@/types';

export interface StreamBadgeStyle {
  label: string;
  className: string;
}

const STREAM_BADGE_MAP: Record<ALStream, StreamBadgeStyle> = {
  BIOLOGICAL_SCIENCE: {
    label: 'Bio Science',
    className: 'bg-[#E2F7EC] text-[#146B45] border-[#BDEBD4]',
  },
  PHYSICAL_SCIENCE: {
    label: 'Physical Science',
    className: 'bg-[#E5F2FF] text-[#1D5CA8] border-[#C2DFFD]',
  },
  COMMERCE: {
    label: 'Commerce',
    className: 'bg-[#FFF3DC] text-[#8E530B] border-[#F8DBAB]',
  },
  ARTS: {
    label: 'Arts',
    className: 'bg-[#FDEBF3] text-[#9D2258] border-[#F8C8DD]',
  },
  ENGINEERING_TECH: {
    label: 'Engineering Tech',
    className: 'bg-[#E1F6F8] text-[#0E6470] border-[#BBE7EC]',
  },
  BIOSYSTEMS_TECH: {
    label: 'Bio Systems Tech',
    className: 'bg-[#EDF9E3] text-[#356B18] border-[#CBEBA9]',
  },
  COMMON: {
    label: 'Common',
    className: 'bg-[#ECEAFE] text-[#534AC9] border-[#D5CEFB]',
  },
};

export function getStreamBadge(stream: ALStream | string): StreamBadgeStyle {
  const key = String(stream).toUpperCase().replace(/[\s-]+/g, '_');
  if (key in STREAM_BADGE_MAP) {
    return STREAM_BADGE_MAP[key as ALStream];
  }
  if (key.includes('BIO') && key.includes('TECH')) return STREAM_BADGE_MAP.BIOSYSTEMS_TECH;
  if (key.includes('ENG') && key.includes('TECH')) return STREAM_BADGE_MAP.ENGINEERING_TECH;
  if (key.includes('BIO') || key.includes('MED') || key.includes('AGRI')) return STREAM_BADGE_MAP.BIOLOGICAL_SCIENCE;
  if (key.includes('PHYS') || key.includes('MATH') || key.includes('ENG')) return STREAM_BADGE_MAP.PHYSICAL_SCIENCE;
  if (key.includes('COMM') || key.includes('MANAG')) return STREAM_BADGE_MAP.COMMERCE;
  if (key.includes('ART') || key.includes('LAW') || key.includes('HUMAN') || key.includes('DESIGN')) return STREAM_BADGE_MAP.ARTS;
  return STREAM_BADGE_MAP.COMMON;
}

/** Maps a UGC degree category string (e.g. "Medicine & Healthcare", "Engineering") to its consistent pastel stream accent classes. */
export function getCategoryAccentClass(category: string): string {
  const c = category.toLowerCase();
  if (c.includes('medicine') || c.includes('health') || c.includes('biological') || c.includes('agri')) {
    return STREAM_BADGE_MAP.BIOLOGICAL_SCIENCE.className;
  }
  if (c.includes('engineering') || c.includes('physical') || c.includes('architecture')) {
    return STREAM_BADGE_MAP.PHYSICAL_SCIENCE.className;
  }
  if (c.includes('technology') || c.includes('et / bst')) {
    return STREAM_BADGE_MAP.ENGINEERING_TECH.className;
  }
  if (c.includes('management') || c.includes('commerce')) {
    return STREAM_BADGE_MAP.COMMERCE.className;
  }
  if (c.includes('arts') || c.includes('law') || c.includes('humanities') || c.includes('design')) {
    return STREAM_BADGE_MAP.ARTS.className;
  }
  return STREAM_BADGE_MAP.COMMON.className;
}
