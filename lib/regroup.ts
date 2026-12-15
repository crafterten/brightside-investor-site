/**
 * Plays a longer scroll animation in fewer steps. Each new step covers a run of the
 * original steps (`groups[k]`, original step indexes in order), so a merged card plays
 * every original change it stands for, and a cut step is simply never listed.
 *
 * Returns the new step index and the matching progress on the original timeline.
 */
export function regroup(progress: number, groups: readonly (readonly number[])[]): { step: number; old: number } {
  const p = Math.min(groups.length, Math.max(0, progress));
  const step = p === 0 ? 0 : Math.ceil(p) - 1;
  const g = groups[step];
  // a hair past the group's start, so a group that doesn't begin at 0 opens on its own first frame
  const f = Math.max(p - step, 1e-6);
  const span = g[g.length - 1] - g[0] + 1;
  return { step, old: g[0] + f * span };
}
