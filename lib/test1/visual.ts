export type CellState = "idle" | "red" | "green" | "yellow" | "dim";
export type Bar = { label: string; value: number; color: "red" | "green" | "yellow" | "blue" };
export type ProblemVisualState = {
  step: number;
  cells: CellState[];
  bars: Bar[];
  caption: string;
};

import { regroup } from "@/lib/regroup";

/** Original steps kept, one per card: missed calls, no callback, Google billing. */
export const GROUPS = [[0], [1], [5]] as const;
export const STEP_COUNT = GROUPS.length;
export const OLD_STEPS = 6;
const CELLS = 100;

// Fixed scatter order so red cells appear spread across the grid, not row by row.
const ORDER = (() => {
  const idx = Array.from({ length: CELLS }, (_, i) => i);
  let s = 7;
  for (let i = CELLS - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
})();

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// Each step finishes its change in the first 60% of its scroll, then holds while it is read.
const ease = (local: number) => {
  const p = clamp01(local / 0.6);
  return p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
};
const round1 = (v: number) => Math.round(v * 10) / 10;

function grid(fill: (rank: number) => CellState): CellState[] {
  const cells: CellState[] = new Array(CELLS);
  ORDER.forEach((cell, rank) => (cells[cell] = fill(rank)));
  return cells;
}

/**
 * Pure: visual state at scroll progress p in [0, 6]. Integer p = k shows the finished state of step k.
 * Step k (0-based) plays over p in (k, k+1].
 */
export function problemVisual(progress: number): ProblemVisualState {
  const { step, old } = regroup(progress, GROUPS);
  return { ...fullVisual(old), step };
}

/** The original full-length timeline, kept for its tests. */
export function fullVisual(progress: number): ProblemVisualState {
  const p = Math.min(OLD_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const e = ease(p - step);

  switch (step) {
    case 0: {
      const red = Math.round(48 * e);
      return {
        step,
        cells: grid((r) => (r < red ? "red" : "idle")),
        bars: [],
        caption: "100 calls to home-service businesses",
      };
    }
    case 1: {
      const red = Math.round(48 + 52 * clamp01(e * 2));
      const green = Math.round(31 * clamp01(e * 2 - 1));
      return {
        step,
        cells: grid((r) => (r < green ? "green" : r < red ? "red" : "idle")),
        bars: [],
        caption: "100 missed calls, 48 hours later",
      };
    }
    case 2:
      return {
        step,
        cells: grid(() => "dim"),
        bars: [
          { label: "Weekdays", value: round1(18 * e), color: "red" },
          { label: "Weekends", value: round1(41 * e), color: "red" },
        ],
        caption: "Share of home-service calls unanswered",
      };
    case 3: {
      const lit = Math.round(3 * e);
      return {
        step,
        cells: grid((r) => (r < lit ? "yellow" : "idle")),
        bars: [],
        caption: "100 callers who reach a contractor's voicemail",
      };
    }
    case 4:
      return {
        step,
        cells: grid(() => "dim"),
        bars: [
          { label: "Have a website", value: round1(83 * e), color: "blue" },
          { label: "Keep it up", value: round1(41 * e), color: "yellow" },
          { label: "Have a Google Business Profile", value: round1(85 * e), color: "blue" },
          { label: "Keep it up", value: round1(35 * e), color: "yellow" },
        ],
        caption: "Share of small businesses",
      };
    default:
      return {
        step: 5,
        cells: grid(() => "dim"),
        bars: [{ label: "Rang 20+ seconds unanswered", value: round1(65.9 * e), color: "red" }],
        caption: "Abandoned calls from Google Local Services Ads",
      };
  }
}
