import { test } from "@playwright/test";
test.skip(!process.env.SHOTS, "review screenshots only: SHOTS=1");
test("hero spin shots", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // warm the frames into cache so the review shows the animation, not a cold network
  await page.goto("/");
  await page.waitForSelector('[data-hero-state="done"]', { timeout: 30000 });
  await page.reload();
  const start = Date.now();
  for (const ms of [3700, 4150, 4500, 4900, 5300, 5700, 6500]) {
    await page.waitForTimeout(Math.max(0, ms - (Date.now() - start)));
    await page.locator("[data-hero-stage]").screenshot({ path: `review/hero-${ms}.png` });
  }
});
