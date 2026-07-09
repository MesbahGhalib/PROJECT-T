-- Phase 4 hardening for server-only form writes and database-backed abuse controls.

-- Sensitive form submissions are accepted only through server actions using the
-- service role. Remove the permissive anonymous insert policies from the initial
-- migration so callers cannot bypass rate limiting, Turnstile, or validation.
DROP POLICY IF EXISTS "Allow insert to waitlist" ON public.waitlist;
DROP POLICY IF EXISTS "Allow insert to demo_requests" ON public.demo_requests;
DROP POLICY IF EXISTS "Allow insert to contact_messages" ON public.contact_messages;

REVOKE ALL ON TABLE public.waitlist FROM anon, authenticated;
REVOKE ALL ON TABLE public.demo_requests FROM anon, authenticated;
REVOKE ALL ON TABLE public.contact_messages FROM anon, authenticated;
REVOKE ALL ON TABLE public.demo_sessions FROM anon, authenticated;
REVOKE ALL ON TABLE public.demo_leads FROM anon, authenticated;
REVOKE ALL ON TABLE public.demo_appointments FROM anon, authenticated;
REVOKE ALL ON TABLE public.demo_followups FROM anon, authenticated;
REVOKE ALL ON TABLE public.product_updates FROM anon, authenticated;

GRANT ALL ON TABLE public.waitlist TO service_role;
GRANT ALL ON TABLE public.demo_requests TO service_role;
GRANT ALL ON TABLE public.contact_messages TO service_role;
GRANT ALL ON TABLE public.demo_sessions TO service_role;
GRANT ALL ON TABLE public.demo_leads TO service_role;
GRANT ALL ON TABLE public.demo_appointments TO service_role;
GRANT ALL ON TABLE public.demo_followups TO service_role;
GRANT ALL ON TABLE public.product_updates TO service_role;
GRANT SELECT ON TABLE public.product_updates TO anon, authenticated;

-- Store only a keyed digest for duplicate detection. No raw IP address or
-- Turnstile token is persisted.
ALTER TABLE public.waitlist
  ADD COLUMN IF NOT EXISTS submission_fingerprint TEXT;
ALTER TABLE public.demo_requests
  ADD COLUMN IF NOT EXISTS submission_fingerprint TEXT;
