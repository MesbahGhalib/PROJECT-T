import { Sparkles } from "lucide-react";

import { LoginForm } from "@/app/login/login-form";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Login | WebMayestro",
  path: "/login",
  description: "Sign in to access the WebMayestro business dashboard.",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Authentication Foundation
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Business owner login
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Sign in or create an account to access the protected application
              workspace.
            </p>
          </div>
        </div>
        <LoginForm />
      </section>
    </div>
  );
}
