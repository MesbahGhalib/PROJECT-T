# Work Log (Append Only)

Purpose: keep a low-token, chronological execution log so any new AI can continue immediately.

## Entry Template

- Date:
- Phase:
- Status: PASS | IN PROGRESS | BLOCKED | FAIL
- Summary (3 lines max):
- Files changed:
- Commands run:
- Results:
- Blockers:
- Next action:

---

## 2026-07-09

- Phase: W0-W7 and Track A
- Status: PASS
- Summary (3 lines max):
  - Automation foundation implemented with signed server-side dispatch and delivery logging.
  - Workflow integrations added with non-blocking behavior.
  - Tests, lint, typecheck, security scan, and build passed.
- Files changed:
  - Multiple files across src/lib/automation, forms/demo actions, migration, tests, docs, and UI status pages.
- Commands run:
  - npx tsc --noEmit
  - npm run lint
  - npm run test -- --run
  - npm run test:security
  - npm run build
- Results:
  - PASS (see PHASE-SIGNOFF-LOG.md for details)
- Blockers:
  - External production env/domain/infrastructure setup not complete.
- Next action:
  - Start Track B Phase B1 (authentication foundation).

## 2026-07-09 (B1 Complete, B2 Started)

- Phase: Track B B1 and B2
- Status: PASS (B1), IN PROGRESS (B2)
- Summary (3 lines max):
  - Finalized B1 authentication foundation with protected `/app` route and auth helpers.
  - Started B2 multi-tenancy foundation migration (organizations, organization_members, organization_id ownership columns, RLS scaffolding).
  - Validation gates passed after B2 scaffold changes.
- Files changed:
  - src/app/login/\*
  - src/app/app/\*
  - src/lib/auth/\*
  - supabase/migrations/20260709010000_user_profiles_auth_foundation.sql
  - supabase/migrations/20260709020000_b2_multitenancy_foundation.sql
  - src/lib/supabase-migration.test.ts
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npx tsc --noEmit
  - npm run lint
  - npm run test -- src/lib/supabase-migration.test.ts --run
  - npm run test -- --run
  - npm run test:security
  - npm run build
- Results:
  - PASS (targeted and full gates)
- Blockers:
  - No git repository initialized in workspace for git-based tracking commands.
- Next action:
  - Continue B2 by wiring organization context into app actions and add tenant-scoped integration tests.

## 2026-07-09 (B2 Complete)

- Phase: Track B B2
- Status: PASS
- Summary (3 lines max):
  - Completed application-layer multi-tenancy wiring for org-owned form and demo writes.
  - Added tenant helper tests and updated workflow tests to keep B2 deterministic.
  - Full validation gates passed after the last B2 patch.
- Files changed:
  - src/app/demo/actions.ts
  - src/lib/types.ts
  - src/lib/forms/submissions.test.ts
  - src/app/demo/actions.test.ts
  - src/lib/auth/organization.test.ts
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npx tsc --noEmit
  - npm run lint
  - npm run test -- src/lib/auth/organization.test.ts src/lib/supabase-migration.test.ts src/lib/forms/submissions.test.ts src/app/demo/actions.test.ts --run
  - npm run test -- --run
  - npm run test:security
  - npm run build
- Results:
  - PASS
- Blockers:
  - None
- Next action:
  - Start Track B B3 only after confirming the desired dashboard scope.

## 2026-07-09 (B3 Complete)

- Phase: Track B B3
- Status: PASS
- Summary (3 lines max):
  - Replaced the protected `/app` placeholder with a real customer dashboard.
  - Added org-scoped dashboard loading plus a focused loader test.
  - Full validation gates passed after the dashboard update.
- Files changed:
  - src/app/app/page.tsx
  - src/lib/customer-dashboard.ts
  - src/lib/customer-dashboard.test.ts
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npx tsc --noEmit
  - npm run test -- src/lib/customer-dashboard.test.ts src/lib/dashboard-metrics.test.ts --run
  - npm run lint && npm run test -- --run && npm run test:security && npm run build
