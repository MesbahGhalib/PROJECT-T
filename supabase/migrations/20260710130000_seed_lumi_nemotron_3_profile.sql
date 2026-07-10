-- Disabled owner-selectable NVIDIA NIM profile. This migration stores no key
-- and cannot activate public chat by itself.
-- Source: NVIDIA NIM model page, verified 2026-07-10.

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
  'nvidia-nemotron-3-super-120b-development',
  'nvidia_nim',
  'https://integrate.api.nvidia.com/v1',
  'nvidia/nemotron-3-super-120b-a12b',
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
