import Link from "next/link";
import { Sparkles } from "lucide-react";

import { LazyVideoVisual } from "@/components/site/lazy-video-visual";
import { createPageMetadata } from "@/lib/metadata";

const useCases = [
  { label: "Clinics", href: "/use-cases/clinics" },
  { label: "Salons", href: "/use-cases/salons" },
  { label: "Coaching Centers", href: "/use-cases/coaching-centers" },
  { label: "Repair Shops", href: "/use-cases/repair-shops" },
  { label: "Real Estate", href: "/use-cases/real-estate" },
];

export const metadata = createPageMetadata({
  title: "Use Cases | WebMayestro",
  path: "/use-cases",
  description:
    "Explore WebMayestro use cases for clinics, salons, coaching centers, repair shops, and real estate agents.",
});

export default function UseCasesPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Use cases
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro use cases.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Explore how WebMayestro can help different types of service
              businesses.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <LazyVideoVisual
            label="Service Map"
            posterSrc="/webmayestro-visuals/video-poster-command-center.jpg"
            videoSrc="/videos/Futuristic_command_center_wallpa…_202607101401.mp4"
          />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm transition hover:border-sky-500/40 hover:shadow-md"
            >
              <h3 className="text-foreground text-lg font-semibold">
                {item.label}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-7">
                Learn how WebMayestro works for {item.label.toLowerCase()}.
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
