export type ZScoreSanityKind = 'too_high' | 'too_low' | 'extreme_range';

export interface ZScoreSanityWarning {
  kind: ZScoreSanityKind;
  title: {
    en: string;
    si: string;
    ta: string;
  };
  message: {
    en: string;
    si: string;
    ta: string;
  };
}

const GRADE_POINTS: Record<string, number> = {
  A: 4,
  B: 3,
  C: 2,
  S: 1,
  F: 0,
  W: 0,
};

function formatZ(zScore: number): string {
  return Number.isFinite(zScore) ? zScore.toFixed(4) : String(zScore);
}

/**
 * Non-blocking sanity check that flags clearly inconsistent Z-Score vs. 3 A/L grade
 * combinations (e.g. Z = 2.10 with S,S,S or Z = 0.05 with A,A,A, or a missing decimal point).
 * Uses generous, stream-safe bounds so valid Arts/Commerce/Science/Tech edge cases pass quietly.
 */
export function checkZScoreGradeConsistency(
  zScore: number | null,
  grades: string[]
): ZScoreSanityWarning | null {
  if (zScore === null || !Number.isFinite(zScore)) return null;

  const normalized = grades
    .map((g) => g.trim().toUpperCase())
    .filter((g) => g in GRADE_POINTS);

  if (normalized.length < 3) return null;

  const three = normalized.slice(0, 3);
  const zStr = formatZ(zScore);
  const gradeStr = three.join(', ');

  // 1. Extreme out-of-range check (often a missing decimal point like "185" instead of "1.85")
  if (zScore > 3.5 || zScore < -3.5) {
    return {
      kind: 'extreme_range',
      title: {
        en: 'Z-Score looks out of normal range',
        si: 'Z-Score අගය සාමාන්‍ය පරාසයෙන් පිටතයි',
        ta: 'Z-Score இயல்பான வரம்பிற்கு வெளியே உள்ளது',
      },
      message: {
        en: `You entered Z = ${zStr}. Sri Lankan GCE A/L Z-Scores are typically between -3.0000 and +3.5000 — check whether a decimal point was missed on your official result sheet.`,
        si: `ඔබ ඇතුළත් කළ Z-Score අගය (${zStr}) සාමාන්‍යයෙන් ශ්‍රී ලංකා A/L Z-Score පරාසය (-3.0000 සිට +3.5000) ඉක්මවා ඇත — දශම තිත මඟහැරී ඇත්දැයි ඔබේ නිල ප්‍රතිඵල ලේඛනයෙන් පරීක්ෂා කරන්න.`,
        ta: `நீங்கள் உள்ளிட்ட Z-Score (${zStr}) இலங்கை A/L சாதாரண வரம்பான -3.0000 முதல் +3.5000-க்கு வெளியே உள்ளது — தசம புள்ளி விடுபட்டுள்ளதா என உங்கள் அதிகாரப்பூர்வ பெறுபேற்றுத் தாளில் சரிபார்க்கவும்.`,
      },
    };
  }

  const hasFail = three.some((g) => g === 'F' || g === 'W');
  const points = three.reduce((sum, g) => sum + (GRADE_POINTS[g] ?? 0), 0);

  // 2. Z-Score unusually high for the 3 entered grades
  const isTooHigh =
    (hasFail && zScore > 1.0) ||
    (points === 3 && zScore > 1.25) ||
    (points >= 4 && points <= 5 && zScore > 1.65) ||
    (points >= 6 && points <= 7 && zScore > 1.95);

  if (isTooHigh) {
    return {
      kind: 'too_high',
      title: {
        en: 'Z-Score looks unusually high for these grades',
        si: 'මෙම සාමාර්ථ සඳහා Z-Score අගය අසාමාන්‍ය ලෙස ඉහළයි',
        ta: 'இந்தச் சித்திகளுக்கு Z-Score வழக்கத்திற்கு மாறாக அதிகமாக உள்ளது',
      },
      message: {
        en: `Double-check your Z-Score (${zStr}) and grades (${gradeStr}) — a Z-Score this high is normally not possible with these grades. Please check your official A/L result sheet before relying on the matches.`,
        si: `ඔබේ Z-Score අගය (${zStr}) සහ සාමාර්ථ (${gradeStr}) නැවත පරීක්ෂා කරන්න — මෙම සාමාර්ථ සමඟ මෙතරම් ඉහළ Z-Score අගයක් සාමාන්‍යයෙන් ලැබෙන්නේ නැත. ගැලපීම් මත විශ්වාසය තැබීමට පෙර නිල A/L ප්‍රතිඵල ලේඛනය බලන්න.`,
        ta: `உங்கள் Z-Score (${zStr}) மற்றும் சித்திகளை (${gradeStr}) மீண்டும் சரிபார்க்கவும் — இந்தச் சித்திகளுடன் இவ்வளவு உயர்ந்த Z-Score பொதுவாக சாத்தியமில்லை. முடிவுகளை நம்புவதற்கு முன் அதிகாரப்பூர்வ A/L பெறுபேற்றுத் தாளைச் சரிபார்க்கவும்.`,
      },
    };
  }

  // 3. Z-Score unusually low for strong grades
  const isTooLow =
    (points === 12 && zScore < 1.0) ||
    (points === 11 && zScore < 0.75) ||
    (points === 10 && zScore < 0.5) ||
    (points === 9 && zScore < 0.25);

  if (isTooLow) {
    return {
      kind: 'too_low',
      title: {
        en: 'Z-Score looks unusually low for these grades',
        si: 'මෙම සාමාර්ථ සඳහා Z-Score අගය අසාමාන්‍ය ලෙස අඩුයි',
        ta: 'இந்தச் சித்திகளுக்கு Z-Score வழக்கத்திற்கு மாறாகக் குறைவாக உள்ளது',
      },
      message: {
        en: `Double-check your Z-Score (${zStr}) and grades (${gradeStr}) — students with these grades normally have a higher Z-Score. Please verify your official A/L result sheet before relying on the matches.`,
        si: `ඔබේ Z-Score අගය (${zStr}) සහ සාමාර්ථ (${gradeStr}) නැවත පරීක්ෂා කරන්න — මෙවැනි ඉහළ සාමාර්ථ ඇති සිසුන්ට සාමාන්‍යයෙන් මීට වඩා ඉහළ Z-Score අගයක් ලැබේ. ගැලපීම් මත විශ්වාසය තැබීමට පෙර නිල A/L ප්‍රතිඵල ලේඛනය බලන්න.`,
        ta: `உங்கள் Z-Score (${zStr}) மற்றும் சித்திகளை (${gradeStr}) மீண்டும் சரிபார்க்கவும் — இத்தகைய உயர்ந்த சித்திகள் கொண்ட மாணவர்களுக்குப் பொதுவாக அதிக Z-Score கிடைக்கும். முடிவுகளை நம்புவதற்கு முன் அதிகாரப்பூர்வ A/L பெறுபேற்றுத் தாளைச் சரிபார்க்கவும்.`,
      },
    };
  }

  return null;
}
