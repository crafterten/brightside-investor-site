import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST2 } from "@/content/test2";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");
const extra = readFileSync("content/extra/brightlocal-localseo-stats.txt", "utf8");
const linksIn = (t: string) => new Set(Array.from(t.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));
const docUrls = linksIn(doc);
const extraUrls = linksIn(extra);

describe("test 2 content", () => {
  it("asks the layout's question", () => {
    expect(TEST2.question).toBe(
      "Does improving digital presence and accessibility to customers increase leads?",
    );
  });

  it("has five customer groups in layout order", () => {
    expect(TEST2.groups.map((g) => g.label)).toEqual([
      "Customers asking AI",
      "Customers looking for a website",
      "Customers hitting voicemail",
      "Customers who do not want to call",
      "Customers who do not trust your business yet",
    ]);
  });

  it("has 3 attach steps, then every service on one card, then speed", () => {
    expect(TEST2.steps.map((s) => s.id)).toEqual(["groups", "dock", "ropes", "speed"]);
    expect(TEST2.steps[2].picks?.map((p) => p.group)).toEqual([0, 1, 2, 3, 4]);
  });

  const stats = TEST2.steps.flatMap((s) => s.stats);

  it("quotes every stat verbatim from its origin", () => {
    for (const st of stats) {
      const src = st.origin === "brightsite" ? extra : doc;
      expect(src, st.id).toContain(st.docLine);
    }
  });

  it("links every source to a url from its origin", () => {
    for (const st of stats)
      for (const s of st.sources) {
        const urls = st.origin === "brightsite" ? extraUrls : docUrls;
        expect(urls.has(s.url), s.url).toBe(true);
      }
  });

  it("is honest about the verdict", () => {
    expect(TEST2.result.verdict).toBe("Partly supported.");
  });
});
