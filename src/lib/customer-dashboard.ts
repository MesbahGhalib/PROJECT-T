import "server-only";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { getDemoSessionId } from "@/lib/demo-session";
import { getLocalDemoDashboard } from "@/lib/demo-store";
import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";
import type {
  DashboardData,
  DemoAppointment,
  DemoFollowup,
  DemoLead,
} from "@/lib/types";

export async function loadCustomerDashboardData(): Promise<DashboardData> {
  try {
    if (!env.isDurableDemoPersistenceAvailable) {
      return {
        leads: [],
        appointments: [],
        followups: [],
        error: "Customer dashboard data requires durable persistence.",
      };
    }

    const organizationId = await getCurrentOrganizationId();
    if (!organizationId) {
      return {
        leads: [],
        appointments: [],
        followups: [],
        error: "No organization is linked to this account yet.",
      };
    }

    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const [leadResult, appointmentResult, followupResult] = await Promise.all(
        [
          supabase
            .from("demo_leads")
            .select("*")
            .eq("organization_id", organizationId),
          supabase
            .from("demo_appointments")
            .select("*")
            .eq("organization_id", organizationId),
          supabase
            .from("demo_followups")
            .select("*")
            .eq("organization_id", organizationId),
        ],
      );

      if (leadResult.error || appointmentResult.error || followupResult.error) {
        throw new Error("Unable to load customer dashboard data.");
      }

      return {
        leads: (leadResult.data || []) as DemoLead[],
        appointments: (appointmentResult.data || []) as DemoAppointment[],
        followups: (followupResult.data || []) as DemoFollowup[],
      };
    }

    const sessionId = await getDemoSessionId();
    if (!sessionId) {
      return {
        leads: [],
        appointments: [],
        followups: [],
        error: "Customer dashboard data is unavailable in this environment.",
      };
    }

    return getLocalDemoDashboard(sessionId);
  } catch (err) {
    console.error("Customer dashboard data load error:", err);
    return {
      leads: [],
      appointments: [],
      followups: [],
      error: "Customer dashboard data could not be loaded. Please try again.",
    };
  }
}
