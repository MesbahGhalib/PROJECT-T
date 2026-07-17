"use server";

import type { TenantAutomationSettingsState } from "./state";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { dispatchAutomationEvent } from "@/lib/automation/dispatcher";
import type { AutomationEvent } from "@/lib/automation/events";
import { upsertOrganizationAutomationSettings } from "@/lib/automation/settings";
import {
  canManageTenantAutomationSettings,
  resolveOrganizationBillingPlan,
} from "@/lib/billing";
import { env } from "@/lib/env";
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

export async function sendTenantAutomationTestAction(
  _previousState: TenantAutomationSettingsState,
): Promise<TenantAutomationSettingsState> {
  await requireAuthenticatedUser();

  const organizationId = await getCurrentOrganizationId();
  if (!organizationId) {
    return {
      success: false,
      message: "No organization is linked to this account.",
    };
  }

  // Prepare a minimal test event
  const testEvent: AutomationEvent = {
    schema_version: "1",
    event_id: "11111111-1111-4111-8111-111111111111",
    event_type: "waitlist.created",
    occurred_at: new Date().toISOString(),
    idempotency_key:
      "test000000000000000000000000000000000000000000000000000000000000",
    source_table: "waitlist",
    source_id: organizationId,
    context: { organization_id: organizationId },
    payload: { test: true },
  };

  try {
    const result = await dispatchAutomationEvent(testEvent, {
      baseUrl: undefined,
      secret: env.N8N_WEBHOOK_SECRET,
      enabled: undefined,
    });

    if (result.status === "sent") {
      return {
        success: true,
        message: "Test event sent to configured webhook.",
      };
    }

    return {
      success: false,
      message: `Dispatch result: ${result.status} (${result.error ?? "no error"})`,
    };
  } catch (err) {
    console.error("Test dispatch error:", err);
    return {
      success: false,
      message: "Test dispatch failed; check server logs.",
    };
  }
}
