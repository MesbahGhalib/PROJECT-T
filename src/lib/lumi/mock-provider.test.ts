import http from "http";
import { describe, expect, it } from "vitest";

import type { LumiModelProfile } from "./profiles";
import { requestLumiCompletion } from "./provider";

describe("Lumi mock provider integration", () => {
  it("accepts a basic provider response", async () => {
    const server = http.createServer((req, res) => {
      if (req.method === "POST" && req.url === "/chat/completions") {
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
          const payload = JSON.stringify({
            choices: [
              {
                message: {
                  content: "WebMayestro helps with inquiries and bookings.",
                },
              },
            ],
            usage: { completion_tokens: 12 },
          });
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(payload);
        });
        return;
      }
      res.writeHead(404);
      res.end();
    });

    await new Promise<void>((resolve) => server.listen(4002, resolve));

    try {
      process.env.LUMI_COMPATIBLE_API_KEY = "mock-key";

      const profile: LumiModelProfile = {
        id: "local-mock",
        slug: "local-mock",
        provider_kind: "openai_compatible",
        base_url: "http://127.0.0.1:4002",
        model_id: "mock-model",
        credential_key: "LUMI_COMPATIBLE_API_KEY",
        fallback_profile_id: null,
        request_timeout_ms: 2000,
        temperature: 0.2,
        max_output_tokens: 200,
        supports_streaming: false,
        privacy_reviewed_at: new Date().toISOString(),
      };

      const result = await requestLumiCompletion({
        profile,
        message: "What does WebMayestro do?",
        knowledgeContext:
          "[product-overview] WebMayestro is a B2B SaaS front-desk automation system.",
      });

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.answer).toContain("WebMayestro");
      }
    } finally {
      server.close();
    }
  });
});
