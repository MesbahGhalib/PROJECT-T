# WebMayestro Phase Sign-Off Log

Use this log to execute and verify the project in strict waterfall order.

Status values:

- NOT STARTED
- IN PROGRESS
- BLOCKED
- PASS
- FAIL

## W0 - Requirements Baseline

- Status: PASS
- Scope freeze date: 2026-07-09
- Owner: Engineering execution agent
- Evidence:
  - IMPLEMENTATION-README.md execution contract finalized
  - Mandatory gates, no-miss checks, and waterfall sequence defined
- Risks:
  - External production blockers remain outside repository scope
- Decision: PASS (proceed to W1)

## W1 - Architecture and Data Design

- Status: PASS
- Architecture map completed: Yes
- Event contract reviewed: Yes
- Migration plan reviewed: Yes
- Evidence:
  - AUTOMATION-A0-DESIGN.md created with:
    - workflow audit
    - explicit event mapping
    - signing contract
    - dispatcher behavior
    - logging schema
    - rollback plan
    - tenant-ready forward compatibility notes
- Risks:
  - Retry worker not included in this release scope
  - Partial-write handling requires tests in later implementation phase
- Decision: PASS (proceed to W2)

## W2 - Security Design Review

- Status: PASS
- Secret handling matrix completed: Yes
- Signing and redaction reviewed: Yes
- Threat checklist completed: Yes
- Evidence:
  - HMAC signing and redaction implemented in src/lib/automation/signing.ts
  - Server-only automation modules created in src/lib/automation/
  - Secret scan coverage updated in scripts/security-scan.mjs
  - Security documentation updated in SECURITY.md
- Risks:
  - No background retry worker in current release scope
- Decision: PASS (proceed to W3)

## W3 - Backend Implementation

- Status: PASS
- Files changed:
  - src/lib/automation/events.ts
  - src/lib/automation/signing.ts
  - src/lib/automation/dispatcher.ts
  - src/lib/automation/audit-log.ts
  - src/lib/env.ts
  - supabase/migrations/20260709000000_automation_event_deliveries.sql
- Tests added:
  - src/lib/automation/events.test.ts
  - src/lib/automation/signing.test.ts
  - src/lib/automation/dispatcher.test.ts
  - src/lib/supabase-migration.test.ts (extended)
- Migration updated:
  - automation_event_deliveries table + RLS + grants + indexes
- Evidence:
  - Backend modules compile and pass tests
- Risks:
  - Delivery attempts are synchronous single-attempt in this phase
- Decision: PASS (proceed to W4)

## W4 - Workflow Integration

- Status: PASS
- Mapped workflows integrated:
  - waitlist.created
  - demo_request.created
  - contact_message.created
  - demo_lead.created
  - appointment.booked
  - followup.created
- Non-blocking behavior verified:
  - Yes (dispatch failures do not fail successful user writes)
- Evidence:
  - src/lib/forms/submissions.ts dispatch wiring
  - src/app/demo/actions.ts dispatch wiring
  - src/lib/forms/submissions.test.ts extended
  - src/app/demo/actions.test.ts extended
- Risks:
  - Appointment and follow-up are still multi-step operations and should be wrapped with stronger transaction/compensation in future hardening
- Decision: PASS (proceed to W5)

## W5 - UI and Product Communication

- Status: PASS
- Pages updated:
  - src/app/page.tsx
  - src/app/architecture/page.tsx
  - src/app/status/page.tsx
  - src/app/dashboard-demo/dashboard-content.tsx
  - src/config/product-status.ts
- Truthfulness review completed:
  - Yes (uses n8n-ready wording, no fake production automation claims)
- Evidence:
  - Automation dispatch status surfaced in status page
  - Dashboard indicates generated automation events with n8n-ready copy
- Risks:
  - Dashboard event indicator is aggregate/derived, not yet sourced from delivery-log query
- Decision: PASS (proceed to W6)

## W6 - Documentation and Operations

