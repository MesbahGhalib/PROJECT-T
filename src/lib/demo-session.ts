import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { companyConfig } from "@/config/company";
import { createServiceClient } from "@/lib/supabase";
import { env } from "@/lib/env";
import {
  createLocalDemoSession,
  deleteLocalDemoSession,
  ensureLocalDemoSession,
} from "@/lib/demo-store";

const DEMO_SESSION_COOKIE_NAME = "demo_session_id";

export function getDemoSessionExpiry(now = Date.now()): Date {
  return new Date(now + companyConfig.demoRetentionHours * 60 * 60 * 1000);
}

export async function getDemoSessionId(): Promise<string | undefined> {
  return (await cookies()).get(DEMO_SESSION_COOKIE_NAME)?.value;
}

export async function getOrCreateDemoSessionId(): Promise<string> {
  const cookieStore = await cookies();
  let sessionId = cookieStore.get(DEMO_SESSION_COOKIE_NAME)?.value;

  if (!sessionId) {
    sessionId = randomUUID();
    const expires = getDemoSessionExpiry();

    cookieStore.set({
      name: DEMO_SESSION_COOKIE_NAME,
      value: sessionId,
      expires,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const { error } = await supabase.from("demo_sessions").insert({
        id: sessionId,
        expires_at: expires.toISOString(),
      });
      if (error) throw new Error("Unable to create the demo session.");
    } else {
      createLocalDemoSession(sessionId, expires);
    }
  } else if (!env.isSupabaseConfigured) {
    ensureLocalDemoSession(sessionId, getDemoSessionExpiry());
  }

  return sessionId;
}

export async function clearDemoSession(): Promise<void> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(DEMO_SESSION_COOKIE_NAME)?.value;
  cookieStore.delete(DEMO_SESSION_COOKIE_NAME);

  if (sessionId) {
    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const { error } = await supabase
        .from("demo_sessions")
        .delete()
        .eq("id", sessionId);
      if (error) throw new Error("Unable to delete the demo session.");
    } else {
      deleteLocalDemoSession(sessionId);
    }
  }
}
