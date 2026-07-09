# Security Overview

## Threat Model

WebMayestro is a public startup website and MVP for service-business front-desk automation. The main risks at this stage are form abuse, accidental data exposure, insecure demo-session handling, exposed secrets, and misleading public security claims.

## Data Boundaries

- Public website content is static or server-rendered.
- Waitlist, demo-request, and contact records are written only by server actions using the server-only Supabase service role.
- Anonymous and authenticated Data API roles have no direct access to sensitive form or demo tables.
- Published product updates are the only records intentionally readable through the anonymous Data API role.
- Demo records include a server-issued session identifier. Composite foreign keys prevent appointments or follow-ups from referencing a lead in another session.
- Sensitive secrets remain server-only and the service-role key is guarded by a `server-only` module boundary.
- Automation webhooks are dispatched from server-only modules and signed with HMAC SHA-256.
- Automation delivery attempts are written to an audit-log table and do not change the source-of-truth ownership in Supabase.

## Secret Handling

- Secrets must never use `NEXT_PUBLIC_` prefixes.
- `.env.example` documents required variables without real values.
- The app renders without Supabase credentials and reports setup requirements instead of pretending to persist a submission.
- Service-role credentials must never be shipped to the client.
- `FORM_ABUSE_SECRET` is used for keyed submission and client-address digests. The service-role secret is the server-side fallback when that dedicated secret is absent.
- Raw client addresses and Turnstile tokens are not persisted.
- `N8N_WEBHOOK_SECRET` remains server-only and must never be exposed in logs or browser bundles.
- `RESEND_API_KEY` remains server-only and must never be exposed in logs or browser bundles.

## Sensitive Data Guardrails

- Public waitlist, demo request, contact, and demo inquiry paths reject obvious medical/payment/password payloads.
- The MVP does not accept medical records, diagnosis notes, payment-card details, or account secrets.
- These guardrails are enforced in server-side validation and covered by tests.

## Demo Isolation

- Demo session IDs are generated with `crypto.randomUUID()` and stored in HttpOnly, SameSite cookies that are Secure in production.
- Demo reads are performed server-side and filtered by the cookie-derived session ID.
- Database foreign keys enforce that appointments and follow-ups reference a lead from the same session.
- Demo sessions expire after the centrally configured retention period; deleting a session cascades to its records.
- The cleanup function removes expired sessions and expired form-rate-limit counters.

## Form Abuse Prevention

- Every public form is validated again on the server with Zod after client-side usability validation.
- Hidden honeypot values are rejected.
- A fixed-window database counter allows five attempts per form and private client digest per ten minutes.
- Cloudflare Turnstile tokens are verified server-side when configured. Missing keys are allowed only in non-production development; production fails closed.
- Same-origin request metadata is checked in addition to Next.js Server Action origin protections.
- Keyed submission fingerprints and unique indexes make repeated identical submissions idempotent.
- Direct anonymous inserts are revoked so callers cannot bypass these controls through the Supabase Data API.

## Known Limitations

- Production submissions require configured Supabase and Turnstile credentials; the UI returns a safe setup message instead of pretending to persist data.
- In-memory rate limiting is used only during local development without Supabase. Production uses the database-backed counter.
- Applying migrations and verifying policies against the target Supabase project remains a deployment preflight step.
- No production account integrations or paid AI services are required by the MVP.
- Current automation dispatch has synchronous, single-attempt delivery without background retries.
- `npm audit` reports two moderate instances of GHSA-qx2v-qp2m-jg93 in Next.js's embedded PostCSS. The offered automated fix is a breaking downgrade to Next.js 9.3.3, so it was not applied; monitor for a compatible Next.js release.

## Automation Dispatch Security

- Outbound automation payloads are validated and signed server-side.
- Signature metadata includes timestamp, event ID, event type, and idempotency key headers.
- Delivery statuses are logged as `sent`, `failed`, or `skipped` without exposing private credentials.
- Automation failures are logged and do not block successful user submission writes.

## Email Integration Security

- Tenant email integration is opt-in and scoped per organization.
- Email send attempts are logged to an auditable tenant-scoped table.
- Missing or disabled email configuration results in skipped/failed audit rows without leaking secrets.

## Future Security Roadmap

- Add automated security checks for secrets, headers, and session boundaries.
- Add scheduled execution for `cleanup_expired_demo_data()` after a production Supabase project is configured.
- Review rate thresholds using real, privacy-preserving operational data before launch.
