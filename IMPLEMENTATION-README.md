# WebMayestro Implementation README (Execution Contract)

This document is the single execution contract for building WebMayestro from the current MVP into a production-ready AI Front Desk Automation SaaS foundation.

Use this document in order. Do not skip phases. Do not claim completion without passing the gate for that phase.

Execution evidence must be logged in PHASE-SIGNOFF-LOG.md.

Current architecture/data discovery artifact:

- AUTOMATION-A0-DESIGN.md
- docs/LUMI-EXECUTION-CONTRACT.md (mandatory contract for the Lumi release)

## 0) Global Rules (Always On)

1. Preserve truthful claims only. No fake customers, testimonials, compliance, funding, or usage.
2. Security before speed.
3. Next.js owns UX, validation, server actions, and API boundaries.
4. Supabase owns durable data, RLS, and audit logs.
5. n8n is execution only, never source of truth.
6. No private secrets in browser code, public envs, logs, docs, screenshots, or test artifacts.
7. Automation dispatch must be server-side.
8. User-facing form/demo success must not depend on n8n success in this stage.
9. Keep diffs focused. Avoid unrelated refactors.
10. Before changing framework-specific code, review relevant docs in node_modules/next/dist/docs/.
11. Every phase must include verification evidence (tests, command output summary, and changed files).
12. No phase may proceed to implementation until prior phase sign-off is marked PASS.
13. If any critical error appears, stop, isolate root cause, and fix before continuing.

## 0.1) Re-Audit Delta (Mandatory Additions)

The following controls were identified as previously under-specified and are now mandatory:

1. Partial-write protection:
   - Never leave user workflow data in ambiguous state.
   - For multi-step writes, require atomic transaction where feasible, or explicit compensation strategy.
2. Service-role client clarity:
   - Keep service-role access server-only and use unambiguous server-side client patterns.
3. Secret-scan scope:
   - Security scanning must include all public/runtime-exposed artifacts, not only selected folders.
4. Observability:
   - Structured logs with event_id, event_type, status, attempt_count, latency_ms, and sanitized error_class.
5. Rollout safety:
   - Add rollback notes for each migration and backward-safe deployment sequencing.
6. Automation readiness visibility:
   - Status UI must include automation configuration and dispatch health indicators.

## 0.2) Mistake-Prevention Protocol (Every Step)

For each implementation task, execute this sequence:

1. Read requirement and acceptance gate.
2. Identify impacted files and risk level.
3. Apply minimal change.
4. Run targeted tests first.
5. Run full quality gates at phase completion.
6. Record evidence and residual risk.
7. Mark PASS only when gate criteria are met.

## 1) Delivery Model

Execute in two tracks:

- Track A (Now): Automation foundation and production-hardening.
- Track B (Parallel foundation): SaaS auth and tenancy groundwork, without derailing Track A.

Rule: Track A must complete first if there is any scheduling conflict.

## 1.1) SDLC Waterfall Plan (Small Phases, Sequential)

This project must be executed in strict waterfall order. Each phase must end with sign-off.

### W0 - Requirements Baseline

Inputs:

- Product goals
- Security constraints
- Existing architecture boundaries

Outputs:

1. Frozen scope for current release.
2. Phase-wise acceptance gates.
3. Risk register and assumptions.

Exit criteria:

- Scope approved.
- No conflicting requirements.

### W1 - Architecture and Data Design

Outputs:

1. Event model and contract.
2. Automation dispatch sequence diagram.
3. Data model updates and migration plan.
4. Tenant-ready model decisions for future SaaS.

Exit criteria:

- Schema and flow map reviewed.
- Security and RLS impact documented.

### W2 - Security Design Review

Outputs:

1. Secret handling matrix.
2. Signing model.
3. Threat checklist for automation ingress/egress.
4. Log redaction standard.

Exit criteria:

- No secret exposure path accepted.
- Fail-open and fail-logged behavior confirmed.

### W3 - Backend Implementation

Outputs:

1. Automation modules.
2. Dispatch and audit log wiring.
3. Migration and RLS updates.

Exit criteria:

- Unit tests pass for backend changes.
- Migration safety reviewed.

### W4 - Workflow Integration

Outputs:

1. Event dispatch connected to all target workflows.
2. Non-blocking behavior verified in integration tests.

Exit criteria:

- Existing workflows unchanged in user-facing success behavior.

### W5 - UI and Product Communication

Outputs:

1. Automation readiness UI updates.
2. Status and dashboard event visibility.
3. Truthful copy aligned with real state.

Exit criteria:

