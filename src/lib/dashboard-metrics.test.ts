import { describe, expect, it } from "vitest";
import { calculateDashboardMetrics } from "./dashboard-metrics";
import type { DashboardData } from "./types";

describe("dashboard metrics", () => {
  it("derives counts and conversion from session records", () => {
    const data = {
      leads: [{ id: "1" }, { id: "2" }],
      appointments: [{ status: "scheduled" }, { status: "cancelled" }],
      followups: [{ status: "pending" }, { status: "sent" }],
    } as DashboardData;

    expect(calculateDashboardMetrics(data)).toEqual({
      totalLeads: 2,
      bookedAppointments: 1,
      pendingFollowups: 1,
      conversionRate: 50,
    });
  });

  it("returns a zero conversion rate for an empty session", () => {
    expect(
      calculateDashboardMetrics({ leads: [], appointments: [], followups: [] }),
    ).toEqual({
      totalLeads: 0,
      bookedAppointments: 0,
      pendingFollowups: 0,
      conversionRate: 0,
    });
  });
});
