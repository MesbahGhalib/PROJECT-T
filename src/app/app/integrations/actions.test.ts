import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getOrganizationId: vi.fn(),
  requireAuthenticatedUser: vi.fn(),
  resolveBillingPlan: vi.fn(),
  loadIntegration: vi.fn(),
  upsertIntegration: vi.fn(),
  sendNotification: vi.fn(),
}));

vi.mock("@/lib/auth/organization", () => ({
  getCurrentOrganizationId: mocks.getOrganizationId,
}));
vi.mock("@/lib/auth/session", () => ({
  requireAuthenticatedUser: mocks.requireAuthenticatedUser,
}));
vi.mock("@/lib/billing", () => ({
  resolveOrganizationBillingPlan: mocks.resolveBillingPlan,
}));
vi.mock("@/lib/integrations/email", () => ({
  loadOrganizationEmailIntegration: mocks.loadIntegration,
  upsertOrganizationEmailIntegration: mocks.upsertIntegration,
  sendTenantEmailNotification: mocks.sendNotification,
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import {
  sendTenantIntegrationTestEmailAction,
  updateTenantEmailIntegrationAction,
} from "./actions";
import { defaultTenantIntegrationSettingsState } from "./state";

describe("integrations actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireAuthenticatedUser.mockResolvedValue({
      email: "owner@example.com",
    });
    mocks.getOrganizationId.mockResolvedValue(
      "33333333-3333-4333-8333-333333333333",
    );
  });

  it("blocks integration settings updates on free/demo plan", async () => {
    mocks.resolveBillingPlan.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      plan_slug: "free/demo",
      source: "default",
    });

    const formData = new FormData();
    formData.set("enabled", "on");

    await expect(
      updateTenantEmailIntegrationAction(
        defaultTenantIntegrationSettingsState,
        formData,
      ),
    ).resolves.toEqual(
      expect.objectContaining({
        success: false,
        message: "Email integrations require Starter or above.",
      }),
    );
    expect(mocks.upsertIntegration).not.toHaveBeenCalled();
  });

  it("sends integration test email when plan and settings allow it", async () => {
    mocks.resolveBillingPlan.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      plan_slug: "starter",
      source: "subscription",
    });
    mocks.loadIntegration.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      provider_slug: "resend",
      enabled: true,
      from_email: "WebMayestro <noreply@example.com>",
      reply_to_email: null,
      notification_email: "alerts@example.com",
    });
    mocks.sendNotification.mockResolvedValue({
      status: "sent",
      attempts: 1,
      destination: "alerts@example.com",
    });

    await expect(
      sendTenantIntegrationTestEmailAction(
        defaultTenantIntegrationSettingsState,
        new FormData(),
      ),
    ).resolves.toEqual(
      expect.objectContaining({
        success: true,
        message: "Test email sent to alerts@example.com.",
      }),
    );
    expect(mocks.sendNotification).toHaveBeenCalledWith(
      expect.objectContaining({
        organizationId: "33333333-3333-4333-8333-333333333333",
        recipientEmail: "alerts@example.com",
      }),
    );
  });

  it("normalizes valid sender settings before saving", async () => {
    mocks.resolveBillingPlan.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      plan_slug: "starter",
      source: "subscription",
    });
    mocks.upsertIntegration.mockResolvedValue({});

    const formData = new FormData();
    formData.set("enabled", "on");
    formData.set("fromEmail", " WebMayestro <HELLO@WEBMAYESTRO.TECH> ");
    formData.set("replyToEmail", " OWNER@EXAMPLE.COM ");
    formData.set("notificationEmail", " ALERTS@EXAMPLE.COM ");

    await expect(
      updateTenantEmailIntegrationAction(
        defaultTenantIntegrationSettingsState,
        formData,
      ),
    ).resolves.toEqual(
      expect.objectContaining({
        success: true,
      }),
    );

    expect(mocks.upsertIntegration).toHaveBeenCalledWith(
      expect.objectContaining({
        fromEmail: "WebMayestro <hello@webmayestro.tech>",
        replyToEmail: "owner@example.com",
        notificationEmail: "alerts@example.com",
      }),
    );
  });

  it("rejects invalid sender settings before saving", async () => {
    mocks.resolveBillingPlan.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      plan_slug: "starter",
      source: "subscription",
    });

    const formData = new FormData();
    formData.set("enabled", "on");
    formData.set("fromEmail", "not-an-email");

    await expect(
      updateTenantEmailIntegrationAction(
        defaultTenantIntegrationSettingsState,
        formData,
      ),
    ).resolves.toEqual(
      expect.objectContaining({
        success: false,
        message:
          "Enter a valid from email, such as WebMayestro <hello@webmayestro.tech>.",
      }),
    );
    expect(mocks.upsertIntegration).not.toHaveBeenCalled();
  });
});
