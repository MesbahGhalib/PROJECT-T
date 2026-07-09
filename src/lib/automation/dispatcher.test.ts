import { describe, expect, it, vi } from "vitest";

const settingsMocks = vi.hoisted(() => ({
  resolveTenantAutomationDispatchSettings: vi.fn(),
}));

vi.mock("@/lib/automation/settings", () => ({
  resolveTenantAutomationDispatchSettings:
    settingsMocks.resolveTenantAutomationDispatchSettings,
}));

import { dispatchAutomationEvent } from "@/lib/automation/dispatcher";
import { createAutomationEvent } from "@/lib/automation/events";

function buildEvent() {
  return createAutomationEvent({
    eventType: "demo_lead.created",
    sourceTable: "demo_leads",
    sourceId: "11111111-1111-4111-8111-111111111111",
    payload: { id: "11111111-1111-4111-8111-111111111111" },
  });
}

describe("automation dispatcher", () => {
  it("skips dispatch when disabled", async () => {
    const logImpl = vi.fn().mockResolvedValue({ persisted: true });
    const fetchImpl = vi.fn();

    const result = await dispatchAutomationEvent(buildEvent(), {
      enabled: "false",
      baseUrl: "https://example.n8n.io/webhook",
      secret: "secret",
      fetchImpl,
      logImpl,
    });

    expect(result.status).toBe("skipped");
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(logImpl).toHaveBeenCalledWith(
      expect.objectContaining({ status: "skipped" }),
    );
  });

  it("skips dispatch when config is missing", async () => {
    const logImpl = vi.fn().mockResolvedValue({ persisted: true });

    const result = await dispatchAutomationEvent(buildEvent(), {
      enabled: "true",
      baseUrl: "",
      secret: "",
      logImpl,
    });

    expect(result.status).toBe("skipped");
    expect(logImpl).toHaveBeenCalledWith(
      expect.objectContaining({ status: "skipped" }),
    );
  });

  it("marks dispatch as failed on timeout or network errors", async () => {
    const logImpl = vi.fn().mockResolvedValue({ persisted: true });
    const fetchImpl = vi
      .fn()
      .mockRejectedValue(new Error("connect ECONNREFUSED"));

    const result = await dispatchAutomationEvent(buildEvent(), {
      enabled: "true",
      baseUrl: "https://example.n8n.io/webhook",
      secret: "secret",
      fetchImpl,
      logImpl,
      timeoutMs: 10,
    });

    expect(result.status).toBe("failed");
    expect(result.error).toContain("ECONNREFUSED");
    expect(logImpl).toHaveBeenCalledWith(
      expect.objectContaining({ status: "failed", attempts: 1 }),
    );
  });

  it("does not leak webhook secret in dispatch errors", async () => {
    const logImpl = vi.fn().mockResolvedValue({ persisted: true });
    const fetchImpl = vi
      .fn()
      .mockRejectedValue(new Error("request failed: secret-value"));

    const result = await dispatchAutomationEvent(buildEvent(), {
      enabled: "true",
      baseUrl: "https://example.n8n.io/webhook",
      secret: "secret-value",
      fetchImpl,
      logImpl,
    });

    expect(result.status).toBe("failed");
    expect(result.error).not.toContain("secret-value");
    expect(result.error).toContain("[REDACTED]");
  });

  it("marks dispatch as sent when webhook accepts the event", async () => {
    const logImpl = vi.fn().mockResolvedValue({ persisted: true });
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 202 });

    const result = await dispatchAutomationEvent(buildEvent(), {
      enabled: "true",
      baseUrl: "https://example.n8n.io/webhook",
      secret: "secret",
      fetchImpl,
      logImpl,
    });

    expect(result.status).toBe("sent");
    expect(logImpl).toHaveBeenCalledWith(
      expect.objectContaining({ status: "sent", sentAt: expect.any(String) }),
    );
  });

  it("uses tenant automation settings when organization context is present", async () => {
    settingsMocks.resolveTenantAutomationDispatchSettings.mockResolvedValue({
      organization_id: "org-1",
      automation_enabled: true,
      webhook_base_url: "https://tenant.example.n8n.io/webhook",
      source: "tenant",
    });
    const logImpl = vi.fn().mockResolvedValue({ persisted: true });
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, status: 202 });
    const event = createAutomationEvent({
      eventType: "demo_lead.created",
      sourceTable: "demo_leads",
      sourceId: "22222222-2222-4222-8222-222222222222",
      context: { organization_id: "33333333-3333-4333-8333-333333333333" },
      payload: { id: "22222222-2222-4222-8222-222222222222" },
    });

    const result = await dispatchAutomationEvent(event, {
      secret: "secret",
      fetchImpl,
      logImpl,
    });

    expect(result.status).toBe("sent");
    expect(fetchImpl).toHaveBeenCalledWith(
      "https://tenant.example.n8n.io/webhook/events",
      expect.objectContaining({ method: "POST" }),
    );
    expect(logImpl).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "sent",
        sentAt: expect.any(String),
        event: expect.objectContaining({
          context: expect.objectContaining({
            organization_id: "33333333-3333-4333-8333-333333333333",
          }),
        }),
      }),
    );
  });
});