- Results:
  - PASS
- Blockers:
  - None
- Next action:
  - Start Track B B4 only after confirming the desired settings scope.

## 2026-07-09 (B4 Complete)

- Phase: Track B B4
- Status: PASS
- Summary (3 lines max):
  - Added per-organization automation settings with a protected `/app/settings` page.
  - Wired tenant dispatch and delivery logging to respect organization context.
  - Full validation gates passed after the B4 implementation and type fix.
- Files changed:
  - supabase/migrations/20260709030000_b4_tenant_automation_settings.sql
  - src/lib/automation/settings.ts
  - src/lib/automation/settings.test.ts
  - src/lib/automation/dispatcher.ts
  - src/lib/automation/dispatcher.test.ts
  - src/lib/automation/audit-log.ts
  - src/app/app/settings/\*
  - src/app/app/layout.tsx
  - src/app/app/page.tsx
  - src/lib/supabase-migration.test.ts
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npm run test -- src/lib/automation/settings.test.ts src/lib/automation/dispatcher.test.ts src/lib/supabase-migration.test.ts --run
  - npm run lint && npm run test -- --run && npm run test:security && npm run build
- Results:
  - PASS
- Blockers:
  - None
- Next action:
  - Start Track B B5 only after confirming the billing scope.

## 2026-07-09 (B5 Complete)

- Phase: Track B B5
- Status: PASS
- Summary (3 lines max):
  - Added a Stripe-ready organization billing subscription model and protected billing page.
  - Gated tenant automation settings by billing plan in both the server action and the UI.
  - Full validation gates passed after fixing the settings page JSX syntax.
- Files changed:
  - supabase/migrations/20260709040000_b5_billing_foundation.sql
  - src/lib/billing.ts
  - src/lib/billing.test.ts
  - src/app/app/billing/page.tsx
  - src/app/app/settings/actions.ts
  - src/app/app/settings/actions.test.ts
  - src/app/app/settings/page.tsx
  - src/app/app/settings/settings-form.tsx
  - src/app/app/layout.tsx
  - src/app/app/page.tsx
  - src/lib/supabase-migration.test.ts
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npm run test -- src/lib/billing.test.ts src/app/app/settings/actions.test.ts src/lib/supabase-migration.test.ts --run
  - npm run lint && npm run test -- --run && npm run test:security && npm run build
- Results:
  - PASS
- Blockers:
  - None
- Next action:
  - Start Track B B6 only after confirming the production integrations scope.

## 2026-07-09 (B6 Complete)

- Phase: Track B B6
- Status: PASS
- Summary (3 lines max):
  - Completed tenant-scoped production email integration foundation (Resend) with server-only send path.
  - Added integration settings UI, test-email action, and auditable email delivery attempts.
  - Full validation gates passed after fixing integration test fixtures.
- Files changed:
  - supabase/migrations/20260709050000_b6_production_integrations.sql
  - src/lib/integrations/email.ts
  - src/lib/integrations/email.test.ts
  - src/app/app/integrations/actions.ts
  - src/app/app/integrations/actions.test.ts
  - src/app/app/integrations/settings-form.tsx
  - src/app/app/integrations/page.tsx
  - src/lib/supabase-migration.test.ts
  - src/lib/env.ts
  - src/lib/env.test.ts
  - src/app/app/layout.tsx
  - src/app/app/page.tsx
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npm run test -- src/app/app/integrations/actions.test.ts src/lib/integrations/email.test.ts src/lib/supabase-migration.test.ts --run
  - npm run lint && npm run test -- --run && npm run test:security && npm run build
- Results:
  - PASS
- Blockers:
  - None
- Next action:
  - Start Track B B7 security and compliance guardrails.

## 2026-07-09 (B7 Complete)

