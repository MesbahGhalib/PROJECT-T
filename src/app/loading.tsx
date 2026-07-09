export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-7xl items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="border-border/80 bg-card/90 rounded-3xl border px-6 py-8 text-center shadow-sm">
        <div
          className="mx-auto size-10 animate-spin rounded-full border-2 border-sky-200 border-t-sky-600 dark:border-slate-700 dark:border-t-sky-300"
          aria-hidden="true"
        />
        <p className="text-muted-foreground mt-4 text-sm">
          Loading the current WebMayestro view...
        </p>
      </div>
    </div>
  );
}
