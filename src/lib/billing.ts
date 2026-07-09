import "server-only";

import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export const BILLING_PLAN_SLUGS = [
  "free/demo",
  "starter",
  "pro",
  "agency/business",
] as const;

export type BillingPlanSlug = (typeof BILLING_PLAN_SLUGS)[number];

export const BILLING_PLAN_RANK: Record<BillingPlanSlug, number> = {
  "free/demo": 0,
  starter: 1,
  pro: 2,
  "agency/business": 3,
};

export interface OrganizationBillingSubscription {
  organization_id: string;
  plan_slug: BillingPlanSlug;
  status: "trialing" | "active" | "past_due" | "canceled" | "incomplete";
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  current_period_end: string | null;
  trial_ends_at: string | null;
  cancel_at_period_end: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ResolvedBillingPlan {
  organization_id?: string;
  plan_slug: BillingPlanSlug;
  source: "subscription" | "default";
}

const billingPlanMeta: Record<
  BillingPlanSlug,
  {
    label: string;
    price: string;
    audience: string;
    features: string[];
  }
> = {
  "free/demo": {
    label: "Free / Demo",
    price: "Free",
    audience: "For founders testing the product",
    features: ["Interactive demo", "Protected workspace", "No billing setup"],
  },
  starter: {
    label: "Starter",
    price: "Planned",
    audience: "For early customers who need tenant settings",
    features: [
      "Tenant automation settings",
      "Signed dispatch",
      "Basic support",
    ],
  },
  pro: {
    label: "Pro",
    price: "Planned",
    audience: "For multi-location operators",
    features: [
      "Higher usage limits",
      "Multi-location workflows",
      "Priority support",
    ],
  },
  "agency/business": {
    label: "Agency / Business",
    price: "Planned",
    audience: "For agencies and larger service teams",
    features: [
      "Agency workspaces",
      "Advanced tenancy",
      "Implementation support",
    ],
  },
};

function normalizePlanSlug(
  planSlug: string | null | undefined,
): BillingPlanSlug {
  const value = (planSlug ?? "").trim().toLowerCase();
  if (value === "starter" || value === "pro" || value === "agency/business") {
    return value;
  }
  return "free/demo";
}

export function getBillingPlanMeta(planSlug: BillingPlanSlug) {
  return billingPlanMeta[planSlug];
}

export function isPlanAtLeast(
  planSlug: BillingPlanSlug,
  minimumPlan: BillingPlanSlug,
) {
  return BILLING_PLAN_RANK[planSlug] >= BILLING_PLAN_RANK[minimumPlan];
}

export function canManageTenantAutomationSettings(planSlug: BillingPlanSlug) {
  return isPlanAtLeast(planSlug, "starter");
}

export async function loadOrganizationBillingSubscription(
  organizationId: string,
): Promise<OrganizationBillingSubscription | null> {
  if (!env.isSupabaseConfigured) {
    return null;
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("organization_billing_subscriptions")
    .select("*")
    .eq("organization_id", organizationId)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return {
    ...data,
    plan_slug: normalizePlanSlug(data.plan_slug),
    status: data.status,
  } as OrganizationBillingSubscription;
}

export async function resolveOrganizationBillingPlan(
  organizationId?: string,
): Promise<ResolvedBillingPlan> {
  if (!organizationId) {
    return { plan_slug: "free/demo", source: "default" };
  }

  const subscription =
    await loadOrganizationBillingSubscription(organizationId);
  if (!subscription) {
    return {
      organization_id: organizationId,
      plan_slug: "free/demo",
      source: "default",
    };
  }

  return {
    organization_id: organizationId,
    plan_slug: normalizePlanSlug(subscription.plan_slug),
    source: "subscription",
  };
}

export function resolveOrganizationPlanLabel(planSlug: BillingPlanSlug) {
  return getBillingPlanMeta(planSlug).label;
}

export function resolveOrganizationPlanPrice(planSlug: BillingPlanSlug) {
  return getBillingPlanMeta(planSlug).price;
}

export function resolveOrganizationPlanAudience(planSlug: BillingPlanSlug) {
  return getBillingPlanMeta(planSlug).audience;
}

export function resolveOrganizationPlanFeatures(planSlug: BillingPlanSlug) {
  return getBillingPlanMeta(planSlug).features;
}
