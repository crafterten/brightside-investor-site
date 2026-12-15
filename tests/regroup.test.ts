import { describe, expect, it } from "vitest";
import { regroup } from "@/lib/regroup";
import { problemVisual, STEP_COUNT } from "@/lib/test1/visual";
import { serviceVisual, TEST2_STEPS } from "@/lib/test2/visual";
import { roomView, TEST3_STEPS } from "@/lib/test3/room";
import { pitchVisual, TEST4_STEPS } from "@/lib/test4/pitch";
import { pricingVisual, TEST6_STEPS } from "@/lib/test6/visual";
import { brandVisual, TEST7_STEPS } from "@/lib/test7/visual";
import { marketingVisual, TEST8_STEPS } from "@/lib/test8/visual";
import { TEST1 } from "@/content/test1";
import { TEST2 } from "@/content/test2";
import { TEST3 } from "@/content/test3";
import { TEST4 } from "@/content/test4";
import { TEST6 } from "@/content/test6";
import { TEST7 } from "@/content/test7";
import { TEST8 } from "@/content/test8";

describe("regroup", () => {
  const G = [[0], [1, 2, 3], [5]];
  it("maps each new step onto its run of original steps", () => {
    expect(regroup(1, G)).toEqual({ step: 0, old: 1 });
    expect(regroup(1.5, G)).toEqual({ step: 1, old: 2.5 });
    expect(regroup(2, G)).toEqual({ step: 1, old: 4 });
    expect(regroup(3, G)).toEqual({ step: 2, old: 6 });
  });
  it("skips cut steps and clamps", () => {
    expect(regroup(2.5, G).old).toBeCloseTo(5.5, 9);
    expect(regroup(-1, G).step).toBe(0);
    expect(regroup(99, G)).toEqual({ step: 2, old: 6 });
  });
});

describe("shortened sections", () => {
  const cases = [
    ["Problem", STEP_COUNT, TEST1.steps.length, problemVisual],
    ["Service", TEST2_STEPS, TEST2.steps.length, serviceVisual],
    ["Target customer", TEST3_STEPS, TEST3.steps.length, roomView],
    ["Customer preferences", TEST4_STEPS, TEST4.steps.length, pitchVisual],
    ["Pricing", TEST6_STEPS, TEST6.steps.length, pricingVisual],
    ["Brand", TEST7_STEPS, TEST7.steps.length, brandVisual],
    ["Marketing", TEST8_STEPS, TEST8.steps.length, marketingVisual],
  ] as const;
  for (const [name, steps, cards, visual] of cases)
    it(`${name}: one card per step, and the step index follows the cards`, () => {
      expect(cards).toBe(steps);
      for (let k = 0; k < steps; k++) expect((visual as (p: number) => { step: number })(k + 0.5).step).toBe(k);
    });
  it("cuts the page from 49 scroll steps to 26", () => {
    expect(STEP_COUNT + TEST2_STEPS + TEST3_STEPS + TEST4_STEPS + TEST6_STEPS + TEST7_STEPS + TEST8_STEPS).toBe(26);
  });
});
