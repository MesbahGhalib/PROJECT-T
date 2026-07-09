"use server";

import { getDemoSessionId } from "@/lib/demo-session";
import { createServiceClient } from "@/lib/supabase";
import { env } from "@/lib/env";
import { getLocalDemoDashboard } from "@/lib/demo-store";
import {
  DashboardData,
  DemoLead,
  DemoAppointment,
  DemoFollowup,
} from "@/lib/types";

export async function loadDemoDashboardData(): Promise<DashboardData> {
  try {
    if (!env.isDurableDemoPersistenceAvailable) {
      return {
        leads: [],
        appointments: [],
        followups: [],
        error:
          "Durable demo storage is not configured for this deployment yet.",
      };
    }

    const sessionId = await getDemoSessionId();
    if (!sessionId) {
      return { leads: [], appointments: [], followups: [] };
    }
    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const [leadResult, appointmentResult, followupResult] = await Promise.all(
        [
          supabase
            .from("demo_leads")
            .select("*")
            .eq("demo_session_id", sessionId),
          supabase
            .from("demo_appointments")
            .select("*")
            .eq("demo_session_id", sessionId),
          supabase
            .from("demo_followups")
            .select("*")
            .eq("demo_session_id", sessionId),
        ],
      );
      if (leadResult.error || appointmentResult.error || followupResult.error) {
        throw new Error("Unable to load demo dashboard data.");
      }
      return {
        leads: (leadResult.data || []) as DemoLead[],
        appointments: (appointmentResult.data || []) as DemoAppointment[],
        followups: (followupResult.data || []) as DemoFollowup[],
      };
    }
    return getLocalDemoDashboard(sessionId);
  } catch (err) {
    console.error("Dashboard data load error:", err);
    return {
      leads: [],
      appointments: [],
      followups: [],
      error: "Demo data could not be loaded. Please try again.",
    };
  }
}
