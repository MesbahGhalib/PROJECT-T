import { ShieldCheck, Sparkles } from "lucide-react";

import { LazyVideoVisual } from "@/components/site/lazy-video-visual";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Security | WebMayestro",
  path: "/security",
  description: "Learn about WebMayestro's security practices and commitments.",
});

export default function SecurityPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Security
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro security.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Learn about WebMayestro's security practices.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <LazyVideoVisual
            label="Trust Layer"
            posterSrc="/webmayestro-visuals/video-poster-security-brain.jpg"
            videoSrc="/videos/Futuristic_live_wallpaper_AI_brain_202607101414.mp4"
          />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            {
              title: "HTTPS-ready",
              description: "HTTPS-ready through Cloudflare and Vercel.",
            },
            {
              title: "Cloudflare Full (Strict)",
              description:
                "Cloudflare Full (Strict) target configuration planned.",
            },
            {
              title: "Secure Server-side Forms",
              description: "Secure server-side forms with validation.",
            },
            {
              title: "Minimal Data Collection",
              description: "Minimal data collection only what's necessary.",
            },
            {
              title: "Temporary Demo Data",
              description: "Temporary demo data with configurable retention.",
            },
            {
              title: "Demo Session Isolation",
              description: "Isolated demo sessions for security.",
            },
            {
              title: "Authentication-ready",
              description: "Authentication-ready architecture.",
            },
            {
              title: "Role-based Access Planned",
              description: "Role-based access control planned for future.",
            },
            {
              title: "Data Deletion Requests",
              description: "Data deletion requests accepted via email.",
            },
            {
              title: "No Sensitive Medical/Financial Data",
              description:
                "No sensitive medical or financial data collected in beta.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-border/80 bg-card/90 flex gap-4 rounded-3xl border p-6 shadow-sm"
            >
              <ShieldCheck
                className="mt-1 size-5 shrink-0 text-sky-600 dark:text-sky-300"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-foreground text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-7">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