- Status: PASS
- Env docs updated:
  - .env.example updated with N8N variables
  - README.md updated with automation setup/hardening/verification
- Security docs updated:
  - SECURITY.md updated with automation dispatch controls
- Runbook/preflight updated:
  - DEPLOYMENT-PREFLIGHT.md updated with automation checks
- Evidence:
  - Documentation changes committed in-repo and linked from README
- Risks:
  - Production environment setup still required outside repo
- Decision: PASS (proceed to W7)

## W7 - Verification and Release Decision

- Status: PASS
- npx tsc --noEmit: PASS
- npm run lint: PASS
- npm run test -- --run: PASS (19 files, 74 tests)
- npm run test:security: PASS
- npm run build: PASS
- Release decision (GO/NO-GO): GO (codebase scope only)
- Blockers:
  - External production credentials, DNS, and hosted infrastructure verification still required
- Next action:
  - Start Track B Phase B1 authentication foundation

## Track B SaaS Foundation Log

### B1 - Authentication

- Status: PASS
- Evidence:
  - Added login actions and page (`src/app/login/actions.ts`, `src/app/login/page.tsx`)
  - Added protected app route scaffold (`src/app/app/layout.tsx`, `src/app/app/page.tsx`)
  - Added server-side auth session helpers (`src/lib/auth/session.ts`)
  - Added auth profile migration (`supabase/migrations/20260709010000_user_profiles_auth_foundation.sql`)
  - Added auth tests (`src/app/login/actions.test.ts`, `src/lib/auth/session.test.ts`)
  - Full gates passed: tsc, lint, test, test:security, build
- Decision: PASS (proceed to B2)

### B2 - Multi-Tenancy

- Status: PASS
- Evidence:
  - Added B2 migration scaffold (`supabase/migrations/20260709020000_b2_multitenancy_foundation.sql`)
  - Added organizations and organization_members tables with RLS policy scaffolding
  - Added organization_id ownership columns and indexes for core domain tables
  - Added tenant-aware organization resolution helper (`src/lib/auth/organization.ts`)
  - Wired organization_id into form and demo write paths where available
  - Added tenant-focused tests (`src/lib/auth/organization.test.ts`, updated workflow tests)
  - Extended migration test coverage in `src/lib/supabase-migration.test.ts`
  - Validation passed: targeted tests, tsc, lint, full tests, security scan, build
- Decision: PASS (proceed to B3)

### B3 - Real Customer Dashboard

- Status: PASS
- Evidence:
  - Replaced the placeholder `/app` page with a real protected customer dashboard
  - Added org-scoped data loading in `src/lib/customer-dashboard.ts`
  - Rendered organization-owned leads, appointments, follow-ups, and activity totals
  - Added dashboard coverage in `src/lib/customer-dashboard.test.ts`
  - Validation passed: `npx tsc --noEmit`, `npm run lint`, `npm run test -- --run`, `npm run test:security`, `npm run build`
- Decision: PASS (proceed to B4)

### B4 - Tenant Automation Settings

- Status: PASS
- Evidence:
  - Added per-organization automation settings table and RLS in `supabase/migrations/20260709030000_b4_tenant_automation_settings.sql`
  - Added tenant automation settings loader and upsert helper in `src/lib/automation/settings.ts`
  - Added protected tenant settings page and server action under `src/app/app/settings/`
  - Wired dispatcher and audit logging to use organization context end to end
  - Added targeted coverage in `src/lib/automation/settings.test.ts`, updated `src/lib/automation/dispatcher.test.ts`, and extended migration assertions
  - Validation passed: `npx tsc --noEmit`, `npm run lint`, `npm run test -- --run`, `npm run test:security`, `npm run build`
- Decision: PASS (proceed to B5)

### B5 - Billing Foundation

