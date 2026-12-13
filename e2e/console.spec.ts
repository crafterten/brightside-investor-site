import { test, expect } from "@playwright/test";
test("no hydration errors", async ({ page }) => {
  const errs: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await page.goto("/");
  await page.waitForTimeout(1500);
  expect(errs).toEqual([]);
});
