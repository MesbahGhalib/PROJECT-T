export interface LumiEvaluationState {
  success: boolean;
  message: string;
  answer: string;
  modelId: string;
  baseUrl: string;
}

export const defaultLumiEvaluationState: LumiEvaluationState = {
  success: false,
  message: "",
  answer: "",
  modelId: "",
  baseUrl: "",
};
