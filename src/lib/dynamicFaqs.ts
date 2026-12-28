import zScoreCutoffsRaw from '@/data/zScoreCutoffs.json';
import { getUniversityMeta } from '@/data/universitiesMeta';
import { StaticDegreeEntry, StaticUniversityEntry } from '@/lib/seoDirectory';
import { trCourseName, trUniversity } from '@/i18n/sinhala';
import type { DynamicFaqItem, LocalizedText } from '@/components/DynamicSeoFaq';

export interface DynamicFaqBundle {
  eyebrow?: LocalizedText;
  title: LocalizedText;
  items: DynamicFaqItem[];
}

export type StaticFaqPageKey = 'degrees' | 'universities' | 'how-to' | 'ugc-handbook';

const zScoreByUniCode = new Map<string, any>();
for (const rec of zScoreCutoffsRaw as any[]) {
  if (rec.uniCode) zScoreByUniCode.set(rec.uniCode, rec);
}

function formatOlRules(ol: Record<string, string> | null): string | null {
  if (!ol) return null;
  const parts = Object.entries(ol).map(([k, v]) => `${k}: ${v}`);
  return parts.length > 0 ? parts.join(', ') : null;
}

export function getDegreeFaqs(degree: StaticDegreeEntry): DynamicFaqBundle {
  const nameEn = degree.name;
  const nameSi = trCourseName(nameEn, 'si');
  const nameTa = trCourseName(nameEn, 'ta');
  const code = degree.courseCode;

  const offerings = degree.offerings;
  const uniListEn = offerings
    .slice(0, 6)
    .map((o) => `${o.university} (${o.uniCode})`)
    .join(', ');
  const moreEn = offerings.length > 6 ? ` and ${offerings.length - 6} more` : '';
  const uniListSi = offerings
    .slice(0, 5)
    .map((o) => `${trUniversity(o.university, 'si')} (${o.uniCode})`)
    .join(', ');

  // 2. Minimum subject & O/L requirements
  const minReq = offerings.find((o) => o.minGradeSummary)?.minGradeSummary;
  const olSummary = formatOlRules(offerings.find((o) => o.olRequirements)?.olRequirements ?? null);
  const reqEn = minReq
    ? `Minimum UGC requirement: ${minReq} (plus at least 3 "S" passes in one A/L sitting and ≥ 30% in the Common General Test).${olSummary ? ` O/L prerequisite: ${olSummary}.` : ''}`
    : `You must meet the UGC baseline of 3 "S" passes in one A/L sitting in an eligible stream (${degree.category}) plus ≥ 30% in the Common General Test.${olSummary ? ` O/L prerequisite: ${olSummary}.` : ''}`;
  const reqSi = minReq
    ? `අවම UGC සුදුසුකම: ${minReq} (එකම A/L වාරයකින් S 3ක් සහ සාමාන්‍ය පොදු පරීක්ෂණයට 30% ට වැඩි ලකුණු අනිවාර්යයි).${olSummary ? ` O/L අවශ්‍යතාව: ${olSummary}.` : ''}`
    : `සුදුසු විෂය ධාරාවකින් (${degree.category}) එකම A/L වාරයකින් අවම S 3ක් සහ සාමාන්‍ය පොදු පරීක්ෂණයට 30% ට වැඩි ලකුණු ලබා තිබිය යුතුය.${olSummary ? ` O/L අවශ්‍යතාව: ${olSummary}.` : ''}`;
  const reqTa = minReq
    ? `குறைந்தபட்ச UGC தகுதி: ${minReq} (ஒரே A/L அமர்வில் 3 "S" சித்தி & பொதுப் பரீட்சையில் ≥ 30%).${olSummary ? ` O/L தேவை: ${olSummary}.` : ''}`
    : `தகுதியான A/L பிரிவில் (${degree.category}) ஒரே அமர்வில் 3 "S" சித்தி மற்றும் பொதுப் பரீட்சையில் ≥ 30% பெற்றிருக்க வேண்டும்.${olSummary ? ` O/L தேவை: ${olSummary}.` : ''}`;

  // 3. Quota allocation & Aptitude Test
  const isArtsMerit = degree.category.toLowerCase().includes('arts');
  const anyAptitude = offerings.some((o) => o.requiresAptitudeTest);
  const quotaEn = `${isArtsMerit ? 'Seats are selected primarily on 100% All-Island Merit.' : 'Seats are allocated under the official UGC 40% All-Island Merit, 55% District Population Quota, and 5% Educationally Disadvantaged Districts (EDD) formula.'} ${anyAptitude ? 'Yes — a separate University Aptitude Test application is mandatory before the university closing date.' : 'No separate university Aptitude Test is required for this degree.'}`;
  const quotaSi = `${isArtsMerit ? 'මෙම කලා උපාධිය 100% සමස්ත දිවයින් කුසලතාව මත තෝරා ගැනේ.' : 'මෙම උපාධියේ ආසන 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටා ක්‍රමයට බෙදා වෙන් කෙරේ.'} ${anyAptitude ? 'ඔව් — විශ්වවිද්‍යාල අභියෝග්‍යතා (Aptitude) පරීක්ෂණයකට වෙනම අයදුම් කළ යුතුය.' : 'මෙම උපාධිය සඳහා වෙනම අභියෝග්‍යතා පරීක්ෂණයක් අවශ්‍ය නොවේ.'}`;
  const quotaTa = `${isArtsMerit ? 'இக்கலைப் பட்டம் 100% அகில இலங்கை திறமை அடிப்படையில் தெரிவாகும்.' : 'UGC 40% திறமை, 55% மாவட்ட மற்றும் 5% EDD ஒதுக்கீட்டின் கீழ் இடங்கள் வழங்கப்படும்.'} ${anyAptitude ? 'ஆம் — இதற்குத் தனி பல்கலைக்கழக உளச்சார்புப் (Aptitude) பரீட்சை அவசியம்.' : 'இதற்குத் தனி உளச்சார்புப் பரீட்சை தேவையில்லை.'}`;

  // 4. 2025 lowest & highest district cutoffs across all 25 districts
  let lowest: { val: number; dist: string; uniCode: string } | null = null;
  let highest: { val: number; dist: string; uniCode: string } | null = null;
  for (const o of offerings) {
    for (const [dist, v] of Object.entries(o.cutoffs2025)) {
      if (typeof v !== 'number') continue;
      if (!lowest || v < lowest.val) lowest = { val: v, dist, uniCode: o.uniCode };
      if (!highest || v > highest.val) highest = { val: v, dist, uniCode: o.uniCode };
    }
  }
  const cutoffEn =
    lowest && highest
      ? `Across all 25 districts in 2025, published cutoffs ranged from a lowest of ${lowest.val.toFixed(4)} (${lowest.dist}, ${lowest.uniCode}) to a highest of ${highest.val.toFixed(4)} (${highest.dist}, ${highest.uniCode}). Check the interactive 25-district map and table above for your exact district.`
      : `Published 2025 cutoffs vary by district and university (some courses select via Aptitude Test or All-Island Merit). Check the district table above for full details.`;
  const cutoffSi =
    lowest && highest
      ? `2025 වසරේ දිස්ත්‍රික් 25 පුරා අවම කඩඉම් ලකුණ ${lowest.val.toFixed(4)} (${lowest.dist} - ${lowest.uniCode}) සිට ඉහළම කඩඉම් ලකුණ ${highest.val.toFixed(4)} (${highest.dist} - ${highest.uniCode}) දක්වා පැවතුණි. ඔබේ දිස්ත්‍රික්කයේ නිවැරදි අගය ඉහත සිතියමෙන් සහ වගුවෙන් බලන්න.`
      : `2025 කඩඉම් ලකුණු දිස්ත්‍රික්කය සහ විශ්වවිද්‍යාලය අනුව වෙනස් වේ. සම්පූර්ණ විස්තර ඉහත වගුවෙන් බලන්න.`;
  const cutoffTa =
    lowest && highest
      ? `2025-இல் 25 மாவட்டங்களிலும் குறைந்தபட்ச வெட்டுப்புள்ளி ${lowest.val.toFixed(4)} (${lowest.dist}, ${lowest.uniCode}) முதல் அதிகபட்சம் ${highest.val.toFixed(4)} (${highest.dist}, ${highest.uniCode}) வரை இருந்தது.`
      : `2025 வெட்டுப்புள்ளிகள் மாவட்டம் மற்றும் பல்கலைக்கழகத்திற்கு ஏற்ப மாறுபடும். மேலே உள்ள அட்டவணையைப் பார்க்கவும்.`;

  // 5. Duration & Medium of instruction
  const mediums = Array.from(
    new Set(offerings.flatMap((o) => o.mediums || ['English']))
  ).join(', ');

  return {
    title: {
      en: `${nameEn} (Code ${code}) — Frequently Asked Questions`,
      si: `${nameSi} (කේතය ${code}) — නිතර අසන ප්‍රශ්න`,
      ta: `${nameTa} (குறியீடு ${code}) — அடிக்கடி கேட்கப்படும் கேள்விகள்`,
    },
    items: [
      {
        q: {
          en: `Which universities offer ${nameEn} (${code}) and what are their Uni-Codes?`,
          si: `${nameSi} (${code}) උපාධිය පිරිනමන විශ්වවිද්‍යාල සහ ඒවායේ Uni-Codes මොනවාද?`,
          ta: `${nameTa} (${code}) பட்டத்தை வழங்கும் பல்கலைக்கழகங்கள் மற்றும் Uni-Codes எவை?`,
        },
        a: {
          en: `${nameEn} is offered at ${offerings.length} Sri Lankan State ${offerings.length === 1 ? 'University' : 'Universities'}: ${uniListEn}${moreEn}.`,
          si: `${nameSi} උපාධිය රාජ්‍ය විශ්වවිද්‍යාල ${offerings.length}ක පිරිනැමේ: ${uniListSi}${offerings.length > 5 ? ` ඇතුළු තවත් ${offerings.length - 5}ක්` : ''}.`,
          ta: `${nameTa} பட்டம் ${offerings.length} அரச பல்கலைக்கழகங்களில் வழங்கப்படுகிறது: ${uniListEn}${moreEn}.`,
        },
      },
      {
        q: {
          en: `What are the minimum A/L stream & subject requirements for ${nameEn}?`,
          si: `${nameSi} සඳහා අවශ්‍ය අවම A/L විෂය සුදුසුකම් (සහ O/L නීති) මොනවාද?`,
          ta: `${nameTa} பட்டத்திற்கான குறைந்தபட்ச A/L பாடத் தகுதிகள் மற்றும் O/L விதிகள் எவை?`,
        },
        a: { en: reqEn, si: reqSi, ta: reqTa },
      },
      {
        q: {
          en: `How are seats allocated for ${nameEn} and does it require an Aptitude Test?`,
          si: `${nameSi} සඳහා ආසන වෙන් කරන්නේ කෙසේද? අභියෝග්‍යතා පරීක්ෂණයක් අවශ්‍යද?`,
          ta: `${nameTa} இடங்கள் எவ்வாறு ஒதுக்கப்படுகின்றன? உளச்சார்புப் பரீட்சை தேவையா?`,
        },
        a: { en: quotaEn, si: quotaSi, ta: quotaTa },
      },
      {
        q: {
          en: `What were the 2025 Z-Score cutoffs for ${nameEn}?`,
          si: `${nameSi} සඳහා 2025 Z-Score කඩඉම් ලකුණු කීයද?`,
          ta: `${nameTa} பட்டத்திற்கான 2025 Z-Score வெட்டுப்புள்ளிகள் என்ன?`,
        },
        a: { en: cutoffEn, si: cutoffSi, ta: cutoffTa },
      },
      {
        q: {
          en: `How long is the ${nameEn} degree and what is the medium of instruction?`,
          si: `${nameSi} උපාධියේ කාලය කොපමණද සහ ඉගැන්වීම් මාධ්‍යය කුමක්ද?`,
          ta: `${nameTa} பட்டத்தின் கால அளவு மற்றும் கற்பித்தல் மொழி என்ன?`,
        },
        a: {
          en: `${nameEn} is a ${degree.durationYears}-year UGC degree (${degree.brief.entryType}) taught in ${mediums}. Accreditation: ${degree.brief.accreditation}.`,
          si: `${nameSi} යනු වසර ${degree.durationYears}ක UGC උපාධියක් (${degree.brief.entryType}) වන අතර ඉගැන්වීම් මාධ්‍යය ${mediums} වේ. පිළිගැනීම: ${degree.brief.accreditation}.`,
          ta: `${nameTa} என்பது ${degree.durationYears} ஆண்டு UGC பட்டப்படிப்பு (${degree.brief.entryType}). கற்பித்தல் மொழி: ${mediums}.`,
        },
      },
    ],
  };
}

