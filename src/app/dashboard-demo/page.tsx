import { createPageMetadata } from "@/lib/metadata";
import { VisualAsset } from "@/components/site/visual-asset";
import { Sparkles } from "lucide-react";
import { loadDemoDashboardData } from "./actions";
import { DashboardContent } from "./dashboard-content";

export const metadata = createPageMetadata({
  title: "Demo Dashboard | WebMayestro",
  path: "/dashboard-demo",
  description: "View the WebMayestro demo dashboard to see metrics and data.",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function DashboardDemoPage() {
  const initialData = await loadDemoDashboardData();
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Dashboard demo
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro demo dashboard.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              View demo session data, metrics, and activity in one simple
              dashboard.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="dashboardPreview" priority />
        </div>
      </section>

      <DashboardContent initialData={initialData} />
    </div>
  );
}
