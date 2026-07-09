import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
}));

vi.mock("@/lib/env", () => ({
  env: {
    isSupabaseConfigured: true,
    N8N_WEBHOOK_BASE_URL: "https://global.example/webhook",
    N8N_ENABLE_AUTOMATION: "true",
  },
}));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ from: mocks.from }),
}));

import {
  loadOrganizationAutomationSettings,
  resolveTenantAutomationDispatchSettings,
  upsertOrganizationAutomationSettings,
} from "./settings";

describe("tenant automation settings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("resolves environment settings when no organization is present", async () => {
    await expect(resolveTenantAutomationDispatchSettings()).resolves.toEqual({
      automation_enabled: true,
      webhook_base_url: "https://global.example/webhook",
      source: "environment",
    });
  });

  it("loads organization settings from Supabase", async () => {
    mocks.from.mockReturnValue({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({
            data: {
              organization_id: "org-1",
              automation_enabled: false,
              webhook_base_url: "https://tenant.example/webhook",
            },
            error: null,
          }),
        }),
      }),
    });

    await expect(loadOrganizationAutomationSettings("org-1")).resolves.toEqual(
      expect.objectContaining({
        organization_id: "org-1",
        automation_enabled: false,
        webhook_base_url: "https://tenant.example/webhook",
      }),
    );
  });

  it("upserts tenant settings with normalized base URL", async () => {
    const select = vi.fn().mockReturnValue({
      single: async () => ({
        data: {
          organization_id: "org-1",
          automation_enabled: true,
          webhook_base_url: "https://tenant.example/webhook",
        },
        error: null,
      }),
    });
    const upsert = vi.fn().mockReturnValue({ select });
    mocks.from.mockReturnValue({ upsert });

    await expect(
      upsertOrganizationAutomationSettings({
        organizationId: "org-1",
        automationEnabled: true,
        webhookBaseUrl: "https://tenant.example/webhook/",
      }),
    ).resolves.toEqual(
      expect.objectContaining({
        organization_id: "org-1",
        webhook_base_url: "https://tenant.example/webhook",
      }),
    );
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        organization_id: "org-1",
        automation_enabled: true,
        webhook_base_url: "https://tenant.example/webhook",
      }),
      { onConflict: "organization_id" },
    );
  });
});
