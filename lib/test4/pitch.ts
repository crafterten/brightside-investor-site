import { regroup } from "@/lib/regroup";

/** Cards: agencies disappoint, transparency, owner decides, people over AI (the card becomes ours). */
export const GROUPS = [[0, 1, 2], [3], [4], [5, 6]] as const;
export const TEST4_STEPS = GROUPS.length;
export const OLD_STEPS = 7;
/** card lines, top to bottom: header, price, contract, report, AI. Each is rewritten during this step. */
export const LINE_EDIT_STEP = [4, 2, 1, 3, 5] as const;

export type PitchVisual = {
  step: number;
  /** per line: 0 = agency wording, 1 = struck and replaced with ours */
  lines: number[];
  /** 0..1: struck lines fold away and the card becomes Brightside's pitch */
  final: number;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const ease = (local: number) => smooth(clamp01(local / 0.6));

/** Pure: the Test 4 card at scroll progress p in [0, 7]. Integer p = k shows step k-1 finished. */
export function pitchVisual(progress: number): PitchVisual {
  const { step, old } = regroup(progress, GROUPS);
  return { ...fullVisual(old), step };
}

/** The original full-length timeline, kept for its tests. */
export function fullVisual(progress: number): PitchVisual {
  const p = Math.min(OLD_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const e = p === 0 ? 0 : ease(p - step);
  const at = (s: number) => (step > s ? 1 : step === s ? e : 0);
  return { step, lines: LINE_EDIT_STEP.map(at), final: at(6) };
}
