import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const initialMigration = readFileSync(
  resolve("supabase/migrations/20260619000001_initial_schema.sql"),
  "utf8",
);
const hardeningMigration = readFileSync(
  resolve("supabase/migrations/20260620042900_phase4_security_hardening.sql"),
  "utf8",
);
const automationMigration = readFileSync(
  resolve("supabase/migrations/20260709000000_automation_event_deliveries.sql"),
  "utf8",
);
const authFoundationMigration = readFileSync(
  resolve(
    "supabase/migrations/20260709010000_user_profiles_auth_foundation.sql",
  ),
  "utf8",
);
const tenancyFoundationMigration = readFileSync(
  resolve("supabase/migrations/20260709020000_b2_multitenancy_foundation.sql"),
  "utf8",
);
const tenantAutomationSettingsMigration = readFileSync(
  resolve(
    "supabase/migrations/20260709030000_b4_tenant_automation_settings.sql",
  ),
  "utf8",
);
const billingFoundationMigration = readFileSync(
  resolve("supabase/migrations/20260709040000_b5_billing_foundation.sql"),
  "utf8",
);
const productionIntegrationsMigration = readFileSync(
  resolve("supabase/migrations/20260709050000_b6_production_integrations.sql"),
  "utf8",
);
const saasWorkspaceCrmMigration = readFileSync(
  resolve(
    "supabase/migrations/20260710090000_saas_workspace_crm_foundation.sql",
  ),
  "utf8",
);
const organizationMembershipRlsMigration = readFileSync(
  resolve(
    "supabase/migrations/20260710100000_fix_organization_members_rls.sql",
  ),
  "utf8",
);
const lumiFoundationMigration = readFileSync(
  resolve(
    "supabase/migrations/20260710110000_lumi_grounded_chat_foundation.sql",
  ),
  "utf8",
);
const lumiNvidiaProfileMigration = readFileSync(
  resolve(
    "supabase/migrations/20260710120000_seed_lumi_nvidia_development_profile.sql",
  ),
  "utf8",
);
const lumiNemotronProfileMigration = readFileSync(
  resolve(
    "supabase/migrations/20260710130000_seed_lumi_nemotron_3_profile.sql",
  ),
  "utf8",
);

const requiredTables = [
  "waitlist",
  "demo_requests",
  "contact_messages",
  "demo_sessions",
  "demo_leads",
  "demo_appointments",
  "demo_followups",
  "product_updates",
] as const;

