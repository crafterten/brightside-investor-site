import { test, expect } from "@playwright/test";

// Scrolls the whole page slowly, down then up, and fails on any console error or React warning.
test.skip(!process.env.SWEEP, "full-page sweep only: SWEEP=1");
test.setTimeout(240_000);
test("whole site scrolls without console errors", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text().slice(0, 300)}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForSelector('[data-hero-state="done"]', { timeout: 30000 });
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 180) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(40);
  }
  for (let y = H; y > 0; y -= 450) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(30);
  }
  console.log(problems.join("\n"));
  expect([...new Set(problems)]).toEqual([]);
});
