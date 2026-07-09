"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary triggered", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
          <div className="border-border/80 bg-card/90 rounded-[2rem] border p-8 shadow-lg shadow-slate-950/5 dark:shadow-black/20">
            <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
              Global error
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">
              Something went wrong in this view.
            </h1>
            <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-7">
              The app hides internal implementation details and offers a safe
              retry path instead of exposing stack traces.
            </p>
            <div className="mt-6 flex justify-center">
              <Button type="button" onClick={() => reset()}>
                Try again
              </Button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
