export interface TenantAutomationSettingsState {
  success: boolean;
  message: string;
}

export const defaultTenantAutomationSettingsState: TenantAutomationSettingsState =
  {
    success: false,
    message: "",
  };
