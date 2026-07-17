import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  fetch: vi.fn(),
}));

vi.mock("@/lib/env", () => ({
  env: {
    isSupabaseConfigured: true,
    RESEND_API_KEY: "resend-secret",
    RESEND_FROM_EMAIL: "WebMayestro <noreply@example.com>",
    RESEND_NOTIFICATION_EMAIL: "alerts@example.com",
    RESEND_ENABLE_EMAIL: "true",
  },
}));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ from: mocks.from }),
}));

import {
  resolveTenantEmailIntegrationSettings,
  sendTenantEmailNotification,
  upsertOrganizationEmailIntegration,
} from "./email";

describe("tenant email integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("resolves environment defaults when no organization is provided", async () => {
    await expect(resolveTenantEmailIntegrationSettings()).resolves.toEqual(
      expect.objectContaining({
        provider_slug: "resend",
        enabled: true,
        from_email: "WebMayestro <noreply@example.com>",
        source: "environment",
      }),
    );
  });

  it("upserts tenant email settings", async () => {
    const select = vi.fn().mockReturnValue({
      single: async () => ({
        data: {
          organization_id: "org-1",
          provider_slug: "resend",
          enabled: true,
          from_email: "WebMayestro <noreply@example.com>",
          reply_to_email: "reply@example.com",
          notification_email: "alerts@example.com",
        },
        error: null,
      }),
    });
    const upsert = vi.fn().mockReturnValue({ select });
    mocks.from.mockReturnValue({ upsert });

    await expect(
      upsertOrganizationEmailIntegration({
        organizationId: "org-1",
        enabled: true,
        fromEmail: "WebMayestro <noreply@example.com>",
        replyToEmail: "reply@example.com",
        notificationEmail: "alerts@example.com",
      }),
    ).resolves.toEqual(expect.objectContaining({ organization_id: "org-1" }));
  });

  it("sends email through Resend when enabled", async () => {
    const select = vi.fn().mockReturnValue({
      eq: () => ({
        maybeSingle: async () => ({
          data: {
            organization_id: "org-1",
            provider_slug: "resend",
            enabled: true,
            from_email: "WebMayestro <noreply@example.com>",
            reply_to_email: null,
            notification_email: "alerts@example.com",
          },
          error: null,
        }),
      }),
    });
    mocks.from.mockReturnValue({
      select,
      insert: vi.fn().mockResolvedValue({ error: null }),
    });
    mocks.fetch.mockResolvedValue({
      ok: true,
      status: 202,
      json: async () => ({ id: "msg-1" }),
    });

    const result = await sendTenantEmailNotification({
      organizationId: "org-1",
      recipientEmail: "customer@example.com",
      subject: "Test email",
      text: "Hello from WebMayestro",
      fetchImpl: mocks.fetch,
    });

    expect(result.status).toBe("sent");
    expect(mocks.fetch).toHaveBeenCalledWith(
      "https://api.resend.com/emails",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("does not call Resend for invalid recipients", async () => {
    const select = vi.fn().mockReturnValue({
      eq: () => ({
        maybeSingle: async () => ({
          data: {
            organization_id: "org-1",
            provider_slug: "resend",
            enabled: true,
            from_email: "WebMayestro <noreply@example.com>",
            reply_to_email: null,
            notification_email: "alerts@example.com",
          },
          error: null,
        }),
      }),
    });
    const insert = vi.fn().mockResolvedValue({ error: null });
    mocks.from.mockReturnValue({ select, insert });

    const result = await sendTenantEmailNotification({
      organizationId: "org-1",
      recipientEmail: "not-an-email",
      subject: "Test email",
      text: "Hello from WebMayestro",
      fetchImpl: mocks.fetch,
    });

    expect(result).toEqual(
      expect.objectContaining({
        status: "skipped",
        error: "email_recipient_invalid",
      }),
    );
    expect(mocks.fetch).not.toHaveBeenCalled();
    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        recipient_email: "invalid-recipient",
        status: "skipped",
        last_error: "email_recipient_invalid",
      }),
    );
  });

  it("sanitizes thrown provider errors", async () => {
    const select = vi.fn().mockReturnValue({
      eq: () => ({
        maybeSingle: async () => ({
          data: {
            organization_id: "org-1",
            provider_slug: "resend",
            enabled: true,
            from_email: "WebMayestro <noreply@example.com>",
            reply_to_email: null,
            notification_email: "alerts@example.com",
          },
          error: null,
        }),
      }),
    });
    const insert = vi.fn().mockResolvedValue({ error: null });
    mocks.from.mockReturnValue({ select, insert });
    mocks.fetch.mockRejectedValue(
      new Error("network failure with resend-secret"),
    );

    const result = await sendTenantEmailNotification({
      organizationId: "org-1",
      recipientEmail: "customer@example.com",
      subject: "Test email",
      text: "Hello from WebMayestro",
      fetchImpl: mocks.fetch,
    });

    expect(result).toEqual(
      expect.objectContaining({
        status: "failed",
        error: "email_error",
      }),
    );
    expect(insert).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "failed",
        last_error: "email_error",
      }),
    );
  });
});
