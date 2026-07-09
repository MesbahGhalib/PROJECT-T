import { Sparkles } from "lucide-react";

import { companyConfig } from "@/config/company";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms | WebMayestro",
  path: "/terms",
  description:
    "WebMayestro's terms of service explain the beta nature of the product and its limitations.",
});

export default function TermsPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Terms of Service
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro terms of service.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Last updated: {companyConfig.termsLastUpdated}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="space-y-8">
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Beta and Early Access Nature
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro is currently in beta/early access.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Demo Uses Sample Data
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              The interactive demo uses sample data.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              No Guarantee of Uninterrupted Service
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              There is no guarantee of uninterrupted service.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Features May Change
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Features may change without notice.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              No Sensitive Information Should Be Entered
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Do not enter sensitive information like medical records, financial
              records, passwords, or card data.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Acceptable Use
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              Use WebMayestro only for lawful purposes.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Intellectual Property
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              WebMayestro and its content are protected by intellectual property
              laws.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Service Limitations
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              The service is provided as-is with limitations.
            </p>
          </section>
          <section>
            <h2 className="text-foreground text-2xl font-semibold">
              Liability Limitations
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              To the fullest extent permitted by law, WebMayestro is not liable
              for any damages arising from your use of the service.
            </p>
          </section>
        </article>
      </section>
    </div>
  );
}
