import Link from "next/link";
import { Mail, Sparkles } from "lucide-react";

import { ContactForm } from "@/components/forms/ContactForm";
import { VisualAsset } from "@/components/site/visual-asset";
import { Button } from "@/components/ui/button";
import { publicCompanyProfile } from "@/config/company";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact | WebMayestro",
  path: "/contact",
  description:
    "Contact WebMayestro for early access, demo requests, or general inquiries.",
});

export default function ContactPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Contact
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Contact WebMayestro.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Get in touch for early access, demo requests, or product questions
              about the AI front desk workflow.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/demo">Request Demo</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/beta#early-access-form">Join Early Access</Link>
            </Button>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="leadCaptureForm" priority />
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />

          <div className="space-y-6">
            <div className="grid gap-4">
              <a
                href={`mailto:${publicCompanyProfile.publicEmail}`}
                className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm transition hover:border-sky-500/40 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <Mail
                    className="size-6 text-sky-600 dark:text-sky-300"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-foreground text-lg font-semibold">
                      Public Contact
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm leading-7">
                      {publicCompanyProfile.publicEmail}
                    </p>
                  </div>
                </div>
              </a>
              <a
                href={`mailto:${publicCompanyProfile.businessEmail}`}
                className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm transition hover:border-sky-500/40 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <Mail
                    className="size-6 text-sky-600 dark:text-sky-300"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-foreground text-lg font-semibold">
                      Founder Inbox
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm leading-7">
                      {publicCompanyProfile.businessEmail}
                    </p>
                  </div>
                </div>
              </a>
            </div>

            <div className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
              <h2 className="text-foreground text-lg font-semibold">
                What to send
              </h2>
              <ul className="text-muted-foreground mt-4 space-y-3 text-sm leading-7">
                <li>
                  Early-access requests from clinics, salons, and local service
                  teams
                </li>
                <li>Questions about the sample demo workflow and dashboard</li>
                <li>
                  Feedback on lead capture, scheduling, and follow-up automation
                </li>
              </ul>
            </div>

            <div className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
              <h2 className="text-foreground text-lg font-semibold">
                Before you submit
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-7">
                Please do not include passwords, payment details, medical
                records, or other sensitive information. WebMayestro is still an
                MVP and the demo environment uses sample data.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
