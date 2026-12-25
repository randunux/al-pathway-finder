import { ALStream, District } from '@/types';

export const DISTRICTS: District[] = [
  'COLOMBO', 'GAMPAHA', 'KALUTARA', 'MATALE', 'KANDY',
  'NUWARA ELIYA', 'GALLE', 'MATARA', 'HAMBANTOTA', 'JAFFNA',
  'KILINOCHCHI', 'MANNAR', 'MULLAITIVU', 'VAVUNIYA', 'TRINCOMALEE',
  'BATTICALOA', 'AMPARA', 'PUTTALAM', 'KURUNEGALA', 'ANURADHAPURA',
  'POLONNARUWA', 'BADULLA', 'MONARAGALA', 'KEGALLE', 'RATNAPURA',
];

// Complete list of official GCE A/L subjects from the 2025/2026 UGC Handbook
export const ALL_AL_SUBJECTS: string[] = [
  // Core Sciences & Maths
  'Combined Mathematics',
  'Higher Mathematics',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Agricultural Science',
  'ICT',

  // Technology
  'Engineering Technology',
  'Biosystems Technology',
  'Science for Technology',
  'Civil Technology',
  'Electrical, Electronic and Information Technology',
  'Mechanical Technology',
  'Agro Technology',
  'Food Technology',
  'Bio-Resource Technology',

  // Commerce & Social Sciences (Arts Basket 01)
  'Accounting',
  'Business Studies',
  'Economics',
  'Business Statistics',
  'Geography',
  'History',
  'Political Science',
  'Logic & Scientific Method',
  'Communication & Media Studies',
  'Home Economics',

  // Religions & Civilizations (Arts Basket 02)
  'Buddhism',
  'Hinduism',
  'Christianity',
  'Islam',
  'Buddhist Civilization',
  'Hindu Civilization',
  'Christian Civilization',
  'Islamic Civilization',
  'Greek & Roman Civilization',

  // Aesthetics (Arts Basket 03)
  'Art',
  'Dancing',
  'Music',
  'Drama & Theatre',

  // National, Classical & Foreign Languages (Arts Basket 04)
  'Sinhala',
  'Tamil',
  'English',
  'Pali',
  'Sanskrit',
  'Arabic',
  'French',
  'German',
  'Japanese',
  'Chinese',
  'Hindi',
  'Korean',
  'Russian',
  'Malay',
];

// Official subjects belonging to each stream (shown at the top of dropdowns)
export const SUBJECTS_BY_STREAM: Record<ALStream, string[]> = {
  PHYSICAL_SCIENCE: [
    'Combined Mathematics',
    'Physics',
    'Chemistry',
    'ICT',
    'Higher Mathematics',
  ],
  BIOLOGICAL_SCIENCE: [
    'Biology',
    'Chemistry',
    'Physics',
    'Agricultural Science',
    'ICT',
  ],
  COMMERCE: [
    'Accounting',
    'Business Studies',
    'Economics',
    'ICT',
    'Business Statistics',
    'Combined Mathematics',
    'Mathematics',
    'Agricultural Science',
    'Geography',
    'History',
    'Political Science',
    'Logic & Scientific Method',
    'English',
    'French',
    'German',
  ],
  ENGINEERING_TECH: [
    'Engineering Technology',
    'Science for Technology',
    'ICT',
    'Economics',
    'Geography',
    'Home Economics',
    'English',
    'Communication & Media Studies',
    'Art',
    'Business Studies',
    'Agricultural Science',
    'Accounting',
    'Mathematics',
  ],
  BIOSYSTEMS_TECH: [
    'Biosystems Technology',
    'Science for Technology',
    'Agricultural Science',
    'ICT',
    'Economics',
    'Geography',
    'Home Economics',
    'English',
    'Communication & Media Studies',
    'Art',
    'Business Studies',
    'Accounting',
    'Mathematics',
  ],
  ARTS: [
    'Sinhala',
    'Tamil',
    'English',
    'Economics',
    'Geography',
    'History',
    'Political Science',
    'Logic & Scientific Method',
    'Agricultural Science',
    'ICT',
    'Communication & Media Studies',
    'Home Economics',
    'Business Statistics',
    'Accounting',
    'Combined Mathematics',
    'Mathematics',
    'Buddhism',
    'Buddhist Civilization',
    'Hinduism',
    'Hindu Civilization',
    'Islam',
    'Islamic Civilization',
    'Christianity',
    'Christian Civilization',
    'Greek & Roman Civilization',
    'Art',
    'Dancing',
    'Music',
    'Drama & Theatre',
    'French',
    'German',
    'Japanese',
    'Chinese',
    'Hindi',
    'Korean',
    'Russian',
    'Pali',
    'Sanskrit',
    'Arabic',
    'Malay',
  ],
  COMMON: ALL_AL_SUBJECTS,
};

// Default 3 subjects pre-filled when a student picks a stream
export const DEFAULT_SUBJECTS: Record<ALStream, [string, string, string]> = {
  PHYSICAL_SCIENCE: ['Combined Mathematics', 'Physics', 'Chemistry'],
  BIOLOGICAL_SCIENCE: ['Biology', 'Chemistry', 'Physics'],
  COMMERCE: ['Accounting', 'Business Studies', 'Economics'],
  ENGINEERING_TECH: ['Engineering Technology', 'Science for Technology', 'ICT'],
  BIOSYSTEMS_TECH: ['Biosystems Technology', 'Science for Technology', 'Agricultural Science'],
  ARTS: ['Sinhala', 'Political Science', 'Geography'],
  COMMON: ['Combined Mathematics', 'Accounting', 'Economics'],
};

/**
 * Checks whether the chosen 3 subjects still fit the currently selected stream.
 * - Keeps Combined Maths + Physics + ICT inside PHYSICAL_SCIENCE (UGC Section 2.2.4).
 * - Automatically switches to COMMON if a student mixes subjects across streams (e.g., Maths + Accounting).
 */
export function detectStreamForSubjects(
  currentStream: ALStream,
  selectedSubjects: string[]
): ALStream {
  if (currentStream === 'COMMON') return 'COMMON';
  const allowed = new Set(SUBJECTS_BY_STREAM[currentStream]);
  const allFit = selectedSubjects.every((s) => allowed.has(s));
  return allFit ? currentStream : 'COMMON';
}
