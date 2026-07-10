import Link from "next/link";
import { MonitorCheck } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "text-foreground inline-flex items-center gap-2 rounded-full py-1 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none",
        className,
      )}
      aria-label="WebMayestro home"
    >
      <MonitorCheck
        className="size-7 text-sky-600 dark:text-sky-300"
        aria-hidden="true"
      />
      <span className="text-sm font-semibold tracking-tight sm:text-base">
        Web<span className="text-sky-600 dark:text-sky-300">Mayestro</span>
      </span>
    </Link>
  );
}
