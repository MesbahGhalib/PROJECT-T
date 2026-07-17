import Link from "next/link";
import { LayoutDashboard, LogIn, Sparkles } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  mainNavItems,
  primaryCta,
  signedInAuthCta,
  signedOutAuthCta,
} from "@/config/navigation";
import { getAuthenticatedUser } from "@/lib/auth/session";

export async function SiteHeader() {
  const user = await getAuthenticatedUser();
  const authCta = user ? signedInAuthCta : signedOutAuthCta;
  const AuthIcon = user ? LayoutDashboard : LogIn;

  return (
    <header className="border-border/80 bg-background/90 sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {mainNavItems.map((item) => (
            <Button
              key={item.label}
              asChild
              variant="ghost"
              className="text-muted-foreground text-sm"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            asChild
            variant="secondary"
            className="hidden border-sky-500/70 bg-sky-50 text-sky-800 shadow-sm hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/70 md:inline-flex"
          >
            <Link href={authCta.href}>
              <AuthIcon className="size-4" aria-hidden="true" />
              {authCta.label}
            </Link>
          </Button>
          <Button asChild className="hidden md:inline-flex">
            <Link href={primaryCta.href}>
              <Sparkles className="size-4" aria-hidden="true" />
              {primaryCta.label}
            </Link>
          </Button>
          <MobileNav items={mainNavItems} authCta={authCta} />
        </div>
      </div>
    </header>
  );
}
