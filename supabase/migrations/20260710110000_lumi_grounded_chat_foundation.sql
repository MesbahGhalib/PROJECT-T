-- Lumi grounded-chat foundation. Raw visitor prompts and model outputs are not
-- persisted in this release.

CREATE TABLE IF NOT EXISTS public.lumi_model_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (
    slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
    AND length(slug) <= 80
  ),
  provider_kind TEXT NOT NULL CHECK (
    provider_kind IN ('nvidia_nim', 'openrouter', 'openai_compatible')
  ),
  base_url TEXT NOT NULL CHECK (length(base_url) <= 500),
  model_id TEXT NOT NULL CHECK (length(model_id) <= 200),
  credential_key TEXT NOT NULL CHECK (
    credential_key IN (
      'LUMI_NVIDIA_API_KEY',
      'LUMI_OPENROUTER_API_KEY',
      'LUMI_COMPATIBLE_API_KEY'
    )
  ),
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  fallback_profile_id UUID REFERENCES public.lumi_model_profiles(id)
    ON DELETE SET NULL,
  request_timeout_ms INTEGER NOT NULL DEFAULT 8000
    CHECK (request_timeout_ms BETWEEN 1000 AND 15000),
  temperature NUMERIC(3, 2) NOT NULL DEFAULT 0.20
    CHECK (temperature >= 0 AND temperature <= 1),
  max_output_tokens INTEGER NOT NULL DEFAULT 400
    CHECK (max_output_tokens BETWEEN 64 AND 800),
  supports_streaming BOOLEAN NOT NULL DEFAULT TRUE,
  privacy_reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (fallback_profile_id IS NULL OR fallback_profile_id <> id)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_lumi_model_profiles_one_default
  ON public.lumi_model_profiles (is_default)
  WHERE is_default;

CREATE INDEX IF NOT EXISTS idx_lumi_model_profiles_enabled
  ON public.lumi_model_profiles (enabled, slug);

CREATE TABLE IF NOT EXISTS public.lumi_knowledge_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (length(title) <= 200),
  canonical_url TEXT NOT NULL UNIQUE CHECK (length(canonical_url) <= 500),
  public_route TEXT NOT NULL CHECK (length(public_route) <= 200),
  approved_content TEXT NOT NULL CHECK (length(approved_content) <= 50000),
  content_checksum TEXT NOT NULL CHECK (length(content_checksum) = 64),
  knowledge_version INTEGER NOT NULL DEFAULT 1 CHECK (knowledge_version > 0),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'published', 'archived')
  ),
  published_at TIMESTAMPTZ,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lumi_knowledge_documents_route_status
  ON public.lumi_knowledge_documents (public_route, status);

CREATE TABLE IF NOT EXISTS public.lumi_chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_activity_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS idx_lumi_chat_sessions_expires_at
  ON public.lumi_chat_sessions (expires_at);

