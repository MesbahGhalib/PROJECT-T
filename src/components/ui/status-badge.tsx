import type { ProductStatus } from "@/config/product-status";
import { cn } from "@/lib/utils";

const statusStyles: Record<ProductStatus, string> = {
  Operational:
    "bg-emerald-500/15 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300",
  MVP: "bg-sky-500/15 text-sky-700 ring-sky-600/20 dark:text-sky-300",
  Beta: "bg-violet-500/15 text-violet-700 ring-violet-600/20 dark:text-violet-300",
  "Under development":
    "bg-amber-500/15 text-amber-700 ring-amber-600/20 dark:text-amber-300",
  Planned:
    "bg-slate-500/15 text-slate-700 ring-slate-600/20 dark:text-slate-300",
  Degraded: "bg-rose-500/15 text-rose-700 ring-rose-600/20 dark:text-rose-300",
  Unknown:
    "bg-slate-500/15 text-slate-700 ring-slate-600/20 dark:text-slate-300",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}
