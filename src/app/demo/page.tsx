import { VisualFeatureSection } from "@/components/site/visual-asset";
import { LazyVideoVisual } from "@/components/site/lazy-video-visual";
import { createPageMetadata } from "@/lib/metadata";
import { Sparkles } from "lucide-react";
import { DemoContent } from "./demo-content";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { env } from "@/lib/env";

export const metadata = createPageMetadata({
  title: "Demo | WebMayestro",
  path: "/demo",
  description:
    "Try the WebMayestro interactive demo to see how AI front desk automation works for service businesses.",
});

export default function DemoPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Interactive demo
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Try the WebMayestro interactive demo.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              See how WebMayestro works by sending an inquiry, booking an
              appointment, and viewing the demo dashboard.
            </p>
          </div>
        </div>
        <div className="flex-1">
          <LazyVideoVisual
            label="Demo Loop"
            posterSrc="/webmayestro-visuals/video-poster-lead-capture.jpg"
            startTime={2}
            videoSrc="/videos/WebMayestro_AI_SaaS_video_202607101339.mp4"
          />
        </div>
      </section>

      <VisualFeatureSection
        asset="appointmentBooking"
        eyebrow="Booking Step"
        title="The demo shows inquiry capture moving into appointment selection."
        description="The visual supports the booking moment while the live demo below remains fully interactive."
      />

      <VisualFeatureSection
        asset="followUpAutomation"
        eyebrow="Follow-up Step"
        title="Follow-up visibility is part of the demo workflow."
        description="The demo flow keeps customer next steps visible after the first inquiry and booking interaction."
        reverse
      />

      <DemoContent
        persistenceAvailable={env.isDurableDemoPersistenceAvailable}
      />

      <section
        id="request-demo"
        className="mx-auto mt-20 w-full max-w-4xl px-4 sm:px-6 lg:px-8"
      >
        <DemoRequestForm />
      </section>
    </div>
  );
}
