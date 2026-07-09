import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/product",
  "/demo",
  "/dashboard-demo",
  "/use-cases",
  "/use-cases/clinics",
  "/use-cases/salons",
  "/use-cases/coaching-centers",
  "/use-cases/repair-shops",
  "/use-cases/real-estate",
  "/pricing",
  "/beta",
  "/roadmap",
  "/updates",
  "/architecture",
  "/security",
  "/data-handling",
  "/privacy",
  "/terms",
  "/about",
  "/contact",
  "/status",
];

test("all public routes and the health endpoint load", async ({ page }) => {
  for (const route of publicRoutes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    await expect(page.locator("main h1")).toBeVisible();
  }
  const health = await page.request.get("/api/health");
  expect(health.ok()).toBeTruthy();
  expect(JSON.stringify(await health.json())).not.toMatch(
    /service_role|password|stack|postgres/i,
  );
});

test("noindex routes are excluded from the sitemap", async ({ page }) => {
  for (const route of ["/cloud-usage", "/cost-control"]) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
  const sitemap = await (await page.request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("cloud-usage");
  expect(sitemap).not.toContain("cost-control");
});

test("local demo persists records to the dashboard and resets them", async ({
  page,
}) => {
  await page.goto("/demo");
  await page.getByRole("button", { name: "🏥 Clinic" }).click();
  await page.getByLabel("Your Name *").fill("Playwright Visitor");
  await page.getByLabel("Your Inquiry *").fill("I need a general appointment");
  await page.getByRole("button", { name: "Send Inquiry" }).click();
  await expect(page.getByText("Inquiry Sent!", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Book an Appointment" }).click();
  await page
    .locator('button[aria-expanded="false"]:visible')
    .filter({ hasText: /\w/ })
    .first()
    .click();
  await page.getByRole("radio", { name: "09:00" }).check();
  await page.getByRole("button", { name: "Book Appointment" }).click();
  await expect(
    page.getByText("Appointment Booked!", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "View Demo Dashboard" }).click();
  await page.getByRole("link", { name: "View Demo Dashboard" }).click();
  await expect(
    page.getByText("Playwright Visitor", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset Demo" }).click();
  await expect(
    page.getByText("No leads yet. Try the demo first!", { exact: true }),
  ).toBeVisible();
});
