import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/env", () => ({
  env: {
    RESEND_FROM_EMAIL: "WebMayestro <hello@webmayestro.tech>",
    RESEND_NOTIFICATION_EMAIL: " owner@example.com ",
  },
}));

vi.mock("@/lib/integrations/email", () => ({
  sendTenantEmailNotification: vi.fn(),
}));

import {
  getNotificationRecipients,
  notifyContactSubmission,
} from "./email-notifications";
import { env } from "@/lib/env";
import { sendTenantEmailNotification } from "@/lib/integrations/email";

describe("form email notifications", () => {
  beforeEach(() => {
    env.RESEND_FROM_EMAIL = "WebMayestro <hello@webmayestro.tech>";
    env.RESEND_NOTIFICATION_EMAIL = " owner@example.com ";
    vi.mocked(sendTenantEmailNotification).mockResolvedValue({
      status: "sent",
      attempts: 1,
      destination: "owner@example.com",
    });
  });

  it("includes the configured owner notification inbox", () => {
    expect(getNotificationRecipients()).toEqual([
      "hello@webmayestro.tech",
      "founder@webmayestro.tech",
      "mesbah.ghalib@gmail.com",
      "owner@example.com",
    ]);
  });

  it("routes testing-sender notifications only to the configured Resend owner inbox", () => {
    env.RESEND_FROM_EMAIL = "WebMayestro <onboarding@resend.dev>";
    env.RESEND_NOTIFICATION_EMAIL = " creativewebmayestro@gmail.com ";

    expect(getNotificationRecipients()).toEqual([
      "creativewebmayestro@gmail.com",
    ]);
  });

  it("uses site-level email settings for public contact alerts", async () => {
    await notifyContactSubmission({
      id: "contact-id",
      organizationId: "marketing-org-id",
      values: {
        name: "Test User",
        email: "test@example.com",
        subject: "Product question",
        message: "Please share more details.",
        consent: true,
      },
    });

    expect(sendTenantEmailNotification).toHaveBeenCalledWith(
      expect.objectContaining({
        organizationId: undefined,
        recipientEmail: "owner@example.com",
        subject: "[WebMayestro] Product question",
        replyTo: "test@example.com",
      }),
    );
  });
});
