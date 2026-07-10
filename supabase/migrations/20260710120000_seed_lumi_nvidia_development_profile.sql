-- Disabled development profile only. It contains no credential and must not be
-- enabled until an owner completes privacy review and Vercel configuration.
-- Source: NVIDIA NIM API reference, verified 2026-07-10.

INSERT INTO public.lumi_model_profiles (
  slug,
  provider_kind,
  base_url,
  model_id,
  credential_key,
  enabled,
  is_default,
  privacy_reviewed_at,
  request_timeout_ms,
  temperature,
  max_output_tokens,
  supports_streaming
)
VALUES (
  'nvidia-llama-3-1-8b-development',
  'nvidia_nim',
  'https://integrate.api.nvidia.com/v1',
  'meta/llama-3.1-8b-instruct',
  'LUMI_NVIDIA_API_KEY',
  FALSE,
  FALSE,
  NULL,
  8000,
  0.20,
  400,
  FALSE
)
ON CONFLICT (slug) DO NOTHING;
