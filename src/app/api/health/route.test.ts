import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("health endpoint", () => {
  it("reports missing services without exposing configuration details", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.status).toBe("degraded");
    expect(body.checks).toEqual({
      database: "not_configured",
      demo: "ok",
      forms: "setup_required",
    });
    expect(JSON.stringify(body)).not.toMatch(
      /service_role|password|postgres|stack/i,
    );
  });
});
