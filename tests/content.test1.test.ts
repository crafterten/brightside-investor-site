import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST1 } from "@/content/test1";
import { INTRO } from "@/content/intro";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");

describe("test 1 content", () => {
  it("asks the approved question", () => {
    expect(TEST1.question).toBe(
      "Do small home-service businesses lose leads they already have because they can't answer every call or keep up online?",
    );
  });

  it("has the six steps in story order", () => {
    expect(TEST1.steps.map((s) => s.visual)).toEqual([
      "grid-missed",
      "grid-callback",
      "week",
      "voicemail",
      "online",
      "lsa",
    ]);
  });

  const stats = TEST1.steps.flatMap((s) => s.stats);

  it("every url is in the doc", () => {
    const urls = new Set(Array.from(doc.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));
    for (const st of stats) for (const src of st.sources) expect(urls.has(src.url), src.url).toBe(true);
  });

  it("every docLine is quoted verbatim from the doc", () => {
    for (const st of stats) expect(doc, st.id).toContain(st.docLine);
  });
});

describe("intro content", () => {
  it("has a title and body", () => {
    expect(INTRO.title).toBe("Our hypothesis tests");
    expect(INTRO.body.length).toBeGreaterThan(0);
  });
});
