import { Sparkles } from "lucide-react";

import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cloud Usage | WebMayestro",
  path: "/cloud-usage",
  description:
    "WebMayestro's cloud usage plans for Kiro, Microsoft Azure, AWS, and Google Cloud.",
  noIndex: true,
});

export default function CloudUsagePage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Cloud Usage
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro cloud usage.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              WebMayestro currently uses a no-cost MVP stack for frontend
              delivery, database storage, authentication-ready workflows, DNS,
              and SSL. Approved startup credits would be used to test and
              migrate suitable workloads toward production-grade infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-border/80 bg-card/90 mb-6 rounded-3xl border p-6 shadow-sm">
          <h2 className="text-foreground text-2xl font-semibold">
            Current Stack
          </h2>
          <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
            <li>• Vercel</li>
            <li>• Supabase</li>
            <li>• Cloudflare</li>
            <li>• Free domain email</li>
            <li>• Deterministic demo provider</li>
          </ul>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">Kiro</h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Requirements definition</li>
              <li>• Specifications</li>
              <li>• Development assistance</li>
              <li>• Testing</li>
              <li>• Documentation</li>
              <li>• Refactoring</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Microsoft Azure
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Hosting evaluation</li>
              <li>• Monitoring</li>
              <li>• Storage</li>
              <li>• Eligible AI-service experiments</li>
              <li>• Backend evaluation</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">AWS</h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Backend infrastructure evaluation</li>
              <li>• Storage</li>
              <li>• Logging</li>
              <li>• Event processing</li>
              <li>• Monitoring</li>
              <li>• AI workload experiments</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Google Cloud
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Cloud functions</li>
              <li>• Analytics</li>
              <li>• Firebase integration</li>
              <li>• Gemini-related experiments</li>
              <li>• Monitoring</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
