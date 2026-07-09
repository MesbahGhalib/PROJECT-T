"use server";

import type { TenantIntegrationSettingsState } from "./state";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { resolveOrganizationBillingPlan } from "@/lib/billing";
import {
  loadOrganizationEmailIntegration,
  sendTenantEmailNotification,
  upsertOrganizationEmailIntegration,
} from "@/lib/integrations/email";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const tenantEmailSettingsSchema = z.object({
  fromEmail: z.string().trim().max(255).optional().or(z.literal("")),
  replyToEmail: z.string().trim().email().max(255).optional().or(z.literal("")),
  notificationEmail: z
    .string()
    .trim()
    .email()
    .max(255)
    .optional()
    .or(z.literal("")),
});

export async function updateTenantEmailIntegrationAction(
  _previousState: TenantIntegrationSettingsState,
  formData: FormData,
): Promise<TenantIntegrationSettingsState> {
  await requireAuthenticatedUser();

  const organizationId = await getCurrentOrganizationId();
  if (!organizationId) {
    return {
      success: false,
      message: "No organization is linked to this account yet.",
    };
  }

  const billingPlan = await resolveOrganizationBillingPlan(organizationId);
  if (billingPlan.plan_slug === "free/demo") {
    return {
      success: false,
      message: "Email integrations require Starter or above.",
    };
  }

  const parsed = tenantEmailSettingsSchema.safeParse({
    fromEmail: formData.get("fromEmail"),
    replyToEmail: formData.get("replyToEmail"),
    notificationEmail: formData.get("notificationEmail"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ??
        "Email integration settings could not be saved.",
    };
  }

  const enabled = formData.get("enabled") === "on";

  try {
    await upsertOrganizationEmailIntegration({
      organizationId,
      enabled,
      fromEmail: parsed.data.fromEmail || null,
      replyToEmail: parsed.data.replyToEmail || null,
      notificationEmail: parsed.data.notificationEmail || null,
    });
  } catch (error) {
    console.error("Email integration save error:", error);
    return {
      success: false,
      message: "Email integration settings could not be saved.",
    };
  }

  revalidatePath("/app/integrations");
  revalidatePath("/app/billing");

  return {
    success: true,
    message: "Email integration settings saved.",
  };
}

export async function sendTenantIntegrationTestEmailAction(
  _previousState: TenantIntegrationSettingsState,
  _formData: FormData,
): Promise<TenantIntegrationSettingsState> {
  const user = await requireAuthenticatedUser();

  const organizationId = await getCurrentOrganizationId();
  if (!organizationId) {
    return {
      success: false,
      message: "No organization is linked to this account yet.",
    };
  }

  const billingPlan = await resolveOrganizationBillingPlan(organizationId);
  if (billingPlan.plan_slug === "free/demo") {
    return {
      success: false,
      message: "Email integrations require Starter or above.",
    };
  }

  const integration = await loadOrganizationEmailIntegration(organizationId);
  if (!integration?.enabled) {
    return {
      success: false,
      message: "Enable the email integration before sending a test email.",
    };
  }

  const recipientEmail =
    integration.notification_email?.trim() || user.email?.trim() || "";
  if (!recipientEmail) {
    return {
      success: false,
      message:
        "Set a notification email before sending a test integration email.",
    };
  }

  const result = await sendTenantEmailNotification({
    organizationId,
    recipientEmail,
    subject: "WebMayestro integration test email",
    text: "This is a tenant-scoped integration test email from WebMayestro.",
  });

  if (result.status === "sent") {
    return {
      success: true,
      message: `Test email sent to ${recipientEmail}.`,
    };
  }

  if (result.status === "skipped") {
    return {
      success: false,
      message:
        "Email integration is configured but disabled or incomplete in this environment.",
    };
  }

  return {
    success: false,
    message: "Test email failed. Check integration settings and try again.",
  };
}
