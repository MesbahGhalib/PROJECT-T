import "server-only";

import { createHash, randomUUID } from "crypto";
import { z } from "zod";

export const AUTOMATION_EVENT_TYPES = [
  "waitlist.created",
  "demo_request.created",
  "contact_message.created",
  "demo_lead.created",
  "appointment.booked",
  "followup.created",
] as const;

export const AUTOMATION_SOURCE_TABLES = [
  "waitlist",
  "demo_requests",
  "contact_messages",
  "demo_leads",
  "demo_appointments",
  "demo_followups",
] as const;

export const automationEventTypeSchema = z.enum(AUTOMATION_EVENT_TYPES);
export const automationSourceTableSchema = z.enum(AUTOMATION_SOURCE_TABLES);

export const automationEventSchema = z.object({
  schema_version: z.literal("1"),
  event_id: z.string().uuid(),
  event_type: automationEventTypeSchema,
  occurred_at: z.string().datetime(),
  idempotency_key: z.string().min(64).max(64),
  source_table: automationSourceTableSchema,
  source_id: z.string().uuid(),
  context: z
    .object({
      demo_session_id: z.string().uuid().optional(),
      organization_id: z.string().uuid().optional(),
    })
    .optional(),
  payload: z.record(z.string(), z.unknown()),
});

export type AutomationEvent = z.infer<typeof automationEventSchema>;
export type AutomationEventType = z.infer<typeof automationEventTypeSchema>;
export type AutomationSourceTable = z.infer<typeof automationSourceTableSchema>;

function createIdempotencyKey({
  eventType,
  sourceTable,
  sourceId,
}: {
  eventType: AutomationEventType;
  sourceTable: AutomationSourceTable;
  sourceId: string;
}) {
  return createHash("sha256")
    .update(`${eventType}:${sourceTable}:${sourceId}`)
    .digest("hex");
}

export function createAutomationEvent({
  eventType,
  sourceTable,
  sourceId,
  payload,
  context,
  occurredAt,
  eventId,
}: {
  eventType: AutomationEventType;
  sourceTable: AutomationSourceTable;
  sourceId: string;
  payload: Record<string, unknown>;
  context?: { demo_session_id?: string; organization_id?: string };
  occurredAt?: Date;
  eventId?: string;
}): AutomationEvent {
  const event = automationEventSchema.parse({
    schema_version: "1",
    event_id: eventId ?? randomUUID(),
    event_type: eventType,
    occurred_at: (occurredAt ?? new Date()).toISOString(),
    idempotency_key: createIdempotencyKey({
      eventType,
      sourceTable,
      sourceId,
    }),
    source_table: sourceTable,
    source_id: sourceId,
    context,
    payload,
  });

  return event;
}
