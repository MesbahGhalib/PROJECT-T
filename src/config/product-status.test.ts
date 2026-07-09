import { describe, it, expect } from "vitest";
import {
  productStatusConfig,
  getDeploymentProductStatus,
  PRODUCT_STATUS_VALUES,
  ProductStatus,
} from "./product-status";

describe("Product Status Config", () => {
  it("should have valid status values", () => {
    expect(PRODUCT_STATUS_VALUES).toContain("Operational");
    expect(PRODUCT_STATUS_VALUES).toContain("MVP");
    expect(PRODUCT_STATUS_VALUES).toContain("Beta");
    expect(PRODUCT_STATUS_VALUES).toContain("Under development");
    expect(PRODUCT_STATUS_VALUES).toContain("Planned");
    expect(PRODUCT_STATUS_VALUES).toContain("Degraded");
    expect(PRODUCT_STATUS_VALUES).toContain("Unknown");
  });

  it("should have valid product status config", () => {
    expect(productStatusConfig).toBeDefined();
    expect(productStatusConfig.overall).toBe("MVP");
    expect(productStatusConfig.forms).toBe("MVP");
  });

  it("should have valid ProductStatus type", () => {
    const status: ProductStatus = "Operational";
    expect(status).toBe("Operational");
  });

  it("marks persistence-dependent services degraded when durable storage is unavailable", () => {
    const status = getDeploymentProductStatus(false);

    expect(status.forms).toBe("Degraded");
    expect(status.interactiveDemo).toBe("Degraded");
    expect(status.dashboardDemo).toBe("Degraded");
    expect(status.supabasePersistence).toBe("Degraded");
  });
});
