import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { companyConfig } from "@/config/company";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy | WebMayestro",
  path: "/privacy",
  description:
    "WebMayestro's privacy policy explains what information we collect and how we use it.",
});

export default function PrivacyPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Privacy Policy
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro privacy policy.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Last updated: {companyConfig.privacyLastUpdated}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="space-y-8">
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Introduction
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro is currently a founder-operated software project
              managed by {companyConfig.founderPublicName}.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              What Information We Collect
            </h2>
            <div className="mt-4 space-y-4">
              <div className="border-border/70 bg-background rounded-2xl p-4">
                <h3 className="text-foreground font-semibold">Waitlist Data</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-7">
                  Name, email, business type, website (optional), message
                  (optional), consent.
                </p>
              </div>
              <div className="border-border/70 bg-background rounded-2xl p-4">
                <h3 className="text-foreground font-semibold">
                  Demo Request Data
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-7">
                  Name, email, company (optional), business type, use case,
                  preferred time (optional), consent.
                </p>
              </div>
              <div className="border-border/70 bg-background rounded-2xl p-4">
                <h3 className="text-foreground font-semibold">Contact Data</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-7">
                  Name, email, subject, message, consent.
                </p>
              </div>
              <div className="border-border/70 bg-background rounded-2xl p-4">
                <h3 className="text-foreground font-semibold">
                  Temporary Demo Session Data
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-7">
                  Demo session ID, customer name, email (optional), phone
                  (optional), service needed, business type, status, source,
                  appointment date, appointment time, service, follow-up type,
                  follow-up message, follow-up status, scheduled time
                  (optional), sent time (optional).
                </p>
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              How We Use It
            </h2>
            <ul className="text-muted-foreground mt-4 space-y-2 text-sm leading-7">
              <li>• To communicate with you about WebMayestro</li>
              <li>• To provide the interactive demo</li>
              <li>• To improve the product</li>
            </ul>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Retention Period
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Waitlist, demo request, and contact data are retained until you
              request deletion. Temporary demo session data is retained for{" "}
              {companyConfig.demoRetentionHours} hours by default.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              No Sale of Personal Information
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              We do not sell your personal information.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              No Advertising-data Sharing
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              We do not share your personal information for advertising
              purposes.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Deletion Request Process
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              To request deletion of your data, contact{" "}
              {companyConfig.publicEmail}.
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </section>
        </article>
      </section>
    </div>
  );
}
