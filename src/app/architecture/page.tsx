import { createPageMetadata } from "@/lib/metadata";
import { LazyVideoVisual } from "@/components/site/lazy-video-visual";
import { Sparkles } from "lucide-react";

const architectureItems = [
  { name: "Frontend", value: "Next.js, TypeScript, Tailwind CSS" },
  { name: "UI", value: "shadcn/ui" },
  { name: "Hosting", value: "Vercel" },
  { name: "Database", value: "Supabase" },
  { name: "Authentication", value: "Supabase/Firebase-ready" },
  { name: "DNS/SSL", value: "Cloudflare" },
  { name: "Forms", value: "Secure server actions" },
  {
    name: "Automation",
    value: "n8n-ready server-side event dispatch with signed payloads",
  },
  { name: "Current AI", value: "Deterministic demo provider" },
  { name: "Future AI", value: "Optional external provider" },
  {
    name: "Future cloud",
    value: "Subject to approval and technical evaluation",
  },
];

export const metadata = createPageMetadata({
  title: "Architecture | WebMayestro",
  path: "/architecture",
  description: "Learn about WebMayestro's current and planned architecture.",
});

export default function ArchitecturePage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Architecture
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro architecture.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Learn about WebMayestro&apos;s current and planned architecture.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <LazyVideoVisual
            label="System View"
            posterSrc="/webmayestro-visuals/video-poster-bright-brain-workflow.jpg"
            videoSrc="/videos/Futuristic_live_wallpaper_AI_brain_202607101408.mp4"
          />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Current Architecture
            </h2>
            <ol className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>1. User</li>
              <li>2. Next.js frontend</li>
              <li>3. Secure server actions</li>
              <li>4. Supabase database</li>
              <li>5. Signed automation event dispatch (n8n-ready)</li>
              <li>6. Isolated demo records</li>
              <li>7. Dashboard</li>
            </ol>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Planned Future Architecture
            </h2>
            <ol className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>1. Frontend</li>
              <li>2. API layer</li>
              <li>3. AI workflow</li>
              <li>4. Database and storage</li>
              <li>5. Email automation</li>
              <li>6. Monitoring and logging</li>
            </ol>
          </article>
        </div>
        <div className="border-border/80 bg-card/90 mt-6 rounded-3xl border p-6 shadow-sm">
          <h2 className="text-foreground text-2xl font-semibold">
            Architecture Details
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {architectureItems.map((item) => (
              <div key={item.name} className="bg-background rounded-2xl p-4">
                <dt className="text-muted-foreground text-sm">{item.name}</dt>
                <dd className="text-foreground mt-2 font-medium">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
