import { test } from "@playwright/test";
test.skip(!process.env.SHOTS, "review screenshots only: SHOTS=1");
for (const [name, w, h] of [["desktop", 1440, 900], ["phone", 390, 844]] as const) {
  test(`test3 ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/#target-customer");
    await page.waitForTimeout(800);
    await page.screenshot({ path: `review/t3-${name}-intro.png` });
    for (const k of [0, 1, 2, 3, 4, 5, 6, 7]) {
      await page.evaluate((k) => {
        const el = document.querySelector("[data-test3-pin]")!.parentElement!;
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + (k + 0.75) * window.innerHeight);
      }, k);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `review/t3-${name}-step${k + 1}.png` });
    }
    await page.evaluate(() => document.querySelector("#target-customer [class*=result]")!.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `review/t3-${name}-result.png` });
  });
}
