import type { Mode } from "../drill/types.ts";

export type Band = "exceeds" | "meets" | "approaches" | "below";

/** Minimum first-try percentage for each band. Teacher-editable later. Placeholder until confirmed with teachers. */
export type BandConfig = { exceedsMin: number; meetsMin: number; approachesMin: number };
export const DEFAULT_BANDS: BandConfig = { exceedsMin: 90, meetsMin: 70, approachesMin: 50 };

export const BAND_LABEL: Record<Band, string> = {
  exceeds: "Exceeds expectations",
  meets: "Meets expectations",
  approaches: "Approaches expectations",
  below: "Below expectations",
};
const RANK: Record<Band, number> = { exceeds: 0, meets: 1, approaches: 2, below: 3 };
const STARS: Record<Band, number> = { exceeds: 3, meets: 2, approaches: 1, below: 0 };

/** The best band a mode can reach. Help lowers the ceiling. Watch is modelling, so it never scores above below. */
const CEILING: Record<Mode, Band> = { own: "exceeds", guided: "meets", hint: "approaches", watch: "below" };

export function validateBands(c: BandConfig): void {
  const ok = c.exceedsMin <= 100 && c.exceedsMin > c.meetsMin && c.meetsMin > c.approachesMin && c.approachesMin > 0;
  if (!ok) throw new Error("Band thresholds must satisfy 100 >= exceeds > meets > approaches > 0");
}

export function accuracyPercent(firstTry: boolean[]): number {
  if (firstTry.length === 0) return 0;
  return Math.round((firstTry.filter(Boolean).length / firstTry.length) * 100);
}

export function bandForPercent(pct: number, cfg: BandConfig = DEFAULT_BANDS): Band {
  if (pct >= cfg.exceedsMin) return "exceeds";
  if (pct >= cfg.meetsMin) return "meets";
  if (pct >= cfg.approachesMin) return "approaches";
  return "below";
}

export type Score = { accuracy: number; band: Band; stars: number; label: string };

export function scoreAttempt(input: { mode: Mode; firstTry: boolean[]; bands?: BandConfig }): Score {
  const cfg = input.bands ?? DEFAULT_BANDS;
  validateBands(cfg);
  const accuracy = accuracyPercent(input.firstTry);
  const byAccuracy = bandForPercent(accuracy, cfg);
  const ceiling = CEILING[input.mode];
  const band = RANK[byAccuracy] >= RANK[ceiling] ? byAccuracy : ceiling;
  return { accuracy, band, stars: STARS[band], label: BAND_LABEL[band] };
}
