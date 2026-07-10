-- SaaS completion foundation: durable user workspaces and tenant-isolated CRM inbox.

CREATE OR REPLACE FUNCTION public.provision_user_workspace(
  p_user_id UUID,
  p_email TEXT,
  p_metadata JSONB DEFAULT '{}'::jsonb
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_organization_id UUID;
  v_workspace_name TEXT;
BEGIN
  SELECT organization_id
  INTO v_organization_id
  FROM public.organization_members
  WHERE user_id = p_user_id
  ORDER BY created_at ASC
  LIMIT 1;

  INSERT INTO public.user_profiles (id, full_name)
  VALUES (
    p_user_id,
    NULLIF(LEFT(BTRIM(COALESCE(p_metadata ->> 'full_name', '')), 120), '')
  )
  ON CONFLICT (id) DO NOTHING;

  IF v_organization_id IS NOT NULL THEN
    RETURN v_organization_id;
  END IF;

  v_workspace_name := COALESCE(
    NULLIF(LEFT(BTRIM(COALESCE(p_metadata ->> 'organization_name', '')), 110), ''),
    NULLIF(LEFT(BTRIM(SPLIT_PART(COALESCE(p_email, ''), '@', 1)), 110), ''),
    'New'
  ) || ' workspace';

  INSERT INTO public.organizations (name, slug, created_by)
  VALUES (
    v_workspace_name,
    'workspace-' || REPLACE(p_user_id::TEXT, '-', ''),
    p_user_id
  )
  RETURNING id INTO v_organization_id;

  INSERT INTO public.organization_members (organization_id, user_id, role)
  VALUES (v_organization_id, p_user_id, 'owner');

  RETURN v_organization_id;
END;
$$;

REVOKE ALL ON FUNCTION public.provision_user_workspace(UUID, TEXT, JSONB) FROM PUBLIC;

CREATE OR REPLACE FUNCTION public.handle_new_user_workspace()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM public.provision_user_workspace(NEW.id, NEW.email, NEW.raw_user_meta_data);
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user_workspace() FROM PUBLIC;

DROP TRIGGER IF EXISTS on_auth_user_created_workspace ON auth.users;
CREATE TRIGGER on_auth_user_created_workspace
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_workspace();

DO $$
DECLARE
  v_user RECORD;
BEGIN
  FOR v_user IN SELECT id, email, raw_user_meta_data FROM auth.users LOOP
    PERFORM public.provision_user_workspace(
      v_user.id,
      v_user.email,
      v_user.raw_user_meta_data
    );
  END LOOP;
END;
$$;

CREATE TABLE IF NOT EXISTS public.crm_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  source_table TEXT NOT NULL CHECK (
    source_table IN ('waitlist', 'demo_requests', 'contact_messages', 'demo_leads')
  ),
  source_id UUID NOT NULL,
  customer_name TEXT NOT NULL CHECK (length(customer_name) <= 100),
  email TEXT CHECK (length(email) <= 255),
  company TEXT CHECK (length(company) <= 120),
  business_type TEXT CHECK (length(business_type) <= 100),
  subject TEXT CHECK (length(subject) <= 200),
  message TEXT CHECK (length(message) <= 2000),
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'contacted', 'qualified', 'booked', 'closed', 'lost')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_contacted_at TIMESTAMPTZ,
  UNIQUE (source_table, source_id)
);

