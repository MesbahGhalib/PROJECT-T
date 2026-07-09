"use server";

import type { AuthActionState } from "@/app/login/state";
import { env, getSiteUrl } from "@/lib/env";
import { createClient } from "@/lib/supabase";
import { z } from "zod";

const credentialSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email")
    .max(255)
    .toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function parseCredentials(formData: FormData) {
  return credentialSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
}

export async function signInWithPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!env.isSupabaseConfigured) {
    return {
      success: false,
      message: "Authentication is unavailable until Supabase is configured.",
    };
  }

  const parsed = parseCredentials(formData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid credentials.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return {
      success: false,
      message: "Sign in failed. Check your credentials and try again.",
    };
  }

  return {
    success: true,
    message: "Signed in successfully. You can now open the app dashboard.",
  };
}

export async function signUpWithPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!env.isSupabaseConfigured) {
    return {
      success: false,
      message: "Authentication is unavailable until Supabase is configured.",
    };
  }

  const parsed = parseCredentials(formData);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid sign-up data.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    ...parsed.data,
    options: {
      emailRedirectTo: `${getSiteUrl()}/login`,
    },
  });

  if (error) {
    return {
      success: false,
      message: "Sign up failed. Try another email or try again later.",
    };
  }

  return {
    success: true,
    message:
      "Account created. If email confirmation is enabled, check your inbox to finish sign in.",
  };
}

export async function signOutAction() {
  if (!env.isSupabaseConfigured) {
    return;
  }

  const supabase = await createClient();
  await supabase.auth.signOut();
}
