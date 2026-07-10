import "server-only";

import { env } from "@/lib/env";
import { createClient } from "@/lib/supabase";

export async function getCurrentOrganizationId() {
  const supabase = await createClient();
  const { data: userResult, error: userError } = await supabase.auth.getUser();

  if (userError || !userResult.user) {
    return null;
  }

  const { data, error } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", userResult.user.id)
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data.organization_id as string;
}

export async function getSubmissionOrganizationId() {
  return (
    (await getCurrentOrganizationId()) ||
    env.MARKETING_SITE_ORGANIZATION_ID ||
    null
  );
}
