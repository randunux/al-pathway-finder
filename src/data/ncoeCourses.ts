import { ALStream } from '@/types';
import { StudentInput } from '@/engine/matcher';

export type NcoeMedium = 'Sinhala' | 'Tamil' | 'English';

export interface NcoeCourse {
  no: string;
  name: string;
  medium: NcoeMedium;
  streams: ALStream[];
  /** At least one of these A/L subjects must be passed (if specified) */
  anySubjects?: string[];
  /** All listed A/L subjects must be passed (if specified) */
  allSubjects?: string[];
  colleges: string;
  note: string;
}

const ALL_STREAMS: ALStream[] = [
  'PHYSICAL_SCIENCE',
  'BIOLOGICAL_SCIENCE',
  'COMMERCE',
  'ARTS',
  'ENGINEERING_TECH',
  'BIOSYSTEMS_TECH',
  'COMMON',
];

export const NCOE_COURSES: NcoeCourse[] = [
  { no: '01', name: 'Primary Education', medium: 'Sinhala', streams: ALL_STREAMS, colleges: 'Hapitigama, Uva, Nilwala, Mahaweli, Ruwanpura, Pulathisipura, Wayamba, Saripuththa', note: 'Open to all streams (3 A/L passes + O/L Sinhala & Maths).' },
  { no: '02', name: 'Primary Education', medium: 'Tamil', streams: ALL_STREAMS, colleges: 'Jaffna, Batticaloa, Addalaichenai, Vavuniya, Dharga Town, Sri Pada, Kotagala', note: 'Open to all streams (3 A/L passes + O/L Tamil & Maths).' },
  { no: '03', name: 'Science', medium: 'Sinhala', streams: ['BIOLOGICAL_SCIENCE', 'PHYSICAL_SCIENCE'], anySubjects: ['Biology', 'Chemistry', 'Physics'], colleges: 'Nilwala, Siyane, Mahaweli, Ruwanpura, Uva', note: 'Requires Bio or Maths stream passes (Biology / Chemistry / Physics).' },
  { no: '04', name: 'Science', medium: 'Tamil', streams: ['BIOLOGICAL_SCIENCE', 'PHYSICAL_SCIENCE'], anySubjects: ['Biology', 'Chemistry', 'Physics'], colleges: 'Jaffna, Batticaloa, Addalaichenai, Vavuniya, Sri Pada', note: 'Requires Bio or Maths stream passes (Biology / Chemistry / Physics).' },
  { no: '05', name: 'Science', medium: 'English', streams: ['BIOLOGICAL_SCIENCE', 'PHYSICAL_SCIENCE'], anySubjects: ['Biology', 'Chemistry', 'Physics'], colleges: 'Nilwala, Siyane, Jaffna, Mahaweli', note: 'Science A/L passes + O/L English "C" or above.' },
  { no: '06', name: 'Mathematics', medium: 'Sinhala', streams: ['PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Combined Mathematics', 'Mathematics', 'Higher Mathematics'], colleges: 'Nilwala, Siyane, Mahaweli, Ruwanpura, Uva', note: 'Requires A/L Combined Mathematics (or Higher Maths).' },
  { no: '07', name: 'Mathematics', medium: 'Tamil', streams: ['PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Combined Mathematics', 'Mathematics', 'Higher Mathematics'], colleges: 'Jaffna, Batticaloa, Addalaichenai, Vavuniya, Sri Pada', note: 'Requires A/L Combined Mathematics (or Higher Maths).' },
  { no: '08', name: 'Mathematics', medium: 'English', streams: ['PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Combined Mathematics', 'Mathematics', 'Higher Mathematics'], colleges: 'Nilwala, Siyane, Jaffna', note: 'Requires A/L Combined Mathematics + O/L English "C".' },
  { no: '09', name: 'Social Science (History / Geography)', medium: 'Sinhala', streams: ['ARTS', 'COMMERCE', 'COMMON'], anySubjects: ['History', 'Geography', 'Political Science', 'Economics'], colleges: 'Ruhuna, Ruwanpura, Pulathisipura, Uva', note: 'Requires History, Geography, Political Science, or Economics.' },
  { no: '10', name: 'Social Science (History / Geography)', medium: 'Tamil', streams: ['ARTS', 'COMMERCE', 'COMMON'], anySubjects: ['History', 'Geography', 'Political Science', 'Economics'], colleges: 'Batticaloa, Vavuniya, Addalaichenai, Sri Pada', note: 'Requires History, Geography, Political Science, or Economics.' },
  { no: '11', name: 'Buddhism', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Buddhism', 'Buddhist Civilization', 'Pali'], colleges: 'Saripuththa NCoE (Nittambuwa / Dambadeniya)', note: 'Requires A/L Buddhism, Buddhist Civilization, or Pali.' },
  { no: '12', name: 'Hinduism', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Hinduism', 'Hindu Civilization', 'Sanskrit'], colleges: 'Vavuniya, Jaffna, Batticaloa', note: 'Requires A/L Hinduism or Hindu Civilization.' },
  { no: '13', name: 'Islam', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Islam', 'Islamic Civilization', 'Arabic'], colleges: 'Addalaichenai, Dharga Town', note: 'Requires A/L Islam, Islamic Civilization, or Arabic.' },
  { no: '14', name: 'Roman Catholicism', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Christianity', 'Christian Civilization'], colleges: 'Wayamba NCoE (Bingiriya)', note: 'Requires A/L Christianity / Christian Civilization + Church recommendation.' },
  { no: '15', name: 'Roman Catholicism', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Christianity', 'Christian Civilization'], colleges: 'Vavuniya, Jaffna', note: 'Requires A/L Christianity / Christian Civilization + Church recommendation.' },
  { no: '16', name: 'Christianity', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Christianity', 'Christian Civilization'], colleges: 'Wayamba NCoE (Bingiriya)', note: 'Requires A/L Christianity / Christian Civilization.' },
  { no: '17', name: 'Christianity', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Christianity', 'Christian Civilization'], colleges: 'Vavuniya, Jaffna', note: 'Requires A/L Christianity / Christian Civilization.' },
  { no: '18', name: 'First Language — Sinhala', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Sinhala'], colleges: 'Ruhuna, Pulathisipura, Mahaweli, Ruwanpura', note: 'Requires A/L Sinhala pass (usually Credit "C").' },
  { no: '19', name: 'First Language — Tamil', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Tamil'], colleges: 'Jaffna, Batticaloa, Addalaichenai, Vavuniya', note: 'Requires A/L Tamil pass (usually Credit "C").' },
  { no: '20', name: 'English Language', medium: 'English', streams: ALL_STREAMS, colleges: 'Pasdunrata, Mahaweli, Peradeniya, Jaffna, Batticaloa, Uva, Wayamba', note: 'Open to all streams with A/L English or high O/L English + Literature.' },
  { no: '21', name: 'Second National Language — Sinhala', medium: 'Sinhala', streams: ALL_STREAMS, colleges: 'Mahaweli, Peradeniya, Sri Pada', note: 'For Tamil-speaking candidates with Sinhala language proficiency.' },
  { no: '22', name: 'Second National Language — Tamil', medium: 'Tamil', streams: ALL_STREAMS, colleges: 'Mahaweli, Peradeniya, Sri Pada', note: 'For Sinhala-speaking candidates with Tamil language proficiency.' },
  { no: '23', name: 'Art', medium: 'Sinhala', streams: ['ARTS', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'], anySubjects: ['Art'], colleges: 'Ruhuna, Mahaweli, Wayamba, Ruwanpura', note: 'Requires A/L Art pass.' },
  { no: '24', name: 'Art', medium: 'Tamil', streams: ['ARTS', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'], anySubjects: ['Art'], colleges: 'Jaffna, Batticaloa, Vavuniya', note: 'Requires A/L Art pass.' },
  { no: '25', name: 'Oriental Music', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Music'], colleges: 'Ruhuna, Mahaweli, Ruwanpura', note: 'Requires A/L Oriental Music pass.' },
  { no: '26', name: 'Carnatic Music', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Music'], colleges: 'Jaffna, Batticaloa', note: 'Requires A/L Carnatic Music pass.' },
  { no: '27', name: 'Western Music', medium: 'English', streams: ALL_STREAMS, colleges: 'Mahaweli NCoE (Peradeniya)', note: 'A/L Western Music or recognized Grade 5+ music qualification.' },
  { no: '28', name: 'Dancing (Kandyan / Low Country / Sabaragamuwa)', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Dancing'], colleges: 'Ruhuna, Mahaweli, Ruwanpura', note: 'Requires A/L Dancing pass.' },
  { no: '29', name: 'Bharathanatyam', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Dancing'], colleges: 'Jaffna, Batticaloa', note: 'Requires A/L Bharathanatyam / Dancing pass.' },
  { no: '30', name: 'Drama & Theatre', medium: 'Sinhala', streams: ['ARTS', 'COMMON'], anySubjects: ['Drama & Theatre'], colleges: 'Mahaweli, Ruhuna', note: 'Requires A/L Drama & Theatre pass.' },
  { no: '31', name: 'Drama & Theatre', medium: 'Tamil', streams: ['ARTS', 'COMMON'], anySubjects: ['Drama & Theatre'], colleges: 'Jaffna, Batticaloa', note: 'Requires A/L Drama & Theatre pass.' },
  { no: '32', name: 'Physical Education', medium: 'Sinhala', streams: ALL_STREAMS, colleges: 'Uva, Nilwala, Ruwanpura, Wayamba', note: 'Open to all streams + sports achievements & practical fitness test.' },
  { no: '33', name: 'Physical Education', medium: 'Tamil', streams: ALL_STREAMS, colleges: 'Jaffna, Batticaloa, Addalaichenai, Vavuniya', note: 'Open to all streams + sports achievements & practical fitness test.' },
  { no: '34', name: 'Home Economics', medium: 'Sinhala', streams: ['ARTS', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'], anySubjects: ['Home Economics'], colleges: 'Ruhuna, Wayamba, Uva', note: 'Requires A/L Home Economics pass.' },
  { no: '35', name: 'Home Economics', medium: 'Tamil', streams: ['ARTS', 'ENGINEERING_TECH', 'BIOSYSTEMS_TECH', 'COMMON'], anySubjects: ['Home Economics'], colleges: 'Jaffna, Batticaloa, Addalaichenai', note: 'Requires A/L Home Economics pass.' },
  { no: '36', name: 'Agriculture & Food Technology', medium: 'Sinhala', streams: ['BIOLOGICAL_SCIENCE', 'BIOSYSTEMS_TECH', 'ARTS', 'COMMERCE', 'COMMON'], anySubjects: ['Agricultural Science', 'Biosystems Technology', 'Agro Technology', 'Food Technology'], colleges: 'Pulathisipura, Siyane, Uva', note: 'Requires A/L Agricultural Science or Biosystems Technology.' },
  { no: '37', name: 'Agriculture & Food Technology', medium: 'Tamil', streams: ['BIOLOGICAL_SCIENCE', 'BIOSYSTEMS_TECH', 'ARTS', 'COMMERCE', 'COMMON'], anySubjects: ['Agricultural Science', 'Biosystems Technology', 'Agro Technology', 'Food Technology'], colleges: 'Vavuniya, Batticaloa, Addalaichenai', note: 'Requires A/L Agricultural Science or Biosystems Technology.' },
  { no: '38', name: 'Design & Construction Technology', medium: 'Sinhala', streams: ['ENGINEERING_TECH', 'PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Engineering Technology', 'Civil Technology', 'Combined Mathematics'], colleges: 'Siyane NCoE (Veyangoda)', note: 'For ET / Physical Science students.' },
  { no: '39', name: 'Design & Construction Technology', medium: 'Tamil', streams: ['ENGINEERING_TECH', 'PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Engineering Technology', 'Civil Technology', 'Combined Mathematics'], colleges: 'Jaffna, Addalaichenai', note: 'For ET / Physical Science students.' },
  { no: '40', name: 'Design & Mechanical Technology', medium: 'Sinhala', streams: ['ENGINEERING_TECH', 'PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Engineering Technology', 'Mechanical Technology', 'Physics'], colleges: 'Siyane NCoE (Veyangoda)', note: 'For ET / Physical Science students.' },
  { no: '41', name: 'Design & Mechanical Technology', medium: 'Tamil', streams: ['ENGINEERING_TECH', 'PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Engineering Technology', 'Mechanical Technology', 'Physics'], colleges: 'Jaffna, Addalaichenai', note: 'For ET / Physical Science students.' },
  { no: '42', name: 'Design, Electrical & Electronic Technology', medium: 'Sinhala', streams: ['ENGINEERING_TECH', 'PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Engineering Technology', 'Electrical, Electronic and Information Technology', 'Physics'], colleges: 'Siyane NCoE (Veyangoda)', note: 'For ET / Physical Science students.' },
  { no: '43', name: 'Design, Electrical & Electronic Technology', medium: 'Tamil', streams: ['ENGINEERING_TECH', 'PHYSICAL_SCIENCE', 'COMMON'], anySubjects: ['Engineering Technology', 'Electrical, Electronic and Information Technology', 'Physics'], colleges: 'Jaffna, Addalaichenai', note: 'For ET / Physical Science students.' },
  { no: '44', name: 'Business & Accounting Studies', medium: 'Sinhala', streams: ['COMMERCE', 'COMMON'], anySubjects: ['Accounting', 'Business Studies', 'Economics'], colleges: 'Maharagama / Peradeniya / Ruwanpura / Wayamba', note: 'Requires Commerce A/L subjects (Accounting / Business Studies).' },
  { no: '45', name: 'Business & Accounting Studies', medium: 'Tamil', streams: ['COMMERCE', 'COMMON'], anySubjects: ['Accounting', 'Business Studies', 'Economics'], colleges: 'Jaffna, Batticaloa, Addalaichenai', note: 'Requires Commerce A/L subjects (Accounting / Business Studies).' },
  { no: '46', name: 'Information & Communication Technology (ICT)', medium: 'Sinhala', streams: ALL_STREAMS, anySubjects: ['ICT', 'Combined Mathematics', 'Engineering Technology', 'Biosystems Technology'], colleges: 'Ruwanpura, Siyane, Nilwala, Mahaweli', note: 'Requires A/L ICT (or Maths / Tech stream with ICT qualifications).' },
  { no: '47', name: 'Information & Communication Technology (ICT)', medium: 'Tamil', streams: ALL_STREAMS, anySubjects: ['ICT', 'Combined Mathematics', 'Engineering Technology', 'Biosystems Technology'], colleges: 'Jaffna, Batticaloa, Vavuniya, Addalaichenai', note: 'Requires A/L ICT (or Maths / Tech stream with ICT qualifications).' },
  { no: '48', name: 'Information & Communication Technology (ICT)', medium: 'English', streams: ALL_STREAMS, anySubjects: ['ICT', 'Combined Mathematics', 'Engineering Technology', 'Biosystems Technology'], colleges: 'Ruwanpura, Siyane, Jaffna', note: 'Requires A/L ICT + O/L English "C" or above.' },
  { no: '49', name: 'Special Education', medium: 'Sinhala', streams: ALL_STREAMS, colleges: 'Hapitigama, Mahaweli, Jaffna, Batticaloa (Sinhala & Tamil)', note: 'Open to all streams (3 A/L passes in one sitting).' },
];

const GRADE_RANK: Record<string, number> = { A: 4, B: 3, C: 2, S: 1, W: 0, F: 0 };

export function matchNcoeCourses(input: StudentInput): NcoeCourse[] {
  const passedSubjects = (input.subjects || [])
    .filter((s: any) => (GRADE_RANK[String(s.grade ?? '').toUpperCase()] ?? 0) >= 1)
    .map((s: any) => String(s.subject ?? s.name ?? '').trim().toLowerCase());

  if (passedSubjects.length < 3) return [];

  return NCOE_COURSES.filter((course) => {
    if (!course.streams.includes(input.stream)) return false;

    if (course.allSubjects && course.allSubjects.length > 0) {
      const hasAll = course.allSubjects.every((req) =>
        passedSubjects.includes(req.toLowerCase())
      );
      if (!hasAll) return false;
    }

    if (course.anySubjects && course.anySubjects.length > 0) {
      const hasAny = course.anySubjects.some((req) =>
        passedSubjects.includes(req.toLowerCase())
      );
      if (!hasAny) return false;
    }

    return true;
  });
}
