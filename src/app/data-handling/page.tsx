import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { VisualAsset } from "@/components/site/visual-asset";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Data Handling | WebMayestro",
  path: "/data-handling",
  description:
    "Learn about WebMayestro's data handling practices and retention policies.",
});

export default function DataHandlingPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Data Handling
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro data handling.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Learn about WebMayestro's data handling practices and retention
              policies.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="trustSecurity" priority />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Waitlist Data
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Waitlist data is retained until the user requests deletion. Stored
              securely in Supabase with Row Level Security.
            </p>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Demo Request Data
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Demo request data is retained until the user requests deletion.
              Stored securely in Supabase with Row Level Security.
            </p>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Contact Data
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Contact data is retained until the user requests deletion. Stored
              securely in Supabase with Row Level Security.
            </p>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Temporary Demo Session Data
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Temporary demo session data is retained for 24 hours by default
              (configurable). Automatically cleaned up after expiration.
              Isolated per demo session.
            </p>
          </article>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Data Not Collected
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Passwords</li>
              <li>• Card data</li>
              <li>• National ID</li>
              <li>• Medical records</li>
              <li>• Financial records</li>
              <li>• Sensitive personal information</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Deletion Process
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              To request deletion of your data, contact hello@webmayestro.tech.
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