CREATE TABLE IF NOT EXISTS public.crm_lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  crm_lead_id UUID NOT NULL REFERENCES public.crm_leads(id) ON DELETE CASCADE,
  actor_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('created', 'status_changed')),
  previous_status TEXT,
  next_status TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_crm_leads_organization_created_at
  ON public.crm_leads (organization_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_crm_leads_organization_status
  ON public.crm_leads (organization_id, status);
CREATE INDEX IF NOT EXISTS idx_crm_lead_activities_lead_created_at
  ON public.crm_lead_activities (crm_lead_id, created_at DESC);

ALTER TABLE public.crm_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_lead_activities ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.crm_leads FROM PUBLIC, anon;
REVOKE ALL ON TABLE public.crm_lead_activities FROM PUBLIC, anon;
GRANT ALL ON TABLE public.crm_leads TO service_role;
GRANT ALL ON TABLE public.crm_lead_activities TO service_role;
GRANT SELECT, UPDATE ON TABLE public.crm_leads TO authenticated;
GRANT SELECT ON TABLE public.crm_lead_activities TO authenticated;

CREATE POLICY "Select CRM leads where user is a member"
  ON public.crm_leads
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.organization_members members
      WHERE members.organization_id = crm_leads.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Update CRM leads where user is a member"
  ON public.crm_leads
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.organization_members members
      WHERE members.organization_id = crm_leads.organization_id
        AND members.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.organization_members members
      WHERE members.organization_id = crm_leads.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Select CRM lead activities where user is a member"
  ON public.crm_lead_activities
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.organization_members members
      WHERE members.organization_id = crm_lead_activities.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE TRIGGER update_crm_leads_updated_at
  BEFORE UPDATE ON public.crm_leads
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE FUNCTION public.create_crm_lead_from_submission()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NEW.organization_id IS NULL THEN
    RETURN NEW;
  END IF;

  IF TG_TABLE_NAME = 'waitlist' THEN
    INSERT INTO public.crm_leads (
      organization_id, source_table, source_id, customer_name, email,
      business_type, subject, message, created_at
    ) VALUES (
      NEW.organization_id, 'waitlist', NEW.id, NEW.name, NEW.email,
      NEW.business_type, 'Early access request', NEW.message, NEW.created_at
    ) ON CONFLICT (source_table, source_id) DO NOTHING;
  ELSIF TG_TABLE_NAME = 'demo_requests' THEN
    INSERT INTO public.crm_leads (
      organization_id, source_table, source_id, customer_name, email, company,
      business_type, subject, message, created_at
    ) VALUES (
      NEW.organization_id, 'demo_requests', NEW.id, NEW.name, NEW.email, NEW.company,
      NEW.business_type, 'Demo request', NEW.use_case, NEW.created_at
    ) ON CONFLICT (source_table, source_id) DO NOTHING;
  ELSIF TG_TABLE_NAME = 'contact_messages' THEN
    INSERT INTO public.crm_leads (
      organization_id, source_table, source_id, customer_name, email,
      subject, message, created_at
    ) VALUES (
      NEW.organization_id, 'contact_messages', NEW.id, NEW.name, NEW.email,
      NEW.subject, NEW.message, NEW.created_at
    ) ON CONFLICT (source_table, source_id) DO NOTHING;
  ELSIF TG_TABLE_NAME = 'demo_leads' THEN
    INSERT INTO public.crm_leads (
      organization_id, source_table, source_id, customer_name, email,
      business_type, subject, message, status, created_at
    ) VALUES (
      NEW.organization_id, 'demo_leads', NEW.id, NEW.customer_name, NEW.email,
      NEW.business_type, 'Demo inquiry', NEW.service_needed,
      CASE NEW.status
        WHEN 'contacted' THEN 'contacted'
        WHEN 'appointment_scheduled' THEN 'booked'
        WHEN 'completed' THEN 'closed'
        ELSE 'new'
      END,
      NEW.created_at
    ) ON CONFLICT (source_table, source_id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.create_crm_lead_from_submission() FROM PUBLIC;

DROP TRIGGER IF EXISTS create_crm_lead_from_waitlist ON public.waitlist;
CREATE TRIGGER create_crm_lead_from_waitlist
  AFTER INSERT ON public.waitlist
  FOR EACH ROW EXECUTE FUNCTION public.create_crm_lead_from_submission();

DROP TRIGGER IF EXISTS create_crm_lead_from_demo_request ON public.demo_requests;
CREATE TRIGGER create_crm_lead_from_demo_request
  AFTER INSERT ON public.demo_requests
  FOR EACH ROW EXECUTE FUNCTION public.create_crm_lead_from_submission();

DROP TRIGGER IF EXISTS create_crm_lead_from_contact_message ON public.contact_messages;
CREATE TRIGGER create_crm_lead_from_contact_message
  AFTER INSERT ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.create_crm_lead_from_submission();

DROP TRIGGER IF EXISTS create_crm_lead_from_demo_lead ON public.demo_leads;
CREATE TRIGGER create_crm_lead_from_demo_lead
  AFTER INSERT ON public.demo_leads
  FOR EACH ROW EXECUTE FUNCTION public.create_crm_lead_from_submission();

INSERT INTO public.crm_leads (
  organization_id, source_table, source_id, customer_name, email,
  business_type, subject, message, created_at
)
SELECT organization_id, 'waitlist', id, name, email, business_type,
  'Early access request', message, created_at
FROM public.waitlist
WHERE organization_id IS NOT NULL
ON CONFLICT (source_table, source_id) DO NOTHING;

INSERT INTO public.crm_leads (
  organization_id, source_table, source_id, customer_name, email, company,
  business_type, subject, message, created_at
)
SELECT organization_id, 'demo_requests', id, name, email, company, business_type,
  'Demo request', use_case, created_at
FROM public.demo_requests
WHERE organization_id IS NOT NULL
ON CONFLICT (source_table, source_id) DO NOTHING;

INSERT INTO public.crm_leads (
  organization_id, source_table, source_id, customer_name, email,
  subject, message, created_at
)
SELECT organization_id, 'contact_messages', id, name, email, subject, message, created_at
FROM public.contact_messages
WHERE organization_id IS NOT NULL
ON CONFLICT (source_table, source_id) DO NOTHING;

INSERT INTO public.crm_leads (
  organization_id, source_table, source_id, customer_name, email,
  business_type, subject, message, status, created_at
)
SELECT organization_id, 'demo_leads', id, customer_name, email, business_type,
  'Demo inquiry', service_needed,
  CASE status
    WHEN 'contacted' THEN 'contacted'
    WHEN 'appointment_scheduled' THEN 'booked'
    WHEN 'completed' THEN 'closed'
    ELSE 'new'
  END,
  created_at
FROM public.demo_leads
WHERE organization_id IS NOT NULL
ON CONFLICT (source_table, source_id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.update_crm_lead_status(
  p_lead_id UUID,
  p_status TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_organization_id UUID;
  v_previous_status TEXT;
BEGIN
  IF p_status NOT IN ('new', 'contacted', 'qualified', 'booked', 'closed', 'lost') THEN
    RAISE EXCEPTION 'Invalid CRM lead status';
  END IF;

  SELECT organization_id, status
  INTO v_organization_id, v_previous_status
  FROM public.crm_leads
  WHERE id = p_lead_id;

  IF v_organization_id IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.organization_members
    WHERE organization_id = v_organization_id AND user_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'CRM lead was not found for this workspace';
  END IF;

  IF v_previous_status IS DISTINCT FROM p_status THEN
    UPDATE public.crm_leads
    SET status = p_status,
        last_contacted_at = CASE
          WHEN p_status IN ('contacted', 'qualified', 'booked', 'closed') THEN NOW()
          ELSE last_contacted_at
        END
    WHERE id = p_lead_id;

    INSERT INTO public.crm_lead_activities (
      organization_id, crm_lead_id, actor_user_id, activity_type,
      previous_status, next_status
    ) VALUES (
      v_organization_id, p_lead_id, auth.uid(), 'status_changed',
      v_previous_status, p_status
    );
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.update_crm_lead_status(UUID, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_crm_lead_status(UUID, TEXT) TO authenticated;

COMMENT ON TABLE public.crm_leads IS
  'Tenant-isolated operational inbox derived from marketing submissions and owned demo leads.';
COMMENT ON TABLE public.crm_lead_activities IS
  'Auditable CRM status transitions initiated by authenticated workspace members.';
