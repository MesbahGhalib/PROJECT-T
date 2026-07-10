import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireUser: vi.fn(),
  getOrganizationId: vi.fn(),
  rpc: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/auth/session", () => ({
  requireAuthenticatedUser: mocks.requireUser,
}));
vi.mock("@/lib/auth/organization", () => ({
  getCurrentOrganizationId: mocks.getOrganizationId,
}));
vi.mock("@/lib/supabase", () => ({
  createClient: async () => ({ rpc: mocks.rpc }),
}));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

import { updateCrmLeadStatusAction } from "./actions";

describe("CRM inbox actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireUser.mockResolvedValue({ id: "user-1" });
    mocks.getOrganizationId.mockResolvedValue("org-1");
    mocks.rpc.mockResolvedValue({ error: null });
  });

  it("rejects malformed lead updates before accessing the backend", async () => {
    await expect(
      updateCrmLeadStatusAction({ leadId: "not-a-uuid", status: "new" }),
    ).resolves.toEqual({
      success: false,
      message: "Choose a valid lead status.",
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("updates a lead through the authorization-checked database function", async () => {
    await expect(
      updateCrmLeadStatusAction({
        leadId: "11111111-1111-4111-8111-111111111111",
        status: "contacted",
      }),
    ).resolves.toEqual({ success: true, message: "Lead status updated." });

    expect(mocks.rpc).toHaveBeenCalledWith("update_crm_lead_status", {
      p_lead_id: "11111111-1111-4111-8111-111111111111",
      p_status: "contacted",
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/app/inbox");
  });
});
