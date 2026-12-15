import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST3 } from "@/content/test3";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");
const urls = new Set(Array.from(doc.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));

describe("test 3 content", () => {
  it("asks the question", () => {
    expect(TEST3.question).toBe("Which businesses would pay the most for this?");
  });
  it("ranks the doc's six industries in order", () => {
    expect(TEST3.industries.map((i) => [i.rank, i.name, i.price])).toEqual([
      [1, "HVAC", "$50–$90"],
      [2, "Plumbing", "$40–$75"],
      [3, "Roofing and storm restoration", "$75–$150"],
      [4, "Pest control and termites", "$30–$60"],
      [5, "Damage restoration", "$100–$175"],
      [6, "Electrical", "$40–$75"],
    ]);
  });
  it("has 3 steps: criteria, ranks 1-3, ranks 4-6 with the poor fits", () => {
    expect(TEST3.steps.map((s) => s.kind)).toEqual(["criteria", "group", "group"]);
    expect(TEST3.steps.flatMap((s) => s.industries ?? [])).toEqual([0, 1, 2, 3, 4, 5]);
  });
  it("is national: no Georgia-only facts", () => {
    expect(JSON.stringify(TEST3)).not.toMatch(/Georgia|Atlanta/);
  });
  it("profiles the owner with sourced demographics and psychographics", () => {
    const owner = readFileSync("content/extra/owner-sources.md", "utf8");
    const ownerUrls = new Set(Array.from(owner.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));
    const p = [...TEST3.profile.demographic, ...TEST3.profile.psychographic];
    expect(TEST3.profile.demographic.length).toBeGreaterThanOrEqual(3);
    expect(TEST3.profile.psychographic.length).toBeGreaterThanOrEqual(3);
    for (const st of p) {
      expect(owner, st.id).toContain(st.docLine);
      for (const s of st.sources) expect(ownerUrls.has(s.url), s.url).toBe(true);
    }
  });
  const stats = [
    ...TEST3.criteria.stats,
    ...TEST3.industries.flatMap((i) => i.facts),
    ...TEST3.caution.items.map((c) => c.stat),
  ];
  it("quotes every stat verbatim from the doc", () => {
    for (const st of stats) expect(doc, st.id).toContain(st.docLine);
  });
  it("links only urls the doc uses", () => {
    for (const st of stats) for (const s of st.sources) expect(urls.has(s.url), s.url).toBe(true);
  });
  it("labels prices as estimates", () => {
    expect(TEST3.priceNote).toMatch(/estimate/i);
  });
  it("ends on the doc's own conclusion", () => {
    expect(TEST3.result.verdict).toBe("Supported.");
    // the doc says "Atlanta's spring hail season"; the site is national by the owner's request (2026-12-15)
    expect(doc).toContain(TEST3.result.note.replace("before spring", "before Atlanta's spring"));
  });
});

describe("test 3 photos", () => {
  it("every industry has a photo file", async () => {
    const { existsSync } = await import("node:fs");
    for (const ind of TEST3.industries) {
      expect(ind.photo.src, ind.name).toBeTruthy();
      expect(existsSync("public" + ind.photo.src), ind.photo.src!).toBe(true);
    }
  });
});
