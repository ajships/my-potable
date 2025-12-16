export function calculatePotability(pH: number, TDS: number): number {
  // --- pH score (normalized 0-1)
  let pHScore: number;

  if (pH >= 6.5 && pH <= 8.5) {
    pHScore = 1;
  } else {
    // linear decrease as pH moves away from 7
    pHScore = Math.max(0, 1 - Math.abs(7 - pH) / 7);
  }

  // --- TDS score (normalized 0-1)
  let TDSScore: number;

  if (TDS <= 500) {
    TDSScore = 1;
  } else if (TDS > 500 && TDS <= 1000) {
    TDSScore = (1000 - TDS) / 500; // linearly decrease from 500-1000
  } else {
    TDSScore = 0; // above 1000 ppm considered unsafe
  }

  // --- Combine scores (equal weight)
  const combinedScore = 0.5 * pHScore + 0.5 * TDSScore;

  // --- Convert to percentage
  return Math.round(combinedScore * 100);
}

