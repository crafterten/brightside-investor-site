export type Dot = { x: number; y: number; color: "red" | "green"; caught: boolean };

export const HERO_DURATION_MS = 5800;

export const PHASES = {
  spawn: [0, 1500],
  sweep: [1500, 4000],
  /** green ring and dots fade out as the spinning atom fades in at the ring's size */
  handoff: [4000, 4300],
  /** pre-rendered atom frames: grows from the ring's size to full while it spins */
  spin: [4000, 5600],
  /** last spin frame matches the static logo exactly, so this swap is invisible */
  crossfade: [5600, 5800],
  headline: [5200, 5800],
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
 * The ring herds dots inward once it reaches them and holds them on the closed ring.
 */
export function frame(dots: Dot[], tMs: number): Dot[] {
  const ring = ringRadius(tMs);
  return dots.map((d) => {
    const dx = d.x - CENTER;
    const dy = d.y - CENTER;
    const r0 = Math.hypot(dx, dy);
    const sweeping = tMs >= PHASES.sweep[0];
    const caught = sweeping && ring <= r0 + 1e-9;
    const r = caught ? Math.min(r0, ring) : r0;
    const hx = CENTER + (dx / r0) * r;
    const hy = CENTER + (dy / r0) * r;
    return {
      x: hx,
      y: hy,
      color: caught ? "green" : "red",
      caught,
    };
  });
}

/** Opacity of the spinning atom; the ring and dots use 1 minus this. */
export function handoffAlpha(tMs: number): number {
  return progress(tMs, PHASES.handoff);
}

/** Which of `count` atom frames to show at time t. */
export function spinFrame(tMs: number, count: number): number {
  return Math.round(progress(tMs, PHASES.spin) * (count - 1));
}

/** Atom size at the first spin frame, relative to full: outer ring = closed green ring (0.12 / 0.372). */
export const SPIN_START_SCALE = 0.323;

/** Atom size at time t, matching the ease-out cubic used for the Blender render. */
export function spinScale(tMs: number): number {
  const p = progress(tMs, PHASES.spin);
  return SPIN_START_SCALE + (1 - SPIN_START_SCALE) * (1 - (1 - p) ** 3);
}

/** On a slow connection: the nearest frame at or before `target` that has loaded, or -1 if none has. */
export function pickLoadedFrame(target: number, loaded: boolean[]): number {
  for (let i = Math.min(target, loaded.length - 1); i >= 0; i--) if (loaded[i]) return i;
  return -1;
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
