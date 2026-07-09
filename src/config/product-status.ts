export const PRODUCT_STATUS_VALUES = [
  "Operational",
  "MVP",
  "Beta",
  "Under development",
  "Planned",
  "Degraded",
  "Unknown",
] as const;

export type ProductStatus = (typeof PRODUCT_STATUS_VALUES)[number];

export const productStatusConfig = {
  overall: "MVP",
  foundation: "Operational",
  publicWebsite: "Operational",
  forms: "MVP",
  interactiveDemo: "MVP",
  dashboardDemo: "MVP",
  supabasePersistence: "MVP",
  automationDispatch: "Under development",
  applicationDocs: "Operational",
} as const satisfies Record<string, ProductStatus>;

export function getDeploymentProductStatus(
  durablePersistenceAvailable: boolean,
  formServiceAvailable = durablePersistenceAvailable,
  automationDispatchConfigured = false,
) {
  if (
    durablePersistenceAvailable &&
    formServiceAvailable &&
    automationDispatchConfigured
  ) {
    return productStatusConfig;
  }

  return {
    ...productStatusConfig,
    forms: formServiceAvailable ? productStatusConfig.forms : "Degraded",
    interactiveDemo: durablePersistenceAvailable
      ? productStatusConfig.interactiveDemo
      : "Degraded",
    dashboardDemo: durablePersistenceAvailable
      ? productStatusConfig.dashboardDemo
      : "Degraded",
    supabasePersistence: durablePersistenceAvailable
      ? productStatusConfig.supabasePersistence
      : "Degraded",
    automationDispatch: automationDispatchConfigured
      ? productStatusConfig.automationDispatch
      : "Degraded",
  } as const satisfies Record<string, ProductStatus>;
}
