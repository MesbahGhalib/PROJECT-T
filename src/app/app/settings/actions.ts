"use server";

import type { TenantAutomationSettingsState } from "./state";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { upsertOrganizationAutomationSettings } from "@/lib/automation/settings";
import {
  canManageTenantAutomationSettings,
  resolveOrganizationBillingPlan,
} from "@/lib/billing";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const tenantAutomationSettingsSchema = z.object({
  webhookBaseUrl: z
    .string()
    .trim()
    .max(2048, "Webhook base URL is too long")
    .optional()
    .or(z.literal("")),
});

export async function updateTenantAutomationSettingsAction(
  _previousState: TenantAutomationSettingsState,
  formData: FormData,
): Promise<TenantAutomationSettingsState> {
  await requireAuthenticatedUser();

  const organizationId = await getCurrentOrganizationId();
  if (!organizationId) {
    return {
      success: false,
      message: "No organization is linked to this account yet.",
    };
  }

  const billingPlan = await resolveOrganizationBillingPlan(organizationId);
  if (!canManageTenantAutomationSettings(billingPlan.plan_slug)) {
    return {
      success: false,
      message: "Tenant automation settings are available on Starter and above.",
    };
  }

  const parsed = tenantAutomationSettingsSchema.safeParse({
    webhookBaseUrl: formData.get("webhookBaseUrl"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ??
        "Tenant settings could not be saved.",
    };
  }

  const automationEnabled = formData.get("automationEnabled") === "on";
  const webhookBaseUrl = parsed.data.webhookBaseUrl?.trim() || null;

  if (webhookBaseUrl) {
    try {
      new URL(webhookBaseUrl);
    } catch {
      return {
        success: false,
        message: "Webhook base URL must be a valid URL.",
      };
    }
  }

  try {
    await upsertOrganizationAutomationSettings({
      organizationId,
      automationEnabled,
      webhookBaseUrl,
    });
  } catch (error) {
    console.error("Automation settings save error:", error);
    return {
      success: false,
      message: "Tenant automation settings could not be saved.",
    };
  }

  revalidatePath("/app");
  revalidatePath("/app/settings");

  return {
    success: true,
    message: "Tenant automation settings saved.",
  };
}