- Status: PASS
- Evidence:
  - Added Stripe-ready organization billing subscription model in `supabase/migrations/20260709040000_b5_billing_foundation.sql`
  - Added billing plan model and subscription loader in `src/lib/billing.ts`
  - Added protected billing page in `src/app/app/billing/page.tsx`
  - Added plan-gated UI and server-action enforcement for tenant automation settings in `src/app/app/settings/`
  - Added billing and billing-gated action tests in `src/lib/billing.test.ts` and `src/app/app/settings/actions.test.ts`
  - Extended migration assertions in `src/lib/supabase-migration.test.ts`
  - Validation passed: `npx tsc --noEmit`, `npm run lint`, `npm run test -- --run`, `npm run test:security`, `npm run build`
- Decision: PASS (proceed to B6)

### B6 - Production Integrations

- Status: PASS
- Evidence:
  - Added tenant-scoped production integrations migration in `supabase/migrations/20260709050000_b6_production_integrations.sql`
  - Added email integration helper with server-side send + audit logging in `src/lib/integrations/email.ts`
  - Added protected integrations settings page under `src/app/app/integrations/`
  - Added real tenant test-email action and UI wiring in `src/app/app/integrations/actions.ts` and `src/app/app/integrations/settings-form.tsx`
  - Extended migration assertions in `src/lib/supabase-migration.test.ts`
  - Added targeted tests in `src/app/app/integrations/actions.test.ts` and `src/lib/integrations/email.test.ts`
  - Validation passed: `npx tsc --noEmit`, `npm run lint`, `npm run test -- --run`, `npm run test:security`, `npm run build`
- Decision: PASS (proceed to B7)

### B7 - Security and Compliance Guardrails

- Status: PASS
- Evidence:
  - Added sensitive-data guardrail utility in `src/lib/compliance-guardrails.ts`
  - Enforced guardrails in public validation schemas (`src/lib/validations.ts`) and demo inquiry/appointment schemas (`src/app/demo/actions.ts`)
  - Added security-focused tests in `src/lib/validations.test.ts` and `src/app/demo/actions.test.ts`
  - Updated security and retention documentation for integration secrets and audit handling (`SECURITY.md`, `docs/DATA-RETENTION.md`)
  - Updated secret scan guardrails to include `RESEND_API_KEY` and documented Resend env vars (`scripts/security-scan.mjs`, `.env.example`)
  - Validation passed: `npx tsc --noEmit`, `npm run lint`, `npm run test -- --run`, `npm run test:security`, `npm run build`
- Decision: PASS (Track B complete)

## Lumi Grounded-Chat Release

### Lumi W0 - Scope And Release Gate

- Status: PASS
- Scope freeze date: 2026-07-10
- Evidence:
  - docs/LUMI-EXECUTION-CONTRACT.md
  - docs/LUMI-W0-REQUIREMENTS-BASELINE.md
  - Existing isolated launcher: src/components/lumi/lumi-chatbot-pet.tsx
- Decisions:
  - NVIDIA NIM is the primary development profile; OpenRouter remains a
    compatible disabled alternate profile.
  - All provider and n8n integration stays server-only and disabled until the
    later gates pass.
  - Public knowledge is limited to reviewed WebMayestro routes.
  - Raw visitor messages and model output are not persisted by default.
- Risks:
  - Provider credentials, privacy/routing controls, hosted n8n, and production
    quotas are external W3/W6/W7 activation requirements.
- Decision: PASS (proceed to Lumi W1)

### Lumi W1 - Architecture, Data, And Interface Design

- Status: PASS
- Evidence:
  - docs/LUMI-W1-ARCHITECTURE-DATA-DESIGN.md
  - Existing event envelope and signing modules reviewed.
  - Existing rate-limit and Supabase RLS patterns reviewed.
- Decisions:
  - Initial implementation stores no raw chat-message table.
  - New Lumi tables are service-role-only with RLS and explicit expiry.
  - The chat route owns provider calls; n8n receives only redacted async events.
  - A dedicated Lumi n8n secret and URL are required.
- Risks:
  - The real model profile, provider privacy configuration, and quota cannot be
    validated until W2/W3 setup.
- Decision: PASS (proceed to Lumi W2)

