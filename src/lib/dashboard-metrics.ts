import type { DashboardData } from "@/lib/types";

export interface DashboardMetrics {
  totalLeads: number;
  bookedAppointments: number;
  pendingFollowups: number;
  conversionRate: number;
}

export function calculateDashboardMetrics(
  data: Pick<DashboardData, "leads" | "appointments" | "followups">,
): DashboardMetrics {
  const totalLeads = data.leads.length;
  const bookedAppointments = data.appointments.filter(
    (appointment) => appointment.status === "scheduled",
  ).length;
  const pendingFollowups = data.followups.filter(
    (followup) => followup.status === "pending",
  ).length;

  return {
    totalLeads,
    bookedAppointments,
    pendingFollowups,
    conversionRate:
      totalLeads === 0
        ? 0
        : Math.round((bookedAppointments / totalLeads) * 100),
  };
}
