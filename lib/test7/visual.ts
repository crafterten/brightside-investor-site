import { regroup } from "@/lib/regroup";

/** Cards: nucleus, orbits, brand sheet. The value proposition moved to its own section. */
export const GROUPS = [[1], [2], [3]] as const;
export const TEST7_STEPS = GROUPS.length;
export const OLD_STEPS = 4;

/** Logo geometry as fractions of the square logo image, measured from the render. */
export const LOGO_GEOM = {
  cx: 0.497,
  cy: 0.499,
  /** the nucleus sits a little above the rings' centre in the render */
  nucleusCenter: { x: 0.493, y: 0.458 },
  nucleus: 0.066,
  /** outermost first, matching TEST7.rings */
  rings: [
    // label: angle in degrees (screen coords, y down) where the label sits in an empty spot on the ring
    { rx: 0.378, ry: 0.376, label: 160 },
    { rx: 0.18, ry: 0.318, label: 120 },
    { rx: 0.135, ry: 0.226, label: -60 },
  ],
};

export type BrandVisual = {
  step: number;
  /** 0..1 dim everything but the nucleus */
  spotlight: number;
  /** per ring 0..1 traced in and labelled */
  rings: number[];
  /** 0..1 figures highlighted */
  figures: number;
  /** 0..1 logo moves aside and swatches come in */
  swatches: number;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const ease = (local: number) => smooth(clamp01(local / 0.6));

/** Pure: the Test 7 scene at scroll progress p in [0, 4]. */
export function brandVisual(progress: number): BrandVisual {
  const { step, old } = regroup(progress, GROUPS);
  return { ...fullVisual(old), step };
}

/** The original full-length timeline, kept for its tests. */
export function fullVisual(progress: number): BrandVisual {
  const p = Math.min(OLD_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const e = p === 0 ? 0 : ease(p - step);
  // rings trace in one after another during step 2 and stay labelled after
  const ringT = step > 2 ? 1 : step === 2 ? e : 0;
  return {
    step,
    spotlight: step === 1 ? e : step === 2 ? 1 - e : 0,
    // last step: figures light up, rings fade, the logo rises and the swatches come in under it
    rings: [0, 1, 2].map((i) => (step === 3 ? 1 - e : clamp01(ringT * 3 - i))),
    figures: step === 3 ? e : 0,
    swatches: step === 3 ? e : 0,
  };
}
