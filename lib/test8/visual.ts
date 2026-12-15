import { regroup } from "@/lib/regroup";

/** Cards: call the owner, the opener, list and timing, follow-up and referrals. */
export const GROUPS = [[0], [1], [2, 3], [4, 5]] as const;
export const TEST8_STEPS = GROUPS.length;
export const OLD_STEPS = 6;
export type Scene8 = "list" | "script" | "funnel" | "week" | "sequence" | "referral";
export const SCENES8: Scene8[] = ["list", "script", "funnel", "week", "sequence", "referral"];

export type MarketingVisual = { step: number; scene: Scene8; /** 0..1 progress of this step's scene */ t: number };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const ease = (local: number) => smooth(clamp01(local / 0.6));

/** Pure: Test 8 scene at scroll progress p in [0, 6]. Step 0 is shown finished at p = 0. */
export function marketingVisual(progress: number): MarketingVisual {
  const { step, old } = regroup(progress, GROUPS);
  return { ...fullVisual(old), step };
}

/** The original full-length timeline, kept for its tests. */
export function fullVisual(progress: number): MarketingVisual {
  const p = Math.min(OLD_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const t = p === 0 ? 1 : step === 0 ? 1 : ease(p - step);
  return { step, scene: SCENES8[step], t };
}

/** Rough funnel from the doc's benchmarks: answer rate on a verified list, then meetings per conversation. */
export function funnel(dials: number, answerRate = 0.133, meetingRate = 0.027) {
  const conversations = Math.round(dials * answerRate);
  const meetings = Math.round(conversations * meetingRate * 10) / 10;
  return { dials, conversations, meetings };
}
