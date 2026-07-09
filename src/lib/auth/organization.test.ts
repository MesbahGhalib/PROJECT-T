import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/lib/supabase", () => ({
  createClient: async () => ({
    auth: {
      getUser: mocks.getUser,
    },
    from: mocks.from,
  }),
}));

import { getCurrentOrganizationId } from "@/lib/auth/organization";

describe("organization context helper", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns null when user is missing", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });

    await expect(getCurrentOrganizationId()).resolves.toBeNull();
  });

  it("returns the first membership organization id", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "user-id" } },
      error: null,
    });
    mocks.from.mockReturnValue({
      select: () => ({
        eq: () => ({
          limit: () => ({
            maybeSingle: async () => ({
              data: { organization_id: "org-id" },
              error: null,
            }),
          }),
        }),
      }),
    });

    await expect(getCurrentOrganizationId()).resolves.toBe("org-id");
  });
});
