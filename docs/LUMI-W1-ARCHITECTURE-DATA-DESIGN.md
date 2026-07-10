# Lumi W1 Architecture And Data Design

Status: PASS
Date: 2026-07-10
Depends on: Lumi W0 requirements baseline

## Architecture Boundary

Synchronous visitor path:

Visitor -> Lumi launcher/panel -> POST /api/lumi/chat -> server-only Lumi
gateway -> approved provider profile -> streaming safe response.

Asynchronous path:

Server response completion -> redacted Lumi event -> dedicated signed n8n
receiver -> background workflow.

The synchronous path never waits for n8n. The browser never receives a provider
key, provider credential, n8n URL, or n8n signature.

## Planned Module Ownership

| Module                                   | Responsibility                                                               |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| src/lib/lumi/types.ts                    | Zod schemas and shared internal types.                                       |
| src/lib/lumi/profiles.ts                 | Approved profile lookup and credential-key resolver.                         |
| src/lib/lumi/provider.ts                 | NVIDIA, OpenRouter, and compatible-provider adapters.                        |
| src/lib/lumi/knowledge.ts                | Approved source selection and citation validation.                           |
| src/lib/lumi/guardrails.ts               | Input filtering, prompt construction, output validation, and safe fallbacks. |
| src/lib/lumi/session.ts                  | Opaque session cookie and bounded history handling.                          |
| src/lib/lumi/telemetry.ts                | Redacted event and feedback persistence.                                     |
| src/lib/lumi/automation.ts               | Dedicated non-blocking Lumi-to-n8n event dispatch.                           |
| src/app/api/lumi/chat/route.ts           | Same-origin API boundary and streaming response.                             |
| src/components/lumi/lumi-chatbot-pet.tsx | Launcher and panel only; no provider code.                                   |

All Lumi server modules use the server-only boundary. The existing launcher is
not modified to contain provider, database, n8n, or secret logic.

## Provider Profile Contract

The server resolves a profile by trusted server configuration only. A browser,
tenant, or n8n request cannot select a provider, model, credential key, or base
URL.

Profile fields:

| Field               | Constraint                                             |
| ------------------- | ------------------------------------------------------ |
| id                  | UUID primary key.                                      |
| slug                | Unique lower-case owner identifier.                    |
| provider_kind       | nvidia_nim, openrouter, or openai_compatible only.     |
| base_url            | Must match the server allowlist for the provider kind. |
| model_id            | Required identifier; reviewed before enablement.       |
| credential_key      | Fixed enum resolved only by server code.               |
| enabled             | False by default.                                      |
| is_default          | At most one active default profile.                    |
| fallback_profile_id | Nullable self-reference; no circular fallback.         |
| request_timeout_ms  | 1000 through 15000 only.                               |
| temperature         | 0 through 1 only.                                      |
| max_output_tokens   | 64 through 800 only.                                   |
| supports_streaming  | Required boolean.                                      |
| privacy_reviewed_at | Required before enabled production profile.            |

Credential-key enum:

1. LUMI_NVIDIA_API_KEY
2. LUMI_OPENROUTER_API_KEY
3. LUMI_COMPATIBLE_API_KEY

Approved initial bases:

1. NVIDIA NIM: https://integrate.api.nvidia.com/v1
2. OpenRouter: https://openrouter.ai/api/v1
3. Compatible: explicit server environment allowlist, reviewed per host, and
   never supplied by a browser, tenant setting, header, or n8n payload.

The API accepts no profile-related field. Model changes are owner operations,
run through the W4 evaluation set and W7 canary before activation.

## API Contract

Request shape:

{
message: string,
pageContext: public route,
turnstileToken: string
}

The session identifier is supplied only through an HttpOnly, Secure in
production, SameSite cookie. It is not accepted from request JSON.

Request constraints:

1. POST with JSON content type and same-origin metadata.
2. Message length and history turn count are configured server-side.
3. Page context must match an approved public route or be omitted.
4. Turnstile is verified according to production policy and never persisted.
5. Rate limiting uses an existing private client digest with a new lumi-chat
   rate-limit kind.
6. Sensitive data and injection attempts return a safe no-provider response.

Response transport:

1. Server-Sent Events only after W3 streaming tests pass.
2. delta event contains text only.
3. complete event contains source title/URL metadata and opaque request ID.
4. error event contains one safe user-facing code only.
5. Provider names, model identifiers, raw errors, keys, and internal source
   text are never sent to the browser.

