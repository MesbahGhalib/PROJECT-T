CREATE TABLE IF NOT EXISTS public.organization_automation_settings (
  organization_id UUID PRIMARY KEY REFERENCES public.organizations(id) ON DELETE CASCADE,
  automation_enabled BOOLEAN NOT NULL DEFAULT true,
  webhook_base_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.organization_automation_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Select organization automation settings where user is member" ON public.organization_automation_settings;
DROP POLICY IF EXISTS "Insert organization automation settings where user is member" ON public.organization_automation_settings;
DROP POLICY IF EXISTS "Update organization automation settings where user is member" ON public.organization_automation_settings;

CREATE POLICY "Select organization automation settings where user is member"
  ON public.organization_automation_settings
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_automation_settings.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Insert organization automation settings where user is member"
  ON public.organization_automation_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_automation_settings.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Update organization automation settings where user is member"
  ON public.organization_automation_settings
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_automation_settings.organization_id
        AND members.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_automation_settings.organization_id
        AND members.user_id = auth.uid()
    )
  );

REVOKE ALL ON TABLE public.organization_automation_settings FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.organization_automation_settings TO authenticated;
GRANT ALL ON TABLE public.organization_automation_settings TO service_role;

CREATE INDEX IF NOT EXISTS idx_organization_automation_settings_organization_id
  ON public.organization_automation_settings (organization_id);

CREATE TRIGGER update_organization_automation_settings_updated_at
  BEFORE UPDATE ON public.organization_automation_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE public.organization_automation_settings IS
  'Per-organization automation dispatch settings. Signing secrets remain server-managed.';
COMMENT ON COLUMN public.organization_automation_settings.webhook_base_url IS
  'Per-organization webhook base URL used for automation dispatch destination.';
COMMENT ON COLUMN public.organization_automation_settings.automation_enabled IS
  'Per-organization toggle that controls whether automation dispatch is attempted.';
