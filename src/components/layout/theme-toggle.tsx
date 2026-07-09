"use client";

import { SunMoon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <Button
      type="button"
      size="icon"
      variant="secondary"
      onClick={() => setTheme(nextTheme)}
      aria-label="Toggle color theme"
    >
      <SunMoon className="size-4" aria-hidden="true" />
    </Button>
  );
}
