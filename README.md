# WebMayestro

## Implementation Contract

Follow [IMPLEMENTATION-README.md](IMPLEMENTATION-README.md) as the mandatory, step-by-step execution contract for all planned phases, gates, and no-miss checks.

For low-token AI resume and progress continuity:

- Read [AI-HANDOFF.md](AI-HANDOFF.md) first
- Then check [PHASE-SIGNOFF-LOG.md](PHASE-SIGNOFF-LOG.md)
- Append each milestone to [WORKLOG.md](WORKLOG.md)

WebMayestro is a bootstrapped, founder-built AI Front Desk Automation System for service businesses. The MVP demonstrates inquiry capture, appointment booking, follow-up generation, and a session-isolated dashboard without requiring a paid AI provider.

## Product Purpose

The product is intended for clinics, salons, coaching centers, repair shops, real-estate agents, and other local service teams that need a clearer workflow from lead inquiry to appointment and follow-up. The current product is an MVP/beta, not a production CRM or medical-data system.

## Tech Stack

- Next.js 16 App Router, React 19, and strict TypeScript
- Tailwind CSS and reusable shadcn-style UI primitives
- Supabase Postgres, Row Level Security, and server-only service-role writes
- Zod, React Hook Form, Vitest, Playwright, ESLint, and Prettier
- Vercel-compatible application hosting and Cloudflare-compatible DNS/SSL

## Local Setup

Prerequisites: a supported Node.js runtime, npm, and optionally Docker Desktop for the local Supabase stack.

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site renders without external credentials. Public form submissions return a clear setup-required message rather than reporting fake persistence when Supabase is absent.

The anonymous demo uses a server-only in-memory store during local development
and automated tests. Production intentionally disables that fallback because a
serverless instance cannot provide durable multi-step persistence. Production
requires Supabase before the interactive workflow is enabled.

## Environment Variables

| Variable                         | Scope       | Purpose                                                                     |
| -------------------------------- | ----------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`       | Public      | Supabase project URL                                                        |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`  | Public      | Publishable/legacy anonymous key for permitted public reads                 |
| `NEXT_PUBLIC_SITE_URL`           | Public      | Canonical site URL                                                          |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public      | Cloudflare Turnstile widget key                                             |
| `SUPABASE_SERVICE_ROLE_KEY`      | Server only | Privileged server-side database writes; never expose to clients             |
| `TURNSTILE_SECRET_KEY`           | Server only | Turnstile token verification                                                |
| `FORM_ABUSE_SECRET`              | Server only | Recommended dedicated HMAC key for private rate-limit and duplicate digests |
| `N8N_WEBHOOK_BASE_URL`           | Server only | Base URL for n8n webhook dispatch destination                               |
| `N8N_WEBHOOK_SECRET`             | Server only | HMAC signing key for outbound automation webhook payloads                   |
| `N8N_ENABLE_AUTOMATION`          | Server only | Feature flag (`true`/`false`) for automation dispatch                       |
| `MARKETING_SITE_ORGANIZATION_ID` | Server only | Founder workspace UUID that receives anonymous website forms in CRM         |

The Turnstile check is skipped only when both Turnstile variables are absent outside production. Production submissions fail closed if the pair is incomplete or missing.

## Automation Dispatch (n8n-ready)

WebMayestro dispatches automation events server-side with signed payloads.
Supabase remains the source of truth; n8n is execution only.

- Event dispatch is non-blocking for user submission success.
- Disabled or missing n8n config produces skipped delivery logs.
- Failed webhook requests are logged as failed deliveries.

Recommended setup:

1. Set `N8N_ENABLE_AUTOMATION=true` only after n8n webhook is ready.
2. Configure `N8N_WEBHOOK_BASE_URL` to your trusted n8n endpoint.
3. Configure `N8N_WEBHOOK_SECRET` as a strong random secret.
4. Verify n8n side signature checks using the timestamp/signature headers.

Recommended n8n hardening:

1. Use credential storage rather than inline secrets in workflows.
2. Prefer external secret stores where available.
3. Enable production execution-data redaction.
4. Require webhook authentication and signature verification.
5. Apply IP allowlisting where feasible.

