import {
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { DashboardPreview } from "@/components/site/dashboard-preview";
import { DemoPreview } from "@/components/site/demo-preview";
import { HeroVideoBackground } from "@/components/site/hero-video-background";
import { VisualFeatureSection } from "@/components/site/visual-asset";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { publicCompanyProfile } from "@/config/company";
import { productStatusConfig } from "@/config/product-status";
import {
  currentLimitations,
  currentSupportedWorkflows,
  homepageProblems,
  homepageSolutions,
  useCases,
  workflowSteps,
} from "@/content/site-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "WebMayestro | AI Front Desk Automation for Service Businesses",
  description:
    "WebMayestro helps service businesses capture leads, book appointments, and automate customer follow-ups from one simple dashboard.",
});

const roadmapPreview = [
  {
    title: "Website and core pages",
    status: productStatusConfig.publicWebsite,
  },
  { title: "Forms and intake flows", status: productStatusConfig.forms },
  {
    title: "Interactive demo workflow",
    status: productStatusConfig.interactiveDemo,
  },
  { title: "Demo dashboard", status: productStatusConfig.dashboardDemo },
] as const;

export default function Home() {
  return (
    <div className="pb-16">
      <section className="relative isolate overflow-hidden border-b border-sky-400/15 bg-slate-950">
        <HeroVideoBackground
          posterSrc="/webmayestro-visuals/video-poster-homepage-brain.jpg"
          videoSrc="/videos/hero-loop.mp4"
        />
        <div
          className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_54%_48%,rgba(14,165,233,0.04),transparent_23%),linear-gradient(90deg,rgba(2,6,23,0.97)_0%,rgba(2,6,23,0.84)_24%,rgba(2,6,23,0.26)_42%,rgba(2,6,23,0.08)_66%,rgba(2,6,23,0.28)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(125,211,252,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.05)_1px,transparent_1px)] bg-[size:48px_48px]"
          aria-hidden="true"
        />
        <div className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-[2048px] px-4 pt-16 pb-14 sm:px-6 lg:items-center lg:px-28 lg:pt-24 lg:pb-20">
          <div className="max-w-xl space-y-7 lg:max-w-[30rem]">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-sm font-medium text-sky-100 shadow-lg shadow-sky-950/30 backdrop-blur">
              <Sparkles className="size-4" aria-hidden="true" />
              Bootstrapped MVP
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.05rem] lg:leading-[1.04]">
                AI Front Desk Automation for Service Businesses
              </h1>
              <p className="max-w-lg text-lg leading-8 text-slate-200 sm:text-xl">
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
            <p className="text-sm leading-7 text-slate-300">
              Bootstrapped MVP - Built for clinics, salons, coaching centers,
              repair shops, and local service teams
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Business Problems
          </p>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
            Service teams lose revenue when front-desk work stays manual.
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {homepageProblems.map((problem) => (
            <article
              key={problem}
              className="border-border/80 bg-card/90 rounded-3xl border p-5 shadow-sm"
            >
              <p className="text-foreground text-base font-medium">{problem}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Product Solution
          </p>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
            One workflow for inquiries, bookings, and follow-ups.
          </h2>
          <p className="text-muted-foreground text-base leading-7">
            WebMayestro keeps the front-desk journey clear: respond faster,
            guide visitors to an appointment, and keep follow-ups visible from a
            single dashboard.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {homepageSolutions.map((solution) => (
            <article
              key={solution}
              className="border-border/80 bg-card/90 rounded-3xl border p-5 shadow-sm"
            >
              <h3 className="text-foreground text-base font-semibold">
                {solution}
              </h3>
            </article>
          ))}
        </div>
      </section>

      <VisualFeatureSection
        asset="leadCaptureForm"
        eyebrow="Lead Capture"
        title="Turn website inquiries into structured leads."
        description="The intake experience shows how a visitor request can become a clean lead record with contact details, service intent, and next-step context."
      />

      <VisualFeatureSection
        asset="appointmentBooking"
        eyebrow="Appointment Booking"
        title="Guide customers toward the next available booking step."
        description="The booking visual supports the core WebMayestro promise: fewer missed requests, clearer appointment windows, and faster front-desk response."
        reverse
      />

      <VisualFeatureSection
        asset="followUpAutomation"
        eyebrow="Follow-up Automation"
        title="Keep pending customers visible after the first inquiry."
        description="Follow-up automation keeps the sales recovery work visible without pretending that production automation is live before configuration is verified."
      />

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Automation Ready
          </p>
          <h2 className="text-foreground mt-3 text-2xl font-semibold">
            n8n-ready automation event dispatch
          </h2>
          <p className="text-muted-foreground mt-3 max-w-3xl text-sm leading-7">
            WebMayestro can dispatch signed server-side automation events for
            inquiries, bookings, and follow-up creation. This is presented as
            n8n-ready automation event dispatch and does not imply live
            production workflows unless configuration is verified.
          </p>
        </article>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <DemoPreview />
      </section>

      <VisualFeatureSection
        asset="serviceUseCases"
        eyebrow="Service Business Use Cases"
        title="A visual system for clinics, salons, coaching centers, repair shops, and real estate."
        description="WebMayestro is positioned around appointment-driven local service teams, so the use-case imagery reinforces the actual audience instead of generic AI decoration."
        reverse
      />

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Use Cases
          </p>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for appointment-driven service businesses.
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {useCases.map((item) => (
            <Link
              key={item.slug}
              href={`/use-cases/${item.slug}`}
              className="border-border/80 bg-card/90 rounded-3xl border p-5 shadow-sm transition hover:border-sky-500/40 hover:shadow-md"
            >
              <h3 className="text-foreground text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-7">
                {item.audience}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Product Workflow
            </p>
            <h2 className="text-foreground mt-3 text-2xl font-semibold">
              What the MVP can do right now
            </h2>
            <ul className="text-muted-foreground mt-5 space-y-3 text-sm leading-7">
              {currentSupportedWorkflows.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-sky-600 dark:text-sky-300"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Current Limitations
            </p>
            <h2 className="text-foreground mt-3 text-2xl font-semibold">
              What is still being improved
            </h2>
            <ul className="text-muted-foreground mt-5 space-y-3 text-sm leading-7">
              {currentLimitations.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-amber-500"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="border-border/80 bg-card/90 mt-6 rounded-[2rem] border p-6 shadow-sm">
          <h2 className="text-foreground text-2xl font-semibold">
            How the front-desk workflow works
          </h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {workflowSteps.map((step, index) => (
              <li
                key={step}
                className="bg-background rounded-3xl p-5 text-sm leading-7"
              >
                <span className="text-sky-600 dark:text-sky-300">
                  Step {index + 1}
                </span>
                <p className="text-foreground mt-2 font-medium">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <DashboardPreview />
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Roadmap Preview
            </p>
            <h2 className="text-foreground mt-3 text-2xl font-semibold">
              Honest progress without fake launch claims
            </h2>
            <div className="mt-6 space-y-3">
              {roadmapPreview.map((item) => (
                <div
                  key={item.title}
                  className="bg-background flex items-center justify-between gap-4 rounded-2xl p-4"
                >
                  <p className="text-foreground font-medium">{item.title}</p>
                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Button asChild variant="secondary">
                <Link href="/roadmap">View full roadmap</Link>
              </Button>
            </div>
          </article>

          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Founder Credibility
            </p>
            <h2 className="text-foreground mt-3 text-2xl font-semibold">
              Founder-built and product-focused
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro is built by Mesbah Ghalib, a MERN Stack Developer
              working with React, Node.js, Express, MongoDB, Firebase, Supabase,
              and automation-focused web applications.
            </p>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              The product is bootstrapped, self-funded, pre-seed, and presented
              as a founder-operated software project rather than an agency or
              consultancy.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link
                  href={publicCompanyProfile.founderPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View founder portfolio
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/about">Read the about page</Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Security Preview
            </p>
            <ul className="text-muted-foreground mt-4 space-y-3 text-sm leading-7">
              {[
                "Secure server-side actions handle the current data workflows.",
                "Security headers are configured for HTTPS-first delivery through Vercel and Cloudflare.",
                "The MVP avoids collecting passwords, payment details, or protected medical information.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <ShieldCheck
                    className="mt-1 size-4 shrink-0 text-sky-600 dark:text-sky-300"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button asChild variant="secondary">
                <Link href="/security">Review security details</Link>
              </Button>
            </div>
          </article>

          <article className="border-border/80 bg-card/90 rounded-[2rem] border p-6 shadow-sm">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Data Handling Preview
            </p>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro collects only the information needed for waitlist,
              demo-request, contact, and temporary demo-session workflows. The
              product keeps demo data temporary and points visitors to the
              privacy, terms, and data-handling pages before claiming more.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link href="/data-handling">View data handling</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/privacy">Read privacy details</Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <article className="border-border/80 bg-card/90 rounded-[2rem] border p-8 shadow-lg shadow-slate-950/5 dark:shadow-black/20">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Beta Access
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Join early access while the MVP is still evolving.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-3xl text-base leading-7">
            Early access is free, pilot capacity is limited, and feedback helps
            shape the product roadmap. The beta remains honest about current
            limitations and does not ask for sensitive information.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/beta#early-access-form">Request Early Access</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </article>
      </section>

      <section
        id="contact"
        className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <article className="border-border/80 bg-card/90 rounded-[2rem] border p-8 shadow-lg shadow-slate-950/5 dark:shadow-black/20">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Contact
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Talk to the founder and try the workflow yourself.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-3xl text-base leading-7">
            Product questions go through the confirmed domain emails only. No
            phone number or physical address is shown because those details are
            not confirmed in the source specification.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${publicCompanyProfile.publicEmail}`}
              className="border-border bg-background rounded-3xl border p-5 transition hover:border-sky-500/40 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Mail
                  className="size-5 text-sky-600 dark:text-sky-300"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-foreground font-semibold">
                    Public contact
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {publicCompanyProfile.publicEmail}
                  </p>
                </div>
              </div>
            </a>
            <a
              href={`mailto:${publicCompanyProfile.businessEmail}`}
              className="border-border bg-background rounded-3xl border p-5 transition hover:border-sky-500/40 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Mail
                  className="size-5 text-sky-600 dark:text-sky-300"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-foreground font-semibold">Founder inbox</p>
                  <p className="text-muted-foreground text-sm">
                    {publicCompanyProfile.businessEmail}
                  </p>
                </div>
              </div>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Open contact form</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/demo">Try interactive demo</Link>
            </Button>
          </div>
        </article>
      </section>
    </div>
  );
}
