import { LOGO_ANCHORS } from "./logoAnchors";

export type Dot = { x: number; y: number; color: "red" | "green"; caught: boolean };

export const HERO_DURATION_MS = 5800;

export const PHASES = {
  spawn: [0, 1500],
  sweep: [1500, 4000],
  settle: [4000, 5000],
  crossfade: [5000, 5800],
} as const;

const CENTER = 0.5;
const RING_START = 0.55;
const RING_END = 0.12;
const BAND_MIN = 0.12;
const BAND_MAX = 0.48;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const progress = (t: number, [a, b]: readonly [number, number]) => clamp01((t - a) / (b - a));
const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Seeded red dots scattered in the band around the business. */
export function createDots(seed: number, count: number): Dot[] {
  const rand = mulberry32(seed);
  return Array.from({ length: count }, () => {
    const angle = rand() * Math.PI * 2;
    // sqrt keeps area density even; floor at the inner edge of the band
    const r = BAND_MIN + 0.02 + Math.sqrt(rand()) * (BAND_MAX - BAND_MIN - 0.02);
    return {
      x: CENTER + Math.cos(angle) * r,
      y: CENTER + Math.sin(angle) * r,
      color: "red" as const,
      caught: false,
    };
  });
}

/** Radius of the hollow green ring at time t. */
export function ringRadius(tMs: number): number {
  return lerp(RING_START, RING_END, easeInOut(progress(tMs, PHASES.sweep)));
}

/**
 * Pure: positions and colors of the initial dots at time t.
 * The ring herds dots inward once it reaches them; after the sweep they settle on logo figures.
 */
export function frame(dots: Dot[], tMs: number): Dot[] {
  const ring = ringRadius(tMs);
  const settle = easeInOut(progress(tMs, PHASES.settle));
  return dots.map((d, i) => {
    const dx = d.x - CENTER;
    const dy = d.y - CENTER;
    const r0 = Math.hypot(dx, dy);
    const sweeping = tMs >= PHASES.sweep[0];
    const caught = sweeping && ring <= r0 + 1e-9;
    const r = caught ? Math.min(r0, ring) : r0;
    const hx = CENTER + (dx / r0) * r;
    const hy = CENTER + (dy / r0) * r;
    const a = LOGO_ANCHORS[i % LOGO_ANCHORS.length];
    return {
      x: lerp(hx, a.x, settle),
      y: lerp(hy, a.y, settle),
      color: caught ? "green" : "red",
      caught,
    };
  });
}

/** Opacity of the real logo PNG over the canvas. */
export function crossfadeAlpha(tMs: number): number {
  return progress(tMs, PHASES.crossfade);
}

/** Longest step one frame may take; a tab that was hidden resumes instead of jumping to the end. */
export const MAX_FRAME_MS = 100;

export function advanceClock(tMs: number, dtMs: number): number {
  return Math.min(HERO_DURATION_MS, tMs + Math.min(Math.max(dtMs, 0), MAX_FRAME_MS));
}
