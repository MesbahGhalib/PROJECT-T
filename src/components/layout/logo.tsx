import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 rounded-full px-2 py-1 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
    >
      <span className="flex size-10 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-lg shadow-sky-600/25 dark:bg-sky-400 dark:text-slate-950">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="size-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 12.5L20 6l12 6.5v15L20 34 8 27.5v-15Z"
            stroke="currentColor"
            strokeWidth="2.6"
          />
          <path
            d="M13 16h14M13 21h10M13 26h8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.6"
          />
        </svg>
      </span>
      <span>
        <span className="block text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
          WebMayestro
        </span>
        <span className="text-muted-foreground block text-sm">
          AI Front Desk Automation
        </span>
      </span>
    </Link>
  );
}
