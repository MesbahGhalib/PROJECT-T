# Resend Email Setup

Use this to enable owner notifications for public waitlist, demo request, and
contact form submissions.

## Where To Put The API Key

Do not paste the real Resend API key into this README or any tracked file.

For local setup, put the values in `.env.local`:

```env
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=WebMayestro <onboarding@resend.dev>
RESEND_NOTIFICATION_EMAIL=creativewebmayestro@gmail.com
RESEND_ENABLE_EMAIL=true
```

For production, add the same variables in Vercel project environment variables.

## Local Secret Handoff

If you want Codex to configure the key in this workspace, paste it into
`APIKEY.MD`. That file is ignored by Git in this repository.

Use this format:

```md
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=WebMayestro <onboarding@resend.dev>
RESEND_NOTIFICATION_EMAIL=creativewebmayestro@gmail.com
RESEND_ENABLE_EMAIL=true
```

After the key is copied into `.env.local` or Vercel, delete the key from
`APIKEY.MD`.

## Expected Behavior

- Direct emails to `hello@webmayestro.tech` and `founder@webmayestro.tech`
  depend on Namecheap forwarding.
- Website form notifications use Resend only when `RESEND_ENABLE_EMAIL=true`
  and all required Resend variables are configured.
- Resend must show `webmayestro.tech` as verified before
  `RESEND_FROM_EMAIL=WebMayestro <hello@webmayestro.tech>` can send. If the
  domain is not verified, Resend rejects sends with HTTP 403.
- Temporary fallback: use `RESEND_FROM_EMAIL=WebMayestro <onboarding@resend.dev>`
  until the custom domain is verified. This sends through Resend's default
  sender, not the branded `hello@webmayestro.tech` sender.
- If Resend is not configured, form submissions still save to Supabase, but
  email sends are skipped and audited as skipped.

## Resend Domain Verification Records

Resend domain ID: `3dad9685-77fb-4f52-ba32-af81d418ee02`

Current status after triggering verification: `pending`.

Add these records in Namecheap Advanced DNS for `webmayestro.tech`:

| Type | Host | Value | Priority |
| --- | --- | --- | --- |
| TXT | `resend._domainkey` | `p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDO0s4ckM9FOco8wet2najk17UVD/PgYILHWOE+bym951gvMLs1LIOwWSct8nKmLXSrrPCOZK++4tBO72koIB2TyopkMEGPZBhNvL7igxuEaU2VOiUZjQqP5MggHNtkzqzOeDHRgnN6xm2y1nqGQaLDq+eOc+ji1nzPazbqSvWWdwIDAQAB` | - |
| MX | `send` | `feedback-smtp.ap-northeast-1.amazonses.com` | `10` |
| TXT | `send` | `v=spf1 include:amazonses.com ~all` | - |

After DNS propagates, call Resend verification again or click Verify in the
Resend Domains dashboard.

## Verification

Run:

```powershell
npm run test -- src/lib/forms/email-notifications.test.ts src/lib/integrations/email.test.ts --run
npm run test:security
```

Then submit a test contact form or use the tenant integration test email button
from `/app/integrations`.
