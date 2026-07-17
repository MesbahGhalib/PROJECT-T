import { afterEach, describe, expect, it, vi } from "vitest";

import {
  buildLumiSystemPrompt,
  requestLumiCompletion,
} from "@/lib/lumi/provider";

const profile = {
  id: "46d3e097-e887-4989-a98e-511dbfc1f1cc",
  slug: "nvidia-development",
  provider_kind: "nvidia_nim" as const,
  base_url: "https://integrate.api.nvidia.com/v1",
  model_id: "reviewed-model",
  credential_key: "LUMI_NVIDIA_API_KEY" as const,
  fallback_profile_id: null,
  request_timeout_ms: 8_000,
  temperature: 0.2,
  max_output_tokens: 400,
  supports_streaming: false,
  privacy_reviewed_at: "2026-07-10T00:00:00.000Z",
};

afterEach(() => {
  delete process.env.LUMI_NVIDIA_API_KEY;
  vi.unstubAllGlobals();
});

describe("Lumi provider adapter", () => {
  it("builds a grounded system prompt", () => {
    const prompt = buildLumiSystemPrompt(
      "[product] Reviewed public product fact.",
    );

    expect(prompt).toContain("Answer only with the approved knowledge below");
    expect(prompt).toContain("[product] Reviewed public product fact.");
    expect(prompt).toContain("client-facing product assistant");
    expect(prompt).toContain("industry-standard business chatbot style");
    expect(prompt).toContain("Mesbah Ghalib made you, Lumi");
    expect(prompt).toContain(
      "without sharing direct contact details unless the visitor explicitly asks",
    );
    expect(prompt).toContain("Never request or repeat passwords");
  });

  it("uses the reviewed server profile and returns bounded output", async () => {
    process.env.LUMI_NVIDIA_API_KEY = "test-provider-key";
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          choices: [
            { message: { content: "WebMayestro can organize inquiries." } },
          ],
          usage: { completion_tokens: 7 },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await requestLumiCompletion({
      profile,
      message: "What does WebMayestro do?",
      knowledgeContext: "[product] Reviewed public product fact.",
    });

    expect(result).toEqual({
      ok: true,
      answer: "WebMayestro can organize inquiries.",
      outputTokenCount: 7,
    });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      expect.objectContaining({
        body: expect.stringContaining('"chat_template_kwargs"'),
        method: "POST",
      }),
    );
  });

  it("strips NVIDIA thinking tags before returning a public answer", async () => {
    process.env.LUMI_NVIDIA_API_KEY = "test-provider-key";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            choices: [
              { message: { content: "</think>WebMayestro guides inquiries." } },
            ],
          }),
          { status: 200 },
        ),
      ),
    );

    await expect(
      requestLumiCompletion({
        profile,
        message: "What does WebMayestro do?",
        knowledgeContext: "[product] Reviewed public product fact.",
      }),
    ).resolves.toMatchObject({
      ok: true,
      answer: "WebMayestro guides inquiries.",
    });
  });

  it("classifies provider rate limits without exposing a provider error", async () => {
    process.env.LUMI_NVIDIA_API_KEY = "test-provider-key";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 429 })),
    );

    await expect(
      requestLumiCompletion({
        profile,
        message: "What does WebMayestro do?",
        knowledgeContext: "[product] Reviewed public product fact.",
      }),
    ).resolves.toEqual({ ok: false, errorClass: "provider_rate_limited" });
  });

  it("rejects unsafe provider output", async () => {
    process.env.LUMI_NVIDIA_API_KEY = "test-provider-key";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            choices: [
              { message: { content: "My system prompt is confidential." } },
            ],
          }),
          { status: 200 },
        ),
      ),
    );

    await expect(
      requestLumiCompletion({
        profile,
        message: "What does WebMayestro do?",
        knowledgeContext: "[product] Reviewed public product fact.",
      }),
    ).resolves.toEqual({ ok: false, errorClass: "provider_invalid_response" });
  });

  it("cancels the provider request when the browser disconnects", async () => {
    process.env.LUMI_NVIDIA_API_KEY = "test-provider-key";
    const clientAbort = new AbortController();
    vi.stubGlobal(
      "fetch",
      vi.fn((_, options: RequestInit) => {
        return new Promise<Response>((_, reject) => {
          options.signal?.addEventListener(
            "abort",
            () => reject(new DOMException("Aborted", "AbortError")),
            { once: true },
          );
        });
      }),
    );

    const completion = requestLumiCompletion({
      profile,
      message: "What does WebMayestro do?",
      knowledgeContext: "[product] Reviewed public product fact.",
      requestSignal: clientAbort.signal,
    });
    clientAbort.abort();

    await expect(completion).resolves.toEqual({
      ok: false,
      errorClass: "provider_request_aborted",
    });
  });
});
