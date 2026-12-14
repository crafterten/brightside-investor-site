import { test, expect } from "@playwright/test";

// Needs a production build (dev bundles are too large for a throttled link): run with E2E_BASE_URL.
test.skip(!process.env.E2E_BASE_URL, "production builds only: set E2E_BASE_URL");
// On a slow connection the atom must still be visible during the spin (falls back to the static logo).
test("hero shows an atom during the spin on a slow connection", async ({ page, context }) => {
  test.setTimeout(150_000);
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: (400 * 1024) / 8,
    uploadThroughput: (400 * 1024) / 8,
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "commit" });
  await page.waitForFunction(() => document.querySelector("[data-hero-stage]") !== null);
  // sample the hero canvas mid-spin: some atom pixels must be drawn
  await page.waitForFunction(() => (window as unknown as { __heroT?: number }).__heroT! > 4600, null, { timeout: 120000 });
  const lit = await page.evaluate(() => {
    const c = document.querySelector("[data-hero-stage] canvas") as HTMLCanvasElement;
    const d = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
    return n;
  });
  expect(lit).toBeGreaterThan(2000);
});
