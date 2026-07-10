import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  assess: vi.fn(),
  from: vi.fn(),
  dispatch: vi.fn(),
  createEvent: vi.fn(),
  notifyWaitlist: vi.fn(),
  notifyDemoRequest: vi.fn(),
  notifyContact: vi.fn(),
}));

vi.mock("@/lib/env", () => ({ env: { isSupabaseConfigured: true } }));
vi.mock("@/lib/forms/protection", () => ({
  assessFormSubmission: mocks.assess,
}));
vi.mock("@/lib/auth/organization", () => ({
  getSubmissionOrganizationId: vi.fn(async () => null),
}));
vi.mock("@/lib/supabase", () => ({
  createServiceClient: () => ({ from: mocks.from }),
}));
vi.mock("@/lib/automation/events", () => ({
  createAutomationEvent: mocks.createEvent,
}));
vi.mock("@/lib/automation/dispatcher", () => ({
  dispatchAutomationEvent: mocks.dispatch,
}));
vi.mock("@/lib/forms/email-notifications", () => ({
  notifyWaitlistSubmission: mocks.notifyWaitlist,
  notifyDemoRequestSubmission: mocks.notifyDemoRequest,
  notifyContactSubmission: mocks.notifyContact,
}));

import {
  createContactSubmission,
  createDemoRequestSubmission,
  createWaitlistSubmission,
} from "./submissions";

function mockInsert(result: { data: { id: string } | null; error: unknown }) {
  const single = vi.fn().mockResolvedValue(result);
  const select = vi.fn(() => ({ single }));
  const insert = vi.fn(() => ({ select }));
  mocks.from.mockReturnValue({ insert });
  return { insert };
}

describe("form submission persistence", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.assess.mockResolvedValue({ ok: true, fingerprint: "fingerprint" });
    mocks.createEvent.mockImplementation((input) => ({ ...input }));
    mocks.dispatch.mockResolvedValue({ status: "sent" });
    mocks.notifyWaitlist.mockResolvedValue(undefined);
    mocks.notifyDemoRequest.mockResolvedValue(undefined);
    mocks.notifyContact.mockResolvedValue(undefined);
  });

  it("inserts waitlist records through the service client", async () => {
    const builder = mockInsert({ data: { id: "waitlist-id" }, error: null });
    const result = await createWaitlistSubmission({
      name: "Test User",
      email: "test@example.com",
      business_type: "clinic",
      consent: true,
      honeypot: "",
    });
    expect(mocks.from).toHaveBeenCalledWith("waitlist");
    expect(builder.insert).toHaveBeenCalledWith(
      expect.objectContaining({ submission_fingerprint: "fingerprint" }),
    );
    expect(result).toEqual({
      success: true,
      id: "waitlist-id",
      duplicate: false,
    });
    expect(mocks.createEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        eventType: "waitlist.created",
        sourceTable: "waitlist",
        sourceId: "waitlist-id",
      }),
    );
    expect(mocks.notifyWaitlist).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "waitlist-id",
        values: expect.objectContaining({ email: "test@example.com" }),
      }),
    );
    expect(mocks.dispatch).toHaveBeenCalled();
  });

  it("inserts demo requests and contact messages", async () => {
    mockInsert({ data: { id: "record-id" }, error: null });
    await expect(
      createDemoRequestSubmission({
        name: "Test User",
        email: "test@example.com",
        business_type: "salon",
        use_case: "Automate appointment follow-ups",
        consent: true,
        honeypot: "",
      }),
    ).resolves.toMatchObject({ success: true });
    expect(mocks.from).toHaveBeenCalledWith("demo_requests");
    expect(mocks.notifyDemoRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "record-id",
        values: expect.objectContaining({ email: "test@example.com" }),
      }),
    );

    mockInsert({ data: { id: "contact-id" }, error: null });
    await expect(
      createContactSubmission({
        name: "Test User",
        email: "test@example.com",
        subject: "Product question",
        message: "Please share more details.",
        consent: true,
        honeypot: "",
      }),
    ).resolves.toMatchObject({ success: true });
    expect(mocks.from).toHaveBeenCalledWith("contact_messages");
    expect(mocks.notifyContact).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "contact-id",
        values: expect.objectContaining({ email: "test@example.com" }),
      }),
    );
    expect(mocks.createEvent).toHaveBeenCalledWith(
      expect.objectContaining({ eventType: "contact_message.created" }),
    );
  });

  it("handles duplicate inserts without exposing database details", async () => {
    mockInsert({ data: null, error: { code: "23505" } });
    await expect(
      createContactSubmission({
        name: "Test User",
        email: "test@example.com",
        subject: "Product question",
        message: "Please share more details.",
        consent: true,
        honeypot: "",
      }),
    ).resolves.toEqual({ success: true, id: null, duplicate: true });
  });

  it("keeps submission success when email notification fails", async () => {
    mockInsert({ data: { id: "contact-id" }, error: null });
    mocks.notifyContact.mockRejectedValue(new Error("email unavailable"));

    await expect(
      createContactSubmission({
        name: "Test User",
        email: "test@example.com",
        subject: "Product question",
        message: "Please share more details.",
        consent: true,
        honeypot: "",
      }),
    ).resolves.toEqual({ success: true, id: "contact-id", duplicate: false });
  });

  it("keeps submission success when automation dispatch fails", async () => {
    mockInsert({ data: { id: "waitlist-id" }, error: null });
    mocks.dispatch.mockRejectedValue(new Error("dispatch unavailable"));

    await expect(
      createWaitlistSubmission({
        name: "Test User",
        email: "test@example.com",
        business_type: "clinic",
        consent: true,
        honeypot: "",
      }),
    ).resolves.toEqual({ success: true, id: "waitlist-id", duplicate: false });
  });
});