describe("Supabase migrations", () => {
  it.each(requiredTables)("creates and enables RLS for %s", (table) => {
    expect(initialMigration).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    expect(initialMigration).toContain(
      `ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY`,
    );
  });

  it("removes direct anonymous writes to sensitive form tables", () => {
    expect(hardeningMigration).toContain(
      'DROP POLICY IF EXISTS "Allow insert to waitlist"',
    );
    expect(hardeningMigration).toContain(
      "REVOKE ALL ON TABLE public.waitlist FROM anon, authenticated",
    );
    expect(hardeningMigration).toContain(
      "REVOKE ALL ON TABLE public.contact_messages FROM anon, authenticated",
    );
  });

  it("prevents public reads of sensitive and session-scoped tables", () => {
    for (const table of [
      "waitlist",
      "demo_requests",
      "contact_messages",
      "demo_sessions",
      "demo_leads",
      "demo_appointments",
      "demo_followups",
    ]) {
      expect(hardeningMigration).toContain(
        `REVOKE ALL ON TABLE public.${table} FROM anon, authenticated`,
      );
    }
  });

  it("restricts abuse-control functions to the service role", () => {
    expect(hardeningMigration).toContain(
      "REVOKE ALL ON FUNCTION public.consume_form_rate_limit",
    );
    expect(hardeningMigration).toContain(
      "GRANT EXECUTE ON FUNCTION public.consume_form_rate_limit",
    );
    expect(hardeningMigration).toContain("TO service_role");
  });

  it("enforces same-session lead references", () => {
    expect(hardeningMigration).toContain(
      "FOREIGN KEY (lead_id, demo_session_id)",
    );
    expect(hardeningMigration).toContain(
      "REFERENCES public.demo_leads (id, demo_session_id)",
    );
  });

  it("cleans expired sessions and restricts cleanup execution", () => {
    expect(hardeningMigration).toContain(
      "DELETE FROM public.demo_sessions WHERE expires_at < NOW()",
    );
    expect(hardeningMigration).toContain(
      "DELETE FROM public.form_rate_limits WHERE expires_at < NOW()",
    );
    expect(hardeningMigration).toContain(
      "GRANT EXECUTE ON FUNCTION public.cleanup_expired_demo_data() TO service_role",
    );
  });

  it("creates automation delivery audit log table with strict role access", () => {
    expect(automationMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.automation_event_deliveries",
    );
    expect(automationMigration).toContain(
      "ALTER TABLE public.automation_event_deliveries ENABLE ROW LEVEL SECURITY",
    );
    expect(automationMigration).toContain(
      "REVOKE ALL ON TABLE public.automation_event_deliveries FROM PUBLIC, anon, authenticated",
    );
    expect(automationMigration).toContain(
      "GRANT ALL ON TABLE public.automation_event_deliveries TO service_role",
    );
  });

  it("adds indexes for event type, status, source, and recency", () => {
    expect(automationMigration).toContain(
      "idx_automation_event_deliveries_event_type",
    );
    expect(automationMigration).toContain(
      "idx_automation_event_deliveries_status",
    );
    expect(automationMigration).toContain(
      "idx_automation_event_deliveries_source",
    );
    expect(automationMigration).toContain(
      "idx_automation_event_deliveries_created_at_desc",
    );
  });

  it("creates role-ready user profiles with strict RLS", () => {
    expect(authFoundationMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.user_profiles",
    );
    expect(authFoundationMigration).toContain(
      "ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY",
    );
    expect(authFoundationMigration).toContain(
      "REVOKE ALL ON TABLE public.user_profiles FROM PUBLIC, anon",
    );
    expect(authFoundationMigration).toContain(
      "GRANT SELECT, INSERT, UPDATE ON TABLE public.user_profiles TO authenticated",
    );
  });

  it("enforces authenticated users can only access their own profile", () => {
    expect(authFoundationMigration).toContain(
      'CREATE POLICY "Select own profile"',
    );
    expect(authFoundationMigration).toContain(
      'CREATE POLICY "Insert own profile"',
    );
    expect(authFoundationMigration).toContain(
      'CREATE POLICY "Update own profile"',
    );
    expect(authFoundationMigration).toContain("auth.uid() = id");
  });

  it("creates organizations and organization membership tables", () => {
    expect(tenancyFoundationMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.organizations",
    );
    expect(tenancyFoundationMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.organization_members",
    );
    expect(tenancyFoundationMigration).toContain(
      "UNIQUE (organization_id, user_id)",
    );
  });

  it("enables strict RLS and role-scoped policies for tenant tables", () => {
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY",
    );
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY",
    );
    expect(tenancyFoundationMigration).toContain(
      'CREATE POLICY "Select organizations where user is member"',
    );
    expect(tenancyFoundationMigration).toContain(
      'CREATE POLICY "Insert organizations as owner"',
    );
  });

  it("adds organization ownership columns to tenant-owned domain tables", () => {
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.waitlist ADD COLUMN IF NOT EXISTS organization_id UUID",
    );
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.demo_requests ADD COLUMN IF NOT EXISTS organization_id UUID",
    );
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.contact_messages ADD COLUMN IF NOT EXISTS organization_id UUID",
    );
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.demo_leads ADD COLUMN IF NOT EXISTS organization_id UUID",
    );
    expect(tenancyFoundationMigration).toContain(
      "ALTER TABLE public.automation_event_deliveries ADD COLUMN IF NOT EXISTS organization_id UUID",
    );
  });

  it("creates organization automation settings with tenant-scoped access", () => {
    expect(tenantAutomationSettingsMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.organization_automation_settings",
    );
    expect(tenantAutomationSettingsMigration).toContain(
      "ALTER TABLE public.organization_automation_settings ENABLE ROW LEVEL SECURITY",
    );
    expect(tenantAutomationSettingsMigration).toContain(
      'CREATE POLICY "Select organization automation settings where user is member"',
    );
    expect(tenantAutomationSettingsMigration).toContain(
      'CREATE POLICY "Insert organization automation settings where user is member"',
    );
    expect(tenantAutomationSettingsMigration).toContain(
      'CREATE POLICY "Update organization automation settings where user is member"',
    );
    expect(tenantAutomationSettingsMigration).toContain(
      "organization_id UUID PRIMARY KEY REFERENCES public.organizations(id) ON DELETE CASCADE",
    );
    expect(tenantAutomationSettingsMigration).toContain(
      "webhook_base_url TEXT",
    );
  });

  it("creates organization billing subscriptions with tenant-scoped access", () => {
    expect(billingFoundationMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.organization_billing_subscriptions",
    );
    expect(billingFoundationMigration).toContain(
      "ALTER TABLE public.organization_billing_subscriptions ENABLE ROW LEVEL SECURITY",
    );
    expect(billingFoundationMigration).toContain(
      'CREATE POLICY "Select billing subscription where user is member"',
    );
    expect(billingFoundationMigration).toContain(
      'CREATE POLICY "Insert billing subscription where user is member"',
    );
    expect(billingFoundationMigration).toContain(
      'CREATE POLICY "Update billing subscription where user is member"',
    );
    expect(billingFoundationMigration).toContain(
      "plan_slug TEXT NOT NULL DEFAULT 'free/demo'",
    );
    expect(billingFoundationMigration).toContain("stripe_subscription_id TEXT");
  });

  it("creates tenant-scoped email integration settings and audit tables", () => {
    expect(productionIntegrationsMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.organization_email_integrations",
    );
    expect(productionIntegrationsMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.email_delivery_attempts",
    );
    expect(productionIntegrationsMigration).toContain(
      "ALTER TABLE public.organization_email_integrations ENABLE ROW LEVEL SECURITY",
    );
    expect(productionIntegrationsMigration).toContain(
      "ALTER TABLE public.email_delivery_attempts ENABLE ROW LEVEL SECURITY",
    );
    expect(productionIntegrationsMigration).toContain(
      'CREATE POLICY "Select organization email integrations where user is member"',
    );
    expect(productionIntegrationsMigration).toContain(
      'CREATE POLICY "Select email delivery attempts where user is member"',
    );
    expect(productionIntegrationsMigration).toContain(
      "provider_slug TEXT NOT NULL DEFAULT 'resend'",
    );
  });

  it("provisions one owner workspace for every new auth user", () => {
    expect(saasWorkspaceCrmMigration).toContain(
      "CREATE OR REPLACE FUNCTION public.provision_user_workspace",
    );
    expect(saasWorkspaceCrmMigration).toContain(
      "CREATE TRIGGER on_auth_user_created_workspace",
    );
    expect(saasWorkspaceCrmMigration).toContain("AFTER INSERT ON auth.users");
    expect(saasWorkspaceCrmMigration).toContain(
      "REVOKE ALL ON FUNCTION public.provision_user_workspace",
    );
  });

  it("creates a tenant-isolated CRM inbox with authenticated status updates", () => {
    expect(saasWorkspaceCrmMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.crm_leads",
    );
    expect(saasWorkspaceCrmMigration).toContain(
      "CREATE TABLE IF NOT EXISTS public.crm_lead_activities",
    );
    expect(saasWorkspaceCrmMigration).toContain(
      "ALTER TABLE public.crm_leads ENABLE ROW LEVEL SECURITY",
    );
    expect(saasWorkspaceCrmMigration).toContain(
      'CREATE POLICY "Select CRM leads where user is a member"',
    );
    expect(saasWorkspaceCrmMigration).toContain(
      "CREATE OR REPLACE FUNCTION public.update_crm_lead_status",
    );
  });

  it("removes recursive organization membership policies", () => {
    expect(organizationMembershipRlsMigration).toContain(
      "CREATE OR REPLACE FUNCTION public.current_user_is_organization_admin",
    );
    expect(organizationMembershipRlsMigration).toContain("SECURITY DEFINER");
    expect(organizationMembershipRlsMigration).toContain(
      'DROP POLICY IF EXISTS "Select organization memberships"',
    );
    expect(organizationMembershipRlsMigration).toContain(
      "public.current_user_is_organization_admin(organization_id)",
    );
  });

  it("creates service-role-only Lumi records without raw message storage", () => {
    for (const table of [
      "lumi_model_profiles",
      "lumi_knowledge_documents",
      "lumi_chat_sessions",
      "lumi_chat_events",
      "lumi_feedback",
    ]) {
      expect(lumiFoundationMigration).toContain(
        `CREATE TABLE IF NOT EXISTS public.${table}`,
      );
      expect(lumiFoundationMigration).toContain(
        `ALTER TABLE public.${table} ENABLE ROW LEVEL SECURITY`,
      );
      expect(lumiFoundationMigration).toContain(
        `GRANT ALL ON TABLE public.${table} TO service_role`,
      );
    }

    expect(lumiFoundationMigration).not.toContain(
      "CREATE TABLE IF NOT EXISTS public.lumi_chat_messages",
    );
    expect(lumiFoundationMigration).toContain(
      "CREATE OR REPLACE FUNCTION public.cleanup_expired_lumi_data",
    );
  });

  it("seeds a disabled NVIDIA development profile without a credential", () => {
    expect(lumiNvidiaProfileMigration).toContain(
      "INSERT INTO public.lumi_model_profiles",
    );
    expect(lumiNvidiaProfileMigration).toContain(
      "'meta/llama-3.1-8b-instruct'",
    );
    expect(lumiNvidiaProfileMigration).toContain("'LUMI_NVIDIA_API_KEY'");
    expect(lumiNvidiaProfileMigration).toContain("FALSE,");
    expect(lumiNvidiaProfileMigration).not.toContain(
      "INSERT INTO public.vault",
    );
  });

  it("seeds the requested Nemotron profile disabled and non-default", () => {
    expect(lumiNemotronProfileMigration).toContain(
      "'nvidia/nemotron-3-super-120b-a12b'",
    );
    expect(lumiNemotronProfileMigration).toContain("'LUMI_NVIDIA_API_KEY'");
    expect(lumiNemotronProfileMigration).toContain("FALSE,");
    expect(lumiNemotronProfileMigration).toContain(
      "ON CONFLICT (slug) DO NOTHING",
    );
  });
});
