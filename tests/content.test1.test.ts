import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TEST1 } from "@/content/test1";
import { INTRO } from "@/content/intro";

const doc = readFileSync("content/source.md", "utf8").replace(/\\/g, "");
// stats the owner asked for that are not in the doc; quotes and links saved when checked
const owner = readFileSync("content/extra/owner-sources.md", "utf8");
const srcOf = (origin?: string) => (origin === "owner" ? owner : doc);

describe("test 1 content", () => {
  it("asks the approved question", () => {
    expect(TEST1.question).toBe(
      "Why do small home-service businesses lose leads, and what are they lacking?",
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

  it("shows that most small businesses have a website (owner-added Clutch stat)", () => {
    const st = stats.find((x) => x.id === "website-83");
    expect(st?.origin).toBe("owner");
    expect(st?.docLine).toBe("83% of small businesses now have a website");
  });

  it("every url is in its source", () => {
    for (const st of stats) {
      const text = srcOf(st.origin);
      const urls = new Set(Array.from(text.matchAll(/\]\((https?:[^)\s]+)\)/g), (m) => m[1]));
      for (const src of st.sources) expect(urls.has(src.url), src.url).toBe(true);
    }
  });

  it("every docLine is quoted verbatim from the doc", () => {
    for (const st of stats) expect(srcOf(st.origin), st.id).toContain(st.docLine);
  });
});

describe("intro content", () => {
  it("has a title and body", () => {
    expect(INTRO.title).toBe("Our hypothesis tests");
    expect(INTRO.body.length).toBeGreaterThan(0);
  });
});
