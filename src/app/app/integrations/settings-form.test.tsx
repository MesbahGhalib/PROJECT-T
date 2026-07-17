import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TenantEmailIntegrationForm } from "./settings-form";

vi.mock("./actions", () => ({
  updateTenantEmailIntegrationAction: vi.fn(),
  sendTenantIntegrationTestEmailAction: vi.fn(),
}));

afterEach(() => {
  cleanup();
});

describe("TenantEmailIntegrationForm", () => {
  it("renders save and test email actions as separate forms", () => {
    const { container } = render(
      <TenantEmailIntegrationForm
        initialEnabled={false}
        initialFromEmail="WebMayestro <hello@webmayestro.tech>"
        initialReplyToEmail=""
        initialNotificationEmail="alerts@example.com"
      />,
    );

    expect(container.querySelectorAll("form")).toHaveLength(2);
    expect(container.querySelector("form form")).toBeNull();
  });
});
