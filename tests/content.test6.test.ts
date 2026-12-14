import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST6 } from "@/content/test6";
import { TEST6_STEPS } from "@/lib/test6/visual";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");
const urls = new Set(Array.from(doc.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));

describe("test 6 content", () => {
  it("has one card per step", () => expect(TEST6.steps).toHaveLength(TEST6_STEPS));
  it("quotes the offer verbatim", () => expect(doc).toContain(`"${TEST6.offer}"`));
  const stats = TEST6.steps.flatMap((s) => s.stats);
  it("quotes every stat verbatim from the doc", () => {
    for (const st of stats) expect(doc, st.id).toContain(st.docLine);
  });
  it("links only urls the doc uses", () => {
    for (const st of stats) for (const s of st.sources) expect(urls.has(s.url), s.url).toBe(true);
  });
  it("charts the section 3 prices", () => {
    expect(TEST6.prices.map((r) => r.ours)).toEqual([
      [50, 90],
      [40, 75],
      [75, 150],
      [30, 60],
      [100, 175],
      [40, 75],
    ]);
  });
  it("charts only market numbers the doc states", () => {
    for (const r of TEST6.prices) {
      if (r.lsa) expect(doc, r.name).toContain(`$${r.lsa.toFixed(2)}`.replace(/\.00$/, ""));
      if (r.market) for (const n of r.market.range) expect(doc, r.name).toContain(`$${n}`);
    }
  });
  it("one lead at the lowest price covers our cost per client", () => {
    expect(doc).toContain("Our cost per client is under $30");
    expect(Math.min(...TEST6.prices.map((r) => r.ours[0]))).toBeGreaterThanOrEqual(TEST6.costPerClient);
  });
  it("ends on the doc's own caveat", () => expect(doc).toContain(TEST6.result.note));
});
