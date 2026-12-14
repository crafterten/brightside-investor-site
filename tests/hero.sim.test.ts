import { describe, expect, it } from "vitest";
import {
  createDots,
  crossfadeAlpha,
  frame,
  handoffAlpha,
  ringRadius,
  spinFrame,
  spinScale,
  pickLoadedFrame,
  HERO_DURATION_MS,
} from "@/lib/hero/sim";

const dist = (x: number, y: number) => Math.hypot(x - 0.5, y - 0.5);

describe("createDots", () => {
  it("is deterministic, red, and placed in the ring band", () => {
    const a = createDots(1, 24);
    expect(a).toEqual(createDots(1, 24));
    expect(a).toHaveLength(24);
    for (const d of a) {
      expect(d.color).toBe("red");
      expect(d.caught).toBe(false);
      const r = dist(d.x, d.y);
      expect(r).toBeGreaterThanOrEqual(0.12);
      expect(r).toBeLessThanOrEqual(0.48);
    }
  });
});

describe("ringRadius", () => {
  it("starts wide and closes to the business", () => {
    expect(ringRadius(0)).toBe(0.55);
    expect(ringRadius(4000)).toBeCloseTo(0.12, 5);
    expect(ringRadius(HERO_DURATION_MS)).toBeCloseTo(0.12, 5);
  });
});

describe("frame", () => {
  const dots = createDots(7, 24);
  it("keeps every dot red before the sweep", () => {
    expect(frame(dots, 1000).every((d) => d.color === "red")).toBe(true);
  });
  it("has caught every dot by the end of the sweep", () => {
    expect(frame(dots, 4000).every((d) => d.caught && d.color === "green")).toBe(true);
  });
  it("holds every dot on the closed ring after the sweep", () => {
    frame(dots, 5000).forEach((d) => expect(dist(d.x, d.y)).toBeCloseTo(0.12, 5));
  });
  it("does not mutate its input", () => {
    const copy = structuredClone(dots);
    frame(dots, 3000);
    expect(dots).toEqual(copy);
  });
});

describe("handoffAlpha", () => {
  it("brings the spinning atom in once the green ring has closed", () => {
    expect(handoffAlpha(3999)).toBe(0);
    expect(handoffAlpha(4300)).toBe(1);
  });
});

describe("spinFrame", () => {
  it("runs the atom frames from the first to the last, in order", () => {
    expect(spinFrame(4000, 49)).toBe(0);
    expect(spinFrame(5600, 49)).toBe(48);
    expect(spinFrame(HERO_DURATION_MS, 49)).toBe(48);
    let prev = 0;
    for (let t = 4000; t <= 5600; t += 40) {
      const f = spinFrame(t, 49);
      expect(f).toBeGreaterThanOrEqual(prev);
      prev = f;
    }
  });
});

describe("crossfadeAlpha", () => {
  it("swaps in the static logo only after the spin ends", () => {
    expect(crossfadeAlpha(5599)).toBe(0);
    expect(crossfadeAlpha(HERO_DURATION_MS)).toBe(1);
  });
});

describe("advanceClock", () => {
  it("caps one frame's step so a hidden tab does not skip the intro", async () => {
    const { advanceClock, MAX_FRAME_MS } = await import("@/lib/hero/sim");
    expect(advanceClock(0, 6000)).toBe(MAX_FRAME_MS);
    expect(advanceClock(0, 16)).toBe(16);
    expect(advanceClock(HERO_DURATION_MS - 5, 16)).toBe(HERO_DURATION_MS);
  });
});

describe("slow-network fallback", () => {
  it("uses the nearest earlier frame that has loaded", () => {
    const loaded = [true, true, false, true, false, false];
    expect(pickLoadedFrame(5, loaded)).toBe(3);
    expect(pickLoadedFrame(2, loaded)).toBe(1);
  });
  it("returns -1 when no frame up to the target has loaded", () => {
    expect(pickLoadedFrame(3, [false, false, false, false])).toBe(-1);
  });
  it("grows the static logo from the closed ring's size to full, like the render", () => {
    expect(spinScale(4000)).toBeCloseTo(0.323, 3);
    expect(spinScale(5600)).toBe(1);
    expect(spinScale(4800)).toBeGreaterThan(0.323);
    expect(spinScale(4800)).toBeLessThan(1);
  });
});
