"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createBrowserSupabaseClient } from "@/lib/supabase-browser";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export function ResetPasswordForm() {
  const supabase = useMemo(() => {
    try {
      return createBrowserSupabaseClient();
    } catch {
      return null;
    }
  }, []);
  const [isRecoverySessionReady, setIsRecoverySessionReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let active = true;
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && event === "PASSWORD_RECOVERY" && session) {
        setIsRecoverySessionReady(true);
      }
    });

    void supabase.auth.getSession().then(({ data: sessionData }) => {
      if (active && sessionData.session) {
        setIsRecoverySessionReady(true);
      }
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [supabase]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    if (!supabase) {
      setStatus("Password recovery is unavailable right now.");
      return;
    }

    if (password.length < 8) {
      setStatus("Use at least 8 characters for your password.");
      return;
    }
    if (password !== confirmPassword) {
      setStatus("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setStatus("This recovery link is invalid or expired. Request a new one.");
      setIsSubmitting(false);
      return;
    }

    await supabase.auth.signOut();
    setStatus("Password updated. You can now sign in.");
    setIsSubmitting(false);
  }

  if (!isRecoverySessionReady) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground text-sm leading-6">
          This recovery link is invalid or expired.
        </p>
        <Link
          href="/auth/forgot-password"
          className="text-sm underline underline-offset-4"
        >
          Request a new recovery email
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-foreground text-sm font-medium"
        >
          New password
        </label>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <label
          htmlFor="confirmPassword"
          className="text-foreground text-sm font-medium"
        >
          Confirm new password
        </label>
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
        />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Updating..." : "Update password"}
      </Button>
      {status ? (
        <p role="status" className="text-muted-foreground text-sm">
          {status}
        </p>
      ) : null}
    </form>
  );
}
