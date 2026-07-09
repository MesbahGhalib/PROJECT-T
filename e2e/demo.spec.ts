import { test, expect } from "@playwright/test";

test.describe("Demo Page", () => {
  test("should load the demo page", async ({ page }) => {
    await page.goto("/demo");
    await expect(page).toHaveTitle(/Demo | WebMayestro/);
  });
});
