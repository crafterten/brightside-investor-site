import { test, expect } from "@playwright/test";

// pinned sections add height after load; a #link must still land on its section
for (const id of ["mvp", "customer-preferences"]) {
  test(`/#${id} lands on its section`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/#${id}`);
    await page.waitForTimeout(2000);
    await expect
      .poll(async () => page.evaluate((id) => Math.round(document.getElementById(id)!.getBoundingClientRect().top), id), {
        timeout: 5000,
      })
      .toBeLessThanOrEqual(2);
    expect(await page.evaluate((id) => document.getElementById(id)!.getBoundingClientRect().top, id)).toBeGreaterThanOrEqual(-2);
  });
}
