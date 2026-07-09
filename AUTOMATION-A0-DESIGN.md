# Automation A0 Design And Flow Mapping

This document is the W1 architecture/data design artifact and Track A Phase A0 discovery output.

## Scope and Objective

Objective:

- Add secure, non-blocking automation event dispatch to n8n.
- Keep current user workflow success independent from n8n delivery success.
- Log every automation delivery attempt.

In scope for this release:

1. Event contract and mapping.
2. Signing model.
3. Dispatcher behavior.
4. Delivery log model.
5. Workflow integration points.
6. Backward-safe migration plan.

Out of scope for this release:

1. Background job worker and retry queue.
2. Full tenant auth/dashboard/billing implementation.
3. Real external communication integrations beyond n8n dispatch contract.

## Existing Workflow Audit (A0)

Current write paths audited:

1. waitlist submission -> waitlist table via server action pipeline.
2. demo request submission -> demo_requests table via server action pipeline.
3. contact submission -> contact_messages table via server action pipeline.
4. demo inquiry -> demo_leads table (or local demo store fallback).
5. demo appointment booking -> demo_appointments table (or local fallback).
6. demo follow-up generation -> demo_followups table (or local fallback).

Source implementation locations:

- src/app/actions.ts
- src/lib/forms/submissions.ts
- src/app/demo/actions.ts

## Event Schema (Contract v1)

All outbound automation events use a versioned envelope.

Required fields:

1. schema_version: "1"
2. event_id: UUID
3. event_type:
   - waitlist.created
   - demo_request.created
   - contact_message.created
   - demo_lead.created
   - appointment.booked
   - followup.created
4. occurred_at: ISO timestamp
5. idempotency_key: deterministic key
6. source_table
7. source_id
8. context:
   - demo_session_id when available
   - organization_id reserved for future SaaS tenant model
9. payload: validated event payload (Zod)

## Signing Contract (HMAC SHA-256)

Signing input:

- canonical JSON payload string + "." + unix timestamp

Headers to include for webhook receiver:

1. x-webmayestro-signature
2. x-webmayestro-timestamp
3. x-webmayestro-event-id
4. x-webmayestro-event-type
5. x-webmayestro-idempotency-key

Secret source:

- N8N_WEBHOOK_SECRET

Rules:

1. Never log raw secret.
2. Never include secret in thrown errors.
3. Signature verification tolerance window is receiver-controlled.

## Dispatcher Behavior

Environment flags:

- N8N_ENABLE_AUTOMATION
- N8N_WEBHOOK_BASE_URL
- N8N_WEBHOOK_SECRET

Status model:

1. skipped
   - automation disabled
   - required config missing
2. failed
   - timeout, network error, non-2xx response
3. sent
   - successful accepted response

Behavior rules:

1. Dispatch runs server-side only.
2. Dispatch uses short request timeout.
3. App action success must remain true when underlying write succeeded, even if dispatch fails.
4. Delivery result always written to audit log path.

## Delivery Log Data Model

Table: automation_event_deliveries

Columns:

1. id (uuid)
2. event_id (uuid/text)
3. event_type (text)
4. source_table (text)
5. source_id (uuid/text)
6. destination (text)
7. status (pending | sent | failed | skipped)
8. attempts (int)
9. last_error (text, sanitized)
10. created_at (timestamptz)
11. sent_at (timestamptz nullable)

Security:

1. Enable RLS.
2. Revoke anon/authenticated.
3. Grant service_role only.

Indexes:

1. event_type
2. status
3. source_table, source_id
4. created_at desc

## Explicit Event Mapping Gate (Required)

| Workflow                | Event Type              | Source Table      | Source ID Origin                  |
| ----------------------- | ----------------------- | ----------------- | --------------------------------- |
| Waitlist created        | waitlist.created        | waitlist          | inserted row id                   |
| Demo request created    | demo_request.created    | demo_requests     | inserted row id                   |
| Contact message created | contact_message.created | contact_messages  | inserted row id                   |
| Demo lead created       | demo_lead.created       | demo_leads        | inserted/generated lead id        |
| Appointment booked      | appointment.booked      | demo_appointments | inserted/generated appointment id |
| Follow-up created       | followup.created        | demo_followups    | inserted/generated followup id    |

Gate result:

- Mapping complete and explicit.

## Idempotency Strategy

Format:

- sha256(event_type + ":" + source_table + ":" + source_id)

Rules:

1. Deterministic for same source event.
2. Included in outbound headers and payload envelope.
3. Logged in dispatch context (non-secret).

## Retry Strategy (This Release)

1. No async worker in this phase.
2. attempts starts at 1 for each synchronous dispatch attempt.
3. failed status is terminal for now.
4. Future phase may add queued retry with backoff.

## Partial-Write Safety Plan

Risk:

- multi-step flow may insert one record and fail next insert.

Mitigation for this phase:

1. Keep automation dispatch after core write success.
2. For multi-step business writes, ensure deterministic error handling and explicit failure messaging.
3. Add tests for partial-write and non-blocking automation behavior.

## Migration Safety And Rollback Notes

Forward plan:

1. Add new table only.
2. Add RLS/grants/indexes without mutating existing form/demo tables.

Rollback plan:

1. Drop dependent indexes.
2. Revoke grants if required.
3. Drop table automation_event_deliveries.
4. Keep business-domain tables untouched.

## Tenant-Ready Forward Compatibility

To support SaaS multi-tenancy later without rewrite:

1. Reserve context.organization_id in event envelope.
2. Keep source metadata normalized (source_table/source_id).
3. Keep dispatcher contract tenant-aware.
4. Add organization_id to delivery logs in Track B migration.

## Risks And Assumptions

Risks:

1. Local demo fallback lacks durable database guarantees outside development.
2. Missing production env config should produce skipped delivery, not crash.
3. If external endpoint latency is high, timeout needs tuning per environment.

Assumptions:

1. n8n receiver can validate HMAC signature.
2. Supabase service role remains server-only.
3. Existing form/demo flows remain the source of truth for user success.
