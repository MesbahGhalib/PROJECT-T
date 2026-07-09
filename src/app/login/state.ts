export interface AuthActionState {
  success: boolean;
  message: string;
}

export const defaultAuthActionState: AuthActionState = {
  success: false,
  message: "",
};
