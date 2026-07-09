import { NextResponse } from "next/server";

import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export async function GET() {
  let dbStatus = "not_configured";
  let demoStatus = env.isDurableDemoPersistenceAvailable
    ? "ok"
    : "setup_required";
  let formsStatus = "setup_required";

  try {
    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const { error } = await supabase.from("waitlist").select("count", {
        count: "exact",
        head: true,
      });
      if (error) throw new Error("Database health check failed.");
      dbStatus = "ok";
      formsStatus = env.isFormServiceAvailable ? "ok" : "setup_required";
      demoStatus = "ok";
    }
  } catch (_error) {
    dbStatus = "degraded";
  }

  return NextResponse.json({
    status:
      dbStatus === "degraded" || demoStatus !== "ok" || formsStatus !== "ok"
        ? "degraded"
        : "ok",
    checks: {
      database: dbStatus,
      demo: demoStatus,
      forms: formsStatus,
    },
    timestamp: new Date().toISOString(),
  });
}
