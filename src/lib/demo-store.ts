import "server-only";

import type {
  DashboardData,
  DemoAppointment,
  DemoFollowup,
  DemoLead,
} from "@/lib/types";

interface DemoSessionRecord extends DashboardData {
  expiresAt: number;
}

const globalStore = globalThis as typeof globalThis & {
  webMayestroDemoStore?: Map<string, DemoSessionRecord>;
};

const sessions = (globalStore.webMayestroDemoStore ??= new Map());

function getSession(sessionId: string): DemoSessionRecord | undefined {
  const session = sessions.get(sessionId);
  if (session && session.expiresAt <= Date.now()) {
    sessions.delete(sessionId);
    return undefined;
  }
  return session;
}

export function createLocalDemoSession(sessionId: string, expiresAt: Date) {
  sessions.set(sessionId, {
    leads: [],
    appointments: [],
    followups: [],
    expiresAt: expiresAt.getTime(),
  });
}

export function ensureLocalDemoSession(sessionId: string, expiresAt: Date) {
  if (!getSession(sessionId)) createLocalDemoSession(sessionId, expiresAt);
}

export function addLocalDemoLead(sessionId: string, lead: DemoLead) {
  const session = getSession(sessionId);
  if (!session) throw new Error("Demo session has expired.");
  session.leads.push(lead);
}

export function addLocalDemoAppointment(
  sessionId: string,
  appointment: DemoAppointment,
) {
  const session = getSession(sessionId);
  if (!session?.leads.some((lead) => lead.id === appointment.lead_id)) {
    throw new Error("Lead does not belong to this demo session.");
  }
  session.appointments.push(appointment);
  const lead = session.leads.find((item) => item.id === appointment.lead_id);
  if (lead) lead.status = "appointment_scheduled";
}

export function addLocalDemoFollowup(
  sessionId: string,
  followup: DemoFollowup,
) {
  const session = getSession(sessionId);
  if (!session?.leads.some((lead) => lead.id === followup.lead_id)) {
    throw new Error("Lead does not belong to this demo session.");
  }
  session.followups.push(followup);
}

export function getLocalDemoDashboard(sessionId: string): DashboardData {
  const session = getSession(sessionId);
  return session
    ? {
        leads: structuredClone(session.leads),
        appointments: structuredClone(session.appointments),
        followups: structuredClone(session.followups),
      }
    : { leads: [], appointments: [], followups: [] };
}

export function deleteLocalDemoSession(sessionId: string) {
  sessions.delete(sessionId);
}
