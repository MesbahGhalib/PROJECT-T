import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { VisualAsset } from "@/components/site/visual-asset";
import { createPageMetadata } from "@/lib/metadata";
import { WaitlistForm } from "@/components/forms/WaitlistForm";

export const metadata = createPageMetadata({
  title: "Beta | WebMayestro",
  path: "/beta",
  description:
    "Learn about WebMayestro's beta program, early access, and pilot partner opportunities.",
});

export default function BetaPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Beta
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro is in beta.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              WebMayestro is currently a bootstrapped MVP in beta. Early access
              is free, and pilot partner opportunities are available.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="pricingEarlyAccess" priority />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Early Access
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Early access is open and free. You can try the product and provide
              feedback to help shape its development.
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="#early-access-form">Request Early Access</Link>
              </Button>
            </div>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Pilot Partner
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Pilot partner opportunities are limited. If you're interested in
              being a pilot partner, please contact us.
            </p>
            <div className="mt-6">
              <Button asChild variant="secondary">
                <Link href="/contact">Ask about Pilot Partner</Link>
              </Button>
            </div>
          </article>
        </div>
        <div className="border-border/80 bg-card/90 mt-8 rounded-3xl border p-6 shadow-sm">
          <h2 className="text-foreground text-2xl font-semibold">
            Beta Limitations
          </h2>
          <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
            <li>• No sensitive information should be entered</li>
            <li>• Features may change</li>
            <li>• No guarantee of uninterrupted service</li>
            <li>• Demo uses sample data</li>
          </ul>
        </div>
        <div id="early-access-form" className="-mt-24 pt-24">
          <div className="mt-10 flex justify-center">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
}
