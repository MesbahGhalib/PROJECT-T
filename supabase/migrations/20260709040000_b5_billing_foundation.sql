CREATE TABLE IF NOT EXISTS public.organization_billing_subscriptions (
  organization_id UUID PRIMARY KEY REFERENCES public.organizations(id) ON DELETE CASCADE,
  plan_slug TEXT NOT NULL DEFAULT 'free/demo',
  status TEXT NOT NULL DEFAULT 'trialing',
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  current_period_end TIMESTAMPTZ,
  trial_ends_at TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT organization_billing_subscriptions_plan_slug_check CHECK (
    plan_slug IN ('free/demo', 'starter', 'pro', 'agency/business')
  ),
  CONSTRAINT organization_billing_subscriptions_status_check CHECK (
    status IN ('trialing', 'active', 'past_due', 'canceled', 'incomplete')
  )
);

ALTER TABLE public.organization_billing_subscriptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Select billing subscription where user is member" ON public.organization_billing_subscriptions;
DROP POLICY IF EXISTS "Insert billing subscription where user is member" ON public.organization_billing_subscriptions;
DROP POLICY IF EXISTS "Update billing subscription where user is member" ON public.organization_billing_subscriptions;

CREATE POLICY "Select billing subscription where user is member"
  ON public.organization_billing_subscriptions
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_billing_subscriptions.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Insert billing subscription where user is member"
  ON public.organization_billing_subscriptions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_billing_subscriptions.organization_id
        AND members.user_id = auth.uid()
    )
  );

CREATE POLICY "Update billing subscription where user is member"
  ON public.organization_billing_subscriptions
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_billing_subscriptions.organization_id
        AND members.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.organization_members members
      WHERE members.organization_id = organization_billing_subscriptions.organization_id
        AND members.user_id = auth.uid()
    )
  );

REVOKE ALL ON TABLE public.organization_billing_subscriptions FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.organization_billing_subscriptions TO authenticated;
GRANT ALL ON TABLE public.organization_billing_subscriptions TO service_role;

CREATE INDEX IF NOT EXISTS idx_organization_billing_subscriptions_plan_slug
  ON public.organization_billing_subscriptions (plan_slug);
CREATE INDEX IF NOT EXISTS idx_organization_billing_subscriptions_status
  ON public.organization_billing_subscriptions (status);

CREATE TRIGGER update_organization_billing_subscriptions_updated_at
  BEFORE UPDATE ON public.organization_billing_subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE public.organization_billing_subscriptions IS
  'Per-organization billing subscription record used to model Stripe-backed plans.';
COMMENT ON COLUMN public.organization_billing_subscriptions.plan_slug IS
  'Current plan slug for the organization.';
COMMENT ON COLUMN public.organization_billing_subscriptions.stripe_customer_id IS
  'Stripe customer identifier once billing is connected.';
COMMENT ON COLUMN public.organization_billing_subscriptions.stripe_subscription_id IS
  'Stripe subscription identifier once billing is connected.';
