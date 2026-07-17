import { expect, test } from "@playwright/test";

test("request early access navigation and validation work", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Request Early Access" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/beta(?:#|$)/);
  await page.getByRole("button", { name: "Join Waitlist" }).click();
  await expect(
    page.getByText("Name is required", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Email is required", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Consent is required", { exact: true }),
  ).toBeVisible();
});

test("contact and demo-request forms expose validation errors", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Subject is required", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Message is required", { exact: true }),
  ).toBeVisible();

  await page.goto("/demo");
  await page.getByRole("button", { name: "Request demo" }).click();
  await expect(
    page.getByText("Name is required", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Tell us briefly what you want to automate", {
      exact: true,
    }),
  ).toBeVisible();
});

test("mobile navigation opens and reaches product", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile" });
  await expect(mobileNav).toBeVisible();
  await mobileNav.getByRole("link", { name: "Product" }).click();
  await expect(page).toHaveURL(/\/product$/);
});

test("skip link and primary navigation work with a keyboard", async ({
  page,
  browserName,
}) => {
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  if (browserName === "webkit") {
    // Playwright WebKit follows Safari's default setting where Tab does not
    // focus links. Focus the link, then verify keyboard activation.
    await skipLink.focus();
  } else {
    await page.keyboard.press("Tab");
  }
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("custom 404 renders a recovery link", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "We could not find that page.",
  );
  await expect(page.getByRole("link", { name: /home/i }).first()).toBeVisible();
});

test("all internal links resolve without errors", async ({ page, request }) => {
  const routes = [
    "/",
    "/product",
    "/demo",
    "/use-cases",
    "/pricing",
    "/about",
    "/contact",
  ];
  const hrefs = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")).filter(Boolean),
      )) {
      if (href && !href.startsWith("/#") && !href.includes("mailto:"))
        hrefs.add(href);
    }
  }
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBeLessThan(400);
  }
});
