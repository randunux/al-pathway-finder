/**
 * Deterministic Zero-Blank Balanced Grid Utility
 *
 * Always returns complete static Tailwind class strings so Tailwind v4
 * never strips classes during static production builds.
 *
 * Usage with 12-column wrapper:
 *   <div className="grid grid-cols-12 items-stretch gap-4">
 *     {items.map((item, idx) => (
 *       <div key={...} className={getBalancedCardSpan(idx, items.length)}>
 *         <Card className="flex h-full flex-col ..." />
 *       </div>
 *     ))}
 *   </div>
 */

export function getBalancedGridCols(
  count: number,
  maxCols: 2 | 3 | 4 = 3
): string {
  if (count <= 1) return 'grid-cols-1';
  if (count === 2) return 'grid-cols-1 sm:grid-cols-2';
  if (count === 3) {
    return maxCols === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-3';
  }
  if (count === 4) {
    return maxCols === 4
      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2';
  }
  if (maxCols === 2) return 'grid-cols-1 sm:grid-cols-2';
  if (maxCols === 4) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
}

export function getBalancedCardSpan(
  index: number,
  total: number,
  maxCols: 2 | 3 | 4 | 5 = 3
): string {
  if (total <= 1) return 'col-span-12';
  if (total === 2) return 'col-span-12 md:col-span-6';
  if (total === 3) {
    return maxCols === 2
      ? index === 2
        ? 'col-span-12'
        : 'col-span-12 md:col-span-6'
      : 'col-span-12 md:col-span-4';
  }
  if (total === 4) return 'col-span-12 sm:col-span-6';

  if (maxCols === 2) {
    // 2-column balanced mode: if odd, last row becomes 3-up (4+4+4) or full-width
    if (total % 2 === 0) return 'col-span-12 md:col-span-6';
    return index >= total - 3
      ? 'col-span-12 md:col-span-4'
      : 'col-span-12 md:col-span-6';
  }

  // Default 3-column desktop balanced partition (every row sums to 12/12)
  if (total === 5) {
    return index < 3
      ? 'col-span-12 sm:col-span-6 lg:col-span-4'
      : 'col-span-12 sm:col-span-6';
  }

  const rem = total % 3;
  if (rem === 0) {
    // 6, 9, 12, 15... -> clean rows of 3
    return 'col-span-12 sm:col-span-6 lg:col-span-4';
  }
  if (rem === 2) {
    // 8, 11, 14... -> earlier rows of 3, final row of 2 (6+6)
    return index < total - 2
      ? 'col-span-12 sm:col-span-6 lg:col-span-4'
      : 'col-span-12 sm:col-span-6';
  }
  // rem === 1 (7, 10, 13...) -> earlier rows of 3, final 4 items as two rows of 2 (6+6, 6+6)
  return index < total - 4
    ? 'col-span-12 sm:col-span-6 lg:col-span-4'
    : 'col-span-12 sm:col-span-6';
}

/**
 * Uniform balanced CSS grid classes for compact even counts (1, 2, 3, 4, 5, 6, 8, 10).
 */
export function getBalancedUniformGrid(total: number): string {
  switch (total) {
    case 1:
      return 'grid-cols-1';
    case 2:
      return 'grid-cols-1 sm:grid-cols-2';
    case 3:
      return 'grid-cols-1 sm:grid-cols-3';
    case 4:
      return 'grid-cols-1 sm:grid-cols-2';
    case 5:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5';
    case 6:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    case 8:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    case 10:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5';
    default:
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
  }
}

/**
 * Balanced span helper for SriLankaDistrictMap right-hand cutoff panel (count >= 4).
 * Even counts -> 2-up rows (col-span-6).
 * Odd counts (5, 7, 9...) -> earlier 2-up rows + final 3-up row (col-span-4) for zero empty corners.
 */
export function getMapCutoffCardSpan(index: number, total: number): string {
  if (total <= 3) return 'col-span-12';
  if (total % 2 === 0) return 'col-span-12 md:col-span-6';
  return index >= total - 3
    ? 'col-span-12 md:col-span-4'
    : 'col-span-12 md:col-span-6';
}
