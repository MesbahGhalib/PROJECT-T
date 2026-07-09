import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { requireAuthenticatedUser } from "@/lib/auth/session";
import {
  resolveOrganizationBillingPlan,
  resolveOrganizationPlanLabel,
} from "@/lib/billing";
import { env } from "@/lib/env";
import { loadOrganizationEmailIntegration } from "@/lib/integrations/email";
import { createPageMetadata } from "@/lib/metadata";
import { TenantEmailIntegrationForm } from "./settings-form";

export const metadata = createPageMetadata({
  title: "Integrations | WebMayestro",
  path: "/app/integrations",
  description: "Manage production integrations for the active organization.",
  noIndex: true,
});

export default async function IntegrationsPage() {
  const user = await requireAuthenticatedUser();
  const organizationId = await getCurrentOrganizationId();
  const billingPlan = await resolveOrganizationBillingPlan(
    organizationId ?? undefined,
  );
  const emailIntegration = organizationId
    ? await loadOrganizationEmailIntegration(organizationId)
    : null;

  const initialEnabled = emailIntegration?.enabled ?? false;
  const initialFromEmail =
    emailIntegration?.from_email ?? env.RESEND_FROM_EMAIL;
  const initialReplyToEmail = emailIntegration?.reply_to_email ?? "";
  const initialNotificationEmail =
    emailIntegration?.notification_email ?? env.RESEND_NOTIFICATION_EMAIL;

  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
          <Mail className="size-4" aria-hidden="true" />
          Production integrations
        </div>
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Tenant-scoped email integration foundation
        </h1>
        <p className="text-muted-foreground max-w-3xl text-sm leading-7">
          Configure a per-organization Resend integration. The API secret stays
          server-only; tenant settings control whether delivery is attempted and
          which sender details are used.
        </p>
        <p className="text-muted-foreground text-xs leading-5">
          Current plan: {resolveOrganizationPlanLabel(billingPlan.plan_slug)}.
          Email integrations require Starter or above.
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
          <Link href="/app/billing">Billing</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Email Status</CardTitle>
            <CardDescription>Opt-in state for this tenant.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-foreground text-2xl font-bold">
              {initialEnabled ? "Enabled" : "Disabled"}
            </p>
            <p className="text-muted-foreground mt-2 text-xs leading-5">
              Email sends are only attempted when the organization explicitly
              enables the integration.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Provider</CardTitle>
            <CardDescription>
              Current production integration target.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-foreground text-2xl font-bold">Resend</p>
            <p className="text-muted-foreground mt-2 text-xs leading-5">
              Server-side API requests are signed by the provider secret and
              audited.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Tenant binding</CardTitle>
            <CardDescription>
              Organization context for this page.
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

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Configure email</CardTitle>
            <CardDescription>
              Save tenant-specific sender details and opt-in state.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {organizationId ? (
              <TenantEmailIntegrationForm
                initialEnabled={initialEnabled}
                initialFromEmail={initialFromEmail}
                initialReplyToEmail={initialReplyToEmail}
                initialNotificationEmail={initialNotificationEmail}
              />
            ) : (
              <p className="text-muted-foreground text-sm leading-6">
                Create or join an organization before configuring production
                integrations.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Auditable and secure</CardTitle>
            <CardDescription>What this foundation guarantees.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 size-4 text-emerald-600 dark:text-emerald-300"
                aria-hidden="true"
              />
              <p className="text-muted-foreground text-sm leading-6">
                Tenant-level RLS is enforced on settings and email delivery
                audit rows.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 size-4 text-emerald-600 dark:text-emerald-300"
                aria-hidden="true"
              />
              <p className="text-muted-foreground text-sm leading-6">
                Provider secrets remain server-only in environment variables.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 size-4 text-emerald-600 dark:text-emerald-300"
                aria-hidden="true"
              />
              <p className="text-muted-foreground text-sm leading-6">
                Every send attempt is written to an auditable delivery table.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
