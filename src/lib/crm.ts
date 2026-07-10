import "server-only";

import type { CrmLead } from "@/lib/crm-types";
import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export type { CrmLead, CrmLeadStatus } from "@/lib/crm-types";

export interface CrmInboxData {
  leads: CrmLead[];
  error?: string;
}

export async function loadCrmInbox(
  organizationId?: string,
): Promise<CrmInboxData> {
  if (!env.isSupabaseConfigured) {
    return { leads: [], error: "CRM data requires Supabase configuration." };
  }

  if (!organizationId) {
    return {
      leads: [],
      error: "No organization is linked to this account yet.",
    };
  }

  const { data, error } = await createServiceClient()
    .from("crm_leads")
    .select("*")
    .eq("organization_id", organizationId)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("CRM inbox load error", { organization_id: organizationId });
    return {
      leads: [],
      error: "CRM inbox could not be loaded. Please try again.",
    };
  }

  return { leads: (data ?? []) as CrmLead[] };
}

export function countOpenCrmLeads(leads: CrmLead[]) {
  return leads.filter((lead) => !["closed", "lost"].includes(lead.status))
    .length;
}
