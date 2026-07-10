-- Remove recursive membership RLS checks that prevent authenticated users from
-- reading their own organization membership.

CREATE OR REPLACE FUNCTION public.current_user_is_organization_admin(
  p_organization_id UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.organization_members
    WHERE organization_id = p_organization_id
      AND user_id = auth.uid()
      AND role IN ('owner', 'admin')
  );
$$;

REVOKE ALL ON FUNCTION public.current_user_is_organization_admin(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.current_user_is_organization_admin(UUID) TO authenticated;

DROP POLICY IF EXISTS "Select organization memberships" ON public.organization_members;
DROP POLICY IF EXISTS "Insert organization memberships as owner or admin" ON public.organization_members;
DROP POLICY IF EXISTS "Update organization memberships as owner or admin" ON public.organization_members;
DROP POLICY IF EXISTS "Delete organization memberships as owner or admin" ON public.organization_members;

CREATE POLICY "Select organization memberships"
  ON public.organization_members
  FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid()
    OR public.current_user_is_organization_admin(organization_id)
  );

CREATE POLICY "Insert organization memberships as owner or admin"
  ON public.organization_members
  FOR INSERT
  TO authenticated
  WITH CHECK (public.current_user_is_organization_admin(organization_id));

CREATE POLICY "Update organization memberships as owner or admin"
  ON public.organization_members
  FOR UPDATE
  TO authenticated
  USING (public.current_user_is_organization_admin(organization_id))
  WITH CHECK (public.current_user_is_organization_admin(organization_id));

CREATE POLICY "Delete organization memberships as owner or admin"
  ON public.organization_members
  FOR DELETE
  TO authenticated
  USING (public.current_user_is_organization_admin(organization_id));
