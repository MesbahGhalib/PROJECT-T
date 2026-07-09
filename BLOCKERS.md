# Blockers

The following items remain unresolved and must not be invented.

## Manual Action Required

- Founder legal name
- Truthful founding date
- Legal status
- Registered startup name
- Registered business address
- GitHub URL
- LinkedIn URL
- Email deliverability
- AWS Account ID
- AWS account email
- AWS primary development email
- AWS Paid Tier status
- AWS Activate status
- IAM Identity Center status
- Kiro application status
- Microsoft consumer account
- Azure account
- Azure payment verification
- Google Cloud account
- Google Billing ID
- Google billing email
- Payment-card verification
- Venture-funding intention

## Deployment Blockers

- Create or select a production Supabase project.
- Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
- Apply both ordered migrations and verify the target database policies, grants, cross-session foreign keys, rate-limit RPC, and cleanup function.
- Configure Cloudflare Turnstile production site and secret keys for the deployed hostname.
- Connect `webmayestro.tech`, configure the apex and `www` records, and verify the HTTPS-only `www` redirect. The canonical host does not currently resolve publicly.
- Domain email forwarding is configured for `contact@webmayestro.tech`,
  `hello@webmayestro.tech`, and `founder@webmayestro.tech` to
  `creativewebmayestro@gmail.com`, and receive testing has passed.
- Complete full mailbox or send-as setup, DKIM/DMARC, reply, and spam-folder
  tests before treating domain email as production deliverability-ready.
- Connect this workspace to a founder-owned Git repository and enable the
  included CI workflow; the current workspace is not a Git repository.

Until the Supabase and Turnstile steps are complete, the deployed application
correctly reports forms and the persisted demo as setup-required/degraded. This
prevents false success and serverless in-memory data loss, but it means the
production MVP is not yet end-to-end functional.

The automated release gates are `npm run preflight:production` and
`npm run smoke:production`. Both must pass before deployment readiness can be
marked READY.

## Dependency Review

- `npm audit --omit=dev` reports two moderate instances of
  `GHSA-qx2v-qp2m-jg93` in Next.js's embedded PostCSS. The only automated npm
  fix offered is a breaking downgrade to Next.js 9.3.3, so it must not be
  applied. Monitor Next.js for a compatible patched release.

## Notes

- Missing cloud accounts are not website-build blockers.
- They are later application blockers only.
- Missing production persistence, abuse-protection credentials, and canonical
  DNS are deployment blockers.
- Unsupported public claims must stay omitted until the underlying information is confirmed.
