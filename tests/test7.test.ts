import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST7 } from "@/content/test7";
import { brandVisual, TEST7_STEPS } from "@/lib/test7/visual";

describe("test 7 brand identity", () => {
  it("uses the owner's value proposition word for word", () => {
    expect(TEST7.valueProp).toBe(
      "We continuously generate, recover, and deliver qualified leads to small businesses, managing the entire process while giving business owners the flexibility to be as involved as they choose.",
    );
  });
  it("labels the three orbits with the three verbs of the value proposition", () => {
    for (const r of TEST7.rings) expect(TEST7.valueProp.toLowerCase()).toContain(r.toLowerCase());
  });
  it("explains exactly the site palette", () => {
    const css = readFileSync("app/globals.css", "utf8").toLowerCase();
    expect(TEST7.swatches).toHaveLength(4);
    for (const s of TEST7.swatches) expect(css, s.name).toContain(s.hex.toLowerCase());
  });
  it("has one card per step", () => expect(TEST7.steps).toHaveLength(TEST7_STEPS));
  it("spotlights the nucleus in step 1 only", () => {
    expect(brandVisual(0.5).spotlight).toBe(0);
    expect(brandVisual(2).spotlight).toBe(1);
    expect(brandVisual(3).spotlight).toBe(0);
  });
  it("traces the rings outermost first during step 2", () => {
    const mid = brandVisual(2.25).rings;
    expect(mid[0]).toBeGreaterThan(mid[2]);
    expect(brandVisual(3).rings).toEqual([1, 1, 1]);
    expect(brandVisual(4).rings).toEqual([1, 1, 1]);
  });
  it("brings the swatches in during the last step", () => {
    expect(brandVisual(4).swatches).toBe(0);
    expect(brandVisual(5).swatches).toBe(1);
    expect(brandVisual(5).rings).toEqual([0, 0, 0]);
  });
});