CREATE TABLE IF NOT EXISTS public.lumi_chat_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID NOT NULL UNIQUE,
  session_id UUID REFERENCES public.lumi_chat_sessions(id)
    ON DELETE SET NULL,
  profile_id UUID REFERENCES public.lumi_model_profiles(id)
    ON DELETE SET NULL,
  provider_kind TEXT CHECK (
    provider_kind IN ('nvidia_nim', 'openrouter', 'openai_compatible')
  ),
  knowledge_version INTEGER,
  source_document_ids UUID[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL CHECK (
    status IN (
      'accepted',
      'rejected',
      'rate_limited',
      'completed',
      'failed',
      'disabled',
      'setup_pending'
    )
  ),
  sanitized_error_class TEXT CHECK (length(sanitized_error_class) <= 120),
  latency_ms INTEGER CHECK (latency_ms >= 0),
  input_character_count INTEGER NOT NULL CHECK (
    input_character_count >= 0 AND input_character_count <= 1200
  ),
  output_token_count INTEGER CHECK (
    output_token_count >= 0 AND output_token_count <= 800
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lumi_chat_events_created_at_desc
  ON public.lumi_chat_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_lumi_chat_events_status
  ON public.lumi_chat_events (status);
CREATE INDEX IF NOT EXISTS idx_lumi_chat_events_profile_id
  ON public.lumi_chat_events (profile_id);
CREATE INDEX IF NOT EXISTS idx_lumi_chat_events_session_id
  ON public.lumi_chat_events (session_id);

CREATE TABLE IF NOT EXISTS public.lumi_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID NOT NULL REFERENCES public.lumi_chat_events(request_id)
    ON DELETE CASCADE,
  session_id UUID REFERENCES public.lumi_chat_sessions(id)
    ON DELETE SET NULL,
  rating TEXT NOT NULL CHECK (rating IN ('helpful', 'not_helpful')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (request_id)
);

CREATE INDEX IF NOT EXISTS idx_lumi_feedback_created_at_desc
  ON public.lumi_feedback (created_at DESC);

ALTER TABLE public.lumi_model_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lumi_knowledge_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lumi_chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lumi_chat_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lumi_feedback ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.lumi_model_profiles FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.lumi_knowledge_documents FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.lumi_chat_sessions FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.lumi_chat_events FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.lumi_feedback FROM PUBLIC, anon, authenticated;

GRANT ALL ON TABLE public.lumi_model_profiles TO service_role;
GRANT ALL ON TABLE public.lumi_knowledge_documents TO service_role;
GRANT ALL ON TABLE public.lumi_chat_sessions TO service_role;
GRANT ALL ON TABLE public.lumi_chat_events TO service_role;
GRANT ALL ON TABLE public.lumi_feedback TO service_role;

ALTER TABLE public.form_rate_limits
  DROP CONSTRAINT IF EXISTS form_rate_limits_form_kind_check;
ALTER TABLE public.form_rate_limits
  ADD CONSTRAINT form_rate_limits_form_kind_check
  CHECK (form_kind IN ('waitlist', 'demo-request', 'contact', 'lumi-chat'));

CREATE OR REPLACE FUNCTION public.consume_form_rate_limit(
  p_key_hash TEXT,
  p_form_kind TEXT,
  p_window_seconds INTEGER,
  p_max_requests INTEGER
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  current_count INTEGER;
BEGIN
  IF length(p_key_hash) <> 64
    OR p_form_kind NOT IN ('waitlist', 'demo-request', 'contact', 'lumi-chat')
    OR p_window_seconds < 1
    OR p_window_seconds > 86400
    OR p_max_requests < 1
    OR p_max_requests > 1000 THEN
    RAISE EXCEPTION 'Invalid rate-limit parameters';
  END IF;

  INSERT INTO public.form_rate_limits (
    key_hash, form_kind, window_started_at, request_count, expires_at
  )
  VALUES (
    p_key_hash, p_form_kind, NOW(), 1,
    NOW() + make_interval(secs => p_window_seconds)
  )
  ON CONFLICT (key_hash, form_kind) DO UPDATE
  SET
    window_started_at = CASE
      WHEN public.form_rate_limits.expires_at <= NOW() THEN NOW()
      ELSE public.form_rate_limits.window_started_at
    END,
    request_count = CASE
      WHEN public.form_rate_limits.expires_at <= NOW() THEN 1
      ELSE public.form_rate_limits.request_count + 1
    END,
    expires_at = CASE
      WHEN public.form_rate_limits.expires_at <= NOW()
        THEN NOW() + make_interval(secs => p_window_seconds)
      ELSE public.form_rate_limits.expires_at
    END
  RETURNING request_count INTO current_count;

  RETURN current_count <= p_max_requests;
END;
$$;

CREATE OR REPLACE FUNCTION public.cleanup_expired_lumi_data()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  DELETE FROM public.lumi_chat_events
  WHERE created_at < NOW() - INTERVAL '30 days';
  DELETE FROM public.lumi_chat_sessions
  WHERE expires_at < NOW();
END;
$$;

REVOKE ALL ON FUNCTION public.cleanup_expired_lumi_data()
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_lumi_data() TO service_role;

CREATE TRIGGER update_lumi_model_profiles_updated_at
  BEFORE UPDATE ON public.lumi_model_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_lumi_knowledge_documents_updated_at
  BEFORE UPDATE ON public.lumi_knowledge_documents
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

COMMENT ON TABLE public.lumi_chat_events IS
  'Redacted Lumi operational records. Raw visitor prompts and model responses are not stored.';
