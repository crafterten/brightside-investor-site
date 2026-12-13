/** Returns the rule violations in a piece of rendered copy; empty means it passes. */
export function checkCopy(text: string): string[] {
  const problems: string[] = [];
  if (text.includes("\u2014")) problems.push("em dash");
  if (/\b62\s?%/.test(text) && /unanswered|go unanswered|calls/i.test(text))
    problems.push("banned stat: 62%");
  if (/\b98\s?%/.test(text) && /open/i.test(text)) problems.push("banned stat: 98%");
  if (/\$?126,?000|\$126k/i.test(text) && !/directional/i.test(text))
    problems.push('126k needs "directional"');
  return problems;
}
