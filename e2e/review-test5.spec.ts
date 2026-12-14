import { test } from "@playwright/test";
test.skip(!process.env.SHOTS, "review screenshots only: SHOTS=1");
for (const [name, w, h] of [["desktop", 1440, 900], ["phone", 390, 844]] as const) {
  test(`test5 ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/#mvp");
    await page.locator("#mvp").scrollIntoViewIfNeeded();
    await page.evaluate(() => document.querySelector("#mvp")!.scrollIntoView());
    await page.waitForTimeout(2200);
    await page.screenshot({ path: `review/t5-${name}.png`, fullPage: false });
    await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.6));
    await page.waitForTimeout(600);
    await page.screenshot({ path: `review/t5-${name}-2.png` });
  });
}
