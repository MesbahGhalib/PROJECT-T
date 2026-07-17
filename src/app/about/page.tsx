import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { VisualAsset } from "@/components/site/visual-asset";
import { publicCompanyProfile } from "@/config/company";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About | WebMayestro",
  path: "/about",
  description: "Learn about WebMayestro's founder and mission.",
});

export default function AboutPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            About
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              About WebMayestro.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              WebMayestro is built by {publicCompanyProfile.founderPublicName},
              a MERN Stack Developer working with React, Node.js, Express,
              MongoDB, Firebase, Supabase, and automation-focused web
              applications.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="founderWorkstation" priority />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">Mission</h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro&apos;s mission is to help service businesses capture
              leads, book appointments, and automate customer follow-ups from
              one simple dashboard.
            </p>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">Status</h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro is a bootstrapped, self-funded, pre-seed MVP.
            </p>
          </article>
        </div>
        <div className="mt-6">
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary">
              <Link href="/portfolio">View WordPress Portfolio</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link
                href={publicCompanyProfile.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Founder Site
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
