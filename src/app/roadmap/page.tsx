import { Sparkles } from "lucide-react";

import { StatusBadge } from "@/components/ui/status-badge";
import { VisualAsset } from "@/components/site/visual-asset";
import { productStatusConfig } from "@/config/product-status";
import { createPageMetadata } from "@/lib/metadata";

const roadmapItems = [
  { title: "Startup website", status: productStatusConfig.publicWebsite },
  { title: "Waitlist", status: productStatusConfig.forms },
  { title: "Demo-request flow", status: productStatusConfig.forms },
  {
    title: "Interactive workflow",
    status: productStatusConfig.interactiveDemo,
  },
  { title: "Demo dashboard", status: productStatusConfig.dashboardDemo },
  { title: "Lead capture", status: productStatusConfig.supabasePersistence },
  { title: "Appointment booking", status: productStatusConfig.interactiveDemo },
  { title: "Follow-up preview", status: productStatusConfig.interactiveDemo },
  { title: "Real email automation", status: "Planned" as const },
  { title: "CRM dashboard", status: "Planned" as const },
  { title: "WhatsApp integration", status: "Planned" as const },
  { title: "SMS integration", status: "Planned" as const },
  { title: "Production cloud migration", status: "Planned" as const },
];

export const metadata = createPageMetadata({
  title: "Roadmap | WebMayestro",
  path: "/roadmap",
  description: "View WebMayestro's product roadmap and upcoming features.",
});

export default function RoadmapPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Roadmap
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro product roadmap.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              See what's planned for WebMayestro.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="founderWorkstation" priority />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          {roadmapItems.map((item) => (
            <article
              key={item.title}
              className="border-border/80 bg-card/90 flex items-start justify-between gap-4 rounded-3xl border p-6 shadow-sm"
            >
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  {item.title}
                </h3>
              </div>
              <StatusBadge status={item.status} />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
