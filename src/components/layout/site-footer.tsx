import Link from "next/link";
import Image from "next/image";

import { publicCompanyProfile } from "@/config/company";
import { footerNavItems } from "@/config/navigation";
import { visualAssets } from "@/config/visual-assets";

export function SiteFooter() {
  return (
    <footer className="border-border/80 bg-card/60 border-t">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Image
            src={visualAssets.premiumLogo.src}
            alt={visualAssets.premiumLogo.alt}
            width={visualAssets.premiumLogo.width}
            height={visualAssets.premiumLogo.height}
            sizes="260px"
            className="h-14 w-auto rounded-2xl bg-white px-3 py-2"
          />
          <p className="text-muted-foreground max-w-2xl text-sm leading-7">
            Founder-built MVP foundation for AI front desk automation that helps
            service businesses capture leads, book appointments, and automate
            follow-ups.
          </p>
          <div className="text-muted-foreground flex flex-col gap-2 text-sm">
            <a
              href={`mailto:${publicCompanyProfile.publicEmail}`}
              className="hover:text-foreground transition"
            >
              {publicCompanyProfile.publicEmail}
            </a>
            <a
              href={`mailto:${publicCompanyProfile.businessEmail}`}
              className="hover:text-foreground transition"
            >
              {publicCompanyProfile.businessEmail}
            </a>
          </div>
        </div>
        <nav aria-label="Footer" className="grid gap-3 sm:grid-cols-2">
          {footerNavItems.map((item) => {
            const external = item.href.startsWith("http");
            const props = external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : undefined;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="text-muted-foreground hover:text-foreground text-sm transition"
                {...props}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
