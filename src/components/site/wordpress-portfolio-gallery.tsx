"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LayoutGrid, MonitorSmartphone } from "lucide-react";
import { useMemo, useState } from "react";

import {
  livePortfolioLinks,
  type WordPressPortfolioCategory,
  wordpressPortfolioItems,
} from "@/content/wordpress-portfolio";
import { cn } from "@/lib/utils";

const filters: Array<{
  label: string;
  value: "all" | WordPressPortfolioCategory;
}> = [
  { label: "All work", value: "all" },
  { label: "Ecommerce", value: "ecommerce" },
  { label: "Service websites", value: "service" },
];

export function WordPressPortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState<
    "all" | WordPressPortfolioCategory
  >("all");

  const visibleItems = useMemo(
    () =>
      activeFilter === "all"
        ? wordpressPortfolioItems
        : wordpressPortfolioItems.filter(
            (item) => item.category === activeFilter,
          ),
    [activeFilter],
  );

  const ecommerceCount = wordpressPortfolioItems.filter(
    (item) => item.category === "ecommerce",
  ).length;
  const serviceCount = wordpressPortfolioItems.filter(
    (item) => item.category === "service",
  ).length;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <LayoutGrid className="size-4" aria-hidden="true" />
            WordPress Gallery
          </div>
          <div className="space-y-4">
            <h2 className="text-foreground max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Dynamic WordPress work presented like a premium portfolio.
            </h2>
            <p className="text-muted-foreground max-w-2xl text-base leading-7">
              Ecommerce and service-business samples are grouped, filterable,
              and paired with live project links so visitors can quickly scan
              design range and implementation quality.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Ecommerce samples", value: ecommerceCount },
            { label: "Service samples", value: serviceCount },
            { label: "Live demos", value: livePortfolioLinks.length },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-border/80 bg-card/90 rounded-2xl border p-5 shadow-sm"
            >
              <p className="text-foreground text-3xl font-semibold">
                {stat.value}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            aria-pressed={activeFilter === filter.value}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none",
              activeFilter === filter.value
                ? "border-sky-500 bg-sky-600 text-white shadow-sm shadow-sky-900/20"
                : "border-border bg-background text-muted-foreground hover:border-sky-500/50 hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="group border-border/80 bg-card/90 overflow-hidden rounded-2xl border shadow-sm transition hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-xl hover:shadow-slate-950/10 dark:hover:shadow-black/30"
          >
            <div className="relative aspect-[16/11] overflow-hidden bg-slate-950">
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                  {item.category === "ecommerce" ? "Ecommerce" : "Service"}
                </span>
              </div>
            </div>
            <div className="space-y-3 p-5">
              <div>
                <p className="text-sm font-medium text-sky-600 dark:text-sky-300">
                  {item.industry}
                </p>
                <h3 className="text-foreground mt-1 text-lg font-semibold">
                  {item.title}
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-6">
                {item.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
            <MonitorSmartphone className="size-4" aria-hidden="true" />
            Live Website Demos
          </div>
          <h3 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
            Published work links shown as polished proof points.
          </h3>
          <p className="text-muted-foreground text-sm leading-7">
            These demo links stay separate from the screenshot gallery so
            visitors can review live websites directly without losing the visual
            scan of WordPress samples.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {livePortfolioLinks.map((project) => (
            <Link
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border/80 bg-card/90 rounded-2xl border p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-sky-600 dark:text-sky-300">
                    {project.focus}
                  </p>
                  <h4 className="text-foreground mt-1 text-lg font-semibold">
                    {project.title}
                  </h4>
                </div>
                <ExternalLink
                  className="text-muted-foreground mt-1 size-4 shrink-0"
                  aria-hidden="true"
                />
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {project.summary}
              </p>
              <p className="mt-4 text-sm font-medium text-sky-600 dark:text-sky-300">
                Visit demo
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
