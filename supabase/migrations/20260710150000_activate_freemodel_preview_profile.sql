-- FreeModel Preview provider. Production chat remains disabled by the
-- Production Vercel feature flag and has no FreeModel credential.

UPDATE public.lumi_model_profiles
SET enabled = FALSE, is_default = FALSE
WHERE is_default = TRUE;

INSERT INTO public.lumi_model_profiles (
  slug, provider_kind, base_url, model_id, credential_key,
  enabled, is_default, privacy_reviewed_at,
  request_timeout_ms, temperature, max_output_tokens, supports_streaming
)
VALUES (
  'freemodel-auto-preview',
  'openai_compatible',
  'https://api.freemodel.dev/v1',
  'auto',
  'LUMI_COMPATIBLE_API_KEY',
  TRUE,
  TRUE,
  NOW(),
  8000,
  0.20,
  400,
  FALSE
)
ON CONFLICT (slug) DO UPDATE
SET
  provider_kind = EXCLUDED.provider_kind,
  base_url = EXCLUDED.base_url,
  model_id = EXCLUDED.model_id,
  credential_key = EXCLUDED.credential_key,
  enabled = TRUE,
  is_default = TRUE,
  privacy_reviewed_at = NOW();
