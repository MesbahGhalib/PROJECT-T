import { describe, expect, it } from "vitest";

import { POST } from "./route";

describe("POST /api/lumi/chat", () => {
  it("fails closed while Lumi is disabled", async () => {
    const response = await POST(
      new Request("https://webmayestro.tech/api/lumi/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: "What does WebMayestro do?" }),
      }),
    );

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      code: "lumi_disabled",
    });
  });
});