- No misleading claims.

### W6 - Documentation and Operations

Outputs:

1. Updated env docs.
2. Setup and verification runbook updates.
3. Security hardening guidance.

Exit criteria:

- Founder-operable docs with no hidden assumptions.

### W7 - Verification, Release Decision, and Post-Release Controls

Outputs:

1. Full quality gate results.
2. Release checklist.
3. Rollback checklist.
4. Known risks log.

Exit criteria:

- All required commands pass.
- Release recommendation is explicit: GO or NO-GO.

## 2) Track A - Automation Phases (Must Complete First)

### Phase A0 - Discovery and Design Gate

Required actions:

1. Audit existing flow points:
   - waitlist created
   - demo request created
   - contact message created
   - demo lead created
   - appointment booked
   - follow-up created
2. Produce implementation map:
   - event schema
   - signing contract
   - dispatcher behavior
   - logging model
   - non-blocking failure behavior
   - idempotency design
   - retry design (attempts + failed status, no worker unless clearly needed)

Gate to pass:

- Explicit mapping for each flow: event_type + source_table + source_id.

### Phase A1 - Automation Foundation

Create modules:

- src/lib/automation/events.ts
- src/lib/automation/signing.ts
- src/lib/automation/dispatcher.ts
- src/lib/automation/audit-log.ts

Required implementation:

1. server-only boundaries.
2. Zod validation for outbound payload.
3. HMAC SHA-256 signing.
4. Include fields:
   - schema_version
   - event_id
   - event_type
   - occurred_at
   - idempotency_key
   - source_table
   - source_id
   - tenant/session context when available
5. Request timeout.
6. Redacted logs (never print secrets).
7. Add structured telemetry fields:
   - event_id
   - event_type
   - dispatch_status
   - attempt_count
   - latency_ms
8. Define and enforce idempotency key format and deterministic generation inputs.

Environment variables:

- N8N_WEBHOOK_BASE_URL
- N8N_WEBHOOK_SECRET
- N8N_ENABLE_AUTOMATION

Dispatch behavior contract:

- disabled/missing config => skipped
- request failure/timeout => failed
- success => sent
- app workflow remains successful if core data write succeeded

Gate to pass:

- Server-only implementation.
- Type-safe.
- No secret exposure.

### Phase A2 - Supabase Delivery Logging

Add migration table:

- automation_event_deliveries

Columns:

- id
- event_id
- event_type
- source_table
- source_id
- destination
- status (pending, sent, failed, skipped)
- attempts
- last_error
- created_at
- sent_at

Security and performance:

1. Enable RLS.
2. Revoke anon/authenticated access.
3. Grant only service_role access as needed.
4. Add indexes:
   - event_type
   - status
   - source_table + source_id
   - created_at desc

Gate to pass:

- Migration is backward-safe with existing posture.
- Existing RLS model remains intact.
- Rollback steps are documented for this migration.

### Phase A3 - Connect Existing Workflows

Dispatch after successful workflow writes:

- waitlist.created
- demo_request.created
- contact_message.created
- demo_lead.created
- appointment.booked
- followup.created

Rules:

1. Do not break existing flows.
2. Do not expose keys.
3. Log every dispatch attempt.
4. Automation failure must not fail user submission.
5. For multi-step workflow writes, use transaction/compensation handling to avoid partial success ambiguity.

Gate to pass:

- Existing tests pass.
- New non-blocking dispatch tests pass.

### Phase A4 - UI and Product Clarity

Update UI with truthful wording:

1. Add automation-ready section (home or product page).
2. Add architecture section for secure n8n integration.
3. Add status page indicator for automation configuration.
4. Add dashboard indicator showing generated automation events.
5. Use wording such as n8n-ready or automation event dispatch unless real live workflows are configured.
6. Show explicit status for automation config state (enabled, disabled, misconfigured).
7. Show delivery counters where available (sent, failed, skipped) without exposing sensitive internals.

Gate to pass:

- Product copy is accurate and consistent.

### Phase A5 - Documentation

Update docs:

- .env.example
- README.md
- SECURITY.md
- deployment/preflight docs when needed

Must explain:

1. n8n webhook URL setup.
2. Signing model and verification.
3. Secret storage practices.
4. n8n webhook authentication setup.
5. Why Supabase remains source of truth.
6. Local and production verification steps.
7. Recommended n8n hardening:
   - credentials storage
   - external secret stores where possible
   - execution data redaction
   - webhook authentication
   - IP allowlisting when feasible

Gate to pass:

- Founder can configure safely without guessing.

