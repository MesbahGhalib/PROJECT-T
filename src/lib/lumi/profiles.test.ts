import { describe, expect, it } from "vitest";

import { isApprovedLumiBaseUrl } from "./profiles";

describe("Lumi provider base allowlist", () => {
  it("accepts only the approved NVIDIA NIM base URL", () => {
    expect(
      isApprovedLumiBaseUrl({
        providerKind: "nvidia_nim",
        baseUrl: "https://integrate.api.nvidia.com/v1/",
      }),
    ).toBe(true);
    expect(
      isApprovedLumiBaseUrl({
        providerKind: "nvidia_nim",
        baseUrl: "https://untrusted.example/v1",
      }),
    ).toBe(false);
  });

  it("requires an explicit compatible-provider allowlist entry", () => {
    expect(
      isApprovedLumiBaseUrl({
        providerKind: "openai_compatible",
        baseUrl: "https://provider.example/v1",
      }),
    ).toBe(false);
    expect(
      isApprovedLumiBaseUrl({
        providerKind: "openai_compatible",
        baseUrl: "https://provider.example/v1",
        compatibleAllowlist: ["https://provider.example/v1"],
      }),
    ).toBe(true);
  });
});
