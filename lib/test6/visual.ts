import { regroup } from "@/lib/regroup";

/** Cards: nothing upfront, the offer, what counts as a lead, prices vs. lead sellers, disputes. */
export const GROUPS = [[0, 1], [2, 3], [4, 5], [6, 7], [8]] as const;
export const TEST6_STEPS = GROUPS.length;
export const OLD_STEPS = 9;

export type Scene = "gauge" | "compare" | "invoice" | "log" | "chart";
const SCENES: Scene[] = ["gauge", "compare", "invoice", "invoice", "log", "log", "chart", "chart", "invoice"];

export type PricingVisual = {
  step: number;
  scene: Scene;
  /** 0..94: share of firms with a financial challenge */
  gauge: number;
  /** 0..1: the three "month with no results" bills */
  compare: number;
  /** 0..1: invoice rows written in */
  invoice: number;
  /** 0..1: the monthly cap row highlighted */
  cap: number;
  /** 0..5: call log rows shown */
  logRows: number;
  /** 0..1: recovered missed call row */
  recovered: number;
  /** 0..1: price bars grown */
  chart: number;
  /** 0..1: our $30 cost line drawn */
  costLine: number;
  /** 0..1: recordings and lead log attached to the invoice */
  attachments: number;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const ease = (local: number) => smooth(clamp01(local / 0.6));

/** Pure: the Test 6 scene at scroll progress p in [0, 9]. Integer p = k shows step k-1 finished. */
export function pricingVisual(progress: number): PricingVisual {
  const { step, old } = regroup(progress, GROUPS);
  return { ...fullVisual(old), step };
}

/** The original full-length timeline, kept for its tests. */
export function fullVisual(progress: number): PricingVisual {
  const p = Math.min(OLD_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const e = p === 0 ? 0 : ease(p - step);
  const at = (s: number) => (step > s ? 1 : step === s ? e : 0);
  return {
    step,
    scene: SCENES[step],
    gauge: Math.round(94 * at(0) * 100) / 100,
    compare: at(1),
    invoice: at(2),
    cap: at(3),
    logRows: 5 * at(4),
    recovered: at(5),
    chart: at(6),
    costLine: at(7),
    attachments: at(8),
  };
}
