# Production Runbook

This runbook is the deployment gate for WebMayestro. A preview deployment is
not production-ready until every gate below passes on the canonical domain.

## 1. Required access

- Vercel project-owner access
- Supabase project-owner access
- Cloudflare DNS-zone access for `webmayestro.tech`
- Cloudflare Turnstile access
- Access to `founder@webmayestro.tech` and `hello@webmayestro.tech`

Never paste secret values into issues, application documents, screenshots, or
chat transcripts. Store them only in the relevant encrypted environment store.

## 2. Database activation

1. Create or select the production Supabase project.
2. Link the correct project and review its reference before mutation.
3. Run `npx supabase migration list`.
4. Apply the ordered migrations with `npx supabase db push`.
5. Run database advisors.
6. Verify anonymous and authenticated roles cannot read or insert sensitive
   form or demo tables.
7. Verify a session cannot read or reference another session's lead.
8. Schedule `cleanup_expired_demo_data()` and confirm deletion after 24 hours.

Do not enable production traffic when the migration list, grants, RLS probes,
or cleanup verification fails.

## 3. Vercel environment

Configure all variables documented in `.env.example`. Generate a dedicated
random `FORM_ABUSE_SECRET` of at least 32 characters. Then run locally against
an environment export:

```bash
npm run preflight:production
```

The command prints variable names and structural failures only; it never prints
secret values.

## 4. Turnstile

Create production keys for the canonical apex and any temporary Vercel hostname
used during validation. Verify success, missing token, invalid token, expired
token, action mismatch, and hostname mismatch behavior.

## 5. Domain and TLS

1. Add the Vercel-provided apex and `www` DNS targets in Cloudflare.
2. Configure SSL/TLS as Full (Strict).
3. Confirm HTTP redirects to HTTPS.
4. Confirm `www.webmayestro.tech` redirects to `https://webmayestro.tech`.
5. Do not enable a challenge that blocks ordinary application-review crawlers.

## 6. Mail

Complete `docs/EMAIL-DOMAIN-PREFLIGHT.md`. Test send, receive, reply, and spam
placement for both domain addresses before using either address in an
application.

## 7. Release gate

```bash
npm ci
npx tsc --noEmit
npm run quality:ci
npm run test:e2e
npm run preflight:production
npm run smoke:production
```

`SMOKE_BASE_URL` may target the promoted Vercel deployment during validation.
Before application submission, run it again without an override so the
canonical domain is tested.

## 8. Rollback and incident handling

- Keep the last known-good Vercel deployment available for instant rollback.
- If isolation, secret exposure, or unauthorized access is suspected, disable
  form/demo mutations, rotate affected secrets, preserve minimal logs, and
  investigate before restoring traffic.
- If database writes fail, leave the honest degraded/setup-required state
  enabled; never replace durable production storage with process memory.
- Record the incident timeline, impact, corrective action, and verification.

## 9. Evidence retention

Retain the migration list, RLS probe results, deployment URL, smoke output,
Lighthouse scores, email test results, and final preflight checklist. Redact all
credentials and personal payment information.
