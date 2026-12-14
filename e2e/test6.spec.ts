import { test, expect, type Page } from "@playwright/test";

async function scrollToStep(page: Page, k: number) {
  if (await page.evaluate(() => !!document.documentElement.classList.contains("js")))
    await page.locator(".pin-spacer > [data-test6-pin]").waitFor({ state: "attached" });
  await page.evaluate((k) => {
    const el = document.querySelector("[data-test6-pin]")!.parentElement!; // pin spacer (or section without JS)
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + (k + 0.5) * window.innerHeight);
  }, k);
}

test("each step activates as you scroll", async ({ page }) => {
  await page.goto("/#pricing");
  await expect(page.locator("[data-test6-pin]")).toBeVisible();
  for (const k of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
    await scrollToStep(page, k);
    await expect(page.locator("[data-test6-pin]")).toHaveAttribute("data-test6-step", String(k));
    await expect(page.locator(`[data-test6-card="${k}"]`)).toHaveCSS("opacity", "1");
  }
  // reversible
  await scrollToStep(page, 1);
  await expect(page.locator("[data-test6-pin]")).toHaveAttribute("data-test6-step", "1");
});

test("test6 phone layout", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#pricing");
  for (const k of [0, 4, 6, 8]) {
    await scrollToStep(page, k);
    await expect(page.locator("[data-test6-pin]")).toHaveAttribute("data-test6-step", String(k));
    const v = (await page.locator("[data-test6-visual]").boundingBox())!;
    const c = (await page.locator(`[data-test6-card="${k}"]`).boundingBox())!;
    expect(c.y).toBeGreaterThanOrEqual(v.y + v.height - 1);
    expect(c.y + c.height).toBeLessThanOrEqual(844);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });
  test("test6 without js shows every card and source", async ({ page }) => {
    await page.goto("/");
    for (const k of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
      const card = page.locator(`[data-test6-card="${k}"]`);
      await expect(card).toBeVisible();
      // cards for our own offer have no outside source
      if (![2, 4, 5, 7].includes(k)) await expect(card.locator("a[href^='http']").first()).toBeVisible();
    }
  });
});
