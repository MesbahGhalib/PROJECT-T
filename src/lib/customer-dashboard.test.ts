import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getOrganizationId: vi.fn(),
  from: vi.fn(),
  getDemoSessionId: vi.fn(),
}));

vi.mock("@/lib/env", () => ({
  env: {
    isDurableDemoPersistenceAvailable: true,
    isSupabaseConfigured: true,
  },
}));
vi.mock("@/lib/auth/organization", () => ({
  getCurrentOrganizationId: mocks.getOrganizationId,
}));
vi.mock("@/lib/demo-session", () => ({
  getDemoSessionId: mocks.getDemoSessionId,
}));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ from: mocks.from }),
}));
vi.mock("@/lib/demo-store", () => ({
  getLocalDemoDashboard: vi.fn(() => ({
    leads: [],
    appointments: [],
    followups: [],
  })),
}));

import { loadCustomerDashboardData } from "./customer-dashboard";

describe("customer dashboard loader", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns an error when no organization is linked", async () => {
    mocks.getOrganizationId.mockResolvedValue(null);

    await expect(loadCustomerDashboardData()).resolves.toMatchObject({
      leads: [],
      appointments: [],
      followups: [],
      error: "No organization is linked to this account yet.",
    });
  });

  it("loads organization-scoped dashboard records", async () => {
    mocks.getOrganizationId.mockResolvedValue("org-1");
    mocks.from.mockReturnValue({
      select: () => ({
        eq: () => Promise.resolve({ data: [{ id: "lead-1" }], error: null }),
      }),
    });

    await expect(loadCustomerDashboardData()).resolves.toMatchObject({
      leads: [{ id: "lead-1" }],
    });
  });
});
