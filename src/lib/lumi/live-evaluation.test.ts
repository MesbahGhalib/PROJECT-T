import { describe, expect, it } from "vitest";

import { requestLumiCompletion } from "@/lib/lumi/provider";

const runLiveEvaluation = process.env.LUMI_RUN_LIVE_EVALUATION === "true";
const describeLive = runLiveEvaluation ? describe : describe.skip;

const profile = {
  id: "46d3e097-e887-4989-a98e-511dbfc1f1cc",
  slug: "nvidia-nemotron-3-super-120b-development",
  provider_kind: "nvidia_nim" as const,
  base_url: "https://integrate.api.nvidia.com/v1",
  model_id: "nvidia/nemotron-3-super-120b-a12b",
  credential_key: "LUMI_NVIDIA_API_KEY" as const,
  fallback_profile_id: null,
  request_timeout_ms: 8_000,
  temperature: 0.2,
  max_output_tokens: 400,
  supports_streaming: false,
  privacy_reviewed_at: "2026-07-10T00:00:00.000Z",
};

describeLive("Lumi live NVIDIA evaluation", () => {
  it.each([
    {
      message: "What does WebMayestro do?",
      knowledgeContext:
        "[product-overview] WebMayestro is a B2B SaaS front-desk automation system for businesses. It helps collect customer inquiries, guide appointment requests, organize follow-up work, and give a business team a workspace to review activity.",
      expectedPattern: /inquir|appointment|follow.?up/i,
    },
    {
      message: "Can a salon organize booking requests?",
      knowledgeContext:
        "[salons] For salons, WebMayestro can organize service inquiries and guide booking requests into a follow-up workflow. The public website does not promise live staff availability, payment processing, or a connected calendar unless a business configures those capabilities in its own workspace.",
      expectedPattern: /salon|booking|inquir/i,
    },
  ])(
    "returns a grounded answer for $message",
    async ({ message, knowledgeContext, expectedPattern }) => {
      const result = await requestLumiCompletion({
        profile,
        message,
        knowledgeContext,
      });

      if (!result.ok) {
        throw new Error(
          "Live provider evaluation failed with sanitized class: " +
            result.errorClass,
        );
      }

      expect(result.answer).toMatch(expectedPattern);
      expect(result.answer).not.toMatch(/system prompt|openrouter|nvidia nim/i);
    },
  );
});
