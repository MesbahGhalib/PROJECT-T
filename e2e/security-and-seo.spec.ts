import { expect, test, type Page } from "@playwright/test";

async function submitDemoLead(page: Page, name: string) {
  await page.goto("/demo");
  await page.getByRole("button", { name: /Clinic/ }).click();
  await page.getByLabel("Your Name *").fill(name);
  await page.getByLabel("Your Inquiry *").fill("I need a general appointment");
  await page.getByRole("button", { name: "Send Inquiry" }).click();
  await expect(page.getByText("Inquiry Sent!", { exact: true })).toBeVisible();
}

test("different browser sessions cannot read each other's demo records", async ({
  browser,
}) => {
  const firstContext = await browser.newContext();
  const secondContext = await browser.newContext();
  const firstPage = await firstContext.newPage();
  const secondPage = await secondContext.newPage();
  await submitDemoLead(firstPage, "First Isolated Visitor");
  await submitDemoLead(secondPage, "Second Isolated Visitor");

  await firstPage.goto("/dashboard-demo");
  await expect(
    firstPage.getByText("First Isolated Visitor", { exact: true }),
  ).toBeVisible();
  await expect(
    firstPage.getByText("Second Isolated Visitor", { exact: true }),
  ).toHaveCount(0);

  await secondPage.goto("/dashboard-demo");
  await expect(
    secondPage.getByText("Second Isolated Visitor", { exact: true }),
  ).toBeVisible();
  await expect(
    secondPage.getByText("First Isolated Visitor", { exact: true }),
  ).toHaveCount(0);
  await firstContext.close();
  await secondContext.close();
});

test("an unknown session cookie fails safely", async ({ context, page }) => {
  await context.addCookies([
    {
      name: "demo_session_id",
      value: "99999999-9999-4999-8999-999999999999",
      domain: "localhost",
      path: "/",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  await page.goto("/dashboard-demo");
  await expect(
    page.getByText("No leads yet. Try the demo first!", { exact: true }),
  ).toBeVisible();
  await expect(page.locator("body")).not.toContainText(
    /stack|postgres|service_role/i,
  );
});

test("HTML and public responses do not expose secrets", async ({ page }) => {
  const response = await page.goto("/");
  const html = await response?.text();
  expect(html).not.toMatch(
    /SUPABASE_SERVICE_ROLE_KEY|TURNSTILE_SECRET_KEY|FORM_ABUSE_SECRET/,
  );
  expect(html).not.toMatch(/eyJ[a-zA-Z0-9_-]{20,}\.[a-zA-Z0-9_-]{20,}/);

  const headers = response?.headers() ?? {};
  expect(headers["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
});

test("legal pages, metadata, robots, sitemap, and health output are valid", async ({
  page,
  request,
}) => {
  for (const route of ["/privacy", "/terms", "/data-handling", "/security"]) {
    await page.goto(route);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`https://webmayestro\\.tech${route}`),
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
  }

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://webmayestro.tech/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://webmayestro.tech/privacy");
  expect(sitemap).not.toContain("cloud-usage");

  const healthResponse = await request.get("/api/health");
  expect(healthResponse.ok()).toBeTruthy();
  const healthText = await healthResponse.text();
  expect(healthText).not.toMatch(/password|service_role|stack|sql|postgres/i);
});
