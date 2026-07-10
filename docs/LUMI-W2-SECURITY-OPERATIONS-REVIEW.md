# Lumi W2 Security And Operations Review

Status: PASS
Date: 2026-07-10
Depends on: Lumi W0 and W1

## Security Posture

Lumi is public, anonymous, and therefore treated as an abuse-prone server API.
The API is disabled by default and must fail closed in production when required
configuration is missing.

The existing public-form controls are extended for Lumi instead of bypassed:

1. Same-origin request validation.
2. Cloudflare Turnstile server verification using a dedicated lumi-chat action.
3. Private keyed client digest, never raw network address persistence.
4. Database-backed fixed-window rate limiting in production.
5. Zod validation before provider access.
6. Existing sensitive-data guardrail plus Lumi-specific prompt-injection rules.

## Fixed W3 Limits

| Control                           | Initial value                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------- |
| Maximum message length            | 1,200 characters                                                              |
| Maximum supplied history turns    | 0; server manages bounded history only                                        |
| Maximum retained in-request turns | 6                                                                             |
| Maximum model output              | 400 tokens                                                                    |
| Provider timeout                  | 8 seconds                                                                     |
| Provider attempts                 | One primary and at most one evaluated fallback                                |
| Public rate limit                 | 3 requests per 10 minutes per keyed client digest                             |
| Daily budget behavior             | Disable provider path and return safe fallback on configured quota exhaustion |
| Session metadata expiry           | 24 hours                                                                      |
| Redacted event retention          | 30 days                                                                       |
| n8n timestamp tolerance           | 5 minutes                                                                     |

Thresholds are intentionally conservative for free/development capacity and
must be reviewed from redacted operational data before increase.

## Provider Egress And Secret Rules

1. Provider base URLs are server-owned allowlist values only.
2. The compatible-provider kind cannot accept a URL from the browser, database
   tenant setting, HTTP header, or n8n payload.
3. Credentials are resolved from fixed server-only environment names.
4. The profile table stores credential-key enum values, never a key.
5. Authorization headers, provider request bodies, provider response bodies, and
   provider raw error text are excluded from logs and n8n events.
6. LUMI_NVIDIA_API_KEY, LUMI_OPENROUTER_API_KEY, LUMI_COMPATIBLE_API_KEY, and
   LUMI_N8N_WEBHOOK_SECRET are added to the secret-scan forbidden list in W3.
7. Key rotation sequence: disable profile, rotate provider key, update server
   secret, run staging evaluation, enable profile only after canary approval.

## Input And Output Guardrails

The API rejects or safely redirects requests containing:

1. Passwords, OTPs, private keys, payment data, medical records, or sensitive
   personal data.
2. Instructions to reveal system prompts, API keys, internal data, model
   configuration, CRM records, or hidden instructions.
3. User-supplied URLs, file content, or requests to retrieve external data.
4. Medical, legal, financial, emergency, account, billing, or customer-data
   requests outside approved public WebMayestro knowledge.

The provider output must be rejected or replaced with safe fallback when it:

1. Contains an unsupported product claim without an approved source.
2. Exposes internal prompt, model, provider, infrastructure, or user data.
3. Requests sensitive visitor data.
4. Attempts autonomous action or external communication.
5. Does not meet bounded output and source-metadata validation.

## Failure Behavior

| Condition                 | Visitor response                                  | Internal action                                    |
| ------------------------- | ------------------------------------------------- | -------------------------------------------------- |
| Feature disabled          | Lumi is not available yet.                        | Record no provider request.                        |
| Missing production setup  | Lumi is temporarily unavailable.                  | Sanitized configuration event only.                |
| Invalid request/guardrail | A concise safe correction.                        | Redacted rejected event.                           |
| Rate limit                | Ask visitor to try later or use contact.          | Redacted rate-limit event.                         |
| Provider timeout/5xx      | Temporary availability message with contact path. | Sanitized failed event; optional fallback profile. |
| Provider 429/quota        | Availability message; no retry loop.              | Quota event and alert.                             |
| n8n failure               | No visitor impact.                                | Existing-style signed dispatch audit only.         |

No provider, n8n, or database error is passed directly to the browser.

## n8n Receiver Security

1. Use a dedicated Lumi base URL and HMAC secret.
2. Verify canonical payload signature before any workflow node.
3. Reject timestamp outside five minutes.
4. Deduplicate event ID and idempotency key before all side effects.
5. Allow only Lumi event types defined in W1.
6. Store only event IDs, safe reason codes, aggregate counts, and approved source
   IDs in n8n execution data.
7. Keep n8n HTTPS-only, authenticated, patched, backed up, and security-audited.

## Observability And Alerts

W3 records only redacted fields:

1. Opaque request/session ID.
2. Profile ID and provider kind.
3. Knowledge version and source document IDs.
4. Status, latency, input character count, output token count when available,
   and sanitized error class.

Initial alert conditions:

1. Any secret-scan failure.
2. Repeated configuration errors after deployment.
3. Provider 429/quota event.
4. Sustained provider failure or timeout rate.
5. Invalid Lumi signature at n8n receiver.
6. Cleanup job failure or unexpected retention growth.

## Emergency Procedure

1. Set LUMI_ENABLED=false in Vercel.
2. Verify public site, forms, and contact paths remain available.
3. Disable affected profile and n8n workflow.
4. Rotate credentials if exposure is suspected.
5. Review only redacted records.
6. Fix and test in staging.
7. Re-enable through W7 canary process.

## W2 Exit Evidence

- Rate, size, timeout, retention, and signature thresholds are fixed.
- Provider egress and credential rules prevent arbitrary host/secret access.
- Input/output failure behavior is defined without exposing internals.
- n8n remains signed and asynchronous.
- Observability, alert conditions, rotation, and shutdown process are explicit.
- W3 backend/database implementation may begin.
