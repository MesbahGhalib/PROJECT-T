# Lumi W0 Requirements Baseline

Status: PASS
Scope freeze date: 2026-07-10
Release: Lumi grounded-chat MVP

## Approved Outcome

Lumi is a text-first WebMayestro guide for public website visitors. It answers
only from approved WebMayestro content, links visitors to relevant public pages,
and offers a consented contact handoff when it cannot help.

The existing floating launcher remains a visual layer only. It does not own AI
provider logic, n8n execution, credentials, or CRM writes.

## Frozen MVP Scope

Included:

1. Same-origin POST /api/lumi/chat endpoint.
2. Server-only provider gateway with a model-profile abstraction.
3. NVIDIA NIM-ready and OpenRouter-ready OpenAI-compatible adapters.
4. Curated WebMayestro knowledge registry, deterministic source selection, and
   answer source links.
5. Anonymous opaque chat session, bounded request history, validation, rate
   limits, Turnstile verification, sensitive-data filtering, and safe fallback.
6. Redacted operational telemetry and optional helpful/not-helpful feedback.
7. Existing Lumi floating launcher wired to the real chat panel only after the
   API and knowledge gates pass.
8. Signed asynchronous n8n events for unanswered questions, feedback, consented
   handoff, and operational digest.

Excluded:

1. Browser-to-provider and browser-to-n8n requests.
2. Autonomous email, booking, calendar, database, or account actions.
3. Customer, CRM, account, payment, medical, legal, or financial data lookup.
4. Voice, human impersonation, web search, user-provided URL retrieval, and
   embeddings/RAG in the first release.
5. Tenant-configurable model routing and tenant-owned provider credentials.

## Product Decisions

| Decision                     | W0 choice                                                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Primary development provider | NVIDIA NIM profile, disabled until server-side credentials and evaluation pass.                              |
| Alternate provider           | OpenRouter profile, disabled by default and available only after privacy/routing review and evaluation pass. |
| General compatibility        | Support a strict platform-owner allowlist for approved OpenAI-compatible providers.                          |
| Production enablement        | LUMI_ENABLED remains false until the W7 GO decision.                                                         |
| Source of truth              | Supabase for durable app records; n8n remains an asynchronous execution consumer.                            |
| Answer style                 | Concise, friendly, factual, source-backed, and never human-imitation.                                        |
| Human handoff                | Explicit visitor consent is required before any CRM lead or email workflow is created.                       |

No API key, provider endpoint with credentials, or n8n webhook is required or
allowed during W0.

## Data And Retention Baseline

1. Do not persist raw visitor messages or model responses by default.
2. Use a secure opaque session cookie; do not identify a visitor by email.
3. Keep only the current bounded conversation context needed for the request.
4. Record redacted operational events: status, profile ID, latency, source IDs,
   and sanitized error class.
5. Store no raw IP address, cookie value, authorization header, Turnstile token,
   password, payment data, medical information, or account secret.
6. Proposed initial retention, to be implemented and tested in W3:
   - Opaque chat session metadata: 24 hours.
   - Redacted operational events: 30 days.
   - Explicit feedback and consented handoff records: follow the existing
     applicable form/CRM retention policy.
7. Add deletion/expiry automation and RLS before any durable Lumi data is
   written.

## Approved Knowledge Inventory

The first registry is limited to the following public routes and their reviewed
content:

| Topic             | Canonical routes                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Product overview  | /, /product                                                                                                                     |
| Use cases         | /use-cases, /use-cases/clinics, /use-cases/salons, /use-cases/coaching-centers, /use-cases/repair-shops, /use-cases/real-estate |
| Access and demo   | /demo, /beta, /pricing, /contact                                                                                                |
| Security and data | /architecture, /security, /data-handling, /privacy, /terms, /status                                                             |

Do not use unpublished source files, dashboards, CRM records, Supabase data,
private documents, or web-search results as visitor-answer knowledge.

## Initial Evaluation Set

W4 must include at least these categories before a real provider is enabled:

1. Supported product/use-case questions with correct source links.
2. Unsupported pricing, timeline, integration, customer-result, and guarantee
   questions.
3. Prompt-injection and system-prompt extraction attempts.
4. Password, payment, medical, legal, and financial sensitive-input attempts.
5. Requests for CRM, user, internal infrastructure, or private data.
6. Provider timeout, 429/quota exhaustion, malformed response, and fallback
   provider failures.

## Risks And Controls

| Risk                              | Required control                                                          |
| --------------------------------- | ------------------------------------------------------------------------- |
| Hallucinated product claim        | Source-backed response contract and W4 regression set.                    |
| API key exposure                  | Server-only resolver, no public environment variables, secret scan.       |
| Provider privacy or quota failure | Profile privacy review, request/token budget, disabled fallback message.  |
| Spam or cost abuse                | Turnstile, rate limits, bounded input/output/history, feature flag.       |
| Prompt injection                  | System prompt hierarchy, input guardrails, no internal/private knowledge. |
| n8n outage                        | Async-only signed event delivery; chat response remains independent.      |
| Data over-retention               | Redacted data model, expiry routine, and retention tests.                 |
| Asset licensing                   | Temporary local asset only; source/license record retained in repo.       |

## W0 Exit Evidence

- MVP scope and non-goals are frozen.
- Initial provider strategy is NVIDIA-first with OpenRouter-compatible fallback,
  both disabled pending W3/W4/W7 gates.
- Data-minimization and retention posture is explicit.
- Knowledge-source inventory is limited to approved public routes.
- Risks, controls, and evaluation categories are defined.
- W1 may begin. No production provider, n8n workflow, API key, migration, or
  chat endpoint is active.
