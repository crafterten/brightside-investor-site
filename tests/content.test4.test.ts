import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST4 } from "@/content/test4";
import { TEST4_STEPS } from "@/lib/test4/pitch";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");
const urls = new Set(Array.from(doc.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));

describe("test 4 content", () => {
  it("asks the question", () => {
    expect(TEST4.question).toBe("What do our customers want to hear?");
  });
  it("has one card per step", () => {
    expect(TEST4.steps).toHaveLength(TEST4_STEPS);
  });
  it("pairs five agency lines with five of ours", () => {
    expect(TEST4.lines).toHaveLength(5);
    for (const l of TEST4.lines) expect(l.agency && l.ours).toBeTruthy();
  });
  it("takes our pitch lines from the doc's offer", () => {
    expect(doc).toContain("$0 in monthly retainers");
    expect(doc).toContain("up to a monthly cap you control");
    expect(doc).toContain("attach call recordings and a lead log to every Friday charge");
    expect(doc).toContain("AI receptionist only takes overflow and after-hours calls");
  });
  const stats = TEST4.steps.flatMap((s) => s.stats);
  it("quotes every stat verbatim from the doc", () => {
    expect(stats.length).toBeGreaterThanOrEqual(10);
    for (const st of stats) expect(doc, st.id).toContain(st.docLine);
  });
  it("links only urls the doc uses", () => {
    for (const st of stats) for (const s of st.sources) expect(urls.has(s.url), s.url).toBe(true);
  });
  it("quotes vcita's 2025 figures, not 2023", () => {
    expect(JSON.stringify(TEST4)).not.toContain("67%");
  });
});
