CREATE TABLE IF NOT EXISTS public.organization_email_integrations (
  organization_id UUID PRIMARY KEY REFERENCES public.organizations(id) ON DELETE CASCADE,
  provider_slug TEXT NOT NULL DEFAULT 'resend',
  enabled BOOLEAN NOT NULL DEFAULT false,
  from_email TEXT,
  reply_to_email TEXT,
  notification_email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT organization_email_integrations_provider_slug_check CHECK (
    provider_slug IN ('resend')
  )
);

ALTER TABLE public.organization_email_integrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Select organization email integrations where user is member" ON public.organization_email_integrations;
DROP POLICY IF EXISTS "Insert organization email integrations where user is member" ON public.organization_email_integrations;
DROP POLICY IF EXISTS "Update organization email integrations where user is member" ON public.organization_email_integrations;

CREATE POLICY "Select organization email integrations where user is member"
  ON public.organization_email_integrations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_email_integrations.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Insert organization email integrations where user is member"
  ON public.organization_email_integrations
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_email_integrations.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Update organization email integrations where user is member"
  ON public.organization_email_integrations
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_email_integrations.organization_id
        AND members.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_email_integrations.organization_id
        AND members.user_id = auth.uid()
    )
  );

REVOKE ALL ON TABLE public.organization_email_integrations FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.organization_email_integrations TO authenticated;
GRANT ALL ON TABLE public.organization_email_integrations TO service_role;

CREATE INDEX IF NOT EXISTS idx_organization_email_integrations_provider_slug
  ON public.organization_email_integrations (provider_slug);

CREATE TRIGGER update_organization_email_integrations_updated_at
  BEFORE UPDATE ON public.organization_email_integrations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TABLE IF NOT EXISTS public.email_delivery_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  provider_slug TEXT NOT NULL DEFAULT 'resend',
  recipient_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  status TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  provider_message_id TEXT,
  last_error TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT email_delivery_attempts_status_check CHECK (
    status IN ('pending', 'sent', 'failed', 'skipped')
  )
);

ALTER TABLE public.email_delivery_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Select email delivery attempts where user is member" ON public.email_delivery_attempts;
CREATE POLICY "Select email delivery attempts where user is member"
  ON public.email_delivery_attempts
  FOR SELECT
  TO authenticated
  USING (
    organization_id IS NULL OR EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = email_delivery_attempts.organization_id
        AND members.user_id = auth.uid()
    )
  );

REVOKE ALL ON TABLE public.email_delivery_attempts FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.email_delivery_attempts TO authenticated;
GRANT ALL ON TABLE public.email_delivery_attempts TO service_role;

CREATE INDEX IF NOT EXISTS idx_email_delivery_attempts_organization_id
  ON public.email_delivery_attempts (organization_id);
CREATE INDEX IF NOT EXISTS idx_email_delivery_attempts_status
  ON public.email_delivery_attempts (status);

COMMENT ON TABLE public.organization_email_integrations IS
  'Per-organization email integration settings for production notifications.';
COMMENT ON TABLE public.email_delivery_attempts IS
  'Audit log for tenant-scoped email sends and failures.';
