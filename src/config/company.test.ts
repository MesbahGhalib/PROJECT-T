import { describe, it, expect } from "vitest";
import { companyConfig, getPublicValue, publicCompanyProfile } from "./company";

describe("Company Config", () => {
  it("should export valid company config", () => {
    expect(companyConfig).toBeDefined();
    expect(companyConfig.startupName).toBe("WebMayestro");
    expect(companyConfig.productName).toBe("AI Front Desk Automation System");
  });

  it("should return public values correctly", () => {
    const publicName = getPublicValue(companyConfig.startupName);
    expect(publicName).toBe("WebMayestro");

    const legalName = getPublicValue(companyConfig.founderLegalName);
    expect(legalName).toBeNull();
  });

  it("should export valid public company profile", () => {
    expect(publicCompanyProfile).toBeDefined();
    expect(publicCompanyProfile.startupName).toBe("WebMayestro");
  });
});
