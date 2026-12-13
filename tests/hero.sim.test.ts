import { describe, expect, it } from "vitest";
import {
  createDots,
  crossfadeAlpha,
  frame,
  ringRadius,
  HERO_DURATION_MS,
} from "@/lib/hero/sim";
import { LOGO_ANCHORS } from "@/lib/hero/logoAnchors";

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
  it("lands each dot on a logo figure after settling", () => {
    frame(dots, 5000).forEach((d, i) => {
      const a = LOGO_ANCHORS[i % LOGO_ANCHORS.length];
      expect(Math.hypot(d.x - a.x, d.y - a.y)).toBeLessThan(0.01);
    });
  });
  it("does not mutate its input", () => {
    const copy = structuredClone(dots);
    frame(dots, 3000);
    expect(dots).toEqual(copy);
  });
});

describe("crossfadeAlpha", () => {
  it("is 0 before the crossfade and 1 at the end", () => {
    expect(crossfadeAlpha(4999)).toBe(0);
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
