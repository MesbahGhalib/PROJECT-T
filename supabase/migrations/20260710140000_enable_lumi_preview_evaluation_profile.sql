-- The public production chat remains disabled because LUMI_ENABLED is scoped
-- to Vercel Preview only. This enables the reviewed profile for authenticated
-- owner evaluation through the protected app workspace.

UPDATE public.lumi_model_profiles
SET
  enabled = TRUE,
  is_default = TRUE,
  privacy_reviewed_at = COALESCE(privacy_reviewed_at, NOW())
WHERE slug = 'nvidia-nemotron-3-super-120b-development';
