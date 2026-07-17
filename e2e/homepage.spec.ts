import { expect, test } from "@playwright/test";

test.describe("Homepage", () => {
  test("should render the homepage with correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/WebMayestro/);
  });

  test("should have hero section with correct headline", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /AI Front Desk Automation for Service Businesses/i,
      }),
    ).toBeVisible();
  });
});
