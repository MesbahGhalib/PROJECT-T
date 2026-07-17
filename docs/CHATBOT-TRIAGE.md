# Chatbot (Lumi) Issues & Triage

Purpose: quick checklist and triage steps for `Lumi` when chatbot behavior or provider integration fails.

1. Quick health checks

- Verify server route responds: `POST /api/lumi/chat` returns 200/streaming SSE when enabled.
- Confirm Turnstile verification is passing (server action uses `TURNSTILE_SECRET_KEY`).
- Ensure no provider keys are missing in environment (see `docs/LUMI-EXECUTION-CONTRACT.md`).

2. Local test steps

- Run unit tests: `npm run test -- src/lib/lumi --run` (targeted tests exist).
- Run full test suite: `npm run test -- --run` to ensure no regressions.
- Use local Supabase Inbucket or dev email to inspect any Lumi-related persistence in `supabase/` (see `supabase/config.toml`).

3. Provider failures

- If provider times out or responds with an error, Lumi must return a safe fallback message. Check `src/lib/lumi/provider.ts` and `src/lib/lumi/guardrails.ts`.
- Verify provider profile lookup: `src/lib/lumi/profiles.ts` maps provider identifier to environment key name.
- For provider credential issues, confirm the expected env variable is present and the profile is enabled (profiles are seeded by migrations).

4. n8n / handoff issues

- Lumi sends redacted asynchronous events to a dedicated n8n receiver (see `docs/N8N-WEBHOOK.md`). Verify that receiver validates signatures and does not log secrets.

5. Observability

- Check `src/lib/lumi/telemetry.ts` and any audit records for redacted event ids and error classes.

6. Suggested triage order (CTO start)

1) Reproduce the failure in a dev environment (use non-production provider or mock).
2) Confirm route and Turnstile checks pass.
3) Check provider logs and timeouts.
4) Verify signatures and n8n receiver behavior.
5) If data or citations are incorrect, run citation resolution tests in `src/lib/lumi/knowledge.test.ts`.

Add evidence of fixes to `WORKLOG.md` and update `PHASE-SIGNOFF-LOG.md` under `Lumi W4` when resolved.
