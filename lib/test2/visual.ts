export type Pt = { x: number; y: number };
export type CircleState = Pt & {
  color: "red" | "green";
  /** how far the rope has travelled from Brightside to this circle, 0..1 */
  extension: number;
  /** 1 = loose and wobbling, 0 = pulled tight */
  slack: number;
  /** wobble phase, driven by scroll */
  phase: number;
};
export type ServiceVisualState = {
  step: number;
  circles: CircleState[];
  brightside: Pt & { opacity: number };
  /** evidence step highlight: group index, -1 = all (speed step), -2 = none */
  active: number;
};

import { regroup } from "@/lib/regroup";

/** Cards: customer groups, Brightside docks, every service in turn, answering fast. */
export const GROUPS = [[0], [1], [2, 3, 4, 5, 6, 7], [8]] as const;
export const TEST2_STEPS = GROUPS.length;
export const OLD_STEPS = 9;
export const CENTER: Pt = { x: 50, y: 50 };
export const BUSINESS_R = 12;
export const GROUP_R = 10;
export const BRIGHTSIDE_R = 7;
// docks straight below the business, in the gap between the two lower groups
export const DOCK: Pt = { x: 50, y: 65 };
const OFFSTAGE: Pt = { x: 50, y: 118 };
const R_LOOSE = 38;
const R_TIGHT = 31;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
// each step finishes its change in the first 60% of its scroll, then holds
const ease = (local: number) => smooth(clamp01(local / 0.6));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Pure: the Test 2 scene at scroll progress p in [0, 9]. Integer p = k shows step k's finished state. */
export function serviceVisual(progress: number): ServiceVisualState {
  const { step, old } = regroup(progress, GROUPS);
  return { ...fullVisual(old), step };
}

/** The original full-length timeline, kept for its tests. */
export function fullVisual(progress: number): ServiceVisualState {
  const p = Math.min(OLD_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const e = ease(p - step);

  // rope timeline over step 2: first half shoots out, second half pulls tight
  let extension = 0;
  let slack = 1;
  if (step === 2) {
    extension = clamp01(e * 2);
    slack = 1 - clamp01(e * 2 - 1);
  } else if (step > 2) {
    extension = 1;
    slack = 0;
  }
  const tight = 1 - slack; // 0 until ropes start pulling
  const drift = step < 2 ? 1 : slack;

  const circles: CircleState[] = Array.from({ length: 5 }, (_, i) => {
    const base = (-90 + i * 72) * (Math.PI / 180);
    const angle = base + drift * 0.1 * Math.sin(p * 2 + i);
    const r = lerp(R_LOOSE + drift * 2 * Math.sin(p * 3 + i * 1.3), R_TIGHT, step >= 2 ? tight : 0);
    return {
      x: CENTER.x + Math.cos(angle) * r,
      y: CENTER.y + Math.sin(angle) * r,
      color: step > 2 || (step === 2 && slack < 0.5) ? "green" : "red",
      extension,
      slack: step >= 2 ? slack : 0,
      phase: p * 9 + i,
    };
  });

  const dockT = step === 0 ? 0 : step === 1 ? e : 1;
  const brightside = {
    x: lerp(OFFSTAGE.x, DOCK.x, dockT),
    y: lerp(OFFSTAGE.y, DOCK.y, dockT),
    opacity: step === 0 ? 0 : step === 1 ? clamp01(e * 3) : 1,
  };

  const active = step >= 3 && step <= 7 ? step - 3 : step === 8 ? -1 : -2;
  return { step, circles, brightside, active };
}

/** Points along a rope from `from` toward `to`; slack makes it wave, extension shortens it. */
export function ropePoints(from: Pt, to: Pt, extension: number, slack: number, phase: number, n = 28): Pt[] {
  const dx = (to.x - from.x) * extension;
  const dy = (to.y - from.y) * extension;
  const len = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const nx = -(to.y - from.y) / len;
  const ny = (to.x - from.x) / len;
  const amp = 0.12 * len * slack;
  return Array.from({ length: n + 1 }, (_, k) => {
    const s = k / n;
    const off = amp * Math.sin(s * Math.PI) * Math.sin(s * Math.PI * 3 + phase);
    return { x: from.x + dx * s + nx * off, y: from.y + dy * s + ny * off };
  });
}
