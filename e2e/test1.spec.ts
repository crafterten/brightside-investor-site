import { test, expect, type Page } from "@playwright/test";

async function scrollToStep(page: Page, k: number) {
  if (await page.evaluate(() => !!document.documentElement.classList.contains("js")))
    await page.locator(".pin-spacer > [data-test1-pin]").waitFor({ state: "attached" });
  await page.evaluate((k) => {
    const el = document.querySelector("[data-test1-pin]")!.parentElement!; // pin spacer (or section without JS)
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + (k + 0.5) * window.innerHeight);
  }, k);
}

test("each step activates as you scroll", async ({ page }) => {
  await page.goto("/#problem");
  await expect(page.locator("[data-test1-pin]")).toBeVisible();
  for (const k of [0, 1, 2, 3, 4, 5]) {
    await scrollToStep(page, k);
    await expect(page.locator("[data-test1-pin]")).toHaveAttribute("data-test1-step", String(k));
    await expect(page.locator(`[data-test1-card="${k}"]`)).toHaveCSS("opacity", "1");
  }
  // reversible
  await scrollToStep(page, 1);
  await expect(page.locator("[data-test1-pin]")).toHaveAttribute("data-test1-step", "1");
});

test("test1 phone layout", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#problem");
  for (const k of [0, 4]) {
    await scrollToStep(page, k);
    await expect(page.locator("[data-test1-pin]")).toHaveAttribute("data-test1-step", String(k));
    const v = (await page.locator("[data-test1-visual]").boundingBox())!;
    const c = (await page.locator(`[data-test1-card="${k}"]`).boundingBox())!;
    expect(c.y).toBeGreaterThanOrEqual(v.y + v.height - 1);
    expect(c.y + c.height).toBeLessThanOrEqual(844);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("test1 without js shows every card and source", async ({ page }) => {
    await page.goto("/");
    for (const k of [0, 1, 2, 3, 4, 5]) {
      const card = page.locator(`[data-test1-card="${k}"]`);
      await expect(card).toBeVisible();
      await expect(card.locator("a[href^='http']").first()).toBeVisible();
    }
  });
});

test("online bars never duplicate while they animate", async ({ page }) => {
  await page.goto("/#problem");
  await expect(page.locator("[data-test1-pin]")).toBeVisible();
  // scroll into step 5 slowly, through the frames where both "Keep it up" bars are 0
  for (const k of [3.95, 4.02, 4.1, 4.3, 4.6, 4.9]) {
    await scrollToStep(page, k - 0.5);
    await page.waitForTimeout(120);
  }
  await expect(page.locator("[data-test1-visual] [data-bar]")).toHaveCount(4);
});
