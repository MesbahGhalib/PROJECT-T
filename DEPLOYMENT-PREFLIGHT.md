# Deployment Preflight

Complete all items before deploying to production.

## Domain & DNS

- [ ] Canonical domain connected
- [ ] HTTPS valid
- [ ] Cloudflare Full (Strict) SSL/TLS
- [ ] www redirect to root domain
- [ ] HTTP to HTTPS redirect

## Public Access

- [ ] Public access on the canonical domain
- [ ] No password page
- [ ] No coming-soon page
- [ ] No crawler-blocking challenge
- [ ] All routes load correctly

## Forms & Supabase

- [ ] Production forms work end to end
- [ ] Supabase migrations applied
- [ ] Row Level Security verified
- [ ] Demo session isolation verified
- [ ] Demo retention configured
- [ ] Automation delivery migration applied
- [ ] Automation RLS/grants verified for `automation_event_deliveries`
- [ ] n8n webhook URL and signing secret configured server-side
- [ ] Automation dispatch health verified (`sent`, `failed`, `skipped`)

## Email

- [ ] Business email sends correctly
- [ ] Business email receives correctly
- [ ] Reply functionality works
- [ ] MX records verified
- [ ] SPF verified
- [ ] DKIM verified
- [ ] DMARC verified

## SEO

- [ ] Sitemap verified
- [ ] robots.txt verified
- [ ] Noindex pages verified

## Accessibility & Testing

- [ ] Mobile tested
- [ ] Accessibility tested
- [ ] No placeholder content
- [ ] No fake claims
- [ ] No broken links
- [ ] No exposed secrets

## Build & Quality

- [ ] CI quality and Chromium E2E jobs pass on the release revision
- [ ] `npm run preflight:production` passes with production variables
- [ ] `npm run smoke:production` passes on the canonical domain
- [ ] Production build passes
- [ ] Consistency reviewed

## Final Audit Snapshot — 2026-06-20

- The Vercel preview alias is publicly reachable without a password or
  coming-soon screen.
- The canonical apex and `www` hosts do not currently resolve.
- The linked Vercel project currently has no production environment variables.
- The production Supabase target is not authenticated or configured, so live
  migration/RLS verification and durable end-to-end demo persistence remain
  blocked.
- The production Turnstile keys and hostname verification remain unconfigured.
- Local code, unit/integration coverage, cross-session isolation tests,
  accessibility checks, broken-link checks, secret scans, and production build
  pass; see `PHASE-8-FINAL-AUDIT.md` for the final evidence matrix.
