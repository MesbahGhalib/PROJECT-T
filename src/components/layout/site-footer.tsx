import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";

import { publicCompanyProfile } from "@/config/company";
import { primaryCta, type NavItem } from "@/config/navigation";
import { visualAssets } from "@/config/visual-assets";
import { Button } from "@/components/ui/button";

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
    <footer className="border-border/80 bg-background border-t">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.4fr]">
          <div className="max-w-xl space-y-6">
            <Image
              src={visualAssets.premiumLogo.src}
              alt={visualAssets.premiumLogo.alt}
              width={visualAssets.premiumLogo.width}
              height={visualAssets.premiumLogo.height}
              sizes="220px"
              loading="eager"
              className="h-14 w-auto rounded-2xl bg-white px-3 py-2 shadow-sm ring-1 ring-slate-200"
            />
            <div className="space-y-3">
              <p className="text-foreground text-lg font-semibold">
                AI front desk automation for service businesses.
              </p>
              <p className="text-muted-foreground max-w-lg text-sm leading-7">
                WebMayestro helps clinics, salons, coaching centers, repair
                shops, and real estate teams capture inquiries, book
                appointments, and follow up without losing leads.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/demo">View demo</Link>
              </Button>
            </div>
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <a
                href={`mailto:${publicCompanyProfile.publicEmail}`}
                className="border-border/70 bg-card/70 hover:text-foreground text-muted-foreground flex items-center gap-3 rounded-2xl border px-4 py-3 transition hover:border-sky-500/40"
              >
                <Mail className="size-4 text-sky-600 dark:text-sky-400" />
                {publicCompanyProfile.publicEmail}
              </a>
              <a
                href={`mailto:${publicCompanyProfile.businessEmail}`}
                className="border-border/70 bg-card/70 hover:text-foreground text-muted-foreground flex items-center gap-3 rounded-2xl border px-4 py-3 transition hover:border-sky-500/40"
              >
                <ShieldCheck className="size-4 text-emerald-700 dark:text-emerald-400" />
                {publicCompanyProfile.businessEmail}
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid gap-8 sm:grid-cols-3 lg:gap-12 lg:justify-self-end"
          >
            {footerGroups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h2 className="text-foreground text-sm font-semibold">
                  {group.title}
                </h2>
                <ul className="space-y-3">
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

        <div className="border-border/70 text-muted-foreground mt-10 flex flex-col gap-4 border-t pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {publicCompanyProfile.startupName}.
            Built for secure, practical automation.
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
