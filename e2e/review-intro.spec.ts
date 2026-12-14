import { test } from "@playwright/test";
test.skip(!process.env.SHOTS, "review screenshots only: SHOTS=1");
test("intro shot", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#intro");
  await page.waitForTimeout(2500);
  await page.evaluate(() => document.getElementById("intro")!.scrollIntoView());
  await page.waitForTimeout(800);
  await page.screenshot({ path: "review/intro.png" });
});
