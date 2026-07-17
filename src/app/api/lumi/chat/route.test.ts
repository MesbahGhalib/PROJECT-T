import { afterEach, describe, expect, it, vi } from "vitest";

async function loadRoute({ lumiEnabled }: { lumiEnabled: boolean }) {
  vi.resetModules();
  vi.doMock("@/lib/env", () => ({
    env: {
      isLumiEnabled: lumiEnabled,
    },
  }));
  vi.doMock("@/lib/forms/protection", () => ({
    assessFormSubmission: vi.fn().mockResolvedValue({
      ok: true,
      fingerprint: "test-fingerprint",
    }),
  }));
  vi.doMock("@/lib/lumi/profiles", () => ({
    getDefaultLumiModelProfile: vi.fn().mockResolvedValue(null),
    getLumiCredential: vi.fn().mockReturnValue(""),
  }));
  vi.doMock("@/lib/lumi/telemetry", () => ({
    LUMI_SESSION_COOKIE: "lumi_session",
    LUMI_SESSION_TTL_SECONDS: 24 * 60 * 60,
    provisionLumiSession: vi.fn().mockResolvedValue(null),
    recordLumiEvent: vi.fn(),
  }));

  return import("./route");
}

afterEach(() => {
  vi.clearAllMocks();
  vi.doUnmock("@/lib/env");
  vi.doUnmock("@/lib/forms/protection");
  vi.doUnmock("@/lib/lumi/profiles");
  vi.doUnmock("@/lib/lumi/telemetry");
});

describe("POST /api/lumi/chat", () => {
  it("fails closed while Lumi is disabled", async () => {
    const { POST } = await loadRoute({ lumiEnabled: false });

    const response = await POST(
      new Request("https://webmayestro.tech/api/lumi/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: "What does WebMayestro do?" }),
      }),
    );

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      code: "lumi_disabled",
    });
  });

  it("returns a grounded local answer when a provider is not configured", async () => {
    const { POST } = await loadRoute({ lumiEnabled: true });

    const response = await POST(
      new Request("https://webmayestro.tech/api/lumi/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          message: "What does WebMayestro do?",
          pageContext: "/product",
          turnstileToken: "test-token",
        }),
      }),
    );

    const text = await response.text();

    expect(response.status).toBe(200);
    expect(text).toContain("event: complete");
    expect(text).toContain("WebMayestro is a B2B SaaS front-desk");
    expect(text).toContain("https://webmayestro.tech/product");
  });
});
