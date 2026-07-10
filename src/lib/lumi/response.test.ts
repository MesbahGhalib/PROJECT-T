import { describe, expect, it } from "vitest";

import { createLumiCompletionStream } from "@/lib/lumi/response";

describe("Lumi streamed response", () => {
  it("returns only the documented completion event envelope", async () => {
    const stream = createLumiCompletionStream({
      requestId: "46d3e097-e887-4989-a98e-511dbfc1f1cc",
      answer: "WebMayestro can organize customer inquiries.",
      citations: [
        {
          id: "product-overview",
          title: "WebMayestro product overview",
          route: "/product",
          canonicalUrl: "https://webmayestro.tech/product",
        },
      ],
    });
    const response = new Response(stream);
    const event = await response.text();

    expect(event).toBe(
      'event: complete\ndata: {"requestId":"46d3e097-e887-4989-a98e-511dbfc1f1cc","answer":"WebMayestro can organize customer inquiries.","citations":[{"id":"product-overview","title":"WebMayestro product overview","route":"/product","canonicalUrl":"https://webmayestro.tech/product"}]}\n\n',
    );
  });
});
