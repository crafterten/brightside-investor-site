/** Returns the rule violations in a piece of rendered copy; empty means it passes. */
export function checkCopy(text: string): string[] {
  const problems: string[] = [];
  if (text.includes("\u2014")) problems.push("em dash");
  // banned stats are judged sentence by sentence, so an unrelated 62% or 98% elsewhere on the page passes
  const sentences = text.split(/(?<=[.!?])\s+|\n+/);
  if (sentences.some((s) => /\b62\s?%/.test(s) && /unanswered|calls/i.test(s))) problems.push("banned stat: 62%");
  if (sentences.some((s) => /\b98\s?%/.test(s) && /open/i.test(s))) problems.push("banned stat: 98%");
  if (/\$?126,?000|\$126k/i.test(text) && !/directional/i.test(text))
    problems.push('126k needs "directional"');
  return problems;
}
