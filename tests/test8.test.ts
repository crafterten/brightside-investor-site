import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST8 } from "@/content/test8";
import { funnel, fullVisual as marketingVisual, TEST8_STEPS as CARDS } from "@/lib/test8/visual";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");
const urls = new Set(Array.from(doc.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));

describe("test 8 marketing campaign", () => {
  // the doc says Georgia; the site now says local, by the owner's request (2026-12-15)
  it("follows the doc's plan", () => expect(doc).toContain(TEST8.plan.replace("local contractors", "Georgia contractors")));
  it("has 90-day objectives and named channels", () => {
    expect(TEST8.objectives).toHaveLength(3);
    expect(TEST8.channels.length).toBeGreaterThan(2);
  });
  it("targets the six trades from test 3", () => expect(TEST8.trades).toHaveLength(6));
  it("has one card per step", () => expect(TEST8.steps).toHaveLength(CARDS));
  const stats = TEST8.steps.flatMap((s) => s.stats);
  it("quotes every stat verbatim from the doc", () => {
    for (const st of stats) expect(doc, st.id).toContain(st.docLine);
  });
  it("links only urls the doc uses", () => {
    for (const st of stats) for (const s of st.sources) expect(urls.has(s.url), s.url).toBe(true);
  });
  it("ends on the doc's own caution", () => expect(doc).toContain(TEST8.result.note));
  it("funnel math matches the card: 1,000 verified dials reach 133 and book 3 or 4", () => {
    const f = funnel(1000);
    expect(f.conversations).toBe(133);
    expect(f.meetings).toBeGreaterThanOrEqual(3);
    expect(f.meetings).toBeLessThanOrEqual(4);
    expect(TEST8.steps[2].detail).toContain("133");
  });
  it("shows one scene per step and is finished at the top", () => {
    expect(Array.from({ length: 6 }, (_, k) => marketingVisual(k + 0.99).scene)).toEqual([
      "list",
      "script",
      "funnel",
      "week",
      "sequence",
      "referral",
    ]);
    expect(marketingVisual(0).t).toBe(1);
    expect(marketingVisual(2.2).t).toBeGreaterThan(0);
    expect(marketingVisual(2.2).t).toBeLessThan(1);
    expect(marketingVisual(3).t).toBe(1);
  });
});
