import { test } from "@playwright/test";
test.skip(!process.env.SHOTS, "review screenshots only: SHOTS=1");
const dir = "review/";
test("desktop shots", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.locator('html[data-scroll-locked="true"]').waitFor({ state: "attached" });
  await page.waitForTimeout(1000); await page.screenshot({ path: dir + "desktop-1s.png" });
  await page.waitForTimeout(2000); await page.screenshot({ path: dir + "desktop-3s.png" });
  await page.waitForTimeout(1700); await page.screenshot({ path: dir + "desktop-4.7s.png" });
  await page.locator('[data-hero-state="done"]').waitFor();
  await page.waitForTimeout(700); await page.screenshot({ path: dir + "desktop-done.png" });
});
test("phone shot", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator('[data-hero-state="done"]').waitFor({ timeout: 15000 });
  await page.waitForTimeout(700); await page.screenshot({ path: dir + "phone-done.png" });
});
