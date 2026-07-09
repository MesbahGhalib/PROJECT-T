import "server-only";

import type { AutomationEvent } from "@/lib/automation/events";
import { sanitizeAutomationError } from "@/lib/automation/signing";
import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export const AUTOMATION_DELIVERY_STATUSES = [
  "pending",
  "sent",
  "failed",
  "skipped",
] as const;

export type AutomationDeliveryStatus =
  (typeof AUTOMATION_DELIVERY_STATUSES)[number];

export async function logAutomationDeliveryAttempt({
  event,
  destination,
  status,
  attempts,
  lastError,
  sentAt,
}: {
  event: AutomationEvent;
  destination: string;
  status: AutomationDeliveryStatus;
  attempts: number;
  lastError?: string;
  sentAt?: string;
}) {
  const sanitizedError = lastError
    ? sanitizeAutomationError(lastError, [
        env.N8N_WEBHOOK_SECRET,
        env.SUPABASE_SERVICE_ROLE_KEY,
        env.TURNSTILE_SECRET_KEY,
        env.FORM_ABUSE_SECRET,
      ]).slice(0, 500)
    : null;

  if (!env.isSupabaseConfigured) {
    console.info("Automation delivery logging skipped: Supabase unavailable", {
      event_id: event.event_id,
      event_type: event.event_type,
      status,
      destination,
    });
    return { persisted: false } as const;
  }

  const { error } = await createServiceClient()
    .from("automation_event_deliveries")
    .insert({
      event_id: event.event_id,
      event_type: event.event_type,
      source_table: event.source_table,
      source_id: event.source_id,
      organization_id: event.context?.organization_id ?? null,
      destination,
      status,
      attempts,
      last_error: sanitizedError,
      sent_at: sentAt ?? null,
    });

  if (error) {
    console.error("Automation delivery log persistence failed", {
      event_id: event.event_id,
      event_type: event.event_type,
      status,
    });
    return { persisted: false } as const;
  }

  return { persisted: true } as const;
}
