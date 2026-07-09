import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type NoticeVariant = "info" | "success" | "warning";

const styles: Record<NoticeVariant, { wrapper: string; icon: ReactNode }> = {
  info: {
    wrapper: "border-sky-500/25 bg-sky-500/8 text-sky-950 dark:text-sky-100",
    icon: <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />,
  },
  success: {
    wrapper:
      "border-emerald-500/25 bg-emerald-500/8 text-emerald-950 dark:text-emerald-100",
    icon: (
      <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
    ),
  },
  warning: {
    wrapper:
      "border-amber-500/25 bg-amber-500/10 text-amber-950 dark:text-amber-100",
    icon: <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />,
  },
};

export function InlineNotice({
  title,
  children,
  variant = "info",
}: {
  title: string;
  children: ReactNode;
  variant?: NoticeVariant;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl border px-4 py-4 shadow-sm",
        styles[variant].wrapper,
      )}
      role={variant === "warning" ? "alert" : "status"}
    >
      {styles[variant].icon}
      <div className="space-y-1 text-sm leading-6">
        <p className="font-semibold">{title}</p>
        <div className="text-current/90">{children}</div>
      </div>
    </div>
  );
}
