"use client";

import Link from "next/link";
import { LayoutDashboard, LogIn, Menu, Sparkles } from "lucide-react";
import { useState } from "react";

import { primaryCta, type NavItem } from "@/config/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export function MobileNav({
  items,
  authCta,
}: {
  items: NavItem[];
  authCta: NavItem;
}) {
  const [open, setOpen] = useState(false);
  const AuthIcon = authCta.href === "/app" ? LayoutDashboard : LogIn;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="secondary"
          className="md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="size-4" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[min(88vw,24rem)] p-5 sm:p-6">
        <SheetHeader>
          <SheetTitle>WebMayestro</SheetTitle>
          <SheetDescription>
            AI front desk automation for service businesses.
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-6" />
        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-2">
          {items.map((item) => (
            <Button
              key={item.label}
              asChild
              variant="ghost"
              className="h-12 justify-start rounded-xl px-3 text-base"
            >
              <Link href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="border-border/70 mt-6 grid gap-3 border-t pt-5">
          <Button
            asChild
            variant="secondary"
            className="h-12 border-sky-500/70 bg-sky-50 text-sky-800 shadow-sm hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/70"
          >
            <Link href={authCta.href} onClick={() => setOpen(false)}>
              <AuthIcon className="size-4" aria-hidden="true" />
              {authCta.label}
            </Link>
          </Button>
          <Button asChild className="h-12">
            <Link href={primaryCta.href} onClick={() => setOpen(false)}>
              <Sparkles className="size-4" aria-hidden="true" />
              {primaryCta.label}
            </Link>
          </Button>
          <div className="flex justify-end">
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
