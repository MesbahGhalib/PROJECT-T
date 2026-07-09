import "server-only";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export const EMAIL_PROVIDER_SLUGS = ["resend"] as const;
export type EmailProviderSlug = (typeof EMAIL_PROVIDER_SLUGS)[number];

export const EMAIL_DELIVERY_STATUSES = [
  "pending",
  "sent",
  "failed",
  "skipped",
] as const;

export type EmailDeliveryStatus = (typeof EMAIL_DELIVERY_STATUSES)[number];

export interface OrganizationEmailIntegration {
  organization_id: string;
  provider_slug: EmailProviderSlug;
  enabled: boolean;
  from_email: string | null;
  reply_to_email: string | null;
  notification_email: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface EmailDeliveryAttempt {
  organization_id?: string | null;
  provider_slug: EmailProviderSlug;
  recipient_email: string;
  subject: string;
  status: EmailDeliveryStatus;
  attempts: number;
  provider_message_id?: string | null;
  last_error?: string | null;
  sent_at?: string | null;
}

export interface ResolvedEmailIntegrationSettings {
  organization_id?: string;
  provider_slug: EmailProviderSlug;
  enabled: boolean;
  from_email: string;
  reply_to_email: string | null;
  notification_email: string | null;
  source: "integration" | "environment" | "missing";
}

function normalizeEmailAddress(value: string | null | undefined) {
  const trimmed = value?.trim() ?? "";
  return trimmed || null;
}

function normalizeProviderSlug(
  value: string | null | undefined,
): EmailProviderSlug {
  return value?.trim().toLowerCase() === "resend" ? "resend" : "resend";
}

export async function loadOrganizationEmailIntegration(
  organizationId: string,
): Promise<OrganizationEmailIntegration | null> {
  if (!env.isSupabaseConfigured) {
    return null;
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("organization_email_integrations")
    .select("*")
    .eq("organization_id", organizationId)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return {
    ...data,
    provider_slug: normalizeProviderSlug(data.provider_slug),
  } as OrganizationEmailIntegration;
}

export async function upsertOrganizationEmailIntegration(input: {
  organizationId: string;
  enabled: boolean;
  fromEmail: string | null;
  replyToEmail: string | null;
  notificationEmail: string | null;
}) {
  if (!env.isSupabaseConfigured) {
    throw new Error(
      "Supabase configuration is required to save email settings.",
    );
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("organization_email_integrations")
    .upsert(
      {
        organization_id: input.organizationId,
        provider_slug: "resend",
        enabled: input.enabled,
        from_email: normalizeEmailAddress(input.fromEmail),
        reply_to_email: normalizeEmailAddress(input.replyToEmail),
        notification_email: normalizeEmailAddress(input.notificationEmail),
      },
      { onConflict: "organization_id" },
    )
    .select("*")
    .single();

  if (error) {
    throw new Error("Unable to save organization email integration settings.");
  }

  return data as OrganizationEmailIntegration;
}

export async function resolveTenantEmailIntegrationSettings(
  organizationId?: string,
): Promise<ResolvedEmailIntegrationSettings> {
  const envFromEmail = normalizeEmailAddress(env.RESEND_FROM_EMAIL);
  const envNotificationEmail = normalizeEmailAddress(
    env.RESEND_NOTIFICATION_EMAIL,
  );
  const environmentEnabled = Boolean(
    env.RESEND_API_KEY && envFromEmail && env.RESEND_ENABLE_EMAIL === "true",
  );

  if (!organizationId) {
    return {
      provider_slug: "resend",
      enabled: environmentEnabled,
      from_email: envFromEmail ?? "",
      reply_to_email: null,
      notification_email: envNotificationEmail,
      source: envFromEmail ? "environment" : "missing",
    };
  }

  const integration = await loadOrganizationEmailIntegration(organizationId);
  if (!integration) {
    return {
      organization_id: organizationId,
      provider_slug: "resend",
      enabled: environmentEnabled,
      from_email: envFromEmail ?? "",
      reply_to_email: null,
      notification_email: envNotificationEmail,
      source: envFromEmail ? "environment" : "missing",
    };
  }

  return {
    organization_id: organizationId,
    provider_slug: normalizeProviderSlug(integration.provider_slug),
    enabled: environmentEnabled && integration.enabled,
    from_email: integration.from_email?.trim() || envFromEmail || "",
    reply_to_email: integration.reply_to_email?.trim() || null,
    notification_email:
      integration.notification_email?.trim() || envNotificationEmail,
    source: "integration",
  };
}

async function logEmailDeliveryAttempt(input: EmailDeliveryAttempt) {
  if (!env.isSupabaseConfigured) {
    return { persisted: false } as const;
  }

  const supabase = createServiceClient();
  const { error } = await supabase.from("email_delivery_attempts").insert({
    organization_id: input.organization_id ?? null,
    provider_slug: input.provider_slug,
    recipient_email: input.recipient_email,
    subject: input.subject,
    status: input.status,
    attempts: input.attempts,
    provider_message_id: input.provider_message_id ?? null,
    last_error: input.last_error ?? null,
    sent_at: input.sent_at ?? null,
  });

  if (error) {
    console.error("Email delivery audit persistence failed", {
      organization_id: input.organization_id,
      provider_slug: input.provider_slug,
      status: input.status,
    });
    return { persisted: false } as const;
  }

  return { persisted: true } as const;
}

export async function sendTenantEmailNotification(input: {
  organizationId?: string;
  recipientEmail: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string | null;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}) {
  const settings = (await resolveTenantEmailIntegrationSettings(
    input.organizationId,
  )) ?? {
    provider_slug: "resend" as const,
    enabled: false,
    from_email: "",
    reply_to_email: null,
    notification_email: null,
    source: "missing" as const,
  };
  const fetchImpl = input.fetchImpl ?? fetch;
  const timeoutMs = input.timeoutMs ?? 5_000;
  const fromEmail = settings.from_email.trim();
  const destination = input.recipientEmail.trim();

  if (!settings.enabled) {
    await logEmailDeliveryAttempt({
      organization_id: settings.organization_id,
      provider_slug: settings.provider_slug,
      recipient_email: destination,
      subject: input.subject,
      status: "skipped",
      attempts: 0,
      last_error: "email_disabled",
    });
    return { status: "skipped" as const, attempts: 0, destination };
  }

  if (!env.RESEND_API_KEY || !fromEmail) {
    await logEmailDeliveryAttempt({
      organization_id: settings.organization_id,
      provider_slug: settings.provider_slug,
      recipient_email: destination,
      subject: input.subject,
      status: "skipped",
      attempts: 0,
      last_error: "email_configuration_missing",
    });
    return { status: "skipped" as const, attempts: 0, destination };
  }

  const startedAt = Date.now();
  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: destination,
        subject: input.subject,
        text: input.text,
        html: input.html,
        reply_to: input.replyTo ?? settings.reply_to_email ?? undefined,
      }),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });

    if (!response.ok) {
      const errorMessage = `resend_http_${response.status}`;
      await logEmailDeliveryAttempt({
        organization_id: settings.organization_id,
        provider_slug: settings.provider_slug,
        recipient_email: destination,
        subject: input.subject,
        status: "failed",
        attempts: 1,
        last_error: errorMessage,
      });
      console.warn("Email send failed", {
        organization_id: settings.organization_id,
        provider_slug: settings.provider_slug,
        status: "failed",
        attempt_count: 1,
        latency_ms: Date.now() - startedAt,
        error_class: errorMessage,
      });
      return {
        status: "failed" as const,
        attempts: 1,
        destination,
        error: errorMessage,
      };
    }

    const sentAt = new Date().toISOString();
    const result = (await response.json().catch(() => null)) as {
      id?: string;
    } | null;
    await logEmailDeliveryAttempt({
      organization_id: settings.organization_id,
      provider_slug: settings.provider_slug,
      recipient_email: destination,
      subject: input.subject,
      status: "sent",
      attempts: 1,
      provider_message_id: result?.id ?? null,
      sent_at: sentAt,
    });
    console.info("Email send sent", {
      organization_id: settings.organization_id,
      provider_slug: settings.provider_slug,
      status: "sent",
      attempt_count: 1,
      latency_ms: Date.now() - startedAt,
    });
    return { status: "sent" as const, attempts: 1, destination };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "unknown_email_error";
    await logEmailDeliveryAttempt({
      organization_id: settings.organization_id,
      provider_slug: settings.provider_slug,
      recipient_email: destination,
      subject: input.subject,
      status: "failed",
      attempts: 1,
      last_error: errorMessage,
    });
    console.warn("Email send failed", {
      organization_id: settings.organization_id,
      provider_slug: settings.provider_slug,
      status: "failed",
      attempt_count: 1,
      latency_ms: Date.now() - startedAt,
      error_class: errorMessage,
    });
    return {
      status: "failed" as const,
      attempts: 1,
      destination,
      error: errorMessage,
    };
  }
}

export async function getTenantEmailIntegrationOrganizationId() {
  return getCurrentOrganizationId();
}
