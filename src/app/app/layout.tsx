import Link from "next/link";

import { signOutAction } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { requireAuthenticatedUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAuthenticatedUser();

  return (
    <div className="bg-background min-h-screen">
      <header className="border-border/70 bg-card/80 border-b">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-foreground text-sm font-semibold">
              WebMayestro App
            </p>
            <p className="text-muted-foreground text-xs">{user.email}</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/app">Dashboard</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/app/inbox">Inbox</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/app/billing">Billing</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/app/integrations">Integrations</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/app/lumi">Lumi</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/app/settings">Automation settings</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/dashboard-demo">Demo dashboard</Link>
            </Button>
            <form action={signOutAction}>
              <Button type="submit" variant="secondary" size="sm">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
