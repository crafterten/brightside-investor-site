import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SECTIONS } from "@/content/sections";
import { StorySections } from "@/components/sections/StorySections";

const IDS = [
  "mission",
  "old-vs-new",
  "intro",
  "problem",
  "service",
  "target-customer",
  "customer-preferences",
  "mvp",
  "pricing",
  "brand-identity",
  "marketing-campaign",
  "relationships",
];

describe("section outline", () => {
  it("lists every section in story order", () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(IDS);
  });

  it("numbers the 8 tests 1..8 in order", () => {
    const tests = SECTIONS.filter((s) => s.kind === "test");
    expect(tests.map((s) => s.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("renders every section in DOM order", () => {
    const { container } = render(<StorySections />);
    const ids = Array.from(container.querySelectorAll("section[id]")).map((el) => el.id);
    expect(ids).toEqual(IDS);
  });
});
