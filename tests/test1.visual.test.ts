import { describe, expect, it } from "vitest";
import { fullVisual as problemVisual } from "@/lib/test1/visual";

const count = (p: number, s: string) => problemVisual(p).cells.filter((c) => c === s).length;

describe("problemVisual", () => {
  it("progress clamps", () => {
    expect(problemVisual(-1)).toEqual(problemVisual(0));
    expect(problemVisual(9)).toEqual(problemVisual(6));
  });
  it("always has 100 cells", () => {
    for (const p of [0, 0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6]) expect(problemVisual(p).cells).toHaveLength(100);
  });
  it("starts with no red and fills to 48 missed calls", () => {
    expect(count(0, "red")).toBe(0);
    expect(count(1, "red")).toBe(48);
  });
  it("shows 69 of 100 missed calls with no callback", () => {
    expect(count(2, "red")).toBe(69);
    expect(count(2, "green")).toBe(31);
  });
  it("shows weekday and weekend bars", () => {
    const bars = problemVisual(3).bars.map((b) => [b.label, b.value]);
    expect(bars).toEqual([
      ["Weekdays", 18],
      ["Weekends", 41],
    ]);
  });
  it("lights 3 of 100 for voicemail", () => {
    expect(count(4, "yellow")).toBe(3);
  });
  it("shows the online bars", () => {
    expect(problemVisual(5).bars.map((b) => [b.label, b.value])).toEqual([
      ["Have a website", 83],
      ["Keep it up", 41],
      ["Have a Google Business Profile", 85],
      ["Keep it up", 35],
    ]);
  });
  it("ends on the 65.9% LSA bar", () => {
    expect(problemVisual(6).bars.map((b) => b.value)).toEqual([65.9]);
  });
  it("reversible: pure function of progress", () => {
    const a = problemVisual(0.5);
    problemVisual(5);
    expect(problemVisual(0.5)).toEqual(a);
  });
});