Local verification:

1. Keep automation disabled and confirm `skipped` delivery behavior.
2. Enable automation with a test endpoint and verify `sent` logs.
3. Simulate outage/timeouts and verify `failed` logs without submission failure.

## Supabase Setup

The repository contains Supabase CLI configuration, ordered migrations, local seed data, RLS, explicit Data API grants, and server-only form writes.

```bash
npx supabase start
npx supabase db reset
npx supabase migration list --local
npx supabase db lint --local
```

`supabase db reset` applies `supabase/migrations/` and then `supabase/seed.sql`. The seed records are explicitly local sample data and do not represent customers or production usage.

For a linked hosted project, review the target and migration list before applying changes:

```bash
npx supabase link --project-ref <project-ref>
npx supabase migration list
npx supabase db push
```

After applying migrations, verify that anonymous and authenticated roles cannot select or insert sensitive form/demo tables, and configure scheduled execution of `cleanup_expired_demo_data()` if required by the deployment.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run format:check
npm run test -- --run
npm run test:security
npm run test:e2e
npm run build
npm audit
```

Playwright browser binaries can be installed with `npx playwright install chromium`. Local Supabase database tests require Docker.

## Deployment

### Vercel

1. Create a Vercel project from this repository.
2. Configure all required production environment variables.
3. Apply and verify Supabase migrations before enabling public submissions.
4. Deploy only after `npm run build` and the checks in `DEPLOYMENT-PREFLIGHT.md` pass.

### Cloudflare DNS and SSL

Use Cloudflare for DNS while Vercel serves the application. Configure Cloudflare SSL/TLS as **Full (Strict)**, point the apex and `www` records to the Vercel-provided targets, verify HTTPS, and confirm the configured redirect from `www.webmayestro.tech` to `webmayestro.tech`. Do not enable crawler challenges that block legitimate application reviewers.

See `docs/EMAIL-DOMAIN-PREFLIGHT.md` for MX, SPF, DKIM, DMARC, send/receive, and reply checks. Domain and mailbox changes are external deployment actions, not repository implementation work.

## No-Cost Architecture

The MVP uses Vercel, Supabase, and Cloudflare free tiers plus deterministic local demo responses. AWS, Azure, Google Cloud, Kiro, paid AI APIs, email automation, and other billable services are future evaluation targets and are not runtime dependencies.

The intended application sequence is documented in:

1. `docs/applications/kiro.md`
2. `docs/applications/microsoft.md`
3. `docs/applications/aws-activate.md`
4. `docs/applications/google-start-tier.md`

## Known Limitations

- The product is an MVP/beta and features may change.
- Do not enter medical records, payment data, passwords, government IDs, financial records, or other sensitive information.
- Production form persistence requires configured Supabase and Turnstile credentials.
- The deterministic demo provider is not represented as production AI.
- External account, legal-identity, business-address, domain-email, and payment-verification items remain unresolved in `BLOCKERS.md` and must not be invented.

## Security

See `SECURITY.md` for the threat model, data boundaries, demo isolation, abuse controls, secret handling, and current limitations. See `docs/DATA-RETENTION.md` for retention and cleanup behavior.

## Production And Application Operations

- `docs/PRODUCTION-RUNBOOK.md` defines the fail-closed database, environment,
  DNS, email, release, rollback, and evidence-retention process.
- `docs/APPLICATION-EVIDENCE-PACK.md` maps truthful product evidence to Kiro and
  AWS Activate submission gates.
- `docs/applications/kiro-aws-answer-bank.md` provides controlled, truthful
  portal answers, milestones, and reviewer-risk responses.
- `docs/applications/evidence-index.md` defines the proof required before each
  application claim is submitted.
- `docs/CTO-READINESS-SCORECARD.md` defines the evidence required to move live
  production operations and application readiness to a truthful 10/10.
- `npm run preflight:production` validates required production environment
  structure without printing secrets.
- `npm run smoke:production` rejects a deployment with broken routes, missing
  headers, degraded services, setup-required demo state, or indexing errors.
