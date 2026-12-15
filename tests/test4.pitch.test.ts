import { describe, expect, it } from "vitest";
import { fullVisual as pitchVisual, OLD_STEPS as TEST4_STEPS, LINE_EDIT_STEP } from "@/lib/test4/pitch";

describe("test 4 pitch card", () => {
  it("has 7 steps and edits each of the 5 lines at its own step", () => {
    expect(TEST4_STEPS).toBe(7);
    expect([...LINE_EDIT_STEP].sort()).toEqual([1, 2, 3, 4, 5]);
  });
  it("starts with the agency pitch untouched", () => {
    const v = pitchVisual(0);
    expect(v.step).toBe(0);
    expect(v.lines.every((l) => l === 0)).toBe(true);
    expect(v.final).toBe(0);
  });
  it("finishes a line's edit by the end of its step and keeps it", () => {
    for (let i = 0; i < 5; i++) {
      const s = LINE_EDIT_STEP[i];
      expect(pitchVisual(s).lines[i], `before ${i}`).toBe(0);
      expect(pitchVisual(s + 1).lines[i], `after ${i}`).toBe(1);
      expect(pitchVisual(7).lines[i]).toBe(1);
    }
  });
  it("edits mid-step, scrubbed", () => {
    const v = pitchVisual(LINE_EDIT_STEP[1] + 0.3);
    expect(v.lines[1]).toBeGreaterThan(0);
    expect(v.lines[1]).toBeLessThan(1);
  });
  it("turns into our pitch only in the last step", () => {
    expect(pitchVisual(6).final).toBe(0);
    expect(pitchVisual(7).final).toBe(1);
    expect(pitchVisual(6.9).step).toBe(6);
  });
  it("clamps out of range progress", () => {
    expect(pitchVisual(-3).step).toBe(0);
    expect(pitchVisual(99).step).toBe(6);
  });
});
