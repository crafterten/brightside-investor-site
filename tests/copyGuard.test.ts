import { describe, expect, it } from "vitest";
import { checkCopy } from "@/lib/copyGuard";

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object")
    Object.entries(value).forEach(([k, v]) => {
      if (k !== "docLine" && k !== "url") collectStrings(v, out);
    });
  return out;
}

describe("checkCopy", () => {
  it("flags em dashes", () => {
    expect(checkCopy("We catch leads — fast")).toContain("em dash");
  });
  it("flags banned stats", () => {
    expect(checkCopy("62% of calls go unanswered")).toContain("banned stat: 62%");
    expect(checkCopy("98% of texts are opened")).toContain("banned stat: 98%");
    // a different 98% stat, with "open" in another sentence, is fine
    expect(checkCopy("98% of owners are responsible for marketing decisions. We open with results.")).toEqual([]);
  });
  it("requires $126,000 to be labeled directional", () => {
    expect(checkCopy("$126,000 lost per year")).toContain('126k needs "directional"');
    expect(checkCopy("$126,000 lost per year (directional only)")).toEqual([]);
  });
  it("passes the hero headline", () => {
    expect(checkCopy("Welcome to the Brightside, we catch the leads you drop.")).toEqual([]);
  });
});

describe("copy guard", () => {
  it("every rendered content string passes", () => {
    const modules = Object.values(
      import.meta.glob("../content/**/*.ts", { eager: true }),
    );
    expect(modules.length).toBeGreaterThan(0);
    const bad = modules
      .flatMap((m) => collectStrings(m))
      .map((s) => [s, checkCopy(s)] as const)
      .filter(([, v]) => v.length > 0);
    expect(bad).toEqual([]);
  });
});
