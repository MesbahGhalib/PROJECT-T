import { Sparkles } from "lucide-react";

import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cost Control | WebMayestro",
  path: "/cost-control",
  description: "WebMayestro's cost control measures for cloud resources.",
  noIndex: true,
});

export default function CostControlPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Cost Control
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro cost control.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              WebMayestro's cost control measures for cloud resources.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Pre-Credits
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• No paid cloud resources before credits are active</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Post-Credits
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Billing alerts configured before resource creation</li>
              <li>• No unused virtual machines</li>
              <li>• No unused managed databases</li>
              <li>• No unnecessary NAT gateways</li>
              <li>• No unreviewed marketplace purchases</li>
              <li>• No cryptocurrency mining</li>
              <li>• Resource tagging</li>
              <li>• Monthly cost review</li>
              <li>• Credit-expiry tracking</li>
              <li>• Manual resource shutdown</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Risk Notes
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• Kiro paid-billing risk after credits</li>
              <li>• Azure pay-as-you-go risk</li>
              <li>• AWS uncovered-service risk</li>
              <li>• Google third-party marketplace risk</li>
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Important
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Budget alerts are notifications and do not guarantee a hard
              spending limit. Do not promise guaranteed zero billing after
              future cloud accounts are created.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
