import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  headers: vi.fn(),
  rpc: vi.fn(),
  env: {
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
    TURNSTILE_SECRET_KEY: "",
    FORM_ABUSE_SECRET: "test-abuse-secret",
    SUPABASE_SERVICE_ROLE_KEY: "test-service-role-key",
    isSupabaseConfigured: true,
  },
}));

vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("@/lib/env", () => ({ env: mocks.env }));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ rpc: mocks.rpc }),
}));

import { assessFormSubmission } from "@/lib/forms/protection";

describe("form submission protection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "";
    mocks.env.TURNSTILE_SECRET_KEY = "";
    mocks.env.isSupabaseConfigured = true;
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "webmayestro.tech",
        origin: "https://webmayestro.tech",
        "cf-connecting-ip": "192.0.2.10",
      }),
    );
    mocks.rpc.mockResolvedValue({ data: true, error: null });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("accepts a same-origin, rate-limited development request", async () => {
    const result = await assessFormSubmission({
      kind: "waitlist",
      normalizedValues: ["Test User", "test@example.com"],
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.fingerprint).toMatch(/^[a-f0-9]{64}$/);
    }
    expect(mocks.rpc).toHaveBeenCalledWith("consume_form_rate_limit", {
      p_key_hash: expect.stringMatching(/^[a-f0-9]{64}$/),
      p_form_kind: "waitlist",
      p_window_seconds: 600,
      p_max_requests: 5,
    });
  });

  it("rejects cross-site requests before database access", async () => {
    mocks.headers.mockResolvedValue(
      new Headers({
        host: "webmayestro.tech",
        origin: "https://attacker.example",
        "sec-fetch-site": "cross-site",
      }),
    );

    const result = await assessFormSubmission({
      kind: "contact",
      normalizedValues: ["Test User", "test@example.com"],
    });

    expect(result).toEqual({ ok: false, reason: "invalid_request" });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("fails closed when the database rate limit is exhausted", async () => {
    mocks.rpc.mockResolvedValue({ data: false, error: null });

    const result = await assessFormSubmission({
      kind: "demo-request",
      normalizedValues: ["Test User", "test@example.com"],
    });

    expect(result).toEqual({ ok: false, reason: "rate_limited" });
  });

  it("allows a higher rate limit for Lumi chat than long-form submissions", async () => {
    const result = await assessFormSubmission({
      kind: "lumi-chat",
      normalizedValues: ["What does WebMayestro do?"],
    });

    expect(result).toMatchObject({ ok: true });
    expect(mocks.rpc).toHaveBeenCalledWith(
      "consume_form_rate_limit",
      expect.objectContaining({
        p_form_kind: "lumi-chat",
        p_max_requests: 20,
      }),
    );
  });

  it("rejects production Turnstile tokens verified for another hostname", async () => {
    vi.stubEnv("NODE_ENV", "production");
    mocks.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "real-site-key";
    mocks.env.TURNSTILE_SECRET_KEY = "real-secret-key";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response(
          JSON.stringify({
            success: true,
            action: "waitlist",
            hostname: "attacker.example",
          }),
          { status: 200 },
        );
      }),
    );

    const result = await assessFormSubmission({
      kind: "waitlist",
      normalizedValues: ["Test User", "test@example.com"],
      turnstileToken: "verified-token",
    });

    expect(result).toEqual({ ok: false, reason: "turnstile_failed" });
  });

  it("allows Cloudflare's official test credentials to use their dummy hostname", async () => {
    vi.stubEnv("NODE_ENV", "production");
    mocks.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "1x00000000000000000000AA";
    mocks.env.TURNSTILE_SECRET_KEY = "1x0000000000000000000000000000000AA";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response(
          JSON.stringify({
            success: true,
            action: "waitlist",
            hostname: "dummy-key-pass.cloudflare.com",
          }),
          { status: 200 },
        );
      }),
    );

    const result = await assessFormSubmission({
      kind: "waitlist",
      normalizedValues: ["Test User", "test@example.com"],
      turnstileToken: "XXXX.DUMMY.TOKEN.XXXX",
    });

    expect(result).toMatchObject({ ok: true });
  });

  it("enforces the local development rate limit", async () => {
    mocks.env.isSupabaseConfigured = false;
    mocks.headers.mockResolvedValue(
      new Headers({ host: "localhost:3000", "x-real-ip": "192.0.2.99" }),
    );

    for (let request = 0; request < 5; request += 1) {
      await expect(
        assessFormSubmission({
          kind: "contact",
          normalizedValues: ["Rate Test", "rate@example.com"],
        }),
      ).resolves.toMatchObject({ ok: true });
    }
    await expect(
      assessFormSubmission({
        kind: "contact",
        normalizedValues: ["Rate Test", "rate@example.com"],
      }),
    ).resolves.toEqual({ ok: false, reason: "rate_limited" });
  });
});
