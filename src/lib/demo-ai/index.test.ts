import { describe, it, expect } from "vitest";
import { DemoAIProviderImpl, demoAIProvider } from "./index";

describe("Demo AI Provider", () => {
  it("should export a valid demo AI provider instance", () => {
    expect(demoAIProvider).toBeInstanceOf(DemoAIProviderImpl);
  });

  it("should generate a valid response for clinic inquiry", async () => {
    const response = await demoAIProvider.generateResponse({
      customerName: "John Doe",
      businessType: "clinic",
      message: "I need an appointment",
    });

    expect(response).toBeDefined();
    expect(response.responseMessage).toContain("John Doe");
    expect(response.appointmentTypes.length).toBeGreaterThan(0);
    expect(response.serviceOptions.length).toBeGreaterThan(0);
  });

  it("should generate a valid response for salon inquiry", async () => {
    const response = await demoAIProvider.generateResponse({
      customerName: "Jane Smith",
      businessType: "salon",
      message: "Book a haircut",
    });

    expect(response).toBeDefined();
    expect(response.responseMessage).toContain("Jane Smith");
  });

  it("should generate a follow-up message", async () => {
    const followup = await demoAIProvider.generateFollowup(
      "test-123",
      new Date(),
    );
    expect(followup).toBeDefined();
    expect(followup.type).toBe("email");
    expect(followup.message.length).toBeGreaterThan(0);
  });
});
