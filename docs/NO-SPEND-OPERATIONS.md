# No-Spend Operations

WebMayestro runs on a zero-cost stack for local development and MVP deployment.

## Current Zero-Cost Stack

- Vercel free tier for hosting
- Supabase free tier for database
- Cloudflare free tier for DNS and SSL
- Free custom-domain email routing (when available)
- Deterministic demo provider (no paid AI API)

## Future Cloud Account Notes

- No paid cloud resources should be created before startup credits are active
- Billing alerts should be configured immediately after account creation
- Budget alerts are notifications and do not guarantee a hard spending limit
- Promotional credits may not cover every service
- Automatic conversion to paid billing must be reviewed
- Resources must be stopped before credits expire
- No guaranteed zero-bill claim

## Free Tier Limitations

- Vercel free tier has bandwidth and usage limits
- Supabase free tier has database size and usage limits
- Cloudflare free tier has feature limitations

## Resource Shutdown Procedure

Before any future promotional credits expire:

1. Inventory every billable resource and marketplace subscription.
2. Export only the data that must be retained.
3. Disable traffic, scheduled jobs, and event triggers.
4. Delete or stop compute, managed databases, storage, networking, logging, and AI resources that could continue billing.
5. Confirm the provider billing dashboard shows no unexpected active usage.
6. Recheck after the next billing cycle. Budget alerts support this review but are not hard spending caps.

## Expiry Reminders

- Record each credit grant's confirmed start and expiry dates.
- Schedule reminders for 60, 30, 14, 7, and 1 day before expiry.
- Assign the founder as the current owner of every reminder and shutdown review.
- Review automatic paid conversion and uncovered services before enabling any future cloud workload.
- Do not assume an expired or exhausted credit balance stops resources automatically.
