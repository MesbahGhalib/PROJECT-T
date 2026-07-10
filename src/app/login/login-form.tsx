"use client";

import {
  signInWithPasswordAction,
  signUpWithPasswordAction,
} from "@/app/login/actions";
import { defaultAuthActionState } from "@/app/login/state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

export function LoginForm() {
  const router = useRouter();
  const [signInState, signInAction, signInPending] = useActionState(
    signInWithPasswordAction,
    defaultAuthActionState,
  );
  const [signUpState, signUpAction, signUpPending] = useActionState(
    signUpWithPasswordAction,
    defaultAuthActionState,
  );

  useEffect(() => {
    if (signInState.success) {
      router.replace("/app");
    }
  }, [router, signInState.success]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="border-border/80 bg-card/90 rounded-4xl border p-6 shadow-sm">
        <h2 className="text-foreground text-xl font-semibold">Sign in</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Access your business workspace dashboard.
        </p>
        <form action={signInAction} className="mt-4 space-y-3">
          <Input
            name="email"
            type="email"
            placeholder="owner@example.com"
            required
          />
          <Input
            name="password"
            type="password"
            placeholder="Password"
            required
          />
          <Button type="submit" disabled={signInPending}>
            {signInPending ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <Link
          href="/auth/forgot-password"
          className="text-muted-foreground mt-4 inline-block text-sm underline underline-offset-4"
        >
          Forgot password?
        </Link>
        {signInState.message ? (
          <p
            className={`mt-3 text-sm ${
              signInState.success
                ? "text-green-700 dark:text-green-300"
                : "text-destructive"
            }`}
          >
            {signInState.message}
          </p>
        ) : null}
      </section>

      <section className="border-border/80 bg-card/90 rounded-4xl border p-6 shadow-sm">
        <h2 className="text-foreground text-xl font-semibold">
          Create account
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Create an owner account to start using the SaaS workspace.
        </p>
        <form action={signUpAction} className="mt-4 space-y-3">
          <Input
            name="workspaceName"
            placeholder="Business or workspace name"
            required
          />
          <Input
            name="email"
            type="email"
            placeholder="owner@example.com"
            required
          />
          <Input
            name="password"
            type="password"
            placeholder="Min 8 characters"
            required
          />
          <Button type="submit" disabled={signUpPending}>
            {signUpPending ? "Creating account..." : "Create account"}
          </Button>
        </form>
        {signUpState.message ? (
          <p
            className={`mt-3 text-sm ${
              signUpState.success
                ? "text-green-700 dark:text-green-300"
                : "text-destructive"
            }`}
          >
            {signUpState.message}
          </p>
        ) : null}
      </section>
    </div>
  );
}
