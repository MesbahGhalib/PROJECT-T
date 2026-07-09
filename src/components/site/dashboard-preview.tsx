"use client";

import { Calendar, Clock, TrendingUp, Users } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { VisualAsset } from "@/components/site/visual-asset";

const previewLeads = [
  {
    id: "lead-preview-1",
    customerName: "Amina Rahman",
    serviceNeeded: "General consultation for next Tuesday",
    status: "appointment scheduled",
  },
  {
    id: "lead-preview-2",
    customerName: "Tariq Hasan",
    serviceNeeded: "Follow-up about a weekend appointment slot",
    status: "new",
  },
];

const previewAppointments = [
  {
    id: "appointment-preview-1",
    service: "Consultation",
    appointmentDate: "2026-06-23",
    appointmentTime: "10:00",
  },
];

export function DashboardPreview() {
  return (
    <section
      className="border-border/80 bg-card/95 rounded-[2rem] border p-6 shadow-sm"
      aria-labelledby="dashboard-preview-title"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-[0.28em] text-sky-600 uppercase dark:text-sky-300">
            Dashboard Preview
          </p>
          <h2
            id="dashboard-preview-title"
            className="text-foreground text-2xl font-semibold"
          >
            Preview the same workflow shape used by the demo dashboard.
          </h2>
          <p className="text-muted-foreground max-w-2xl text-sm leading-7">
            These cards mirror the lead, appointment, follow-up, and conversion
            views shown inside the interactive demo dashboard.
          </p>
        </div>
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-600/20 ring-inset dark:text-amber-300">
          Demo environment using sample data.
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users
              className="text-muted-foreground h-4 w-4"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-muted-foreground text-xs">
              Captured during the current demo flow
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Booked Appointments
            </CardTitle>
            <Calendar
              className="text-muted-foreground h-4 w-4"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-muted-foreground text-xs">
              One customer moved to a scheduled slot
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Follow-ups
            </CardTitle>
            <Clock
              className="text-muted-foreground h-4 w-4"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-muted-foreground text-xs">
              Ready for automated next-step messaging
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conversion Rate
            </CardTitle>
            <TrendingUp
              className="text-muted-foreground h-4 w-4"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50%</div>
            <p className="text-muted-foreground text-xs">
              Lead-to-appointment conversion for this sample
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <VisualAsset
          asset="dashboardPreview"
          className="rounded-3xl"
          sizes="(max-width: 768px) 100vw, 1100px"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader>
            <CardTitle>Latest Leads</CardTitle>
            <CardDescription>
              Example lead records shown in the demo dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {previewLeads.map((lead) => (
              <div
                key={lead.id}
                className="border-border flex items-center justify-between border-b py-3 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium">{lead.customerName}</p>
                  <p className="text-muted-foreground text-sm">
                    {lead.serviceNeeded}
                  </p>
                </div>
                <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-1 text-xs font-medium capitalize">
                  {lead.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>
              A sample appointment card from the actual UI pattern
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {previewAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="border-border border-b py-3 last:border-0"
              >
                <p className="text-sm font-medium">{appointment.service}</p>
                <p className="text-muted-foreground text-sm">
                  {new Date(appointment.appointmentDate).toLocaleDateString(
                    undefined,
                    {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    },
                  )}{" "}
                  at {appointment.appointmentTime}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
