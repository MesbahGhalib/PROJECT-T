export interface TenantIntegrationSettingsState {
  success: boolean;
  message: string;
}

export const defaultTenantIntegrationSettingsState: TenantIntegrationSettingsState =
  {
    success: false,
    message: "",
  };
