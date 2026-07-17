# n8n Webhook Connector (Quickstart)

Purpose: describe how to safely enable and configure the n8n webhook receiver used by the automation dispatcher.

1. Overview

- The application dispatches signed, redacted automation events to an n8n receiver endpoint at `${N8N_WEBHOOK_BASE_URL}/events`.
- Dispatch is non-blocking and logged to `automation_event_deliveries`.

2. Required environment variables (Production)

- `N8N_WEBHOOK_BASE_URL` — base URL for the receiver (server-only). Example: `https://hooks.example-n8n.com`.
- `N8N_WEBHOOK_SECRET` — HMAC secret used to sign events (server-only).
- `N8N_ENABLE_AUTOMATION` — `true` to enable production dispatch.

3. Safety rules

- Never expose `N8N_WEBHOOK_SECRET` to the browser or client bundles.
- n8n must accept only signed events; the app sends signature headers via `createAutomationHeaders()` in `src/lib/automation/signing.ts`.
- n8n workflows must not be treated as source of truth; they are for analytics/human handoff only.

4. Quick n8n receiver example (n8n HTTP node)

- Configure an HTTP `POST /events` webhook node. Verify HMAC header `x-automation-signature` (implementation depends on your signing helper).
- A minimal verification step in n8n should compute HMAC-SHA256 over the raw body using `N8N_WEBHOOK_SECRET` and compare to the header.

5. Testing locally

- For local testing, you can set `N8N_WEBHOOK_BASE_URL` to a tunneling URL (ngrok, localtunnel) but keep `N8N_WEBHOOK_SECRET` secret.
- Use the dispatcher test helpers by calling `dispatchAutomationEvent()` with `fetchImpl` set to a mock or to a short-lived ngrok URL.

6. Troubleshooting

- If dispatch is skipped: verify `N8N_ENABLE_AUTOMATION` and `N8N_WEBHOOK_BASE_URL` are set and valid.
- If dispatch fails with HTTP status: inspect `automation_event_deliveries.last_error` and n8n workflow logs.
- If signatures fail: confirm the same secret and HMAC algorithm (SHA256) are used on both sides.

References

- Automation dispatcher: `src/lib/automation/dispatcher.ts`
- Signing helper: `src/lib/automation/signing.ts`
