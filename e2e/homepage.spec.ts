import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("should render the homepage with correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/WebMayestro/);
  });

  test("should have hero section with correct headline", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText("AI Front Desk Automation for Service Businesses"),
    ).toBeVisible();
  });
});
