"use server";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { CRM_LEAD_STATUSES, type CrmLeadStatus } from "@/lib/crm-types";
import { createClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const updateCrmLeadStatusSchema = z.object({
  leadId: z.string().uuid(),
  status: z.enum(CRM_LEAD_STATUSES),
});

export async function updateCrmLeadStatusAction(input: {
  leadId: string;
  status: CrmLeadStatus;
}) {
  const parsed = updateCrmLeadStatusSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: "Choose a valid lead status." };
  }

  await requireAuthenticatedUser();
  const organizationId = await getCurrentOrganizationId();
  if (!organizationId) {
    return {
      success: false,
      message: "No workspace is linked to this account.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("update_crm_lead_status", {
    p_lead_id: parsed.data.leadId,
    p_status: parsed.data.status,
  });

  if (error) {
    console.error("CRM lead status update failed", {
      organization_id: organizationId,
      lead_id: parsed.data.leadId,
    });
    return { success: false, message: "Unable to update this lead right now." };
  }

  revalidatePath("/app");
  revalidatePath("/app/inbox");
  return { success: true, message: "Lead status updated." };
}
