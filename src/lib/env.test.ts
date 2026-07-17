import { afterEach, describe, expect, it, vi } from "vitest";

import {
  getMissingSupabaseSetupItems,
  getMarketingSiteOrganizationId,
  isDurableDemoPersistenceAvailable,
  isEmailIntegrationConfigured,
  isFormServiceAvailable,
} from "./env";

describe("environment readiness", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("lists every missing Supabase variable", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");

    expect(getMissingSupabaseSetupItems()).toEqual([
      "NEXT_PUBLIC_SUPABASE_URL",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      "SUPABASE_SERVICE_ROLE_KEY",
    ]);
  });

  it("allows the documented local fallback outside production", () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");

    expect(isDurableDemoPersistenceAvailable()).toBe(true);
  });

  it("requires Supabase for durable production demo storage", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");

    expect(isDurableDemoPersistenceAvailable()).toBe(false);
  });

  it("requires both Supabase and Turnstile for production forms", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://project.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "publishable-key");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "server-secret");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");

    expect(isFormServiceAvailable()).toBe(false);

    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site-key");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "turnstile-secret");
    expect(isFormServiceAvailable()).toBe(true);
  });

  it("requires Resend email settings for production email integration", () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("RESEND_FROM_EMAIL", "");
    expect(isEmailIntegrationConfigured()).toBe(false);

    vi.stubEnv("RESEND_API_KEY", "resend-secret");
    vi.stubEnv("RESEND_FROM_EMAIL", "WebMayestro <noreply@example.com>");
    expect(isEmailIntegrationConfigured()).toBe(true);

    vi.stubEnv("RESEND_FROM_EMAIL", "not-an-email");
    expect(isEmailIntegrationConfigured()).toBe(false);
  });

  it("only accepts a valid marketing workspace UUID", () => {
    vi.stubEnv("MARKETING_SITE_ORGANIZATION_ID", "not-a-uuid");
    expect(getMarketingSiteOrganizationId()).toBeNull();

    vi.stubEnv(
      "MARKETING_SITE_ORGANIZATION_ID",
      "11111111-1111-4111-8111-111111111111",
    );
    expect(getMarketingSiteOrganizationId()).toBe(
      "11111111-1111-4111-8111-111111111111",
    );
  });
});
