"use client";

import { resetDemo } from "@/app/demo/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { calculateDashboardMetrics } from "@/lib/dashboard-metrics";
import { DashboardData } from "@/lib/types";
import { ArrowRight, Calendar, Clock, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { loadDemoDashboardData } from "./actions";

interface DashboardContentProps {
  initialData: DashboardData;
}

export function DashboardContent({ initialData }: DashboardContentProps) {
  const [data, setData] = useState<DashboardData>(initialData);
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const newData = await loadDemoDashboardData();
      setData(newData);
    } catch (err) {
      console.error("Dashboard data load error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setResetting(true);
    setResetMessage("");
    const result = await resetDemo();
    if (result.success) {
      await loadData();
      setResetMessage("Demo session reset.");
    } else {
      setData((current) => ({ ...current, error: result.error }));
    }
    setResetting(false);
  };

  const { totalLeads, bookedAppointments, pendingFollowups, conversionRate } =
    calculateDashboardMetrics(data);
  const generatedAutomationEvents =
    totalLeads + bookedAppointments + data.followups.length;

  return (
    <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" variant="secondary">
          <Link href="/demo">
            Back to Demo
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button
          onClick={handleReset}
          variant="secondary"
          size="lg"
          disabled={resetting}
        >
          {resetting ? "Resetting..." : "Reset Demo"}
        </Button>
      </div>

      {resetMessage ? (
        <p
          role="status"
          className="mb-6 text-sm text-green-700 dark:text-green-300"
        >
          {resetMessage}
        </p>
      ) : null}
      {data.error ? (
        <div
          role="alert"
          className="border-destructive/40 text-destructive mb-6 rounded-2xl border p-4 text-sm"
        >
          {data.error}
        </div>
      ) : null}

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads}</div>
            <p className="text-muted-foreground text-xs">
              From this demo session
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
              Scheduled appointments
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
              Leads to appointments
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Automation Event Dispatch (n8n-ready)</CardTitle>
          <CardDescription>
            Events generated from this demo session that can be dispatched to
            n8n when automation is configured.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{generatedAutomationEvents}</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Generated events include demo leads, booked appointments, and
            follow-ups.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Latest Leads</CardTitle>
            <CardDescription>
              Inquiries submitted in this demo session
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-muted-foreground py-8 text-center">
                Loading...
              </div>
            ) : data?.leads.length === 0 ? (
              <div className="text-muted-foreground py-8 text-center">
                No leads yet. Try the demo first!
              </div>
            ) : (
              <div className="space-y-2">
                {data?.leads.map((lead) => (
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
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          lead.status === "appointment_scheduled"
                            ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                            : "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
                        }`}
                      >
                        {lead.status.replace(/_/g, " ")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>
              Scheduled appointments from this demo
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-muted-foreground py-8 text-center">
                Loading...
              </div>
            ) : data?.appointments.length === 0 ? (
              <div className="text-muted-foreground py-8 text-center">
                No appointments yet.
              </div>
            ) : (
              <div className="space-y-2">
                {data?.appointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="border-border flex items-center justify-between border-b py-3 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{appt.service}</p>
                      <p className="text-muted-foreground text-sm">
                        {new Date(appt.appointment_date).toLocaleDateString(
                          undefined,
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}{" "}
                        at {appt.appointment_time}
                      </p>
                    </div>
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
              Pending and completed follow-ups for this demo session
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-muted-foreground py-8 text-center">
                Loading...
              </div>
            ) : data.followups.length === 0 ? (
              <div className="text-muted-foreground py-8 text-center">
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
