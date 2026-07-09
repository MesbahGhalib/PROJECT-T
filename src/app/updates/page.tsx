import { Sparkles } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { updateRecords } from "@/content/site-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Updates | WebMayestro",
  path: "/updates",
  description: "View WebMayestro product updates and release notes.",
});

const publishedRecords = updateRecords
  .filter((record) => record.status === "published" && record.publishedAt)
  .sort((left, right) => {
    return (
      new Date(right.publishedAt ?? 0).getTime() -
      new Date(left.publishedAt ?? 0).getTime()
    );
  });

export default function UpdatesPage() {
  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="size-4" aria-hidden="true" />
            Updates
          </div>
          <div className="space-y-5">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              WebMayestro product updates.
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
              Public release notes appear here only after a record has a real
              publication date.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {publishedRecords.length === 0 ? (
          <EmptyState
            title="No public product updates yet"
            description="Draft product updates exist internally, but none have been published with a confirmed publication date yet."
            action={
              <Button asChild variant="secondary">
                <Link href="/contact">Ask for the current roadmap</Link>
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {publishedRecords.map((record) => (
              <article
                key={record.slug}
                className="border-border/80 bg-card/90 rounded-3xl border p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-foreground text-xl font-semibold">
                    {record.title}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    {new Date(record.publishedAt as string).toLocaleDateString(
                      undefined,
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </p>
                </div>
                <p className="text-muted-foreground mt-3 text-sm leading-7">
                  {record.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
