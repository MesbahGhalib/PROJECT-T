import { ArrowRight, BadgeCheck, Sparkles } from "lucide-react";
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
  getBillingPlanMeta,
  resolveOrganizationBillingPlan,
  resolveOrganizationPlanAudience,
  resolveOrganizationPlanFeatures,
  resolveOrganizationPlanLabel,
  resolveOrganizationPlanPrice,
} from "@/lib/billing";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Billing | WebMayestro",
  path: "/app/billing",
  description: "Review the current tenant billing foundation and plan model.",
  noIndex: true,
});

const planOrder = ["free/demo", "starter", "pro", "agency/business"] as const;

export default async function BillingPage() {
  const user = await requireAuthenticatedUser();
  const organizationId = await getCurrentOrganizationId();
  const billingPlan = await resolveOrganizationBillingPlan(
    organizationId ?? undefined,
  );

  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
          <Sparkles className="size-4" aria-hidden="true" />
          Billing foundation
        </div>
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Stripe-ready plan model for this organization
        </h1>
        <p className="text-muted-foreground max-w-3xl text-sm leading-7">
          This page models the first billing foundation step: organization-level
          plans, subscription records, and UI that can later be connected to
          Stripe checkout and webhooks.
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
          <Link href="/app/settings">Automation settings</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>
              {billingPlan.source === "subscription"
                ? "Loaded from subscription record"
                : "Defaulted to baseline plan"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-foreground text-2xl font-semibold">
              {resolveOrganizationPlanLabel(billingPlan.plan_slug)}
            </p>
            <p className="text-muted-foreground text-sm">
              {resolveOrganizationPlanPrice(billingPlan.plan_slug)}
            </p>
            <p className="text-muted-foreground text-xs leading-5">
              {resolveOrganizationPlanAudience(billingPlan.plan_slug)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tenant Context</CardTitle>
            <CardDescription>
              Signed-in account and organization binding.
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

        <Card>
          <CardHeader>
            <CardTitle>Billing Readiness</CardTitle>
            <CardDescription>
              Foundation state before checkout integration.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BadgeCheck
              className="text-emerald-600 dark:text-emerald-300"
              aria-hidden="true"
            />
            <p className="text-muted-foreground mt-2 text-xs leading-5">
              Subscription records, plan metadata, and gating rules are in place
              for future Stripe checkout and webhooks.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {planOrder.map((planSlug) => {
          const meta = getBillingPlanMeta(planSlug);
          const active = planSlug === billingPlan.plan_slug;
          return (
            <Card
              key={planSlug}
              className={active ? "border-sky-500/40" : undefined}
            >
              <CardHeader>
                <CardTitle>{meta.label}</CardTitle>
                <CardDescription>
                  {meta.price} · {meta.audience}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-muted-foreground space-y-2 text-sm leading-6">
                  {resolveOrganizationPlanFeatures(planSlug).map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                {active ? (
                  <p className="text-foreground mt-4 text-sm font-medium">
                    Active plan for this organization.
                  </p>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
