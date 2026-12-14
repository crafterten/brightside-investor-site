import { mkdirSync, writeFileSync } from "node:fs";
import { test, type Page } from "@playwright/test";

/**
 * EXPORT=1 npx playwright test export-text
 * Writes docs/review/site-text.md: every piece of visible text, in page order, step by step,
 * with a screenshot per step and a design-notes slot under each.
 */
test.skip(!process.env.EXPORT, "export only: npm run export:text");
test.setTimeout(300_000);

const OUT = process.env.EXPORT_DIR ?? "docs/review";
const SHOTS = `${OUT}/shots`;
// EXPORT_FILE lets a fresh baseline be written next to an edited copy without overwriting it

const PINNED: Record<string, string> = {
  problem: "test1",
  service: "test2",
  "target-customer": "test3",
  "customer-preferences": "test4",
  pricing: "test6",
  "brand-identity": "test7",
  "marketing-campaign": "test8",
};

/** visible text lines under a root: skips display:none, visibility:hidden, and anything faded below 15% */
async function visibleLines(page: Page, selector: string) {
  return page.evaluate((selector) => {
    const root = document.querySelector(selector);
    if (!root) return [];
    const out: string[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = walker.nextNode())) {
      const t = (n.textContent ?? "").replace(/\s+/g, " ").trim();
      if (!t) continue;
      let el = n.parentElement;
      let op = 1;
      let ok = true;
      while (el && el !== document.body) {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") {
          ok = false;
          break;
        }
        op *= parseFloat(cs.opacity || "1");
        el = el.parentElement;
      }
      if (ok && op > 0.15 && out[out.length - 1] !== t) out.push(t);
    }
    return out;
  }, selector);
}

/** a text card as markdown: headline bold, paragraphs, bullets, quotes, and a sources line */
async function cardMd(page: Page, selector: string) {
  return page.evaluate((selector) => {
    const card = document.querySelector(selector);
    if (!card) return "";
    const clean = (s: string) => s.replace(/\s+/g, " ").trim();
    const lines: string[] = [];
    for (const el of Array.from(card.children) as HTMLElement[]) {
      const cls = el.className.toString();
      if (/count/.test(cls)) continue;
      if (el.querySelector("a[href^='http']") && !/^(UL|OL)$/.test(el.tagName)) {
        lines.push(`*Sources: ${clean(el.innerText)}*`);
      } else if (el.tagName === "H3") lines.push(`**${clean(el.innerText)}**`);
      else if (el.tagName === "BLOCKQUOTE") lines.push(`> ${clean(el.innerText)}`);
      else if (el.tagName === "UL" || el.tagName === "OL")
        for (const li of Array.from(el.children) as HTMLElement[]) lines.push(`- ${clean(li.innerText)}`);
      else if (clean(el.innerText)) lines.push(clean(el.innerText));
    }
    return lines.join("\n\n");
  }, selector);
}

/** one line per visual; glue units like "%" back onto their number */
const joinVisual = (lines: string[]) =>
  lines.length ? [lines.reduce((acc, l) => (/^%/.test(l) || /#$/.test(acc) ? acc + l : acc ? `${acc} | ${l}` : l), "")] : [];

const notes = (id: string) => `<!-- id: ${id} -->\n**Design notes:**\n\n> \n`;
const textBlock = (id: string, lines: string[]) =>
  lines.length ? `<!-- id: ${id} -->\n${lines.map((l) => `- ${l}`).join("\n")}\n` : "";

test("export site text", async ({ page }) => {
  mkdirSync(SHOTS, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  const md: string[] = [
    "# Brightside site text and design review",
    "",
    "Edit any text in place. Leave design notes under **Design notes:** (after the `>`).",
    "Don't touch the `<!-- id: ... -->` lines; they tell Claude where each piece lives.",
    "",
    "Lines in a **Visual** list are text inside the animation (captions, labels), joined with `|`. A label that repeats on every step only needs editing once.",
    "Stat lines in cards are rewrites of the doc's numbers; if you change one, keep the number and source the same or tell Claude why.",
    "*Sources* lines are generated from the source links, so edit those only to flag a problem.",
    "",
    "---",
    "",
  ];

  // hero: let the intro animation finish
  await page.goto("/");
  await page.locator('[data-hero-state="done"]').waitFor({ timeout: 30_000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${SHOTS}/hero.png` });
  md.push("## Hero", "", "![hero](shots/hero.png)", "", textBlock("hero", await visibleLines(page, "[data-hero-state]")), notes("hero.design"), "---", "");

  const sections: string[] = await page.evaluate(() => Array.from(document.querySelectorAll("main section[id]"), (s) => s.id));
  for (const id of sections) {
    const pin = PINNED[id];
    const head = await visibleLines(page, `#${id} > header`);
    const title = await page.locator(`#${id} h2`).first().innerText();
    md.push(`## ${title}`, "");

    if (!pin) {
      await page.evaluate((id) => document.getElementById(id)!.scrollIntoView(), id);
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${SHOTS}/${id}.png` });
      md.push(`![${id}](shots/${id}.png)`, "", textBlock(`${id}.text`, await visibleLines(page, `#${id}`)), notes(`${id}.design`), "---", "");
      continue;
    }

    md.push(textBlock(`${id}.header`, head));
    const steps = await page.locator(`[data-${pin}-card]`).count();
    for (let k = 0; k < steps; k++) {
      await page.evaluate(
        ([pin, k]) => {
          const el = document.querySelector(`[data-${pin}-pin]`)!.parentElement!;
          window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + (Number(k) + 0.75) * window.innerHeight);
        },
        [pin, String(k)],
      );
      await page.waitForTimeout(700);
      const shot = `${id}-step${k + 1}.png`;
      await page.screenshot({ path: `${SHOTS}/${shot}` });
      md.push(
        `### Step ${k + 1} of ${steps}`,
        "",
        `![${id} step ${k + 1}](shots/${shot})`,
        "",
        "**Visual**",
        "",
        textBlock(`${id}.step${k + 1}.visual`, joinVisual(await visibleLines(page, `[data-${pin}-visual]`))),
        "**Card**",
        "",
        `<!-- id: ${id}.step${k + 1}.card -->`,
        await cardMd(page, `[data-${pin}-card="${k}"]`),
        "",
        notes(`${id}.step${k + 1}.design`),
      );
    }
    const result = await visibleLines(page, `#${id} [class*=result]`);
    if (result.length) md.push("### Result", "", textBlock(`${id}.result`, result));
    md.push(notes(`${id}.design`), "---", "");
  }

  writeFileSync(`${OUT}/${process.env.EXPORT_FILE ?? "site-text.md"}`, md.join("\n").replace(/\n{3,}/g, "\n\n"));
});
