import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VisualAsset } from "@/components/site/visual-asset";
import { useCases } from "@/content/site-content";
import { createPageMetadata } from "@/lib/metadata";

interface UseCasePageProps {
  params: Promise<{ category: string }>;
}

function findUseCase(category: string) {
  return useCases.find((useCase) => useCase.slug === category);
}

export function generateStaticParams() {
  return useCases.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: UseCasePageProps): Promise<Metadata> {
  const { category } = await params;
  const useCase = findUseCase(category);

  if (!useCase) {
    return {};
  }

  return createPageMetadata({
    title: `${useCase.title} | WebMayestro Use Cases`,
    description: useCase.problem,
    path: `/use-cases/${useCase.slug}`,
  });
}

export default async function UseCasePage({ params }: UseCasePageProps) {
  const { category } = await params;
  const useCase = findUseCase(category);

  if (!useCase) {
    notFound();
  }

  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            {useCase.title}
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro for {useCase.title}
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              {useCase.audience}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/demo">
                Try Interactive Demo
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/beta#early-access-form">Request Early Access</Link>
            </Button>
          </div>
        </div>
        <div className="flex-1">
          <VisualAsset asset="serviceUseCases" priority />
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Business Problem
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              {useCase.problem}
            </p>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              Example Inquiry
            </h2>
            <p className="text-muted-foreground border-border/70 bg-background mt-4 rounded-2xl border p-4 text-sm leading-7">
              {useCase.exampleInquiry}
            </p>
          </article>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">Workflow</h2>
            <ol className="text-muted-foreground mt-4 list-decimal space-y-2 pl-5 text-sm leading-7">
              {useCase.workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">Benefit</h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              {useCase.benefit}
            </p>
          </article>
          <article className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm">
            <h2 className="text-foreground text-2xl font-semibold">
              MVP Limitation
            </h2>
            <p className="text-muted-foreground mt-4 text-sm leading-7">
              {useCase.limitation}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
