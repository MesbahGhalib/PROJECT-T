import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { publicCompanyProfile } from "@/config/company";
import { primaryCta, type NavItem } from "@/config/navigation";

const footerGroups: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Product",
    items: [
      { label: "Product", href: "/product" },
      { label: "Demo", href: "/demo" },
      { label: "Use Cases", href: "/use-cases" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Updates", href: "/updates" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Trust",
    items: [
      { label: "Security", href: "/security" },
      { label: "Data Handling", href: "/data-handling" },
      { label: "Status", href: "/status" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-border/80 bg-muted/30 border-t">
      <div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-36 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-2xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
              <Logo className="px-0" />
              <div className="border-border bg-background inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium text-emerald-700 shadow-sm dark:text-emerald-300">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Secure intake, clear follow-up
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-foreground max-w-2xl text-xl font-semibold tracking-tight sm:text-2xl">
                AI front desk automation for service businesses that cannot
                afford missed leads.
              </p>
              <p className="text-muted-foreground max-w-2xl text-sm leading-7 sm:text-base">
                Capture inquiries, guide appointment requests, and keep
                follow-up visible from one workspace built for clinics, salons,
                coaching centers, repair shops, and real-estate teams.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="sm:w-fit">
                <Link href={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" className="sm:w-fit">
                <Link href="/demo">
                  View demo
                  <CalendarCheck className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-3 text-sm md:grid-cols-2">
              <a
                href={`mailto:${publicCompanyProfile.publicEmail}`}
                className="border-border bg-background hover:text-foreground text-muted-foreground flex min-w-0 items-center gap-3 rounded-lg border px-4 py-3 shadow-sm transition hover:border-sky-500/50"
              >
                <Mail
                  className="size-4 shrink-0 text-sky-600 dark:text-sky-400"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {publicCompanyProfile.publicEmail}
                </span>
              </a>
              <a
                href={`mailto:${publicCompanyProfile.businessEmail}`}
                className="border-border bg-background hover:text-foreground text-muted-foreground flex min-w-0 items-center gap-3 rounded-lg border px-4 py-3 shadow-sm transition hover:border-emerald-500/50"
              >
                <ShieldCheck
                  className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {publicCompanyProfile.businessEmail}
                </span>
              </a>
            </div>
          </div>

          <div className="grid content-start gap-7">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border-border bg-background rounded-lg border p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Bot className="size-4 text-sky-600 dark:text-sky-300" />
                  Lumi guide
                </div>
                <p className="text-muted-foreground text-sm leading-6">
                  Ask public product, pricing, demo, and security questions
                  from any page.
                </p>
              </div>
              <div className="border-border bg-background rounded-lg border p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Sparkles className="size-4 text-amber-700 dark:text-amber-300" />
                  Early access
                </div>
                <p className="text-muted-foreground text-sm leading-6">
                  Active as an MVP with honest setup status and no unsupported
                  production claims.
                </p>
              </div>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-row flex-wrap items-start gap-x-8 gap-y-7 sm:justify-between lg:gap-8"
            >
              {footerGroups.map((group, index) => (
                <div
                  key={group.title}
                  className={
                    index === 2
                      ? "min-w-0 flex-1 basis-full space-y-3 sm:min-w-32 sm:basis-0"
                      : "min-w-32 flex-1 basis-[calc(50%-1rem)] space-y-3 sm:basis-0"
                  }
                >
                  <h2 className="text-foreground text-sm font-semibold">
                    {group.title}
                  </h2>
                  <ul
                    className={
                      index === 2
                        ? "grid grid-cols-2 gap-x-6 gap-y-2.5 sm:block sm:space-y-2.5"
                        : "space-y-2.5"
                    }
                  >
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="text-muted-foreground hover:text-foreground text-sm transition"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-border/70 text-muted-foreground mt-10 flex flex-col gap-4 border-t pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="leading-6">
            Copyright {new Date().getFullYear()}{" "}
            {publicCompanyProfile.startupName}. Built for secure, practical
            automation.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/architecture" className="hover:text-foreground">
              Architecture
            </Link>
            <Link href="/cloud-usage" className="hover:text-foreground">
              Cloud usage
            </Link>
            {publicCompanyProfile.founderPortfolioUrl ? (
              <Link
                href={publicCompanyProfile.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                Founder portfolio
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