export function getUniversityFaqs(
  university: StaticUniversityEntry
): DynamicFaqBundle {
  const nameEn = university.name;
  const nameSi = trUniversity(nameEn, 'si');
  const nameTa = trUniversity(nameEn, 'ta');
  const meta = getUniversityMeta(university.slug);
  const courses = university.courses;

  const categories = Array.from(new Set(courses.map((c) => c.category)));
  const catPreview = categories.slice(0, 5).join(', ');

  // Compute highest and most accessible 2025 Colombo (or islandwide fallback) cutoff at this university
  let highestCourse: { name: string; uniCode: string; val: number } | null = null;
  let lowestCourse: { name: string; uniCode: string; val: number } | null = null;

  for (const c of courses) {
    const rec = zScoreByUniCode.get(c.uniCode);
    const distMap = rec?.cutoffs?.['2025'] ?? rec?.cutoffs?.['2024'];
    if (!distMap) continue;
    let score: number | null =
      typeof distMap.COLOMBO === 'number' ? distMap.COLOMBO : null;
    if (score === null) {
      const nums = Object.values(distMap).filter(
        (v): v is number => typeof v === 'number'
      );
      if (nums.length > 0) score = nums.reduce((a, b) => a + b, 0) / nums.length;
    }
    if (score === null) continue;
    if (!highestCourse || score > highestCourse.val) {
      highestCourse = { name: c.name, uniCode: c.uniCode, val: score };
    }
    if (!lowestCourse || score < lowestCourse.val) {
      lowestCourse = { name: c.name, uniCode: c.uniCode, val: score };
    }
  }

  const cutoffEn =
    highestCourse && lowestCourse
      ? `Based on recent 2025 Colombo cutoffs, the most competitive degree at ${nameEn} is ${highestCourse.name} (${highestCourse.uniCode}, ~${highestCourse.val.toFixed(4)}), while the most accessible cutoff is ${lowestCourse.name} (${lowestCourse.uniCode}, ~${lowestCourse.val.toFixed(4)}).`
      : `Cutoffs at ${nameEn} vary across its ${courses.length} offered UGC degrees and 25 districts. Tap any degree card above to inspect its exact 4-year cutoff trend.`;
  const cutoffSi =
    highestCourse && lowestCourse
      ? `2025 කොළඹ දිස්ත්‍රික් කඩඉම් අනුව ${nameSi} හි ඉහළම තරඟකාරී උපාධිය ${highestCourse.name} (${highestCourse.uniCode}, ~${highestCourse.val.toFixed(4)}) වන අතර අවම කඩඉම් ලකුණක් ඇත්තේ ${lowestCourse.name} (${lowestCourse.uniCode}, ~${lowestCourse.val.toFixed(4)}) සඳහාය.`
      : `${nameSi} හි කඩඉම් ලකුණු උපාධිය සහ දිස්ත්‍රික්කය අනුව වෙනස් වේ. ඉහත ඕනෑම උපාධියක් තෝරා වසර 4ක කඩඉම් බලන්න.`;
  const cutoffTa =
    highestCourse && lowestCourse
      ? `2025 கொழும்பு வெட்டுப்புள்ளிகளின்படி அதிகபட்சப் போட்டி கொண்ட பட்டம் ${highestCourse.name} (${highestCourse.uniCode}, ~${highestCourse.val.toFixed(4)}) மற்றும் எளிதில் அணுகக்கூடியது ${lowestCourse.name} (${lowestCourse.uniCode}, ~${lowestCourse.val.toFixed(4)}).`
      : `${nameTa} வெட்டுப்புள்ளிகள் பட்டம் மற்றும் மாவட்டத்திற்கு ஏற்ப மாறுபடும்.`;

  return {
    title: {
      en: `${nameEn} — Frequently Asked Questions`,
      si: `${nameSi} — නිතර අසන ප්‍රශ්න`,
      ta: `${nameTa} — அடிக்கடி கேட்கப்படும் கேள்விகள்`,
    },
    items: [
      {
        q: {
          en: `How many UGC degree courses are offered at ${nameEn} and in which streams?`,
          si: `${nameSi} හි UGC උපාධි පාඨමාලා කීයක් සහ කුමන ක්ෂේත්‍රවලින් පිරිනැමේද?`,
          ta: `${nameTa}-இல் எத்தனை UGC பட்டப்படிப்புகள் எந்தத் துறைகளில் வழங்கப்படுகின்றன?`,
        },
        a: {
          en: `${nameEn} offers ${courses.length} UGC undergraduate degree programmes across ${categories.length} academic areas, including ${catPreview}.`,
          si: `${nameSi} හි ක්ෂේත්‍ර ${categories.length}ක් යටතේ UGC උපාධි පාඨමාලා ${courses.length}ක් පිරිනැමේ (${catPreview}).`,
          ta: `${nameTa} ${categories.length} துறைகளின் கீழ் ${courses.length} UGC பட்டப்படிப்புகளை வழங்குகிறது (${catPreview}).`,
        },
      },
      {
        q: {
          en: `Which degrees at ${nameEn} have the highest and most accessible Z-Score cutoffs?`,
          si: `${nameSi} හි ඉහළම සහ අවම Z-Score කඩඉම් ඇති උපාධි මොනවාද?`,
          ta: `${nameTa}-இல் அதிகபட்ச மற்றும் குறைந்தபட்ச Z-Score வெட்டுப்புள்ளி கொண்ட பட்டங்கள் எவை?`,
        },
        a: { en: cutoffEn, si: cutoffSi, ta: cutoffTa },
      },
      {
        q: {
          en: `Where is ${nameEn} located and where can I find its official website & admission notices?`,
          si: `${nameSi} පිහිටා ඇත්තේ කොහේද? නිල වෙබ් අඩවිය සහ නිවේදන බලන්නේ කෙසේද?`,
          ta: `${nameTa} எங்கே உள்ளது? அதன் அதிகாரப்பூர்வ இணையதளம் மற்றும் அறிவிப்புகளை எங்கே பார்ப்பது?`,
        },
        a: {
          en: `${nameEn} is located in ${university.location.city} (${university.location.province} Province), Sri Lanka. Visit ${meta.website} for official faculty notices and aptitude test announcements, and ugc.ac.lk for UGC admissions.`,
          si: `${nameSi} ${university.location.city} (${university.location.province} පළාත) හි පිහිටා ඇත. නිල නිවේදන සහ අභියෝග්‍යතා පරීක්ෂණ සඳහා ${meta.website} සහ UGC ප්‍රවේශය සඳහා ugc.ac.lk පරීක්ෂා කරන්න.`,
          ta: `${nameTa} ${university.location.city} (${university.location.province} மாகாணம்) பகுதியில் அமைந்துள்ளது. அதிகாரப்பூர்வ அறிவிப்புகளுக்கு ${meta.website} மற்றும் ugc.ac.lk இணையதளங்களைப் பார்க்கவும்.`,
        },
      },
      {
        q: {
          en: `Can I apply to ${nameEn} from any district in Sri Lanka under the UGC quota system?`,
          si: `ශ්‍රී ලංකාවේ ඕනෑම දිස්ත්‍රික්කයක සිට ${nameSi} සඳහා UGC කෝටා ක්‍රමය යටතේ අයදුම් කළ හැකිද?`,
          ta: `இலங்கையின் எந்த மாவட்டத்திலிருந்தும் UGC ஒதுக்கீட்டின் கீழ் ${nameTa}-க்கு விண்ணப்பிக்கலாமா?`,
        },
        a: {
          en: `Yes. Students from all 25 Sri Lankan districts can apply to ${nameEn} via the UGC online application. Selection follows the 40% All-Island Merit, 55% District Population, and 5% EDD quota rules (or 100% All-Island Merit for standard Arts degrees).`,
          si: `ඔව්. දිස්ත්‍රික්ක 25න් ඕනෑම දිස්ත්‍රික්කයක සිසුන්ට UGC මාර්ගගත අයදුම්පත හරහා ${nameSi} සඳහා අයදුම් කළ හැකිය. තේරීම 40% කුසලතා, 55% දිස්ත්‍රික් සහ 5% EDD කෝටා අනුව සිදුවේ.`,
          ta: `ஆம். இலங்கையின் 25 மாவட்ட மாணவர்களும் UGC இணைய விண்ணப்பம் மூலம் ${nameTa}-க்கு விண்ணப்பிக்கலாம். 40% திறமை, 55% மாவட்டம் மற்றும் 5% EDD ஒதுக்கீட்டின்படி தெரிவு நடைபெறும்.`,
        },
      },
    ],
  };
}