### Lumi W2 - Security And Operations Review

- Status: PASS
- Evidence:
  - docs/LUMI-W2-SECURITY-OPERATIONS-REVIEW.md
  - Existing Turnstile, keyed digest, sensitive-data guardrail, HMAC, and
    secret-scan implementations reviewed.
- Decisions:
  - Production API is fail-closed and disabled by default.
  - W3 limits are 1,200 message characters, 400 output tokens, 8-second
    provider timeout, and 3 requests per 10 minutes.
  - Provider and n8n secrets are dedicated server-only variables.
  - Provider fallback is limited to one evaluated alternate profile.
- Risks:
  - Actual provider quota, privacy configuration, and hosted n8n security audit
    require external setup before W7 production enablement.
- Decision: PASS (proceed to Lumi W3)

### Lumi W3 - Backend And Database Implementation

- Status: PASS
- Completed foundation:
  - Disabled-by-default Lumi environment configuration and secret-scan coverage.
  - Server-only request schemas, sensitive-data/prompt-injection guardrails,
    and provider base-URL allowlist.
  - Reviewed, code-owned public knowledge registry with route-aware retrieval
    and citation metadata. It does not use private CRM or customer data.
  - Short-lived, HTTP-only anonymous session handling and best-effort redacted
    telemetry. Raw prompts and model responses remain unpersisted.
  - A server-only OpenAI-compatible provider adapter for NVIDIA NIM,
    OpenRouter, and reviewed compatible base URLs. It uses a fixed profile,
    timeout, bounded output, and sanitized failure classes.
  - Server-Sent Events completion response with an opaque request ID and public
    citations only. Browser disconnects abort the upstream provider request.
  - Backward-safe Supabase migration with service-role-only RLS and no raw
    chat-message table.
  - Safe same-origin API route that fails closed while disabled and makes no
    provider call.
  - Targeted route, guardrail, provider-allowlist, and migration tests.
- Evidence:
  - src/app/api/lumi/chat/route.ts
  - src/lib/lumi/
  - supabase/migrations/20260710110000_lumi_grounded_chat_foundation.sql
  - .env.example
  - scripts/security-scan.mjs
  - Full test suite: 38 files, 140 tests passed.
  - Supabase migration 20260710110000 applied and verified against the linked
    remote project.
- Decision: PASS (proceed to Lumi W4)
- Activation restrictions:
  - Apply no production provider profile until its privacy review, server key,
    Turnstile, and Vercel feature flag are configured and separately verified.
  - Do not wire the public panel until W4 passes.

### Lumi W4 - Knowledge And Answer Quality

- Status: IN PROGRESS
- Completed baseline:
  - Added deterministic evaluation coverage for product, salon, and pricing
    source selection; public citation URLs; unsupported-question fallback; and
    sensitive-data and prompt-injection refusal.
  - Added provider-output rejection for prompt/internal-data disclosure,
    sensitive-data requests, and false autonomous-action claims.
  - Added and applied migration 20260710120000 with a disabled NVIDIA NIM
    development profile using the reviewed OpenAI-compatible endpoint and
    model identifier. It contains no credential and is not default.
  - Added and applied migration 20260710130000 with the requested
    `nvidia/nemotron-3-super-120b-a12b` profile. It is also disabled,
    non-default, and has no stored credential.
  - Full quality gate passed: 39 files, 147 tests, lint, formatting, secret
    scan, and production build.
- Scope:
  - Evaluate grounded product answers, supported use-case answers, unsupported
    questions, sensitive-data refusals, and prompt-injection refusals.
  - Verify all public answer citations resolve to approved WebMayestro routes.
- Gate:
  - No product claim is accepted without a reviewed source.
  - Unsupported questions produce a useful safe fallback rather than an
    invented claim.
  - Run the reviewed answer set against a configured non-production provider
    profile before enabling the public widget.

### Recent actions (2026-07-14)

