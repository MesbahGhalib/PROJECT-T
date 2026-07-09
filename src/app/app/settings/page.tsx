import { ArrowRight, Lock, Settings2, Webhook } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import { loadOrganizationAutomationSettings } from "@/lib/automation/settings";
import {
  canManageTenantAutomationSettings,
  resolveOrganizationBillingPlan,
  resolveOrganizationPlanLabel,
} from "@/lib/billing";
import { env } from "@/lib/env";
import { createPageMetadata } from "@/lib/metadata";
import { TenantAutomationSettingsForm } from "./settings-form";

export const metadata = createPageMetadata({
  title: "Automation Settings | WebMayestro",
  path: "/app/settings",
  description: "Manage tenant automation dispatch settings for WebMayestro.",
  noIndex: true,
});

export default async function TenantAutomationSettingsPage() {
  const user = await requireAuthenticatedUser();
  const organizationId = await getCurrentOrganizationId();
  const billingPlan = await resolveOrganizationBillingPlan(
    organizationId ?? undefined,
  );
  const canEditAutomationSettings = canManageTenantAutomationSettings(
    billingPlan.plan_slug,
  );
  const organizationSettings = organizationId
    ? await loadOrganizationAutomationSettings(organizationId)
    : null;

  const initialWebhookBaseUrl =
    organizationSettings?.webhook_base_url?.trim() || env.N8N_WEBHOOK_BASE_URL;
  const initialAutomationEnabled =
    organizationSettings?.automation_enabled ??
    env.isAutomationDispatchConfigured;

  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          <Settings2 className="size-4" aria-hidden="true" />
          Tenant automation settings
        </div>
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Automation routing for this organization
        </h1>
        <p className="text-muted-foreground max-w-3xl text-sm leading-7">
          Configure the automation endpoint that this signed-in organization
          uses for dispatch. The webhook secret stays server-managed and never
          leaves the backend.
        </p>
        <p className="text-muted-foreground text-xs leading-5">
          Current plan: {resolveOrganizationPlanLabel(billingPlan.plan_slug)}.
          {canEditAutomationSettings
            ? " Automation settings are available on this plan."
            : " Upgrade to Starter or above to edit tenant automation settings."}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="secondary">
          <Link href="/app">
            Back to dashboard
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/dashboard-demo">Open demo dashboard</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Dispatch Status
            </CardTitle>
            <Webhook className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent className="space-y-3">
            <StatusBadge
              status={initialAutomationEnabled ? "Operational" : "Degraded"}
            />
            <p className="text-muted-foreground text-xs leading-5">
              Tenant dispatch is{" "}
              {initialAutomationEnabled ? "enabled" : "disabled"} for this
              organization.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Webhook Base URL
            </CardTitle>
            <Lock className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-foreground text-sm font-medium break-all">
              {initialWebhookBaseUrl || "Not configured yet"}
            </p>
            <p className="text-muted-foreground mt-2 text-xs leading-5">
              This is the per-organization automation endpoint base URL.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Organization Context
            </CardTitle>
            <CardDescription>
              Signed-in user and tenant binding for this page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-foreground text-sm font-medium break-all">
              {organizationId || "No organization linked"}
            </p>
            <p className="text-muted-foreground mt-2 text-xs leading-5">
              {user.email}
            </p>
          </CardContent>
        </Card>
      </div>

      {organizationId ? (
        <Card>
          <CardHeader>
            <CardTitle>Edit tenant settings</CardTitle>
            <CardDescription>
              Update the organization-specific automation endpoint and dispatch
              toggle.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {canEditAutomationSettings ? (
              <TenantAutomationSettingsForm
                initialWebhookBaseUrl={initialWebhookBaseUrl}
                initialAutomationEnabled={initialAutomationEnabled}
                billingPlanLabel={resolveOrganizationPlanLabel(
                  billingPlan.plan_slug,
                )}
              />
            ) : (
              <div className="space-y-4">
                <p className="text-muted-foreground text-sm leading-6">
                  Tenant automation settings are gated to Starter and above.
                </p>
                <Button asChild variant="secondary">
                  <Link href="/app/billing">Review billing plans</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No tenant configured</CardTitle>
            <CardDescription>
              This account is authenticated, but no organization membership is
              available yet.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm leading-6">
              Create or join an organization before editing tenant automation
              settings.
            </p>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
