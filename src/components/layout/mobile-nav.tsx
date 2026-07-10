"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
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

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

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
        <div className="border-border/70 mt-6 flex items-center justify-between gap-3 border-t pt-5">
          <Button asChild className="flex-1">
            <Link href={primaryCta.href} onClick={() => setOpen(false)}>
              {primaryCta.label}
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
}
