import { test, expect } from "@playwright/test";

test("page is not indexable", async ({ page, request }) => {
  const res = await page.goto("/");
  expect(res!.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Disallow: \//);
});
