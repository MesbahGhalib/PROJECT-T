import "server-only";

import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export interface OrganizationAutomationSettings {
  organization_id: string;
  automation_enabled: boolean;
  webhook_base_url: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ResolvedAutomationDispatchSettings {
  organization_id?: string;
  automation_enabled: boolean;
  webhook_base_url: string;
  source: "tenant" | "environment" | "missing";
}

function normalizeWebhookBaseUrl(value: string | null | undefined) {
  const trimmed = value?.trim() ?? "";
  return trimmed ? trimmed.replace(/\/+$/, "") : "";
}

export async function loadOrganizationAutomationSettings(
  organizationId: string,
): Promise<OrganizationAutomationSettings | null> {
  if (!env.isSupabaseConfigured) {
    return null;
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("organization_automation_settings")
    .select("*")
    .eq("organization_id", organizationId)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data as OrganizationAutomationSettings;
}

export async function upsertOrganizationAutomationSettings(input: {
  organizationId: string;
  automationEnabled: boolean;
  webhookBaseUrl: string | null;
}) {
  if (!env.isSupabaseConfigured) {
    throw new Error("Supabase configuration is required to save settings.");
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("organization_automation_settings")
    .upsert(
      {
        organization_id: input.organizationId,
        automation_enabled: input.automationEnabled,
        webhook_base_url: normalizeWebhookBaseUrl(input.webhookBaseUrl) || null,
      },
      { onConflict: "organization_id" },
    )
    .select("*")
    .single();

  if (error) {
    throw new Error("Unable to save organization automation settings.");
  }

  return data as OrganizationAutomationSettings;
}

export async function resolveTenantAutomationDispatchSettings(
  organizationId?: string,
): Promise<ResolvedAutomationDispatchSettings> {
  const environmentBaseUrl = normalizeWebhookBaseUrl(env.N8N_WEBHOOK_BASE_URL);
  const environmentEnabled = Boolean(
    env.N8N_ENABLE_AUTOMATION.trim().match(/^(1|true|yes|on)$/i),
  );

  if (!organizationId) {
    return {
      automation_enabled: environmentEnabled,
      webhook_base_url: environmentBaseUrl,
      source: environmentBaseUrl ? "environment" : "missing",
    };
  }

  const tenantSettings =
    await loadOrganizationAutomationSettings(organizationId);
  if (!tenantSettings) {
    return {
      organization_id: organizationId,
      automation_enabled: environmentEnabled,
      webhook_base_url: environmentBaseUrl,
      source: environmentBaseUrl ? "environment" : "missing",
    };
  }

  return {
    organization_id: organizationId,
    automation_enabled: environmentEnabled && tenantSettings.automation_enabled,
    webhook_base_url:
      normalizeWebhookBaseUrl(tenantSettings.webhook_base_url) ||
      environmentBaseUrl,
    source: "tenant",
  };
}
