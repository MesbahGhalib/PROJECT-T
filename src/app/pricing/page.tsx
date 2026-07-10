import Link from "next/link";
import { Sparkles } from "lucide-react";

import { VisualAsset } from "@/components/site/visual-asset";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Pricing | WebMayestro",
  path: "/pricing",
  description:
    "View WebMayestro pricing plans: Early Access, Pilot Partner, and Business Plan (coming soon).",
});

export default function PricingPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Pricing
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Honest beta pricing starts with free access.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              WebMayestro is currently in early access and free to try.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="pricingEarlyAccess" priority />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-border/80 bg-card/90 overflow-hidden rounded-3xl border shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-background">
              <tr>
                <th className="text-foreground px-6 py-4 font-semibold">
                  Plan
                </th>
                <th className="text-foreground px-6 py-4 font-semibold">
                  Status
                </th>
                <th className="text-foreground px-6 py-4 font-semibold">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-border/70 border-t">
                <td className="text-muted-foreground px-6 py-4">
                  Early Access
                </td>
                <td className="text-muted-foreground px-6 py-4">Open</td>
                <td className="text-foreground px-6 py-4 font-medium">Free</td>
              </tr>
              <tr className="border-border/70 border-t">
                <td className="text-muted-foreground px-6 py-4">
                  Pilot Partner
                </td>
                <td className="text-muted-foreground px-6 py-4">Limited</td>
                <td className="text-foreground px-6 py-4 font-medium">
                  Free during pilot
                </td>
              </tr>
              <tr className="border-border/70 border-t">
                <td className="text-muted-foreground px-6 py-4">
                  Business Plan
                </td>
                <td className="text-muted-foreground px-6 py-4">Planned</td>
                <td className="text-foreground px-6 py-4 font-medium">
                  Coming soon
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link href="/beta#early-access-form">Request Early Access</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
