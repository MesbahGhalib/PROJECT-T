import Link from "next/link";

import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Page not found | WebMayestro",
  description: "The requested WebMayestro page was not found.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl items-center justify-center px-4 py-20 sm:px-6">
      <div className="border-border/80 bg-card/90 rounded-[2rem] border p-8 text-center shadow-lg shadow-slate-950/5 dark:shadow-black/20">
        <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
          404
        </p>
        <h1 className="text-foreground mt-4 text-3xl font-semibold tracking-tight">
          We could not find that page.
        </h1>
        <p className="text-muted-foreground mt-4 text-sm leading-7">
          Check the address, return to the homepage, or contact WebMayestro if
          you expected to find product information here.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">Back to homepage</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/#contact">Contact WebMayestro</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
