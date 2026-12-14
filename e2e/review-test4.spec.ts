import { test } from "@playwright/test";
test.skip(!process.env.SHOTS, "review screenshots only: SHOTS=1");
for (const [name, w, h] of [["desktop", 1440, 900], ["phone", 390, 844]] as const) {
  test(`test4 ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/#customer-preferences");
    await page.waitForTimeout(800);
    await page.screenshot({ path: `review/t4-${name}-intro.png` });
    for (const k of [0, 1, 2, 3, 4, 5, 6]) {
      await page.evaluate((k) => {
        const el = document.querySelector("[data-test4-pin]")!.parentElement!;
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + (k + 0.75) * window.innerHeight);
      }, k);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `review/t4-${name}-step${k + 1}.png` });
    }
    await page.evaluate(() => document.querySelector("#customer-preferences [class*=result]")!.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `review/t4-${name}-result.png` });
  });
}
