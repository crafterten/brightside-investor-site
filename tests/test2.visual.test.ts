import { describe, expect, it } from "vitest";
import { fullVisual as serviceVisual, ropePoints, DOCK, OLD_STEPS as TEST2_STEPS } from "@/lib/test2/visual";

describe("serviceVisual", () => {
  it("has 9 steps", () => expect(TEST2_STEPS).toBe(9));
  it("clamps progress", () => {
    expect(serviceVisual(-2)).toEqual(serviceVisual(0));
    expect(serviceVisual(20)).toEqual(serviceVisual(9));
  });
  it("starts with red, unattached circles and no Brightside", () => {
    const v = serviceVisual(0);
    expect(v.circles).toHaveLength(5);
    expect(v.circles.every((c) => c.color === "red" && c.extension === 0)).toBe(true);
    expect(v.brightside.opacity).toBe(0);
  });
  it("docks Brightside by the end of step 2", () => {
    const b = serviceVisual(2).brightside;
    expect(b.x).toBeCloseTo(DOCK.x, 5);
    expect(b.y).toBeCloseTo(DOCK.y, 5);
    expect(b.opacity).toBe(1);
  });
  it("has every rope out and tight, circles green, by the end of step 3", () => {
    const v = serviceVisual(3);
    for (const c of v.circles) {
      expect(c.extension).toBe(1);
      expect(c.slack).toBe(0);
      expect(c.color).toBe("green");
    }
  });
  it("ropes are slack while tightening", () => {
    expect(serviceVisual(2.5).circles.some((c) => c.slack > 0)).toBe(true);
  });
  it("tightening pulls circles closer to the center", () => {
    const r = (p: number) => {
      const c = serviceVisual(p).circles[0];
      return Math.hypot(c.x - 50, c.y - 50);
    };
    expect(r(3)).toBeLessThan(r(2));
  });
  it("highlights one group per evidence step, all on the speed step", () => {
    expect([3.5, 4.5, 5.5, 6.5, 7.5].map((p) => serviceVisual(p).active)).toEqual([0, 1, 2, 3, 4]);
    expect(serviceVisual(8.5).active).toBe(-1);
    expect(serviceVisual(8.5).step).toBe(8);
  });
});

describe("ropePoints", () => {
  it("is a straight segment when tight", () => {
    const pts = ropePoints({ x: 0, y: 0 }, { x: 10, y: 0 }, 1, 0, 3);
    expect(pts[0]).toEqual({ x: 0, y: 0 });
    expect(pts.at(-1)!.x).toBeCloseTo(10, 6);
    expect(pts.every((p) => Math.abs(p.y) < 1e-9)).toBe(true);
  });
  it("wobbles off the line when slack", () => {
    const pts = ropePoints({ x: 0, y: 0 }, { x: 10, y: 0 }, 1, 1, 3);
    expect(Math.max(...pts.map((p) => Math.abs(p.y)))).toBeGreaterThan(0.1);
  });
  it("only reaches part way while extending", () => {
    const pts = ropePoints({ x: 0, y: 0 }, { x: 10, y: 0 }, 0.5, 0, 0);
    expect(pts.at(-1)!.x).toBeCloseTo(5, 6);
  });
});
