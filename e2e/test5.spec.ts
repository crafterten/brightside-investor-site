import { test, expect } from "@playwright/test";

test("mvp reveals its path when scrolled into view", async ({ page }) => {
  await page.goto("/#mvp");
  const section = page.locator("#mvp");
  await section.scrollIntoViewIfNeeded();
  await expect(section).toHaveAttribute("data-inview", "true");
  await expect(page.locator("[data-mvp-stage]")).toHaveCount(3);
  await expect(page.locator("[data-mvp-stage='2']")).toHaveCSS("opacity", "1");
  await expect(page.getByText("Link coming soon")).toBeVisible();
});

test("mvp phone layout fits", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#mvp");
  await page.locator("#mvp").scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("mvp shows everything without js", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-mvp-browser]")).toBeVisible();
    await expect(page.locator("[data-mvp-stage='2']")).toHaveCSS("opacity", "1");
  });
});
