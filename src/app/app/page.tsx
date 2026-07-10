import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentOrganizationId } from "@/lib/auth/organization";
import {
  resolveOrganizationBillingPlan,
  resolveOrganizationPlanLabel,
} from "@/lib/billing";
import { loadCustomerDashboardData } from "@/lib/customer-dashboard";
import { calculateDashboardMetrics } from "@/lib/dashboard-metrics";
import { countOpenCrmLeads, loadCrmInbox } from "@/lib/crm";
import { createPageMetadata } from "@/lib/metadata";
import { ArrowRight, Calendar, Clock, TrendingUp, Users } from "lucide-react";

export const metadata = createPageMetadata({
  title: "App Dashboard | WebMayestro",
  path: "/app",
  description: "Protected app workspace for WebMayestro business owners.",
  noIndex: true,
});

export default async function AppDashboardPage() {
  const organizationId = await getCurrentOrganizationId();
  const billingPlan = await resolveOrganizationBillingPlan(
    organizationId ?? undefined,
  );
  const data = await loadCustomerDashboardData();
  const crmInbox = await loadCrmInbox(organizationId ?? undefined);
  const openCrmLeads = countOpenCrmLeads(crmInbox.leads);
  const { totalLeads, bookedAppointments, pendingFollowups, conversionRate } =
    calculateDashboardMetrics(data);
  const activeEvents = totalLeads + bookedAppointments + data.followups.length;

  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Customer workspace
        </h1>
        <p className="text-muted-foreground max-w-3xl text-sm leading-7">
          This protected dashboard shows organization-owned leads, booked
          appointments, and follow-ups for the signed-in account.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/dashboard-demo">
            Open demo dashboard
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/app/inbox">Open lead inbox</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/app/settings">Automation settings</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/app/integrations">Integrations</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/status">View platform status</Link>
        </Button>
      </div>

      {data.error ? (
        <div
          role="alert"
          className="border-destructive/40 text-destructive rounded-2xl border p-4 text-sm"
        >
          {data.error}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Billing Plan</CardTitle>
          <CardDescription>
            Billing foundation and plan gating for this workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">
            {resolveOrganizationPlanLabel(billingPlan.plan_slug)}
          </p>
          <p className="text-muted-foreground mt-1 text-sm">
            Current plan determines whether tenant automation settings are
            editable.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Open Inbox Leads
            </CardTitle>
            <Users className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openCrmLeads}</div>
            <p className="text-muted-foreground text-xs">
              Website and CRM inquiries
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads}</div>
            <p className="text-muted-foreground text-xs">
              Organization-owned leads
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Booked Appointments
            </CardTitle>
            <Calendar className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookedAppointments}</div>
            <p className="text-muted-foreground text-xs">
              Scheduled customer meetings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Follow-ups
            </CardTitle>
            <Clock className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingFollowups}</div>
            <p className="text-muted-foreground text-xs">Follow-ups to send</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conversion Rate
            </CardTitle>
            <TrendingUp className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{conversionRate}%</div>
            <p className="text-muted-foreground text-xs">
              Leads to booked appointments
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Automation Activity</CardTitle>
          <CardDescription>
            Organization events ready for downstream automation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{activeEvents}</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Lead, appointment, and follow-up activity from this workspace.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle>Recent inbound leads</CardTitle>
            <CardDescription>
              Marketing forms captured for this workspace.
            </CardDescription>
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link href="/app/inbox">View inbox</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {crmInbox.error ? (
            <p className="text-muted-foreground text-sm">
              CRM inbox setup is incomplete.
            </p>
          ) : crmInbox.leads.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No inbound leads yet.
            </p>
          ) : (
            <div className="space-y-2">
              {crmInbox.leads.slice(0, 5).map((lead) => (
                <div
                  key={lead.id}
                  className="border-border flex flex-wrap items-center justify-between gap-2 border-b py-3 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium">{lead.customer_name}</p>
                    <p className="text-muted-foreground text-sm">
                      {lead.subject || lead.source_table.replace(/_/g, " ")}
                    </p>
                  </div>
                  <span className="bg-muted text-muted-foreground rounded px-2 py-1 text-xs capitalize">
                    {lead.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Latest Leads</CardTitle>
            <CardDescription>
              Most recent organization-owned inquiries
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.leads.length === 0 ? (
              <div className="text-muted-foreground py-8 text-center text-sm">
                No leads yet. New customer inquiries will appear here.
              </div>
            ) : (
              <div className="space-y-2">
                {data.leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="border-border flex items-center justify-between border-b py-3 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        {lead.customer_name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {lead.service_needed}
                      </p>
                    </div>
                    <span className="bg-muted text-muted-foreground rounded-full px-2 py-1 text-xs font-medium capitalize">
                      {lead.status.replace(/_/g, " ")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>Confirmed customer appointments</CardDescription>
          </CardHeader>
          <CardContent>
            {data.appointments.length === 0 ? (
              <div className="text-muted-foreground py-8 text-center text-sm">
                No appointments yet.
              </div>
            ) : (
              <div className="space-y-2">
                {data.appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="border-border border-b py-3 last:border-0"
                  >
                    <p className="text-sm font-medium">{appointment.service}</p>
                    <p className="text-muted-foreground text-sm">
                      {new Date(
                        appointment.appointment_date,
                      ).toLocaleDateString(undefined, {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      at {appointment.appointment_time}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Follow-up Queue</CardTitle>
            <CardDescription>
              Pending and completed follow-ups for this workspace
            </CardDescription>
          </CardHeader>
          <CardContent>
            {data.followups.length === 0 ? (
              <div className="text-muted-foreground py-8 text-center text-sm">
                No follow-ups yet.
              </div>
            ) : (
              <div className="space-y-2">
                {data.followups.map((followup) => (
                  <div
                    key={followup.id}
                    className="border-border border-b py-3 last:border-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium capitalize">
                        {followup.type} follow-up
                      </p>
                      <span className="text-muted-foreground text-xs capitalize">
                        {followup.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground mt-1 text-sm">
                      {followup.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
