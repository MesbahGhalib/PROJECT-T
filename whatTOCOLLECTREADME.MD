# What To Collect (Deployment Credentials Checklist)

Use this file to gather required access and credentials before production deployment.
Do not paste real secrets in chat. Keep actual secret values in your secret manager and deployment platform.

## 1) Mandatory Platform Access

- [ ] Vercel project admin/editor access
- [ ] Supabase project owner/admin access
- [ ] Cloudflare DNS + Turnstile access
- [ ] Domain registrar/DNS edit permission
- [ ] GitHub repository admin/maintainer access (for CI secrets)

## 2) Supabase (Required)

Environment variables to set in Vercel:

- [ ] NEXT_PUBLIC_SUPABASE_URL = **\*\***\*\***\*\***\_\_**\*\***\*\***\*\***
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY = \***\*\*\*\*\*\*\***\_\***\*\*\*\*\*\*\***
- [ ] SUPABASE_SERVICE_ROLE_KEY = **\*\***\*\***\*\***\_**\*\***\*\***\*\***

Operational checks:

- [ ] Production Supabase project created/selected
- [ ] All required migrations applied in order
- [ ] RLS/policies/grants verified

## 3) Cloudflare Turnstile (Required)

- [ ] TURNSTILE_SITE_KEY = **\*\***\*\*\*\***\*\***\_**\*\***\*\*\*\***\*\***
- [ ] TURNSTILE_SECRET_KEY = **\*\***\*\***\*\***\_\_\_**\*\***\*\***\*\***
- [ ] Hostname registered correctly for production domain

## 4) Domain and DNS (Required)

- [ ] Apex record configured
- [ ] www record configured
- [ ] HTTPS enabled
- [ ] www -> apex (or apex -> www) canonical redirect configured
- [ ] Public DNS resolution verified

## 5) Email Deliverability (Required for production email)

Provider and sender setup:

- [ ] RESEND_API_KEY = **\*\*\*\***\*\***\*\*\*\***\_**\*\*\*\***\*\***\*\*\*\***
- [ ] RESEND_FROM_EMAIL = **\*\***\*\*\*\***\*\***\_**\*\***\*\*\*\***\*\***
- [ ] RESEND_NOTIFICATION_EMAIL = \***\*\*\*\*\*\*\***\_\***\*\*\*\*\*\*\***
- [ ] RESEND_ENABLE_EMAIL = true/false

DNS/authentication records:

- [ ] MX configured
- [ ] SPF configured
- [ ] DKIM configured
- [ ] DMARC configured

Validation:

- [ ] Send test passed
- [ ] Receive test passed
- [ ] Reply test passed
- [ ] Spam-folder test passed

## 6) CI/CD and Repository (Required)

- [ ] Workspace connected to founder-owned Git repository
- [ ] CI workflow enabled
- [ ] CI secrets added (same required runtime env vars)

## 7) Final Release Gates

Run only after all required items above are complete:

- [ ] npm run preflight:production
- [ ] npm run smoke:production

If both pass, mark readiness as:

- [ ] READY FOR PRODUCTION DEPLOYMENT
