import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { WordPressPortfolioGallery } from "@/components/site/wordpress-portfolio-gallery";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio | WebMayestro",
  path: "/portfolio",
  description:
    "Explore selected WordPress ecommerce and service website work, with live demo links and portfolio-ready gallery previews.",
  keywords: [
    "WordPress portfolio",
    "WooCommerce portfolio",
    "service website design",
    "website gallery",
    "Mesbah Ghalib portfolio",
  ],
});

export default function PortfolioPage() {
  return (
    <div className="pb-16">
      <section className="relative isolate overflow-hidden border-b border-sky-500/10 bg-slate-950">
        <div
          className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_18%,rgba(14,165,233,0.28),transparent_28%),radial-gradient(circle_at_78%_8%,rgba(34,211,238,0.16),transparent_24%),linear-gradient(135deg,#020617_0%,#071524_46%,#020617_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(125,211,252,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.06)_1px,transparent_1px)] bg-[size:48px_48px]"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-4xl space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-sm font-medium text-sky-100 shadow-lg shadow-sky-950/30 backdrop-blur">
              <Sparkles className="size-4" aria-hidden="true" />
              Founder Portfolio
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
                WordPress websites, ecommerce stores, and live demo work.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
                A curated gallery of WordPress ecommerce and service-business
                work, presented with fast previews, dynamic filters, and direct
                links to selected live projects.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#wordpress-gallery">
                  View gallery
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">Discuss a website project</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div id="wordpress-gallery">
        <WordPressPortfolioGallery />
      </div>
    </div>
  );
}
