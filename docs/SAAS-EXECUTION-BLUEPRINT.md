# WebMayestro SaaS Execution Blueprint

## Objective

Move WebMayestro from a public MVP into a secure multi-tenant SaaS without
breaking public marketing forms, the interactive demo, or existing Supabase
data.

## Delivered Foundation

- Every new Supabase Auth user receives an owner workspace at the database
  boundary. The provisioning trigger also backfills existing Auth users.
- Public form records can be routed to one server-configured marketing owner
  workspace with `MARKETING_SITE_ORGANIZATION_ID`.
- Waitlist, demo request, contact, and workspace-owned demo lead records
  create tenant-isolated CRM leads automatically in Supabase.
- `/app/inbox` is an authenticated CRM inbox with status transitions and a
  persistent status activity trail.
- Existing forms remain source records. CRM is created by database triggers,
  which removes fragile application-level dual writes.
- n8n dispatch and Resend delivery stay disabled unless their server-only
  credentials and feature flags are configured.

## Waterfall Delivery Plan

### Phase 0: Change Control

1. Keep public forms, Supabase, and Vercel environment variables unchanged
   during migration.
2. Run type checking, linting, tests, security scan, and production build.
3. Review the Supabase migration with `npx supabase db push --dry-run` before
   applying it.
4. Deploy application code only after the database migration succeeds.

Exit gate: migration is listed as applied and all quality checks pass.

### Phase 1: Tenant Lifecycle

1. Create the founder account at `/login` using
   `creativewebmayestro@gmail.com` and a workspace name such as
   `WebMayestro`.
2. Confirm the account email if Supabase email confirmation is enabled.
3. Sign in and confirm `/app` opens without the "No organization" message.
4. Obtain the resulting workspace UUID using the approved server-side admin
   query, then set it as `MARKETING_SITE_ORGANIZATION_ID` in Vercel.

Exit gate: a new anonymous form submission appears under `/app/inbox` for the
founder workspace only.

### Phase 2: CRM Operations

1. Use `/app/inbox` as the operational queue for contact, waitlist, demo, and
   workspace-owned demo leads.
2. Move leads through `new`, `contacted`, `qualified`, `booked`, `closed`, or
   `lost`.
3. Add lead assignment, notes, tags, and calendar synchronization only after
   this core queue has real usage data.
4. Keep sensitive health, payment, government-ID, and password data outside
   the CRM.

Exit gate: the founder can process a lead from form submission to a recorded
status change, with no cross-workspace visibility.

### Phase 3: Live Email Delivery

1. Verify `webmayestro.tech` with Resend and configure SPF/DKIM/DMARC in DNS.
2. Add server-only Vercel variables:
   `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_NOTIFICATION_EMAIL`, and
   `RESEND_ENABLE_EMAIL=true`.
3. Use a verified sender, for example
   `WebMayestro <hello@webmayestro.tech>`, and set the notification recipient
   to `hello@webmayestro.tech` or `founder@webmayestro.tech`.
4. Submit one form and confirm: Supabase source record, CRM inbox record,
   delivery audit record, inbox receipt, and reply-to behavior.

Exit gate: a valid form creates exactly one database record and one auditable
email delivery attempt without exposing provider credentials.

### Phase 4: n8n Automation

1. Host n8n behind HTTPS and create a production webhook endpoint at
   `<N8N_WEBHOOK_BASE_URL>/events`.
2. Store provider API keys in n8n credentials, never in workflow JSON or the
   application repository.
3. Set Vercel server-only variables:
   `N8N_WEBHOOK_BASE_URL`, `N8N_WEBHOOK_SECRET`, and
   `N8N_ENABLE_AUTOMATION=true`.
4. Verify the HMAC timestamp and signature headers before processing any
   payload. Reject expired timestamps, invalid signatures, and duplicate
   `idempotency_key` values.
5. Start with low-risk workflows: notify founder of a new lead, create a
   follow-up task, and send an internal daily digest. Do not auto-send customer
   messages until consent, template review, and opt-out controls are complete.

Exit gate: one test event appears once in `automation_event_deliveries`, one
n8n execution succeeds, and an intentionally invalid signature is rejected.

### Phase 5: Revenue and Integrations

1. Implement Stripe Checkout and signed webhook processing before collecting
   customer payments.
2. Add calendar integration before promising automated booking.
3. Add WhatsApp/SMS only with provider consent records, rate limits, template
   approval, and a visible opt-out path.
4. Add organization invitations and role management after the founder workflow
   is stable.

Exit gate: every paid feature is gated server-side by a verified subscription
state, not only by UI controls.

## Security Contract

- Supabase service-role, Resend, Stripe, n8n, and Turnstile secrets stay in
  Vercel server-only environment variables.
- Public clients never receive CRM, automation, delivery-audit, or service-role
  access.
- RLS scopes CRM reads and status updates to organization membership.
- Public forms are validated, rate-limited, honeypot-protected, and verified by
  Turnstile in production.
- Supabase remains the source of truth; automation and email are non-blocking
  downstream effects with delivery audit logs.

## Current Activation Blocker

The founder email is not currently present in Supabase Auth. Create the founder
account through `/login` before setting `MARKETING_SITE_ORGANIZATION_ID`.
Without that ID, public form records still persist safely, but they cannot be
assigned to the private founder CRM inbox.
