import { describe, expect, it } from "vitest";

import { createAutomationEvent } from "@/lib/automation/events";
import {
  createAutomationHeaders,
  createAutomationSignature,
  sanitizeAutomationError,
} from "@/lib/automation/signing";

describe("automation signing", () => {
  it("generates deterministic HMAC signatures for a known fixture", () => {
    const event = createAutomationEvent({
      eventType: "contact_message.created",
      sourceTable: "contact_messages",
      sourceId: "11111111-1111-4111-8111-111111111111",
      payload: {
        id: "11111111-1111-4111-8111-111111111111",
        email: "owner@example.com",
      },
      eventId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      occurredAt: new Date("2026-07-09T00:00:00.000Z"),
    });

    const timestamp = "1720483200";
    const secret = "test-secret";

    const first = createAutomationSignature({ event, timestamp, secret });
    const second = createAutomationSignature({ event, timestamp, secret });

    expect(first).toBe(second);
    expect(first).toMatch(/^[a-f0-9]{64}$/);
  });

  it("includes idempotency and signature headers", () => {
    const event = createAutomationEvent({
      eventType: "waitlist.created",
      sourceTable: "waitlist",
      sourceId: "22222222-2222-4222-8222-222222222222",
      payload: { id: "22222222-2222-4222-8222-222222222222" },
    });

    const headers = createAutomationHeaders({
      event,
      secret: "test-secret",
      timestamp: "1720483200",
    });

    expect(headers["x-webmayestro-idempotency-key"]).toBe(
      event.idempotency_key,
    );
    expect(headers["x-webmayestro-signature"]).toMatch(/^[a-f0-9]{64}$/);
  });

  it("redacts secret values from error messages", () => {
    const sanitized = sanitizeAutomationError(
      "request failed with token test-secret",
      ["test-secret"],
    );
    expect(sanitized).not.toContain("test-secret");
    expect(sanitized).toContain("[REDACTED]");
  });
});