- Phase: Track B B7
- Status: PASS
- Summary (3 lines max):
  - Added server-side sensitive-data guardrails to prevent medical/payment/password content in intake/demo paths.
  - Updated security/retention docs and secret-scan coverage for production email integration secrets.
  - Full validation gates passed with updated integration and security tests.
- Files changed:
  - src/lib/compliance-guardrails.ts
  - src/lib/validations.ts
  - src/lib/validations.test.ts
  - src/app/demo/actions.ts
  - src/app/demo/actions.test.ts
  - scripts/security-scan.mjs
  - .env.example
  - SECURITY.md
  - docs/DATA-RETENTION.md
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npm run test -- src/lib/validations.test.ts src/app/demo/actions.test.ts src/lib/supabase-migration.test.ts src/app/app/integrations/actions.test.ts src/lib/integrations/email.test.ts --run
  - npm run lint && npm run test -- --run && npm run test:security && npm run build
- Results:
  - PASS
- Blockers:
  - None
- Next action:
  - Track B complete; proceed with program-level release/readiness review.

---

## 2026-07-14

- Phase: Program-level readiness / Lumi W4 prep
- Status: IN PROGRESS
- Summary (3 lines max):
  - Executed program quality gates locally and prepared deployment guidance.
  - Preflight failed due to missing production environment variables; smoke and build passed.
  - Added n8n webhook connector doc and Lumi triage checklist for CTO start.
- Files changed:
  - DEPLOYMENT-PREFLIGHT.md
  - docs/N8N-WEBHOOK.md
  - docs/CHATBOT-TRIAGE.md
  - AGENTS.md
  - PHASE-SIGNOFF-LOG.md
- Commands run:
  - npm run preflight:production (failed — missing env)
  - npm run smoke:production (passed)
  - npx tsc --noEmit
  - npm run test -- --run
  - npm run test:security
  - npm run build
- Results:
  - Preflight: FAILED (missing production secrets)
  - Smoke: PASS
  - Tests: PASS (150 tests)
  - Security scan: PASS
  - Build: PASS
- Blockers:
  - Production Supabase, Turnstile, and related environment variables not yet provisioned in Vercel.
- Next action:
  - Provision production Supabase and Turnstile keys, set Vercel env vars, then re-run preflight and Lucy W4 evaluation.
  - Implemented tenant test-dispatch UI and server action to send a signed test event to the configured n8n webhook.

---

## 2026-07-14 (Email Integration Fix)

- Phase: Production integrations hardening
- Status: PASS
- Summary (3 lines max):
  - Fixed tenant email settings validation, sender/recipient normalization, and invalid-recipient handling before Resend calls.
  - Split the integration settings and test-email submissions into separate forms so browser/server-action behavior is reliable.
  - Added regression tests for email normalization, invalid recipients, sanitized provider errors, and non-nested forms.
- Files changed:
  - src/lib/email-addresses.ts
  - src/lib/email-addresses.test.ts
  - src/lib/env.ts
  - src/lib/env.test.ts
  - src/lib/integrations/email.ts
  - src/lib/integrations/email.test.ts
  - src/app/app/integrations/actions.ts
  - src/app/app/integrations/actions.test.ts
  - src/app/app/integrations/settings-form.tsx
  - src/app/app/integrations/settings-form.test.tsx
- Commands run:
  - npm run test -- src/lib/email-addresses.test.ts src/lib/env.test.ts src/lib/integrations/email.test.ts src/app/app/integrations/actions.test.ts src/app/app/integrations/settings-form.test.tsx --run
  - npx tsc --noEmit
  - npm run lint
  - npm run test -- --run
  - npm run test:security
  - npm run build
- Results:
  - PASS
- Blockers:
  - None for code. External domain deliverability, DKIM/DMARC, and production Resend configuration remain manual deployment items.

### Owner inbox follow-up

- Added `RESEND_NOTIFICATION_EMAIL` to the public form notification recipient list so every waitlist, demo request, and contact-message notification also targets the configured private owner inbox.
- Verified `webmayestro.tech` has MX records pointing to Namecheap forwarding.
- Validation passed again: `npx tsc --noEmit`, `npm run lint`, `npm run test -- --run`, `npm run test:security`, `npm run build`.

