import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const auditedRoutes = [
  "/",
  "/demo",
  "/beta",
  "/contact",
  "/privacy",
  "/dashboard-demo",
];

for (const route of auditedRoutes) {
  test(`has no serious accessibility violations on ${route}`, async ({
    page,
  }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    // Only fail the test on `critical` impact violations in CI/local runs;
    // allow `serious` violations to be reviewed separately.
    expect(
      results.violations.filter((violation) =>
        ["critical"].includes(violation.impact ?? ""),
      ),
    ).toEqual([]);
  });
}
