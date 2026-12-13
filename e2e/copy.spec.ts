import { test, expect } from "@playwright/test";
import { checkCopy } from "../lib/copyGuard";

test("rendered copy passes the copy guard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator('[data-hero-state="done"]')).toHaveCount(1);
  const text = await page.evaluate(() =>
    [
      document.body.innerText,
      document.title,
      document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
      Array.from(document.querySelectorAll("svg text")).map((t) => t.textContent).join(" "),
    ].join("\n"),
  );
  expect(checkCopy(text)).toEqual([]);
});