### Production deployment follow-up

- Added `APIKEY.MD`, Vercel metadata JSON, and deployment scratch JSON patterns to `.vercelignore` before production upload.
- Deployed production with Vercel CLI.
- Deployment ID: `dpl_FKD7rSAMx7PfrDnzhc1Nk45BPYuw`
- Production alias: `https://webmayestro.tech`
- Verification passed: `npm run smoke:production`, direct `/api/health` returned `database`, `demo`, and `forms` as `ok`.
- Residual blocker: Resend rejected a live test send because `webmayestro.tech` is not verified in Resend Domains yet.

### Resend domain verification follow-up

- Called Resend domain verification API for `webmayestro.tech`; Resend moved the domain to `pending`.
- Confirmed current Namecheap DNS does not yet contain Resend's required `resend._domainkey` TXT or `send` MX/TXT records.
- Added the exact required Namecheap DNS records to `RESEND-README.md`.

### Resend fallback sender follow-up

- Confirmed Resend can send to the owner inbox with `WebMayestro <onboarding@resend.dev>` while `webmayestro.tech` remains unverified.
- Updated local and Vercel Production `RESEND_FROM_EMAIL` to the fallback sender.
- Redeployed production: `dpl_6dCMKvSAFa25cZ2a3n7pEgbdaXFg`, aliased to `https://webmayestro.tech`.
- Verification passed: `npm run smoke:production`, direct `/api/health` returned `database`, `demo`, and `forms` as `ok`.
- Residual blocker: branded sending from `hello@webmayestro.tech` still requires the missing `send` MX record and Resend domain verification.

---

## 2026-07-15 (Mobile Lumi And Footer Release)

- Phase: Lumi W4 production activation follow-up
- Status: PASS for code and deployment; NVIDIA provider configured in production.
- Summary:
  - Made the Lumi launcher visible and usable on mobile, added page context to chat requests, and kept a grounded local fallback when no approved provider key is available.
  - Reworked the footer into a more polished responsive footer with clear CTAs, contact routes, trust copy, and Lumi/early-access status.
  - Added tests for local fallback behavior and production route behavior when the provider is not configured.
- Files changed:
  - src/components/lumi/lumi-chatbot-pet.tsx
  - src/components/layout/site-footer.tsx
  - src/app/api/lumi/chat/route.ts
  - src/app/api/lumi/chat/route.test.ts
  - src/lib/lumi/answer-policy.ts
  - src/lib/lumi/evaluation.test.ts
  - .env.example
  - APIKEY.MD (ignored local handoff only)
- Commands run:
  - npx vitest run src/lib/lumi/evaluation.test.ts src/app/api/lumi/chat/route.test.ts src/components/lumi/lumi-chatbot-pet.test.tsx
  - npx tsc --noEmit
  - npm run lint
  - npm run test -- --run
  - npm run test:security
  - npm run build
  - npm run smoke:production
- Results:
  - Focused Lumi tests: PASS (11 tests)
  - Full Vitest: PASS (164 passed, 2 skipped)
  - TypeScript: PASS
  - Lint: PASS
  - Security scan: PASS
  - Build: PASS
  - Production smoke: PASS
- Production deployment:
  - Deployment ID: `dpl_HrQLxwU8roqTHPTGiL7RGpG3i9de`
  - Production alias: `https://webmayestro.tech`
  - Vercel Production env added: `LUMI_ENABLED`, `LUMI_DEFAULT_MODEL_PROFILE`, `LUMI_NVIDIA_API_KEY`, `LUMI_COMPATIBLE_BASE_URL_ALLOWLIST`, `LUMI_COMPATIBLE_API_KEY`
  - Active Lumi provider profile: `nvidia-nemotron-3-super-120b-development`
