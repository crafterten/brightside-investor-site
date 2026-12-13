import { test, expect } from "@playwright/test";

const HEADLINE = "Welcome to the Brightside, we catch the leads you drop.";
const locked = 'html[data-scroll-locked="true"]';
const done = '[data-hero-state="done"]';

test("plays then unlocks", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(locked)).toHaveCount(1);
  await expect(page.locator(done)).toHaveCount(1, { timeout: 12000 });
  await expect(page.locator(locked)).toHaveCount(0);
  await page.evaluate(() => window.scrollBy(0, 800));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

test("skip unlocks scroll", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(locked)).toHaveCount(1);
  await page.waitForTimeout(500);
  await page.mouse.move(400, 400);
  await page.mouse.wheel(0, 400);
  await expect(page.locator(done)).toHaveCount(1, { timeout: 1000 });
  await expect(page.locator(locked)).toHaveCount(0);
});

test("reduced motion still plays the full hero (owner choice)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(locked)).toHaveCount(1);
  await expect(page.locator('[data-hero-state="playing"]')).toHaveCount(1);
  await expect(page.locator(done)).toHaveCount(1, { timeout: 8000 });
});

test("georgia map sits behind the hero", async ({ page }) => {
  await page.goto("/");
  const map = page.locator("[data-hero-map]");
  await expect(map).toBeVisible();
  const box = (await map.boundingBox())!;
  const vp = page.viewportSize()!;
  expect(box.width).toBeGreaterThanOrEqual(vp.width);
  expect(box.height).toBeGreaterThanOrEqual(vp.height - 1);
});

test("hero fits phone viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const box = (await page.locator("[data-hero-stage]").boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(390);
  expect(box.y + box.height).toBeLessThanOrEqual(844);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("no lock when loaded below hero", async ({ page }) => {
  await page.goto("/#problem");
  await expect(page.locator(done)).toHaveCount(1, { timeout: 1000 });
  await expect(page.locator(locked)).toHaveCount(0);
});

test("headline is verbatim", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(HEADLINE);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("server html shows the final frame", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");
    await expect(page.locator("img[data-hero-logo]")).toHaveCSS("opacity", "1");
  });
});
