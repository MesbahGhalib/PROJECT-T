import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ from: vi.fn() }));

vi.mock("@/lib/env", () => ({ env: { isSupabaseConfigured: true } }));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ from: mocks.from }),
}));

import { countOpenCrmLeads, loadCrmInbox } from "@/lib/crm";

describe("CRM inbox", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads leads scoped to the active organization", async () => {
    const limit = vi
      .fn()
      .mockResolvedValue({ data: [{ id: "lead-1" }], error: null });
    const order = vi.fn(() => ({ limit }));
    const eq = vi.fn(() => ({ order }));
    const select = vi.fn(() => ({ eq }));
    mocks.from.mockReturnValue({ select });

    await expect(loadCrmInbox("org-1")).resolves.toEqual({
      leads: [{ id: "lead-1" }],
    });
    expect(mocks.from).toHaveBeenCalledWith("crm_leads");
    expect(eq).toHaveBeenCalledWith("organization_id", "org-1");
  });

  it("counts only operational CRM leads as open", () => {
    expect(
      countOpenCrmLeads([
        { status: "new" },
        { status: "contacted" },
        { status: "closed" },
        { status: "lost" },
      ] as never),
    ).toBe(2);
  });
});
