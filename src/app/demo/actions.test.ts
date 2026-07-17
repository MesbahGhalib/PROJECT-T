import { beforeEach, describe, expect, it, vi } from "vitest";

const sessionId = "11111111-1111-4111-8111-111111111111";
const sessionMocks = vi.hoisted(() => ({
  clear: vi.fn(),
  createEvent: vi.fn(),
  dispatch: vi.fn(),
  notifyAppointment: vi.fn(),
  notifyInquiry: vi.fn(),
}));

vi.mock("@/lib/demo-session", () => ({
  getOrCreateDemoSessionId: vi.fn(async () => sessionId),
  clearDemoSession: sessionMocks.clear,
}));
vi.mock("@/lib/auth/organization", () => ({
  getCurrentOrganizationId: vi.fn(async () => null),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/automation/events", () => ({
  createAutomationEvent: sessionMocks.createEvent,
}));
vi.mock("@/lib/automation/dispatcher", () => ({
  dispatchAutomationEvent: sessionMocks.dispatch,
}));
vi.mock("@/lib/forms/email-notifications", () => ({
  notifyDemoAppointmentSubmission: sessionMocks.notifyAppointment,
  notifyDemoInquirySubmission: sessionMocks.notifyInquiry,
}));

import {
  createLocalDemoSession,
  deleteLocalDemoSession,
  getLocalDemoDashboard,
} from "@/lib/demo-store";
import { bookDemoAppointment, resetDemo, submitDemoInquiry } from "./actions";

