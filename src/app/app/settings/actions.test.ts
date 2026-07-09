import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getOrganizationId: vi.fn(),
  requireAuthenticatedUser: vi.fn(),
  resolveBillingPlan: vi.fn(),
  canManageTenantAutomationSettings: vi.fn(),
  upsertSettings: vi.fn(),
}));

vi.mock("@/lib/auth/organization", () => ({
  getCurrentOrganizationId: mocks.getOrganizationId,
}));
vi.mock("@/lib/auth/session", () => ({
  requireAuthenticatedUser: mocks.requireAuthenticatedUser,
}));
vi.mock("@/lib/billing", () => ({
  resolveOrganizationBillingPlan: mocks.resolveBillingPlan,
  canManageTenantAutomationSettings: mocks.canManageTenantAutomationSettings,
}));
vi.mock("@/lib/automation/settings", () => ({
  upsertOrganizationAutomationSettings: mocks.upsertSettings,
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { updateTenantAutomationSettingsAction } from "./actions";
import { defaultTenantAutomationSettingsState } from "./state";

describe("tenant automation settings action", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireAuthenticatedUser.mockResolvedValue({
      email: "owner@example.com",
    });
    mocks.getOrganizationId.mockResolvedValue(
      "33333333-3333-4333-8333-333333333333",
    );
  });

  it("blocks edits on free/demo plans", async () => {
    mocks.resolveBillingPlan.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      plan_slug: "free/demo",
      source: "default",
    });
    mocks.canManageTenantAutomationSettings.mockReturnValue(false);

    const formData = new FormData();
    formData.set("webhookBaseUrl", "https://hooks.example.com/webhook");
    formData.set("automationEnabled", "on");

    await expect(
      updateTenantAutomationSettingsAction(
        defaultTenantAutomationSettingsState,
        formData,
      ),
    ).resolves.toEqual(
      expect.objectContaining({
        success: false,
        message:
          "Tenant automation settings are available on Starter and above.",
      }),
    );
    expect(mocks.upsertSettings).not.toHaveBeenCalled();
  });

  it("saves settings on starter plans", async () => {
    mocks.resolveBillingPlan.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      plan_slug: "starter",
      source: "subscription",
    });
    mocks.canManageTenantAutomationSettings.mockReturnValue(true);
    mocks.upsertSettings.mockResolvedValue({
      organization_id: "33333333-3333-4333-8333-333333333333",
      automation_enabled: true,
      webhook_base_url: "https://hooks.example.com/webhook",
    });

    const formData = new FormData();
    formData.set("webhookBaseUrl", "https://hooks.example.com/webhook/");
    formData.set("automationEnabled", "on");

    await expect(
      updateTenantAutomationSettingsAction(
        defaultTenantAutomationSettingsState,
        formData,
      ),
    ).resolves.toEqual(
      expect.objectContaining({
        success: true,
        message: "Tenant automation settings saved.",
      }),
    );
    expect(mocks.upsertSettings).toHaveBeenCalledWith({
      organizationId: "33333333-3333-4333-8333-333333333333",
      automationEnabled: true,
      webhookBaseUrl: "https://hooks.example.com/webhook/",
    });
  });
});
