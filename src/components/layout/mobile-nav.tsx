"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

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
  return (
    <Sheet>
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
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Navigate WebMayestro</SheetTitle>
          <SheetDescription>
            Product-first navigation for the current foundation build.
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-6" />
        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-2">
          {items.map((item) => (
            <Button
              key={item.label}
              asChild
              variant="ghost"
              className="justify-start rounded-2xl px-3 text-base"
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="mt-6 flex items-center justify-between gap-3">
          <Button asChild className="flex-1">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
}
