import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/env", () => ({ env: { isSupabaseConfigured: true } }));
vi.mock("@/lib/supabase", () => ({
  createClient: async () => ({
    auth: {
      getUser: mocks.getUser,
    },
  }),
}));
vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

import {
  getAuthenticatedUser,
  requireAuthenticatedUser,
} from "@/lib/auth/session";

describe("auth session helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns null when user is not available", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });

    await expect(getAuthenticatedUser()).resolves.toBeNull();
  });

  it("returns authenticated user", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "user-id", email: "owner@example.com" } },
      error: null,
    });

    await expect(getAuthenticatedUser()).resolves.toMatchObject({
      id: "user-id",
      email: "owner@example.com",
    });
  });

  it("redirects when authentication is missing", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });
    mocks.redirect.mockImplementation(() => {
      throw new Error("NEXT_REDIRECT");
    });

    await expect(requireAuthenticatedUser()).rejects.toThrow("NEXT_REDIRECT");
    expect(mocks.redirect).toHaveBeenCalledWith("/login");
  });
});
