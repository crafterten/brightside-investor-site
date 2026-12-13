export const TEST3_STEPS = 8;
export const PANES = 6;

export type RoomView = {
  step: number;
  /** room rotation in degrees; pane i faces the viewer at angle -i*60 */
  angle: number;
  /** 0 = camera inside the room, 1 = pulled back to an overview */
  pull: number;
  /** pane facing the viewer, or -1 when looking at the whole room */
  active: number;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const ease = (local: number) => smooth(clamp01(local / 0.6));

/**
 * Pure: camera for Test 3 at scroll progress p in [0, 8].
 * Step 0: overview. Step 1: move inside facing pane 0. Steps 2-6: turn to panes 1-5. Step 7: pull back out.
 */
export function roomView(progress: number): RoomView {
  const p = Math.min(TEST3_STEPS, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const e = ease(p - step);
  if (step === 0) return { step, angle: 0, pull: 1, active: -1 };
  if (step === 1) return { step, angle: 0, pull: 1 - e, active: 0 };
  if (step <= 6) {
    const from = -(step - 2) * 60;
    return { step, angle: from - 60 * e, pull: 0, active: e < 0.5 ? step - 2 : step - 1 };
  }
  return { step, angle: -300, pull: e, active: -1 };
}
