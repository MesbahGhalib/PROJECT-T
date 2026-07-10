import { companyConfig } from "@/config/company";

const supabaseEnvKeys = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
] as const;

export function getMissingSupabaseSetupItems() {
  return supabaseEnvKeys.filter((key) => !process.env[key]);
}

export function isSupabaseConfigured() {
  return getMissingSupabaseSetupItems().length === 0;
}

export function isDurableDemoPersistenceAvailable() {
  return isSupabaseConfigured() || process.env.NODE_ENV !== "production";
}

export function isTurnstileConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
    process.env.TURNSTILE_SECRET_KEY,
  );
}

export function isFormServiceAvailable() {
  return (
    isSupabaseConfigured() &&
    (isTurnstileConfigured() || process.env.NODE_ENV !== "production")
  );
}

export function isAutomationDispatchConfigured() {
  return Boolean(
    process.env.N8N_WEBHOOK_BASE_URL && process.env.N8N_WEBHOOK_SECRET,
  );
}

export function isEmailIntegrationConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);
}

export function getMarketingSiteOrganizationId() {
  const organizationId =
    process.env.MARKETING_SITE_ORGANIZATION_ID?.trim() ?? "";
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    organizationId,
  )
    ? organizationId
    : null;
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim() || companyConfig.websiteUrl;
}

export const env = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  NEXT_PUBLIC_SUPABASE_ANON_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY:
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",
  TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY || "",
  FORM_ABUSE_SECRET: process.env.FORM_ABUSE_SECRET || "",
  N8N_WEBHOOK_BASE_URL: process.env.N8N_WEBHOOK_BASE_URL || "",
  N8N_WEBHOOK_SECRET: process.env.N8N_WEBHOOK_SECRET || "",
  N8N_ENABLE_AUTOMATION: process.env.N8N_ENABLE_AUTOMATION || "",
  RESEND_API_KEY: process.env.RESEND_API_KEY || "",
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || "",
  RESEND_NOTIFICATION_EMAIL: process.env.RESEND_NOTIFICATION_EMAIL || "",
  RESEND_ENABLE_EMAIL: process.env.RESEND_ENABLE_EMAIL || "",
  MARKETING_SITE_ORGANIZATION_ID: getMarketingSiteOrganizationId() || "",
  DEMO_AI_PROVIDER: process.env.DEMO_AI_PROVIDER || "demo",
  EXTERNAL_AI_API_URL: process.env.EXTERNAL_AI_API_URL || "",
  EXTERNAL_AI_API_KEY: process.env.EXTERNAL_AI_API_KEY || "",
  isSupabaseConfigured: isSupabaseConfigured(),
  isDurableDemoPersistenceAvailable: isDurableDemoPersistenceAvailable(),
  isTurnstileConfigured: isTurnstileConfigured(),
  isFormServiceAvailable: isFormServiceAvailable(),
  isAutomationDispatchConfigured: isAutomationDispatchConfigured(),
  isEmailIntegrationConfigured: isEmailIntegrationConfigured(),
};
