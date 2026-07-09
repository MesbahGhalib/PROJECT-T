import { beforeEach, describe, expect, it, vi } from "vitest";

const submissions = vi.hoisted(() => ({
  createWaitlistSubmission: vi.fn(),
  createDemoRequestSubmission: vi.fn(),
  createContactSubmission: vi.fn(),
}));

vi.mock("@/lib/forms/submissions", () => submissions);
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import {
  submitContactMessage,
  submitDemoRequest,
  submitWaitlist,
} from "@/app/actions";

describe("public form actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("normalizes and delegates a valid waitlist submission", async () => {
    submissions.createWaitlistSubmission.mockResolvedValue({
      success: true,
      id: "submission-id",
      duplicate: false,
    });

    const result = await submitWaitlist({
      name: " Test User ",
      email: " TEST@EXAMPLE.COM ",
      business_type: "clinic",
      website: "",
      message: "Product updates",
      consent: true,
      honeypot: "",
    });

    expect(result.success).toBe(true);
    expect(submissions.createWaitlistSubmission).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Test User",
        email: "test@example.com",
      }),
    );
  });

  it("rejects invalid input before the data layer", async () => {
    const result = await submitContactMessage({
      name: "",
      email: "invalid",
      subject: "",
      message: "",
      consent: false,
      honeypot: "",
    });

    expect(result).toMatchObject({
      success: false,
      code: "validation_failed",
    });
    expect(submissions.createContactSubmission).not.toHaveBeenCalled();
  });

  it("returns duplicate demo requests as successful idempotent submissions", async () => {
    submissions.createDemoRequestSubmission.mockResolvedValue({
      success: true,
      id: null,
      duplicate: true,
    });

    const result = await submitDemoRequest({
      name: "Test User",
      email: "test@example.com",
      company: "Example",
      business_type: "salon",
      use_case: "Automate booking follow-ups",
      preferred_time: "Afternoons",
      consent: true,
      honeypot: "",
    });

    expect(result).toEqual({
      success: true,
      data: { id: null, duplicate: true },
    });
  });
});