### Phase A6 - Quality Gates (Mandatory)

Run all:

1. npx tsc --noEmit
2. npm run lint
3. npm run test -- --run
4. npm run test:security
5. npm run build

If a command cannot run:

1. Explain exactly why.
2. Show what did run.
3. Provide blocker and next action.

Required tests minimum:

1. deterministic signing fixture
2. invalid payload rejected
3. automation disabled => skipped + no external call
4. missing config => skipped + no app failure
5. timeout/failure => failed + app success preserved
6. success => sent + sent_at populated
7. idempotency key included
8. secret non-leakage in logs/errors
9. integration tests for each mapped workflow event
10. partial-write/transaction behavior test (or compensation behavior test)
11. redaction test proving webhook secret and keys never appear in thrown/logged messages

Additional checks:

1. Validate security scan coverage includes source and generated public artifacts.
2. Validate no server-only secret key names are present in browser bundles.

Gate to pass:

- All five quality commands pass.
- Security-sensitive tests pass.

### Track A Final Deliverable Format

1. Implementation summary
2. Files changed
3. Migrations added
4. Tests added/updated
5. Quality command results
6. Remaining blockers/risks
7. Explicit no-secret-exposure confirmation

## 3) Track B - SaaS Foundation (Start After A2, Complete After A6)

Track B adds SaaS structure without rewriting everything.

### Phase B1 - Authentication

1. Add owner sign-up/login.
2. Use Supabase Auth.
3. Add role-ready profile model.

Gate:

- Authenticated routes exist and are protected.

### Phase B2 - Multi-Tenancy

1. Add organizations/workspaces.
2. Add organization_members.
3. Add organization_id to leads, appointments, follow-ups, automation logs/settings.
4. Enforce tenant isolation via RLS.

Gate:

- Cross-tenant read/write blocked by policy tests.

### Phase B3 - Real Customer Dashboard

1. Convert demo dashboard patterns into authenticated app dashboard.
2. Separate marketing pages from app area.
3. Show tenant-scoped leads/bookings/follow-ups/automation state.

Gate:

- Dashboard operates on tenant-owned data only.

### Phase B4 - Tenant Automation Settings

1. Per-organization automation endpoints/settings.
2. Secure server-side secret handling.
3. Per-tenant dispatch and logging.

Gate:

- Dispatch path uses tenant context end to end.

### Phase B5 - Billing Foundation

1. Stripe subscription model.
2. Initial plans:
   - free/demo
   - starter
   - pro
   - agency/business
3. Feature gating by plan.

Gate:

- Plan limits enforced in server actions and UI.

### Phase B6 - Production Integrations (Phased)

1. Email (Resend/Postmark/SendGrid)
2. SMS/WhatsApp (Twilio or WhatsApp Cloud API)
3. Calendar (Google Calendar or Cal.com)
4. CRM through n8n (HubSpot/Pipedrive/Notion/Airtable)

Gate:

- Integrations are opt-in, tenant-scoped, and auditable.

### Phase B7 - Security and Compliance Guardrails

1. Keep strict tenant-level RLS.
2. Keep server-only secrets.
3. Keep webhook signing and audit logs.
4. Keep data retention rules.
5. Do not collect sensitive medical/payment data unless compliance is prepared.

Gate:

- Security docs and tests updated with each integration.

## 4) No-Miss Checklist (Before Marking Any Milestone Complete)

1. Architecture boundaries preserved.
2. No secret leakage.
3. RLS verified for changed tables.
4. New tests added for security-sensitive behavior.
5. Existing tests unchanged in intent.
6. Product copy remains truthful.
7. Docs updated for new env vars and setup.
8. Quality gates passed.
9. Blockers and residual risks documented.
10. Migration rollback path documented.
11. Observability fields and alert conditions documented.
12. Phase sign-off logged as PASS/FAIL with evidence.

## 5) Positioning and Scope Discipline

Primary SaaS positioning:

AI Front Desk Automation SaaS for local service businesses.

Initial focus segment:

- salons
- coaching centers
- repair shops

Rule:

- Clinics can remain supported, but not primary go-to-market until compliance maturity is in place.

## 6) Definition of Done (Program Level)

Program is done only when all are true:

1. Track A phases A0 to A6 passed.
2. Track B phases B1 to B4 passed at minimum.
3. No critical security findings open.
4. Quality gates pass on the release revision.
5. Documentation allows safe founder operation without hidden assumptions.
6. Waterfall phases W0 to W7 all signed off.

Until then, report progress by phase, pass/fail gate, and blocker list.
