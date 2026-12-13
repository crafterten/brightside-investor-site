import { test, expect, type Page } from "@playwright/test";

async function scrollToStep(page: Page, k: number) {
  if (await page.evaluate(() => !!document.documentElement.classList.contains("js")))
    await page.locator(".pin-spacer > [data-test2-pin]").waitFor({ state: "attached" });
  await page.evaluate((k) => {
    const el = document.querySelector("[data-test2-pin]")!.parentElement!; // pin spacer (or section without JS)
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + (k + 0.5) * window.innerHeight);
  }, k);
}

test("each step activates as you scroll", async ({ page }) => {
  await page.goto("/#service");
  await expect(page.locator("[data-test2-pin]")).toBeVisible();
  for (const k of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
    await scrollToStep(page, k);
    await expect(page.locator("[data-test2-pin]")).toHaveAttribute("data-test2-step", String(k));
    await expect(page.locator(`[data-test2-card="${k}"]`)).toHaveCSS("opacity", "1");
  }
  // reversible
  await scrollToStep(page, 1);
  await expect(page.locator("[data-test2-pin]")).toHaveAttribute("data-test2-step", "1");
});

test("test2 phone layout", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#service");
  for (const k of [0, 5]) {
    await scrollToStep(page, k);
    await expect(page.locator("[data-test2-pin]")).toHaveAttribute("data-test2-step", String(k));
    const v = (await page.locator("[data-test2-visual]").boundingBox())!;
    const c = (await page.locator(`[data-test2-card="${k}"]`).boundingBox())!;
    expect(c.y).toBeGreaterThanOrEqual(v.y + v.height - 1);
    expect(c.y + c.height).toBeLessThanOrEqual(844);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("test2 without js shows every card and source", async ({ page }) => {
    await page.goto("/");
    for (const k of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
      const card = page.locator(`[data-test2-card="${k}"]`);
      await expect(card).toBeVisible();
      if (k >= 3) await expect(card.locator("a[href^='http']").first()).toBeVisible();
    }
  });
});