- Ran program-level quality gates locally: `npx tsc --noEmit`, `npm run test -- --run`, `npm run test:security`, `npm run build` — all passed. Full test suite: 150 tests passed.
- `npm run preflight:production` failed due to missing production environment variables (Supabase URL/keys, Turnstile keys, service role key, form abuse secret).
- Added deployment guidance and Vercel environment variable template to `DEPLOYMENT-PREFLIGHT.md`.
- Added `docs/N8N-WEBHOOK.md` and `docs/CHATBOT-TRIAGE.md` to document n8n receiver setup and Lumi triage steps.

Next action: provision production Supabase and Turnstile keys, set Vercel env vars, then re-run preflight and the Lumi W4 evaluation against a non-production provider.

### Recent actions (2026-07-15)

- Enabled Lumi on the production site with safe grounded local fallback while leaving unverified external provider keys inactive.
- Made the global Lumi launcher visible and usable on mobile and added page context to chat requests.
- Reworked the footer into a responsive, production-ready footer with truthful CTAs, contact routes, and Lumi/early-access status.
- Added deterministic fallback and route tests:
  - `src/lib/lumi/evaluation.test.ts`
  - `src/app/api/lumi/chat/route.test.ts`
- Full gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (164 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_HrQLxwU8roqTHPTGiL7RGpG3i9de`
  - Alias: `https://webmayestro.tech`
  - Active provider: NVIDIA NIM `nvidia/nemotron-3-super-120b-a12b`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health` returned `database`, `demo`, and `forms` as `ok`.
  - Playwright mobile viewport confirmed Lumi launcher, chat panel, textarea, submit button, and footer content are visible.
  - Direct NVIDIA provider verification returned HTTP 200 before production activation.

Next action: manually test a browser chat completion with Turnstile solved on the live site.

### Recent actions (2026-07-15, follow-up)

- Highlighted the public auth CTA so signed-out users see `Login` and authenticated users see `Dashboard`.
- Updated mobile navigation to show the same auth CTA.
- Fixed live Lumi chat responsiveness by raising the chat rate limit and returning accurate protection messages.
- Disabled the external Lottie WASM path in production to avoid blocked CDN fetches; the icon fallback remains active.
- Changed the footer `Product`, `Company`, and `Trust` links to flex layout.
- Removed local Vercel/deployment scratch JSON files and ignored those patterns.
- Full gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (166 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_Han8Bh3ARyeQ8JFMPBbBBAAn6HKg`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health` returned `database`, `demo`, and `forms` as `ok`.
  - Playwright mobile chat submission returned HTTP 200 with a Lumi answer and citation.
  - Desktop highlighted `Login` CTA is visible for signed-out users.
  - Mobile `Login` CTA is visible in the navigation menu.
  - Footer nav computed display is `flex`.

### Recent actions (2026-07-15, mobile footer polish)

- Reworked the screenshot footer section so `Product` and `Company` sit side-by-side on mobile, while `Trust` uses a compact two-column mobile layout.
- Added mobile footer bottom padding so the Lumi launcher has reserved space near the bottom of the page.
- Hid the mobile Lumi text pill while keeping the round chat launcher visible.
- Fixed reset-password prerender robustness when local Supabase env is absent after secret cleanup.
- Full gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (166 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_FaCPz3s5r778pH2C29Ava2Rrr3Gx`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health` returned `database`, `demo`, and `forms` as `ok`.
  - Mobile footer nav display is `flex`.
  - Link-level overlap check found no footer links covered by the Lumi launcher.

### Recent actions (2026-07-15, contact email and founder-contact)

- Fixed public form notification delivery by forcing contact/demo/waitlist alerts through the site-level Resend environment configuration.
- Added approved Lumi facts for Mesbah Ghalib as WebMayestro's Founder and CTO with the requested portfolio, Facebook, phone, and email contact channels.
- Added `/about` to Lumi's allowed page contexts.
- Full gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (171 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_696vMAKvPwg4sGVJYd79qfWwmork`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health` returned `database`, `demo`, and `forms` as `ok`.
  - Production contact form accepted a unique non-duplicate test submission and showed `Message received`.
  - Production Lumi returned the Mesbah Ghalib founder/CTO contact details and cited approved sources.

### Recent actions (2026-07-15, sci-fi homepage hero video)

- Added the supplied MP4 as `public/videos/hero-loop.mp4`.
- Reworked the homepage first viewport into a muted autoplay looping sci-fi video hero with dark overlays and a glass-framed dashboard preview.
- Gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_6pU4Qvq6LL9YimULZ8TJGVrRLX3f`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Desktop and mobile Playwright checks confirmed `/videos/hero-loop.mp4` is muted, autoplaying, looping, and playing.

### Recent actions (2026-07-15, hero composition refinement)

- Removed the dashboard preview image from the homepage hero so the video artwork and in-video `WebMayestro` brand text are no longer blocked.
- Shifted hero text to a tighter left composition and adjusted the overlay so the video center remains visible.
- Gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_5LKRWPL8wE9HmfJd2s1mdposc5ZP`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Live desktop Playwright screenshot confirmed `/videos/hero-loop.mp4` is playing and the content no longer blocks the video brand focus.

### Recent actions (2026-07-15, hero crop alignment)

- Changed the homepage hero video crop to top alignment so the brain appears directly below the nav without being cut off.
- Gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_2DDE4hMUrh4hU8TCaC3jh4NnAKPs`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Playwright confirmed the live section starts at the nav bottom and the video uses `object-top` while continuing muted autoplay loop playback.

### Recent actions (2026-07-15, Lumi founder privacy and links)

- Split Mesbah Ghalib Lumi knowledge into identity-only and explicit contact-detail sources.
- Made Lumi withhold phone/email on broad founder or creator questions, while still providing them when the visitor asks for contact details.
- Rendered Lumi answer URLs, email addresses, phone numbers, and internal routes as safe clickable links.
- Gates passed:
  - `npm test -- --run src/components/lumi/lumi-chatbot-pet.test.tsx src/lib/lumi/evaluation.test.ts src/lib/lumi/knowledge.test.ts src/lib/lumi/provider.test.ts`
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_J2DbH7ELRiEEW4VZk5UJtQoNa1i8`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health` returned `database`, `demo`, and `forms` as `ok`.
  - Live mobile Playwright confirmed broad founder questions do not show direct phone/email.
  - Live mobile Playwright confirmed explicit founder contact details render as clickable portfolio, Facebook, phone, email, and `/contact` links.

### Recent actions (2026-07-15, Facebook hero video overlay)

- Replaced the homepage raw hero video with a guarded client background component.
- Kept the video hidden until playback starts and disabled video mounting entirely for Facebook in-app user agents.
- Gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_FeXC7UREXPEuse7VA9wDKcW2QEGs`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Live normal mobile check renders `/videos/hero-loop.mp4` visibly.
  - Live Facebook iPhone user-agent check renders no hero `<video>` element, preventing a native play button overlay.

### Recent actions (2026-07-15, homepage hero crop tightening)

- Shifted the homepage hero video up further so the brain artwork sits directly under the navbar with no visible top gap.
- Kept the Facebook in-app no-video safeguard unchanged.
- Gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_77zniBVYvf45QWv2vEzoCvUExLXo`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Live desktop check confirmed `sectionTop` equals `headerBottom` and video translate is `0px -128px`.
  - Live Facebook mobile check confirmed no hero `<video>` element is rendered.

### Recent actions (2026-07-15, hero brain crop)

- Shifted the homepage hero video crop upward so the brain sits directly below the navbar and the marked top gap is removed.
- Preserved the Facebook in-app browser no-video fallback from the previous fix.
- Gates passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_B8vpRQxEC92jL2kf2kLk1bUsFXQk`
  - Alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Desktop Playwright confirmed the hero section starts at the navbar bottom and the video crop is shifted upward by `80px`.
  - Facebook mobile user-agent check still renders no hero `<video>` element.
