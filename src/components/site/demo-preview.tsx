"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { useCases } from "@/content/site-content";
import { VisualAsset } from "@/components/site/visual-asset";
import type { VisualAssetKey } from "@/config/visual-assets";

const defaultSlug = useCases[0].slug;
const previewAssets: Record<(typeof useCases)[number]["slug"], VisualAssetKey> =
  {
    clinics: "clinicAutomation",
    salons: "salonAutomation",
    "coaching-centers": "coachingAutomation",
    "repair-shops": "repairAutomation",
    "real-estate": "realEstateAutomation",
  };

export function DemoPreview() {
  const [selectedSlug, setSelectedSlug] = useState(defaultSlug);

  const selectedCase = useMemo(
    () => useCases.find((item) => item.slug === selectedSlug) ?? useCases[0],
    [selectedSlug],
  );

  return (
    <section
      className="border-border/80 bg-card/95 rounded-[2rem] border p-6 shadow-sm"
      aria-labelledby="demo-preview-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Demo Preview
          </p>
          <h2
            id="demo-preview-title"
            className="text-foreground text-2xl font-semibold"
          >
            Explore the current front-desk interaction style.
          </h2>
          <p className="text-muted-foreground max-w-2xl text-sm leading-7">
            This preview uses the same business-specific inquiry and response
            patterns as the interactive demo. Production persistence requires
            the documented Supabase setup.
          </p>
        </div>
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-600/20 ring-inset dark:text-amber-300">
          Demo environment using sample data.
        </span>
      </div>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Business type preview"
      >
        {useCases.map((item) => (
          <Button
            key={item.slug}
            type="button"
            variant={selectedSlug === item.slug ? "default" : "secondary"}
            size="sm"
            role="tab"
            aria-selected={selectedSlug === item.slug}
            onClick={() => setSelectedSlug(item.slug)}
          >
            {item.shortLabel}
          </Button>
        ))}
      </div>

      <div className="mt-6">
        <VisualAsset
          key={selectedCase.slug}
          asset={previewAssets[selectedCase.slug]}
          className="rounded-3xl bg-slate-950 transition-all duration-300"
          imageClassName="aspect-square object-cover object-top sm:aspect-[16/9]"
          sizes="(max-width: 768px) 100vw, 1100px"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="bg-background rounded-3xl p-5">
          <h3 className="text-foreground text-lg font-semibold">
            Example inquiry
          </h3>
          <p className="text-muted-foreground mt-3 text-sm leading-7">
            {selectedCase.exampleInquiry}
          </p>
        </article>
        <article className="bg-background rounded-3xl p-5">
          <h3 className="text-foreground text-lg font-semibold">
            Current front-desk response pattern
          </h3>
          <ul className="text-muted-foreground mt-3 space-y-3 text-sm leading-7">
            {selectedCase.workflow.map((step) => (
              <li key={step} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full bg-sky-500"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
