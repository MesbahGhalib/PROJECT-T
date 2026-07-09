-- Track B Phase B2: multi-tenancy foundation with organization and membership model.

CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (length(name) <= 120),
  slug TEXT NOT NULL UNIQUE CHECK (length(slug) <= 120),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.organization_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (organization_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_organization_members_org_user
  ON public.organization_members (organization_id, user_id);
CREATE INDEX IF NOT EXISTS idx_organization_members_user
  ON public.organization_members (user_id);

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.organizations FROM PUBLIC, anon;
REVOKE ALL ON TABLE public.organization_members FROM PUBLIC, anon;
GRANT ALL ON TABLE public.organizations TO service_role;
GRANT ALL ON TABLE public.organization_members TO service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.organizations TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.organization_members TO authenticated;

CREATE POLICY "Select organizations where user is member"
  ON public.organizations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organizations.id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Insert organizations as owner"
  ON public.organizations
  FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Update organizations as owner or admin"
  ON public.organizations
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organizations.id
        AND members.user_id = auth.uid()
        AND members.role IN ('owner', 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organizations.id
        AND members.user_id = auth.uid()
        AND members.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Select organization memberships"
  ON public.organization_members
  FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1
      FROM public.organization_members self_member
      WHERE self_member.organization_id = organization_members.organization_id
        AND self_member.user_id = auth.uid()
        AND self_member.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Insert organization memberships as owner or admin"
  ON public.organization_members
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members self_member
      WHERE self_member.organization_id = organization_members.organization_id
        AND self_member.user_id = auth.uid()
        AND self_member.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Update organization memberships as owner or admin"
  ON public.organization_members
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members self_member
      WHERE self_member.organization_id = organization_members.organization_id
        AND self_member.user_id = auth.uid()
        AND self_member.role IN ('owner', 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members self_member
      WHERE self_member.organization_id = organization_members.organization_id
        AND self_member.user_id = auth.uid()
        AND self_member.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Delete organization memberships as owner or admin"
  ON public.organization_members
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members self_member
      WHERE self_member.organization_id = organization_members.organization_id
        AND self_member.user_id = auth.uid()
        AND self_member.role IN ('owner', 'admin')
    )
  );

ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS organization_id UUID;
ALTER TABLE public.demo_requests ADD COLUMN IF NOT EXISTS organization_id UUID;
ALTER TABLE public.contact_messages ADD COLUMN IF NOT EXISTS organization_id UUID;
ALTER TABLE public.demo_leads ADD COLUMN IF NOT EXISTS organization_id UUID;
ALTER TABLE public.demo_appointments ADD COLUMN IF NOT EXISTS organization_id UUID;
ALTER TABLE public.demo_followups ADD COLUMN IF NOT EXISTS organization_id UUID;
ALTER TABLE public.automation_event_deliveries ADD COLUMN IF NOT EXISTS organization_id UUID;

ALTER TABLE public.waitlist
  ADD CONSTRAINT waitlist_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;
ALTER TABLE public.demo_requests
  ADD CONSTRAINT demo_requests_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;
ALTER TABLE public.contact_messages
  ADD CONSTRAINT contact_messages_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;
ALTER TABLE public.demo_leads
  ADD CONSTRAINT demo_leads_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;
ALTER TABLE public.demo_appointments
  ADD CONSTRAINT demo_appointments_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;
ALTER TABLE public.demo_followups
  ADD CONSTRAINT demo_followups_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;
ALTER TABLE public.automation_event_deliveries
  ADD CONSTRAINT automation_event_deliveries_organization_fkey
  FOREIGN KEY (organization_id)
  REFERENCES public.organizations(id)
  ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_waitlist_organization_id ON public.waitlist (organization_id);
CREATE INDEX IF NOT EXISTS idx_demo_requests_organization_id ON public.demo_requests (organization_id);
CREATE INDEX IF NOT EXISTS idx_contact_messages_organization_id ON public.contact_messages (organization_id);
CREATE INDEX IF NOT EXISTS idx_demo_leads_organization_id ON public.demo_leads (organization_id);
CREATE INDEX IF NOT EXISTS idx_demo_appointments_organization_id ON public.demo_appointments (organization_id);
CREATE INDEX IF NOT EXISTS idx_demo_followups_organization_id ON public.demo_followups (organization_id);
CREATE INDEX IF NOT EXISTS idx_automation_event_deliveries_organization_id
  ON public.automation_event_deliveries (organization_id);

CREATE TRIGGER update_organizations_updated_at
  BEFORE UPDATE ON public.organizations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

COMMENT ON TABLE public.organizations IS
  'Tenant root table for SaaS workspace ownership.';
COMMENT ON TABLE public.organization_members IS
  'Membership table linking auth users to organizations with role-based access.';
COMMENT ON COLUMN public.waitlist.organization_id IS
  'Tenant ownership key for future authenticated workflow routing.';
