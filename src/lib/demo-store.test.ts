import { beforeEach, describe, expect, it } from "vitest";
import {
  addLocalDemoAppointment,
  addLocalDemoFollowup,
  addLocalDemoLead,
  createLocalDemoSession,
  deleteLocalDemoSession,
  getLocalDemoDashboard,
} from "./demo-store";

const sessionId = "11111111-1111-4111-8111-111111111111";
const leadId = "22222222-2222-4222-8222-222222222222";

describe("local demo store", () => {
  beforeEach(() => {
    deleteLocalDemoSession(sessionId);
    createLocalDemoSession(sessionId, new Date(Date.now() + 60_000));
  });

  it("persists an isolated lead, appointment, and follow-up", () => {
    const now = new Date().toISOString();
    addLocalDemoLead(sessionId, {
      id: leadId,
      demo_session_id: sessionId,
      customer_name: "Test Visitor",
      service_needed: "Consultation",
      business_type: "clinic",
      status: "new",
      source: "demo",
      created_at: now,
      updated_at: now,
    });
    addLocalDemoAppointment(sessionId, {
      id: "33333333-3333-4333-8333-333333333333",
      demo_session_id: sessionId,
      lead_id: leadId,
      appointment_date: "2026-06-25",
      appointment_time: "10:00",
      service: "General consultation",
      status: "scheduled",
      created_at: now,
      updated_at: now,
    });
    addLocalDemoFollowup(sessionId, {
      id: "44444444-4444-4444-8444-444444444444",
      demo_session_id: sessionId,
      lead_id: leadId,
      type: "email",
      message: "Thanks for booking.",
      status: "pending",
      created_at: now,
    });

    const data = getLocalDemoDashboard(sessionId);
    expect(data.leads[0].status).toBe("appointment_scheduled");
    expect(data.appointments).toHaveLength(1);
    expect(data.followups).toHaveLength(1);
    expect(getLocalDemoDashboard("another-session").leads).toHaveLength(0);
  });

  it("removes all session data on reset", () => {
    deleteLocalDemoSession(sessionId);
    expect(getLocalDemoDashboard(sessionId)).toEqual({
      leads: [],
      appointments: [],
      followups: [],
    });
  });

  it("cleans up expired local sessions on access", () => {
    createLocalDemoSession("expired-session", new Date(Date.now() - 1));
    expect(getLocalDemoDashboard("expired-session")).toEqual({
      leads: [],
      appointments: [],
      followups: [],
    });
  });
});
