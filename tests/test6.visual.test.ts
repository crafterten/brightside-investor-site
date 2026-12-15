import { describe, expect, it } from "vitest";
import { fullVisual as pricingVisual, OLD_STEPS as TEST6_STEPS } from "@/lib/test6/visual";

describe("test 6 visual", () => {
  it("has 9 steps with the scene order gauge, compare, invoice x2, log x2, chart x2, invoice", () => {
    expect(TEST6_STEPS).toBe(9);
    const scenes = Array.from({ length: 9 }, (_, k) => pricingVisual(k + 0.99).scene);
    expect(scenes).toEqual(["gauge", "compare", "invoice", "invoice", "log", "log", "chart", "chart", "invoice"]);
  });
  it("fills the gauge to 94 during step 0", () => {
    expect(pricingVisual(0).gauge).toBe(0);
    expect(pricingVisual(1).gauge).toBe(94);
  });
  it("reveals the log rows one by one in step 4, then the recovered call in step 5", () => {
    expect(pricingVisual(4).logRows).toBe(0);
    expect(pricingVisual(5).logRows).toBe(5);
    expect(pricingVisual(5).recovered).toBe(0);
    expect(pricingVisual(6).recovered).toBe(1);
  });
  it("grows the chart in step 6 and draws the $30 line in step 7", () => {
    expect(pricingVisual(7).chart).toBe(1);
    expect(pricingVisual(7).costLine).toBe(0);
    expect(pricingVisual(8).costLine).toBe(1);
  });
  it("highlights the cap in step 3 and the attachments in step 8", () => {
    expect(pricingVisual(3).cap).toBe(0);
    expect(pricingVisual(4).cap).toBe(1);
    expect(pricingVisual(8.99).attachments).toBeGreaterThan(0.9);
    expect(pricingVisual(4).attachments).toBe(0);
  });
});