describe("local demo action workflow", () => {
  beforeEach(() => {
    deleteLocalDemoSession(sessionId);
    createLocalDemoSession(sessionId, new Date(Date.now() + 60_000));
    sessionMocks.clear.mockImplementation(async () => {
      deleteLocalDemoSession(sessionId);
    });
    sessionMocks.createEvent.mockImplementation((input) => ({ ...input }));
    sessionMocks.dispatch.mockResolvedValue({ status: "sent" });
    sessionMocks.notifyAppointment.mockResolvedValue(undefined);
    sessionMocks.notifyInquiry.mockResolvedValue(undefined);
  });

  it("creates a lead, appointment, and follow-up, then resets the session", async () => {
    const inquiry = new FormData();
    inquiry.set("customerName", "Integration Visitor");
    inquiry.set("message", "I need a consultation");
    inquiry.set("businessType", "clinic");
    inquiry.set("email", "");
    inquiry.set("phone", "");
    inquiry.set("honeypot", "");

    const inquiryResult = await submitDemoInquiry(null, inquiry);
    expect(inquiryResult.success).toBe(true);
    if (!inquiryResult.success || !inquiryResult.data)
      throw new Error("Inquiry failed");

    const booking = new FormData();
    booking.set("leadId", inquiryResult.data.leadId);
    booking.set("appointmentDate", "2026-06-25");
    booking.set("appointmentTime", "10:00");
    booking.set("service", "General consultation");
    booking.set("honeypot", "");

    expect((await bookDemoAppointment(null, booking)).success).toBe(true);
    expect(getLocalDemoDashboard(sessionId)).toMatchObject({
      leads: [
        {
          customer_name: "Integration Visitor",
          status: "appointment_scheduled",
        },
      ],
      appointments: [{ lead_id: inquiryResult.data.leadId }],
      followups: [{ lead_id: inquiryResult.data.leadId, status: "pending" }],
    });

    expect((await resetDemo()).success).toBe(true);
    expect(getLocalDemoDashboard(sessionId).leads).toHaveLength(0);
    expect(sessionMocks.createEvent).toHaveBeenCalledWith(
      expect.objectContaining({ eventType: "demo_lead.created" }),
    );
    expect(sessionMocks.createEvent).toHaveBeenCalledWith(
      expect.objectContaining({ eventType: "appointment.booked" }),
    );
    expect(sessionMocks.createEvent).toHaveBeenCalledWith(
      expect.objectContaining({ eventType: "followup.created" }),
    );
    expect(sessionMocks.dispatch).toHaveBeenCalledTimes(3);
    expect(sessionMocks.notifyInquiry).toHaveBeenCalledWith(
      expect.objectContaining({
        id: inquiryResult.data.leadId,
        values: expect.objectContaining({
          customerName: "Integration Visitor",
        }),
        sessionId,
      }),
    );
    expect(sessionMocks.notifyAppointment).toHaveBeenCalledWith(
      expect.objectContaining({
        values: expect.objectContaining({
          leadId: inquiryResult.data.leadId,
          appointmentDate: "2026-06-25",
          appointmentTime: "10:00",
        }),
      }),
    );
  });

  it("rejects honeypots and appointments for another session's lead", async () => {
    const spam = new FormData();
    spam.set("honeypot", "filled");
    expect(await submitDemoInquiry(null, spam)).toEqual({
      success: false,
      error: "Invalid submission",
    });

    const booking = new FormData();
    booking.set("leadId", "22222222-2222-4222-8222-222222222222");
    booking.set("appointmentDate", "2026-06-25");
    booking.set("appointmentTime", "10:00");
    booking.set("service", "General consultation");
    booking.set("honeypot", "");
    expect((await bookDemoAppointment(null, booking)).success).toBe(false);
  });

  it("keeps demo success when automation dispatch fails", async () => {
    sessionMocks.dispatch.mockRejectedValue(new Error("n8n offline"));

    const inquiry = new FormData();
    inquiry.set("customerName", "Dispatch Failure Case");
    inquiry.set("message", "Need booking");
    inquiry.set("businessType", "salon");
    inquiry.set("email", "");
    inquiry.set("phone", "");
    inquiry.set("honeypot", "");

    const inquiryResult = await submitDemoInquiry(null, inquiry);
    expect(inquiryResult.success).toBe(true);
    if (!inquiryResult.success || !inquiryResult.data)
      throw new Error("Inquiry failed");

    const booking = new FormData();
    booking.set("leadId", inquiryResult.data.leadId);
    booking.set("appointmentDate", "2026-06-25");
    booking.set("appointmentTime", "10:00");
    booking.set("service", "Consultation");
    booking.set("honeypot", "");

    expect((await bookDemoAppointment(null, booking)).success).toBe(true);
  });

  it("keeps demo success when email notification fails", async () => {
    sessionMocks.notifyInquiry.mockRejectedValueOnce(new Error("email failed"));
    sessionMocks.notifyAppointment.mockRejectedValueOnce(
      new Error("email failed"),
    );

    const inquiry = new FormData();
    inquiry.set("customerName", "Notification Failure Case");
    inquiry.set("message", "Need booking");
    inquiry.set("businessType", "salon");
    inquiry.set("email", "visitor@example.com");
    inquiry.set("phone", "");
    inquiry.set("honeypot", "");

    const inquiryResult = await submitDemoInquiry(null, inquiry);
    expect(inquiryResult.success).toBe(true);
    if (!inquiryResult.success || !inquiryResult.data)
      throw new Error("Inquiry failed");

    const booking = new FormData();
    booking.set("leadId", inquiryResult.data.leadId);
    booking.set("appointmentDate", "2026-06-25");
    booking.set("appointmentTime", "10:00");
    booking.set("service", "Consultation");
    booking.set("honeypot", "");

    expect((await bookDemoAppointment(null, booking)).success).toBe(true);
  });

  it("rejects sensitive content in inquiry and appointment fields", async () => {
    const inquiry = new FormData();
    inquiry.set("customerName", "Guardrail Case");
    inquiry.set(
      "message",
      "Need help with diagnosis notes and my card number 4242 4242 4242 4242",
    );
    inquiry.set("businessType", "clinic");
    inquiry.set("email", "");
    inquiry.set("phone", "");
    inquiry.set("honeypot", "");

    const inquiryResult = await submitDemoInquiry(null, inquiry);
    expect(inquiryResult.success).toBe(false);
    if (inquiryResult.success) throw new Error("Expected validation failure");

    const cleanInquiry = new FormData();
    cleanInquiry.set("customerName", "Guardrail Visitor");
    cleanInquiry.set("message", "Need scheduling support");
    cleanInquiry.set("businessType", "salon");
    cleanInquiry.set("email", "");
    cleanInquiry.set("phone", "");
    cleanInquiry.set("honeypot", "");

    const cleanResult = await submitDemoInquiry(null, cleanInquiry);
    expect(cleanResult.success).toBe(true);
    if (!cleanResult.success || !cleanResult.data) {
      throw new Error("Expected inquiry success");
    }

    const booking = new FormData();
    booking.set("leadId", cleanResult.data.leadId);
    booking.set("appointmentDate", "2026-06-25");
    booking.set("appointmentTime", "10:00");
    booking.set("service", "Need payment details captured during booking");
    booking.set("honeypot", "");

    const bookingResult = await bookDemoAppointment(null, booking);
    expect(bookingResult.success).toBe(false);
  });
});