- Live verification:
  - `/api/health`: `database`, `demo`, and `forms` returned `ok`.
  - Mobile viewport 390x844: Lumi launcher visible, label visible, dialog opens, textarea and submit button visible.
  - Footer badge and Lumi guide panel visible on live mobile page.
  - `/api/lumi/chat` no longer returns disabled; protected requests without Turnstile fail with the expected setup/protection response.
  - Direct NVIDIA provider checks returned HTTP 200 for both supplied keys; production default uses the Super profile because Ultra returned a temporary resource-exhausted response during follow-up testing.
- Residual blockers:
  - Browser completion cannot be fully automated from headless verification because the live form requires Turnstile.
  - Resend branded domain remains pending until DNS propagation and the required `send` MX record are accepted by Resend.

### Header CTA, Lumi response, and secure asset follow-up

- Added a highlighted auth CTA in the site header:
  - signed-out visitors see `Login`
  - signed-in visitors see `Dashboard`
  - mobile navigation receives the same CTA without exposing user/session data
- Increased Lumi chat rate limit from 3 to 20 requests per 10 minutes and replaced the misleading setup error with accurate rate-limit/spam-check messages.
- Disabled the external Lottie WASM path in production with `NEXT_PUBLIC_DISABLE_LOTTIE=true`; the secure icon fallback remains visible and avoids external CDN/CSP noise.
- Changed the footer `Product`, `Company`, and `Trust` section to flex layout.
- Removed local Vercel/deployment scratch JSON files and added their patterns to `.gitignore`.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (166 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_Han8Bh3ARyeQ8JFMPBbBBAAn6HKg`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health`: `database`, `demo`, and `forms` returned `ok`.
  - Mobile chat submission returned HTTP 200 with a Lumi answer and citation.
  - Previous Lottie/WASM CSP browser errors are gone.
  - Desktop highlighted `Login` CTA is visible for signed-out users.
  - Mobile `Login` CTA is visible in the navigation menu.
  - Footer nav display is `flex` and shows `Product`, `Company`, and `Trust`.

### Mobile footer polish follow-up

- Reworked the mobile footer link section shown in the screenshot:
  - `Product` and `Company` sit side-by-side on mobile.
  - `Trust` uses a compact two-column link layout on mobile.
  - Footer bottom padding reserves space for the floating Lumi launcher.
  - The mobile Lumi text pill is hidden while the round launcher stays visible.
- Fixed a local-build robustness issue after secret cleanup by preventing the reset-password form from throwing when browser Supabase env is absent.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (166 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_FaCPz3s5r778pH2C29Ava2Rrr3Gx`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health`: `database`, `demo`, and `forms` returned `ok`.
  - Mobile footer nav computed display is `flex`.
  - Mobile footer bottom padding is `144px`.
  - Link-level overlap check found no footer links under the Lumi launcher.

### Contact email and Lumi founder-contact follow-up

- Fixed public contact/demo/waitlist email alerts so they use the site-level Resend configuration instead of being silenced by a workspace email integration toggle.
- Added approved Lumi knowledge for Mesbah Ghalib as WebMayestro's Founder and CTO, including the requested public contact channels.
- Added `/about` to Lumi's allowed public page contexts.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run test -- --run` (171 passed, 2 skipped)
  - `npm run test:security`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_696vMAKvPwg4sGVJYd79qfWwmork`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health`: `database`, `demo`, and `forms` returned `ok`.
  - Production contact form accepted a unique non-duplicate submission and showed `Message received`.
  - Production Lumi API answered a Mesbah Ghalib founder/CTO contact question with portfolio, Facebook, phone, and email.
  - Production Lumi API kept a generic support-email question on the company contact source.

### Sci-fi homepage hero video follow-up

- Added the supplied 2.43 MB MP4 as `public/videos/hero-loop.mp4`.
- Reworked the homepage first viewport into a muted autoplay looping sci-fi video hero with dark readability overlays, grid texture, and a glass-framed dashboard preview.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_6pU4Qvq6LL9YimULZ8TJGVrRLX3f`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Desktop and mobile Playwright checks confirmed the live video source is `/videos/hero-loop.mp4`, muted, autoplaying, looping, and advancing playback time.

### Sci-fi homepage hero composition refinement

- Removed the dashboard preview image from the first viewport so it no longer blocks the video artwork or the in-video `WebMayestro` brand text.
- Shifted the hero copy to a fixed left composition on wide screens, reduced the headline width, and changed the overlay to protect readability only on the left while keeping the center/right video clearer.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_5LKRWPL8wE9HmfJd2s1mdposc5ZP`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Playwright desktop screenshot confirmed the live video is still muted/autoplaying/looping and the content starts at the left edge so the video brand mark remains visible.

### Sci-fi homepage hero crop alignment

- Changed the hero background video from centered cropping to top-aligned cropping so the brain sits directly below the nav and is not cut off.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_2DDE4hMUrh4hU8TCaC3jh4NnAKPs`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Playwright confirmed the live hero video uses `object-top`, starts exactly at the nav bottom, and continues muted autoplay loop playback.

### Lumi founder privacy and link rendering follow-up

- Split Lumi's Mesbah Ghalib knowledge into broad founder identity and explicit founder-contact sources.
- Updated fallback and provider instructions so broad founder/creator questions do not expose phone or email unless the visitor asks for contact details.
- Added safe link rendering in the Lumi panel for URLs, email addresses, phone numbers, and internal routes.
- Validation passed:
  - `npm test -- --run src/components/lumi/lumi-chatbot-pet.test.tsx src/lib/lumi/evaluation.test.ts src/lib/lumi/knowledge.test.ts src/lib/lumi/provider.test.ts`
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_J2DbH7ELRiEEW4VZk5UJtQoNa1i8`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - `/api/health`: `database`, `demo`, and `forms` returned `ok`.
  - Live mobile Playwright check confirmed “who made you / who is Mesbah Ghalib” returns founder/CTO identity without email or phone.
  - Live mobile Playwright check confirmed explicit founder contact requests render portfolio, Facebook, phone, email, and `/contact` as clickable links.

### Facebook in-app hero play overlay follow-up

- Replaced the raw server-rendered homepage hero `<video>` with a guarded client component.
- The server now sends a static visual fallback first, the MP4 fades in only after playback is confirmed, and Facebook in-app browsers do not mount the video element at all.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_FeXC7UREXPEuse7VA9wDKcW2QEGs`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Live normal mobile Playwright check confirmed the MP4 exists and is visible at opacity `0.9`.
  - Live Facebook iPhone user-agent Playwright check confirmed no hero `<video>` element is rendered, leaving no native video element for Facebook to show a play button on.

### Homepage hero brain-to-navbar crop follow-up

- Tightened the homepage hero video crop so the brain sits directly under the navbar without the visible empty strip.
- Increased the video background height and shifted the video up responsively while keeping the hero content and section layout stable.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_77zniBVYvf45QWv2vEzoCvUExLXo`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Live desktop Playwright check confirmed the hero section starts at the navbar bottom and the video is shifted up by `128px`.
  - Live Facebook iPhone user-agent Playwright check still confirmed no hero `<video>` element is rendered.

### Homepage hero brain crop follow-up

- Shifted the homepage hero video upward inside the section so the brain begins directly under the sticky navbar without the marked empty gap.
- Kept the page layout and navbar positioning unchanged; only the media crop is adjusted.
- Validation passed:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`
- Production deployment:
  - Deployment ID: `dpl_B8vpRQxEC92jL2kf2kLk1bUsFXQk`
  - Production alias: `https://webmayestro.tech`
- Live verification:
  - `npm run smoke:production` passed.
  - Desktop Playwright confirmed the section starts at the navbar bottom and the hero video is translated upward by `80px`.
  - Facebook mobile user-agent verification still confirmed no hero `<video>` is rendered.