ALTER TABLE public.contact_messages
  ADD COLUMN IF NOT EXISTS submission_fingerprint TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS uq_waitlist_submission_fingerprint
  ON public.waitlist (submission_fingerprint)
  WHERE submission_fingerprint IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_demo_requests_submission_fingerprint
  ON public.demo_requests (submission_fingerprint)
  WHERE submission_fingerprint IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_contact_messages_submission_fingerprint
  ON public.contact_messages (submission_fingerprint)
  WHERE submission_fingerprint IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_waitlist_normalized_email
  ON public.waitlist (lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS uq_pending_demo_request_normalized_email
  ON public.demo_requests (lower(email))
  WHERE status = 'pending';

ALTER TABLE public.waitlist
  ADD CONSTRAINT waitlist_consent_required CHECK (consent IS TRUE),
  ADD CONSTRAINT waitlist_business_type_allowed CHECK (
    business_type IN (
      'clinic', 'salon', 'coaching-center', 'repair-shop', 'real-estate', 'other'
    )
  );
ALTER TABLE public.demo_requests
  ADD CONSTRAINT demo_requests_consent_required CHECK (consent IS TRUE),
  ADD CONSTRAINT demo_requests_business_type_allowed CHECK (
    business_type IN (
      'clinic', 'salon', 'coaching-center', 'repair-shop', 'real-estate', 'other'
    )
  );
ALTER TABLE public.contact_messages
  ADD CONSTRAINT contact_messages_consent_required CHECK (consent IS TRUE);
ALTER TABLE public.demo_leads
  ADD CONSTRAINT demo_leads_business_type_allowed CHECK (
    business_type IN (
      'clinic', 'salon', 'coaching-center', 'repair-shop', 'real-estate'
    )
  ),
  ADD CONSTRAINT demo_leads_id_session_unique UNIQUE (id, demo_session_id);

-- A lead referenced by an appointment or follow-up must belong to the same
-- anonymous demo session. This makes isolation a database invariant.
ALTER TABLE public.demo_appointments
  DROP CONSTRAINT IF EXISTS demo_appointments_lead_id_fkey,
  ADD CONSTRAINT demo_appointments_lead_session_fkey
    FOREIGN KEY (lead_id, demo_session_id)
    REFERENCES public.demo_leads (id, demo_session_id)
    ON DELETE CASCADE;
ALTER TABLE public.demo_followups
  DROP CONSTRAINT IF EXISTS demo_followups_lead_id_fkey,
  ADD CONSTRAINT demo_followups_lead_session_fkey
    FOREIGN KEY (lead_id, demo_session_id)
    REFERENCES public.demo_leads (id, demo_session_id)
    ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_demo_appointments_lead_id
  ON public.demo_appointments (lead_id);
CREATE INDEX IF NOT EXISTS idx_demo_followups_lead_id
  ON public.demo_followups (lead_id);

CREATE TABLE IF NOT EXISTS public.form_rate_limits (
  key_hash TEXT NOT NULL,
  form_kind TEXT NOT NULL CHECK (
    form_kind IN ('waitlist', 'demo-request', 'contact')
  ),
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  request_count INTEGER NOT NULL DEFAULT 1 CHECK (request_count > 0),
  expires_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (key_hash, form_kind)
);

CREATE INDEX IF NOT EXISTS idx_form_rate_limits_expires_at
  ON public.form_rate_limits (expires_at);

ALTER TABLE public.form_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.form_rate_limits FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.form_rate_limits TO service_role;

CREATE OR REPLACE FUNCTION public.consume_form_rate_limit(
  p_key_hash TEXT,
  p_form_kind TEXT,
  p_window_seconds INTEGER,
  p_max_requests INTEGER
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  current_count INTEGER;
BEGIN
  IF length(p_key_hash) <> 64
    OR p_form_kind NOT IN ('waitlist', 'demo-request', 'contact')
    OR p_window_seconds < 1
    OR p_window_seconds > 86400
    OR p_max_requests < 1
    OR p_max_requests > 1000 THEN
    RAISE EXCEPTION 'Invalid rate-limit parameters';
  END IF;

  INSERT INTO public.form_rate_limits (
    key_hash,
    form_kind,
    window_started_at,
    request_count,
    expires_at
  )
  VALUES (
    p_key_hash,
    p_form_kind,
    NOW(),
    1,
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

REVOKE ALL ON FUNCTION public.consume_form_rate_limit(TEXT, TEXT, INTEGER, INTEGER)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_form_rate_limit(TEXT, TEXT, INTEGER, INTEGER)
  TO service_role;

CREATE OR REPLACE FUNCTION public.cleanup_expired_demo_data()
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  DELETE FROM public.demo_sessions WHERE expires_at < NOW();
  DELETE FROM public.form_rate_limits WHERE expires_at < NOW();
END;
$$;

CREATE OR REPLACE FUNCTION public.cleanup_expired_demo_sessions()
RETURNS VOID
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT public.cleanup_expired_demo_data();
$$;

REVOKE ALL ON FUNCTION public.cleanup_expired_demo_data()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cleanup_expired_demo_sessions()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.update_updated_at_column()
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_demo_data() TO service_role;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_demo_sessions() TO service_role;

COMMENT ON TABLE public.form_rate_limits IS
  'Server-only fixed-window counters keyed by a private digest; raw client addresses are never stored.';
COMMENT ON COLUMN public.waitlist.submission_fingerprint IS
  'Keyed digest used only to suppress identical submissions.';
COMMENT ON COLUMN public.demo_requests.submission_fingerprint IS
  'Keyed digest used only to suppress identical submissions.';
COMMENT ON COLUMN public.contact_messages.submission_fingerprint IS
  'Keyed digest used only to suppress identical submissions.';
