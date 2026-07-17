import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { DashboardPreview } from "@/components/site/dashboard-preview";
import { DemoPreview } from "@/components/site/demo-preview";
import { LazyVideoVisual } from "@/components/site/lazy-video-visual";
import {
  VisualAsset,
  VisualFeatureSection,
} from "@/components/site/visual-asset";
import { Button } from "@/components/ui/button";
import {
  currentLimitations,
  currentSupportedWorkflows,
  useCases,
  workflowSteps,
} from "@/content/site-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Product | WebMayestro",
  path: "/product",
  description:
    "Learn about WebMayestro, an AI front desk automation product for clinics, salons, coaching centers, repair shops, and local service teams.",
});

export default function ProductPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Product overview
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              AI Front Desk Automation for Service Businesses
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              WebMayestro helps service businesses capture leads, book
              appointments, and automate customer follow-ups from one simple
              dashboard.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/beta#early-access-form">
                Request Early Access
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/demo">Try Interactive Demo</Link>
            </Button>
          </div>
        </div>
        <div className="flex-1">
          <LazyVideoVisual
            label="Product Flow"
            posterSrc="/webmayestro-visuals/video-poster-lead-capture.jpg"
            videoSrc="/videos/WebMayestro_AI_SaaS_video.mp4"
          />
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Who it serves
            </p>
            <h2 className="text-foreground mt-3 text-2xl font-semibold">
              Designed for service businesses that need faster intake.
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {useCases.map((item) => (
                <div key={item.slug} className="bg-background rounded-2xl p-4">
                  <p className="text-foreground font-medium">{item.title}</p>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {item.audience}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Problem
            </p>
            <h2 className="text-foreground mt-3 text-2xl font-semibold">
              Front-desk work breaks when every inquiry needs a manual reply.
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro focuses on missed inquiries, slow response times,
              manual appointment coordination, and follow-up work that slips
              between inboxes, phone calls, and spreadsheets.
            </p>
          </article>
        </div>
      </section>

      <VisualFeatureSection
        asset="leadCaptureForm"
        eyebrow="Lead Capture"
        title="Capture inquiries before they disappear into inboxes and missed calls."
        description="The lead capture visual shows the website intake layer that turns visitor context into a structured front-desk record."
      />

      <VisualFeatureSection
        asset="appointmentBooking"
        eyebrow="Booking Flow"
        title="Move qualified inquiries toward appointment windows."
        description="WebMayestro presents booking as a guided next step for service teams, not a disconnected calendar widget."
        reverse
      />

      <VisualFeatureSection
        asset="followUpAutomation"
        eyebrow="Follow-up Layer"
        title="Keep follow-up work visible after the first response."
        description="The follow-up visual supports reminders, customer re-engagement, and sales recovery without adding fake automation claims."
      />

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Workflow
          </p>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
            How the product works
          </h2>
          <p className="text-muted-foreground text-base leading-7">
            The current MVP workflow moves from inquiry capture to appointment
            booking and follow-up visibility in one experience.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {workflowSteps.map((step, index) => (
            <article
              key={step}
              className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm"
            >
              <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
                Step {index + 1}
              </p>
              <p className="text-foreground mt-3 text-sm leading-7 font-medium">
                {step}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <VisualAsset asset="workflowJourney" className="lg:col-span-2" />
          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Current MVP capabilities
            </p>
            <ul className="text-muted-foreground mt-5 space-y-3 text-sm leading-7">
              {currentSupportedWorkflows.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </article>
          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Planned capabilities
            </p>
            <ul className="text-muted-foreground mt-5 space-y-3 text-sm leading-7">
              <li>• Real email automation after the MVP hardening phase</li>
              <li>• Production CRM dashboard and operational tooling</li>
              <li>
                • Future WhatsApp and SMS integrations after technical review
              </li>
              <li>
                • Optional external AI provider behind explicit configuration
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <DemoPreview />
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <DashboardPreview />
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Beta limitations
          </p>
          <ul className="text-muted-foreground mt-5 space-y-3 text-sm leading-7">
            {currentLimitations.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
