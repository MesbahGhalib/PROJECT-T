import { describe, expect, it, vi } from "vitest";
import type { DemoAIProvider } from "./index";
import { DemoAIProviderImpl } from "./index";
import { FallbackAIProvider } from "./provider";

describe("AI provider fallback", () => {
  it("uses the deterministic provider when the optional provider fails", async () => {
    const failingProvider: DemoAIProvider = {
      generateResponse: vi.fn().mockRejectedValue(new Error("offline")),
      generateFollowup: vi.fn().mockRejectedValue(new Error("offline")),
    };
    const provider = new FallbackAIProvider(
      failingProvider,
      new DemoAIProviderImpl(),
    );

    const response = await provider.generateResponse({
      customerName: "Fallback User",
      businessType: "salon",
      message: "I need an appointment",
    });
    const followup = await provider.generateFollowup("lead-id");

    expect(response.responseMessage).toContain("Fallback User");
    expect(followup.message).toBeTruthy();
  });
});
