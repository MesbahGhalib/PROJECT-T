import { describe, expect, it } from "vitest";
import { sendTenantEmailNotification } from "../src/lib/integrations/email";

describe("email integration behavior", () => {
  it("skips sending when RESEND not configured", async () => {
    // Ensure env for test is blank
    const prev = { ...process.env };
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM_EMAIL;

    const result = await sendTenantEmailNotification({
      recipientEmail: "test@example.com",
      subject: "test",
      text: "hi",
    });

    expect(result.status).toBe("skipped");

    process.env = prev;
  });
});
