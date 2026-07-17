"use server";

import type { TenantIntegrationSettingsState } from "./state";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { resolveOrganizationBillingPlan } from "@/lib/billing";
import {
  normalizeMailboxEmailAddress,
  normalizeSenderEmailAddress,
} from "@/lib/email-addresses";
import {
  loadOrganizationEmailIntegration,
  sendTenantEmailNotification,
  upsertOrganizationEmailIntegration,
} from "@/lib/integrations/email";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const optionalEmailSettingSchema = z.preprocess(
  (value) => (typeof value === "string" ? value : ""),
  z.string().trim().max(255),
);

const tenantEmailSettingsSchema = z.object({
  fromEmail: optionalEmailSettingSchema,
  replyToEmail: optionalEmailSettingSchema,
  notificationEmail: optionalEmailSettingSchema,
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

  const fromEmail = parsed.data.fromEmail
    ? normalizeSenderEmailAddress(parsed.data.fromEmail)
    : null;
  const replyToEmail = parsed.data.replyToEmail
    ? normalizeMailboxEmailAddress(parsed.data.replyToEmail)
    : null;
  const notificationEmail = parsed.data.notificationEmail
    ? normalizeMailboxEmailAddress(parsed.data.notificationEmail)
    : null;

  if (parsed.data.fromEmail && !fromEmail) {
    return {
      success: false,
      message:
        "Enter a valid from email, such as WebMayestro <hello@webmayestro.tech>.",
    };
  }

  if (parsed.data.replyToEmail && !replyToEmail) {
    return {
      success: false,
      message: "Enter a valid reply-to email address.",
    };
  }

  if (parsed.data.notificationEmail && !notificationEmail) {
    return {
      success: false,
      message: "Enter a valid notification email address.",
    };
  }

  const enabled = formData.get("enabled") === "on";

  try {
    await upsertOrganizationEmailIntegration({
      organizationId,
      enabled,
      fromEmail,
      replyToEmail,
      notificationEmail,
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
