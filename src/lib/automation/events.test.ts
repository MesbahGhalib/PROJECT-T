import { describe, expect, it } from "vitest";

import {
  automationEventSchema,
  createAutomationEvent,
} from "@/lib/automation/events";

describe("automation events", () => {
  it("creates deterministic idempotency keys from event identity", () => {
    const first = createAutomationEvent({
      eventType: "waitlist.created",
      sourceTable: "waitlist",
      sourceId: "11111111-1111-4111-8111-111111111111",
      payload: { id: "11111111-1111-4111-8111-111111111111" },
      eventId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      occurredAt: new Date("2026-07-09T00:00:00.000Z"),
    });

    const second = createAutomationEvent({
      eventType: "waitlist.created",
      sourceTable: "waitlist",
      sourceId: "11111111-1111-4111-8111-111111111111",
      payload: { id: "11111111-1111-4111-8111-111111111111" },
      eventId: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      occurredAt: new Date("2026-07-09T01:00:00.000Z"),
    });

    expect(first.idempotency_key).toBe(second.idempotency_key);
    expect(first.idempotency_key).toHaveLength(64);
  });

  it("rejects invalid payload structure", () => {
    expect(() =>
      automationEventSchema.parse({
        schema_version: "1",
        event_id: "not-a-uuid",
        event_type: "waitlist.created",
        occurred_at: new Date().toISOString(),
        idempotency_key: "short",
        source_table: "waitlist",
        source_id: "11111111-1111-4111-8111-111111111111",
        payload: {},
      }),
    ).toThrow();
  });
});