## Knowledge Contract

The initial retrieval implementation is deterministic, not vector based.

1. Map page context and normalized keywords to approved knowledge documents.
2. Build a bounded source pack containing title, canonical URL, public route,
   content checksum, and approved content.
3. Require source IDs for WebMayestro product claims.
4. Return only source links associated with the response.
5. Reject missing, stale, unpublished, or unapproved documents.

No web retrieval, private document, CRM lookup, embedding API, or pgvector
query is included in the initial implementation.

## Database Migration Plan

Planned migration name:

supabase/migrations/20260710110000_lumi_grounded_chat_foundation.sql

Tables created in W3:

| Table                    | Purpose                                                 | Direct client access |
| ------------------------ | ------------------------------------------------------- | -------------------- |
| lumi_model_profiles      | Owner-controlled provider metadata without credentials. | Denied.              |
| lumi_knowledge_documents | Versioned approved public knowledge.                    | Denied.              |
| lumi_chat_sessions       | Opaque anonymous session metadata and expiry only.      | Denied.              |
| lumi_chat_events         | Redacted operational event records.                     | Denied.              |
| lumi_feedback            | Optional rating tied to opaque session/request.         | Denied.              |

Not created in W3:

1. lumi_chat_messages. Raw message persistence is out of scope by W0 decision.
2. lumi_knowledge_chunks and vectors. RAG is post-MVP.
3. lumi_escalations. It is added only with consented W6 handoff workflow.

Required table controls:

1. UUID primary keys, timestamp defaults, length/check constraints, and indexes.
2. RLS enabled on every table.
3. Revoke public, anon, and authenticated access unless a later authenticated
   owner UI has an explicit policy and test.
4. Service role is the only W3 writer/reader.
5. No credential or raw provider response column exists.
6. No raw IP, Turnstile token, cookie value, or raw message column exists.

Required indexes:

1. lumi_model_profiles: unique slug, default/enable lookup.
2. lumi_knowledge_documents: unique canonical URL, status and route lookup.
3. lumi_chat_sessions: expires_at.
4. lumi_chat_events: created_at descending, status, profile ID, session ID.
5. lumi_feedback: created_at descending and request ID.

Rate-limit migration change:

1. Extend the existing form_rate_limits check constraint to allow lumi-chat.
2. Extend consume_form_rate_limit validation to allow lumi-chat.
3. Keep the same keyed digest model and service-role-only function access.
4. Use a lower initial limit than public forms; final threshold is set in W2.

Retention migration change:

1. Add a dedicated cleanup_expired_lumi_data function.
2. Delete expired session metadata and redacted events beyond policy.
3. Do not change existing demo retention semantics.

Rollback:

1. Disable LUMI_ENABLED before rollback.
2. Stop accepting Lumi API calls.
3. Remove W3-created tables/indexes/functions only after preserving required
   incident evidence under the approved retention policy.
4. Existing forms, CRM, demo, and generic automation tables remain untouched.

## n8n Event Extension

Extend the existing version-one automation envelope with these allowlisted
event types and source table:

| Event type                  | Source table             | Minimal payload                                         |
| --------------------------- | ------------------------ | ------------------------------------------------------- |
| lumi.chat.unanswered        | lumi_chat_sessions       | request ID, reason code, source IDs.                    |
| lumi.feedback.negative      | lumi_feedback            | feedback ID, request ID, source IDs.                    |
| lumi.handoff.requested      | lumi_escalations         | escalation ID, consent version, CRM lead ID if created. |
| lumi.knowledge.review_due   | lumi_knowledge_documents | document ID, checksum, review reason.                   |
| lumi.daily_digest.requested | lumi_chat_events         | UTC date and aggregate counts only.                     |

Lumi dispatch uses its own LUMI_N8N_WEBHOOK_BASE_URL,
LUMI_N8N_WEBHOOK_SECRET, and enabled flag. It reuses HMAC canonicalization and
idempotency rules but must not use tenant automation settings or generic n8n
environment credentials.

## W1 Exit Evidence

- Database tables and deliberate non-tables are defined.
- RLS/grant, index, retention, and rollback rules are explicit.
- API accepts only trusted route/message/token inputs.
- Provider/profile selection is server-only and allowlisted.
- Existing rate-limit and HMAC facilities have an explicit extension plan.
- W2 may begin; no migration, API route, provider call, or n8n workflow is
  implemented yet.
