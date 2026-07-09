import "server-only";

import { env } from "@/lib/env";
import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";

export async function getAuthenticatedUser() {
  if (!env.isSupabaseConfigured) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  return data.user;
}

export async function requireAuthenticatedUser() {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/login");
  }

  return user;
}