const STATIC_PAGE_FAQS: Record<StaticFaqPageKey, DynamicFaqBundle> = {
  degrees: {
    title: {
      en: 'Sri Lanka UGC Degrees Directory FAQ',
      si: 'ශ්‍රී ලංකා UGC උපාධි නාමාවලිය පිළිබඳ ප්‍රශ්න',
      ta: 'இலங்கை UGC பட்டப்படிப்பு அடைவு கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'How many UGC Courses of Study and Uni-Codes are offered by Sri Lankan State Universities?',
          si: 'ශ්‍රී ලංකා රාජ්‍ය විශ්වවිද්‍යාලවල UGC උපාධි පාඨමාලා සහ Uni-Codes කීයක් තිබේද?',
          ta: 'இலங்கை அரச பல்கலைக்கழகங்களில் எத்தனை UGC பட்டப்படிப்புகள் & Uni-Codes உள்ளன?',
        },
        a: {
          en: 'The UGC Handbook lists 121 distinct Courses of Study spanning 255 University-specific Uni-Codes across 17+ State Universities and affiliated institutes.',
          si: 'UGC අත්පොතෙහි රාජ්‍ය විශ්වවිද්‍යාල 17+ක් පුරා විහිදුණු උපාධි පාඨමාලා 121ක් සහ Uni-Codes 255ක් ඇතුළත් වේ.',
          ta: 'UGC கையேட்டில் 17+ அரச பல்கலைக்கழகங்களில் 121 பட்டப்படிப்புகளும் 255 Uni-Codes-களும் உள்ளன.',
        },
      },
      {
        q: {
          en: 'What is the difference between Direct Entry and Broad Entry (Year-2 Spec) degrees?',
          si: 'Direct Entry සහ Broad Entry (2වන වසර විශේෂීකරණ) උපාධි අතර වෙනස කුමක්ද?',
          ta: 'Direct Entry மற்றும் Broad Entry (2ஆம் ஆண்டு சிறப்பு) பட்டங்களுக்கு இடையிலான வேறுபாடு என்ன?',
        },
        a: {
          en: 'Direct Entry degrees lock in your exact specialization from Year 1 (e.g., Medicine, Law, Architecture), whereas Broad Entry degrees (e.g., Engineering, Physical Science) allocate Year-2 Honors tracks based on your Year-1 GPA.',
          si: 'Direct Entry උපාධිවලදී පළමු වසරේ සිටම විශේෂීකරණය තීරණය වන අතර Broad Entry උපාධිවලදී පළමු වසරේ GPA මත 2වන වසරේ විශේෂීකරණය ලැබේ.',
          ta: 'Direct Entry பட்டங்களில் முதல் ஆண்டிலேயே பிரிவு உறுதியாகும்; Broad Entry பட்டங்களில் முதல் ஆண்டு GPA அடிப்படையில் 2ஆம் ஆண்டில் பிரிவு ஒதுக்கப்படும்.',
        },
      },
      {
        q: {
          en: 'Can I bookmark degrees here to compare them later?',
          si: 'පසුව සංසන්දනය කිරීමට මෙහි ඇති උපාධි සුරකින්න (Save) හැකිද?',
          ta: 'பின்னர் ஒப்பிடுவதற்கு இங்கே உள்ள பட்டங்களைச் சேமிக்கலாமா?',
        },
        a: {
          en: 'Yes — tap the Bookmark icon on any degree card and click the "Saved" pill at the top to view your personal shortlist anytime (stored privately on your device).',
          si: 'ඔව් — ඕනෑම උපාධි කාඩ්පතක Bookmark අයිකනය ක්ලික් කර ඉහළ ඇති "Saved" බොත්තමෙන් ඔබ සුරකින ලද උපාධි පමණක් බැලිය හැකිය.',
          ta: 'ஆம் — எந்தப் பட்ட அட்டையிலும் உள்ள Bookmark ஐகானை அழுத்தி, மேலே உள்ள "Saved" மூலம் உங்கள் பட்டியலை எப்போதும் பார்க்கலாம்.',
        },
      },
    ],
  },
  universities: {
    title: {
      en: 'Sri Lankan State Universities FAQ',
      si: 'ශ්‍රී ලංකා රාජ්‍ය විශ්වවිද්‍යාල පිළිබඳ ප්‍රශ්න',
      ta: 'இலங்கை அரச பல்கலைக்கழகங்கள் பற்றிய கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'What do the trailing letters on UGC Uni-Codes (A, B, C, G, J) represent?',
          si: 'UGC Uni-Codes අගට ඇති අකුරු (A, B, C, G, J) වලින් අදහස් වන්නේ කුමක්ද?',
          ta: 'UGC Uni-Codes இறுதியில் உள்ள எழுத்துக்கள் (A, B, C, G, J) எதைக் குறிக்கின்றன?',
        },
        a: {
          en: 'The 3 digits identify the degree programme and the letter identifies the university (e.g., A = Colombo, B = Peradeniya, C = Sri Jayewardenepura, D = Kelaniya, G = Moratuwa).',
          si: 'මුල් ඉලක්කම් 3න් උපාධිය ද, අග අකුරෙන් විශ්වවිද්‍යාලය ද (A = කොළඹ, B = පේරාදෙණිය, C = ජයවර්ධනපුර, D = කැලණිය, G = මොරටුව) හඳුනාගැනේ.',
          ta: 'முதல் 3 இலக்கங்கள் பட்டத்தையும், இறுதி எழுத்து பல்கலைக்கழகத்தையும் (A = கொழும்பு, B = பேராதனை, G = மொரட்டுவ) குறிக்கும்.',
        },
      },
      {
        q: {
          en: 'Are all UGC State University internal undergraduate degrees free of tuition fees?',
          si: 'සියලුම UGC රාජ්‍ය විශ්වවිද්‍යාල අභ්‍යන්තර උපාධි නොමිලේද?',
          ta: 'அனைத்து UGC அரச பல்கலைக்கழக உள்வாரிப் பட்டங்களும் இலவசமா?',
        },
        a: {
          en: 'Yes. Internal undergraduate admission through the UGC is 100% tuition-free under Sri Lanka’s Free Education policy, and eligible students receive Mahapola or Bursary monthly stipends.',
          si: 'ඔව්. UGC හරහා තේරී පත්වන සියලුම අභ්‍යන්තර උපාධි 100%ක් නොමිලේ වන අතර සුදුසුකම් ලත් සිසුන්ට මහපොළ හෝ ශිෂ්‍යාධාර හිමිවේ.',
          ta: 'ஆம். UGC மூலம் தெரிவாகும் அனைத்து உள்வாரிப் பட்டங்களும் 100% இலவசம்; தகுதியானவர்களுக்கு மஹபொல புலமைப்பரிசிலும் கிடைக்கும்.',
        },
      },
      {
        q: {
          en: 'Do I have to live in the same province as the university I apply to?',
          si: 'මම අයදුම් කරන විශ්වවිද්‍යාලය පිහිටි පළාතේම පදිංචි වී සිටිය යුතුද?',
          ta: 'விண்ணப்பிக்கும் பல்கலைக்கழகம் உள்ள மாகாணத்திலேயே நான் வசிக்க வேண்டுமா?',
        },
        a: {
          en: 'No. You can list any State University across Sri Lanka in your 125 Uni-Code preferences regardless of your home district. Most campuses provide hostel facilities for outstation students.',
          si: 'නැත. ඔබේ දිස්ත්‍රික්කය කුමක් වුවත් දිවයිනේ ඕනෑම රාජ්‍ය විශ්වවිද්‍යාලයක් ඔබේ Uni-Code ලැයිස්තුවට ඇතුළත් කළ හැකිය.',
          ta: 'இல்லை. உங்கள் மாவட்டம் எதுவாக இருந்தாலும் இலங்கையின் எந்த அரச பல்கலைக்கழகத்தையும் உங்கள் 125 Uni-Code பட்டியலில் சேர்க்கலாம்.',
        },
      },
    ],
  },
  'how-to': {
    title: {
      en: 'How to Use A/L Pathway Finder & UGC Application FAQ',
      si: 'මෙවලම භාවිතය සහ UGC අයදුම්පත පිළිබඳ ප්‍රශ්න',
      ta: 'A/L Pathway Finder பயன்பாடு & UGC விண்ணப்பக் கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'Does A/L Pathway Finder store or share my A/L results or Z-Score?',
          si: 'A/L Pathway Finder මගේ A/L ප්‍රතිඵල හෝ Z-Score දත්ත සුරකිනවාද?',
          ta: 'A/L Pathway Finder எனது A/L பெறுபேறுகள் அல்லது Z-Score-ஐ சேமிக்குமா?',
        },
        a: {
          en: 'No. All matching runs 100% locally inside your browser—your A/L grades, district, and Z-Score are never sent to any server.',
          si: 'නැත. සියලුම ගණනය කිරීම් 100%ක් ඔබේ දුරකථනයේ හෝ පරිගණකයේ පමණක් සිදුවන අතර කිසිදු දත්තයක් සේවාදායකයකට යවන්නේ නැත.',
          ta: 'இல்லை. அனைத்து கணக்கீடுகளும் 100% உங்கள் சாதனத்திலேயே நடைபெறும்; உங்கள் தரவு எந்த சேவையகத்திற்கும் அனுப்பப்படாது.',
        },
      },
      {
        q: {
          en: 'In what order should I arrange my UGC Uni-Codes (the Boat Rule)?',
          si: 'මගේ UGC Uni-Code ලැයිස්තුව සැකසිය යුතු නිවැරදි පිළිවෙළ කුමක්ද?',
          ta: 'எனது UGC Uni-Codes-களை எந்த வரிசையில் அமைக்க வேண்டும்?',
        },
        a: {
          en: 'Always rank your most preferred Stretch degrees at the top (#1–#5), followed by Target and Safe backup degrees below. When vacancies open, the UGC only upgrades you upward—never downward.',
          si: 'සෑම විටම ඔබ වඩාත් කැමතිම Stretch උපාධි ඉහළින්ම ද, Target සහ Safe උපාධි පහළින් ද තබන්න. පුරප්පාඩු ඇතිවූ විට ඔබව ඉහළ අංකයකට පමණක් උසස් කෙරේ.',
          ta: 'எப்போதும் விருப்பமான Stretch பட்டங்களை மேலேயும், Target & Safe பட்டங்களை கீழேயும் வரிசைப்படுத்தவும். வெற்றிடங்கள் வரும்போது மேலே மட்டுமே உயர்த்தப்படுவீர்கள்.',
        },
      },
      {
        q: {
          en: 'Can I print my finalized Uni-Code list as an A4 sheet before applying on ugc.ac.lk?',
          si: 'ugc.ac.lk හි අයදුම් කිරීමට පෙර මගේ Uni-Code ලැයිස්තුව A4 පිටුවක් ලෙස මුද්‍රණය කළ හැකිද?',
          ta: 'ugc.ac.lk-இல் விண்ணப்பிக்கும் முன் எனது Uni-Code பட்டியலை A4 தாளாக அச்சிடலாமா?',
        },
        a: {
          en: 'Yes — open the Uni-Code Table tab and click "Export / Print A4 Sheet" to save a clean printable PDF or print it directly.',
          si: 'ඔව් — Uni-Code Table ටැබයෙන් "A4 පත්‍රිකාව මුද්‍රණය / PDF" බොත්තම ක්ලික් කර පිරිසිදු A4 පිටපතක් ලබාගත හැකිය.',
          ta: 'ஆம் — Uni-Code Table பிரிவில் உள்ள "Export / Print A4 Sheet" பொத்தானை அழுத்தி PDF ஆக சேமிக்கலாம் அல்லது அச்சிடலாம்.',
        },
      },
    ],
  },
  'ugc-handbook': {
    title: {
      en: 'UGC Admissions Handbook (2025/2026) FAQ',
      si: 'UGC ප්‍රවේශ අත්පොත (2025/2026) පිළිබඳ ප්‍රශ්න',
      ta: 'UGC அனுமதி கையேடு (2025/2026) கேள்விகள்',
    },
    items: [
      {
        q: {
          en: 'What is the minimum baseline requirement in the UGC Handbook to apply for State Universities?',
          si: 'රාජ්‍ය විශ්වවිද්‍යාල ප්‍රවේශය සඳහා UGC අත්පොතේ අවම සුදුසුකම කුමක්ද?',
          ta: 'அரச பல்கலைக்கழக அனுமதிக்கான UGC கையேட்டின் குறைந்தபட்சத் தகுதி என்ன?',
        },
        a: {
          en: 'You must obtain at least 3 "S" passes in one sitting at the GCE A/L examination AND score at least 30% in the Common General Test (within your 3 eligible attempts), plus meet any specific subject or O/L prerequisites for each degree.',
          si: 'එකම වාරයකදී A/L විෂයයන් 3කට අවම වශයෙන් S සාමාර්ථ 3ක් සහ සාමාන්‍ය පොදු පරීක්ෂණයට (CGT) 30% හෝ ඊට වැඩි ලකුණු ලබා තිබිය යුතුය (විභාග වාර 3ක් ඇතුළත).',
          ta: 'ஒரே அமர்வில் A/L-இல் குறைந்தது 3 "S" சித்திகளும், பொதுப் பரீட்சையில் (CGT) 30% அல்லது அதற்கு மேற்பட்ட புள்ளிகளும் (3 முயற்சிகளுக்குள்) பெற்றிருக்க வேண்டும்.',
        },
      },
      {
        q: {
          en: 'Do I need to buy a printed UGC Handbook to apply online?',
          si: 'මාර්ගගතව අයදුම් කිරීමට මුද්‍රිත UGC අත්පොතක් මිලදී ගත යුතුද?',
          ta: 'இணையத்தில் விண்ணப்பிக்க அச்சிடப்பட்ட UGC கையேட்டை வாங்க வேண்டுமா?',
        },
        a: {
          en: 'No. The official UGC Admissions Handbook PDF is available free on ugc.ac.lk, and the entire university admission application is submitted online.',
          si: 'නැත. නිල UGC අත්පොත PDF ආකාරයෙන් ugc.ac.lk වෙතින් නොමිලේ ලබාගත හැකි අතර සම්පූර්ණ අයදුම්පතම මාර්ගගතව ඉදිරිපත් කළ හැකිය.',
          ta: 'இல்லை. அதிகாரப்பூர்வ UGC கையேடு PDF-ஐ ugc.ac.lk-இல் இலவசமாகப் பெறலாம்; முழு விண்ணப்பமும் இணையத்திலேயே சமர்ப்பிக்கப்படுகிறது.',
        },
      },
      {
        q: {
          en: 'What is UGC Section 1.7 ("Free Education Once" rule)?',
          si: 'UGC අත්පොතේ 1.7 වගන්තිය ("නිදහස් අධ්‍යාපන අවස්ථාව එක් වරක් පමණි") යනු කුමක්ද?',
          ta: 'UGC பிரிவு 1.7 ("ஒருமுறை இலவசக் கல்வி" விதி) என்றால் என்ன?',
        },
        a: {
          en: 'Registering full-time internally at a State University, NCoE (Vidyapeeta), UNIVOTEC, Ocean University, or as a KDU Cadet disqualifies you from future UGC admission. SLIATE HND, ITUM NDT, and NAITA NDES allow official withdrawal within 60 days.',
          si: 'රාජ්‍ය විශ්වවිද්‍යාල, විද්‍යාපීඨ (NCoE), UNIVOTEC, සාගර විශ්වවිද්‍යාලය හෝ KDU Cadet ලෙස අභ්‍යන්තරව ලියාපදිංචි වීමෙන් UGC වරම අහිමි වේ. SLIATE / ITUM / NAITA සඳහා දින 60ක් ඇතුළත නිල වශයෙන් ඉවත් විය හැකිය.',
          ta: 'அரச பல்கலைக்கழகம், NCoE, UNIVOTEC, சமுத்திரப் பல்கலைக்கழகம் அல்லது KDU Cadet-இல் பதிவு செய்தால் எதிர்கால UGC அனுமதி இரத்தாகும். SLIATE/ITUM/NAITA-இல் 60 நாட்களுக்குள் விலகலாம்.',
        },
      },
    ],
  },
};

export function getPageFaqs(pageKey: StaticFaqPageKey): DynamicFaqBundle {
  return STATIC_PAGE_FAQS[pageKey];
}
