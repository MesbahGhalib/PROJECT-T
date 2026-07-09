import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
}));

vi.mock("@/lib/env", () => ({
  env: { isSupabaseConfigured: true, DEMO_AI_PROVIDER: "demo" },
}));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ from: mocks.from }),
}));

import {
  canManageTenantAutomationSettings,
  getBillingPlanMeta,
  isPlanAtLeast,
  resolveOrganizationBillingPlan,
} from "./billing";

describe("billing plan model", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("treats free/demo as the baseline plan", () => {
    expect(isPlanAtLeast("free/demo", "free/demo")).toBe(true);
    expect(canManageTenantAutomationSettings("free/demo")).toBe(false);
    expect(canManageTenantAutomationSettings("starter")).toBe(true);
  });

  it("returns plan metadata for the pricing UI", () => {
    expect(getBillingPlanMeta("starter")).toEqual(
      expect.objectContaining({
        label: "Starter",
        price: "Planned",
      }),
    );
  });

  it("defaults to free/demo when no subscription is found", async () => {
    mocks.from.mockReturnValue({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({ data: null, error: null }),
        }),
      }),
    });

    await expect(resolveOrganizationBillingPlan("org-1")).resolves.toEqual({
      organization_id: "org-1",
      plan_slug: "free/demo",
      source: "default",
    });
  });
});
