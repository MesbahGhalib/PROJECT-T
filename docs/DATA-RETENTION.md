# Data Retention

## Waitlist & Demo Requests

- Retained until user requests deletion
- Stored securely in Supabase with Row Level Security

## Contact Messages

- Retained until user requests deletion
- Stored securely in Supabase with Row Level Security

## Demo Session Data

- Default retention: 24 hours
- Configurable via `demoRetentionHours` in company config
- Automatically cleaned up after expiration
- Isolated per demo session

## Abuse-Control Data

- Form rate-limit counters store a keyed digest, form type, count, and expiration time.
- Raw client addresses and Turnstile tokens are not stored.
- Expired counters are removed by `cleanup_expired_demo_data()`.

## Integration Data

- Tenant email integration settings are retained while the organization is active.
- Email delivery audit attempts are retained for operational troubleshooting and security review.
- Integration records are tenant-scoped with RLS and should be pruned according to production compliance policy.
