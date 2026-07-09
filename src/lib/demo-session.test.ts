import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  cookieValue: undefined as string | undefined,
  set: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: () =>
      mocks.cookieValue
        ? { name: "demo_session_id", value: mocks.cookieValue }
        : undefined,
    set: mocks.set,
    delete: mocks.delete,
  })),
}));

import {
  clearDemoSession,
  getDemoSessionExpiry,
  getOrCreateDemoSessionId,
} from "./demo-session";
import { getLocalDemoDashboard } from "./demo-store";

describe("demo session lifecycle", () => {
  beforeEach(() => {
    mocks.cookieValue = undefined;
    vi.clearAllMocks();
  });

  it("calculates the configured 24-hour retention window", () => {
    const now = Date.UTC(2026, 5, 20, 0, 0, 0);
    expect(getDemoSessionExpiry(now).getTime() - now).toBe(24 * 60 * 60 * 1000);
  });

  it("creates a cryptographically shaped local session and secure cookie", async () => {
    const sessionId = await getOrCreateDemoSessionId();
    expect(sessionId).toMatch(/^[0-9a-f-]{36}$/);
    expect(mocks.set).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "demo_session_id",
        value: sessionId,
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      }),
    );
  });

  it("deletes the cookie and local records for the current session", async () => {
    const sessionId = await getOrCreateDemoSessionId();
    mocks.cookieValue = sessionId;
    await clearDemoSession();
    expect(mocks.delete).toHaveBeenCalledWith("demo_session_id");
    expect(getLocalDemoDashboard(sessionId).leads).toHaveLength(0);
  });
});
