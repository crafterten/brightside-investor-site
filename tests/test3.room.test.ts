import { describe, expect, it } from "vitest";
import { fullView as roomView, OLD_STEPS as TEST3_STEPS } from "@/lib/test3/room";

describe("roomView", () => {
  it("has 8 steps", () => expect(TEST3_STEPS).toBe(8));
  it("clamps", () => {
    expect(roomView(-1)).toEqual(roomView(0));
    expect(roomView(99)).toEqual(roomView(8));
  });
  it("starts outside the room", () => {
    expect(roomView(0).pull).toBe(1);
    expect(roomView(0).active).toBe(-1);
  });
  it("is inside facing pane 0 at the end of step 1 (p = 2)", () => {
    const v = roomView(2);
    expect(v.pull).toBe(0);
    expect(v.angle).toBeCloseTo(0, 6);
    expect(v.active).toBe(0);
  });
  it("faces pane k-1 at the end of step k (p = k + 1)", () => {
    for (let k = 2; k <= 6; k++) {
      expect(roomView(k + 1).angle).toBeCloseTo(-(k - 1) * 60, 6);
      expect(roomView(k + 1).active).toBe(k - 1);
    }
  });
  it("pulls back out for the caution step", () => {
    expect(roomView(8).pull).toBe(1);
    expect(roomView(8).active).toBe(-1);
    expect(roomView(7.5).step).toBe(7);
  });
});
