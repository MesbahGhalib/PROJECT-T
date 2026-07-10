import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("@/lib/env", () => ({
  env: { isSupabaseConfigured: true },
  getSiteUrl: () => "https://example.com",
}));
vi.mock("@/lib/supabase", () => ({
  createClient: async () => ({
    auth: {
      signInWithPassword: mocks.signInWithPassword,
      signUp: mocks.signUp,
      signOut: mocks.signOut,
    },
  }),
}));

import {
  signInWithPasswordAction,
  signOutAction,
  signUpWithPasswordAction,
} from "@/app/login/actions";
import { defaultAuthActionState } from "@/app/login/state";

function buildFormData(email: string, password: string) {
  const formData = new FormData();
  formData.set("email", email);
  formData.set("password", password);
  return formData;
}

describe("login actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns validation error for weak passwords", async () => {
    const result = await signInWithPasswordAction(
      defaultAuthActionState,
      buildFormData("owner@example.com", "short"),
    );

    expect(result.success).toBe(false);
    expect(result.message).toContain("at least 8");
  });

  it("signs in with valid credentials", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: null });

    const result = await signInWithPasswordAction(
      defaultAuthActionState,
      buildFormData("owner@example.com", "strongpass"),
    );

    expect(mocks.signInWithPassword).toHaveBeenCalledWith({
      email: "owner@example.com",
      password: "strongpass",
    });
    expect(result.success).toBe(true);
  });

  it("creates account with email redirect", async () => {
    mocks.signUp.mockResolvedValue({ error: null });

    const formData = buildFormData("owner@example.com", "strongpass");
    formData.set("workspaceName", "Example Studio");

    const result = await signUpWithPasswordAction(
      defaultAuthActionState,
      formData,
    );

    expect(mocks.signUp).toHaveBeenCalledWith(
      expect.objectContaining({
        email: "owner@example.com",
        options: {
          emailRedirectTo: "https://example.com/login",
          data: { organization_name: "Example Studio" },
        },
      }),
    );
    expect(result.success).toBe(true);
  });

  it("supports sign out without throwing", async () => {
    mocks.signOut.mockResolvedValue({ error: null });

    await expect(signOutAction()).resolves.toBeUndefined();
    expect(mocks.signOut).toHaveBeenCalledTimes(1);
  });
});
