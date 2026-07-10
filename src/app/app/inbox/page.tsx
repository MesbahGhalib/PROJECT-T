import Link from "next/link";

import { CrmInbox } from "@/app/app/inbox/crm-inbox";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { countOpenCrmLeads, loadCrmInbox } from "@/lib/crm";
import { createPageMetadata } from "@/lib/metadata";
import { Inbox, Users } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Lead Inbox | WebMayestro",
  path: "/app/inbox",
  description: "Tenant-isolated operational lead inbox for WebMayestro.",
  noIndex: true,
});

export default async function CrmInboxPage() {
  const organizationId = await getCurrentOrganizationId();
  const inbox = await loadCrmInbox(organizationId ?? undefined);
  const openLeadCount = countOpenCrmLeads(inbox.leads);

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1.5 text-sm font-medium text-sky-700 dark:text-sky-300">
            <Inbox className="size-4" aria-hidden="true" />
            CRM inbox
          </div>
          <div>
            <h1 className="text-foreground text-3xl font-semibold sm:text-4xl">
              Inbound leads
            </h1>
            <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-7">
              Website submissions and workspace-owned demo inquiries, isolated
              to this organization.
            </p>
          </div>
        </div>
        <Button asChild variant="secondary">
          <Link href="/app">Back to dashboard</Link>
        </Button>
      </div>

      {inbox.error ? (
        <div
          role="alert"
          className="border-destructive/40 text-destructive rounded-lg border p-4 text-sm"
        >
          {inbox.error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open leads</CardTitle>
            <Users
              className="text-muted-foreground size-4"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{openLeadCount}</p>
            <p className="text-muted-foreground mt-1 text-xs">
              New, contacted, qualified, or booked.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              All captured leads
            </CardTitle>
            <CardDescription>
              Last 100 records for this workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{inbox.leads.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <CrmInbox leads={inbox.leads} />
        </CardContent>
      </Card>
    </section>
  );
}
