import { describe, expect, it } from "vitest";

import { isLumiSessionId } from "@/lib/lumi/telemetry";

describe("Lumi telemetry helpers", () => {
  it("accepts UUID session identifiers and rejects arbitrary cookie values", () => {
    expect(isLumiSessionId("46d3e097-e887-4989-a98e-511dbfc1f1cc")).toBe(true);
    expect(isLumiSessionId("not-a-lumi-session")).toBe(false);
    expect(isLumiSessionId(undefined)).toBe(false);
  });
});
