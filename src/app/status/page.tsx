import { Sparkles } from "lucide-react";

import { StatusBadge } from "@/components/ui/status-badge";
import { getDeploymentProductStatus } from "@/config/product-status";
import { env } from "@/lib/env";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Status | WebMayestro",
  path: "/status",
  description: "View WebMayestro's product status and health.",
});

export default function StatusPage() {
  const productStatusConfig = getDeploymentProductStatus(
    env.isDurableDemoPersistenceAvailable,
    env.isFormServiceAvailable,
    env.isAutomationDispatchConfigured,
  );
  const statusItems = [
    { name: "Overall", status: productStatusConfig.overall },
    { name: "Foundation", status: productStatusConfig.foundation },
    { name: "Public Website", status: productStatusConfig.publicWebsite },
    { name: "Forms", status: productStatusConfig.forms },
    { name: "Interactive Demo", status: productStatusConfig.interactiveDemo },
    { name: "Dashboard Demo", status: productStatusConfig.dashboardDemo },
    {
      name: "Supabase Persistence",
      status: productStatusConfig.supabasePersistence,
    },
    {
      name: "Automation Dispatch",
      status: productStatusConfig.automationDispatch,
    },
    { name: "Application Docs", status: productStatusConfig.applicationDocs },
  ];

  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Status
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro product status.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              View the current status of WebMayestro's features.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          {statusItems.map((item) => (
            <article
              key={item.name}
              className="border-border/80 bg-card/90 flex items-start justify-between gap-4 rounded-3xl border p-6 shadow-sm"
            >
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  {item.name}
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
