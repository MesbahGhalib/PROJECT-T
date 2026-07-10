"use server";

import { z } from "zod";

import { requireAuthenticatedUser } from "@/lib/auth/session";
import { env } from "@/lib/env";
import { LUMI_UNSUPPORTED_ANSWER } from "@/lib/lumi/answer-policy";
import { getLumiInputRejection } from "@/lib/lumi/guardrails";
import {
  buildLumiKnowledgeContext,
  resolveLumiKnowledge,
} from "@/lib/lumi/knowledge";
import {
  getDefaultLumiModelProfile,
  getLumiCredential,
} from "@/lib/lumi/profiles";
import { requestLumiCompletion } from "@/lib/lumi/provider";

import type { LumiEvaluationState } from "./state";

const evaluationSchema = z.object({
  message: z.string().trim().min(1).max(1_200),
});

const unavailableState = (message: string): LumiEvaluationState => ({
  success: false,
  message,
  answer: "",
  modelId: "",
  baseUrl: "",
});

export async function evaluateLumiAction(
  _previousState: LumiEvaluationState,
  formData: FormData,
): Promise<LumiEvaluationState> {
  await requireAuthenticatedUser();

  if (!env.isLumiEnabled) {
    return unavailableState("Lumi is disabled in this environment.");
  }

  const parsed = evaluationSchema.safeParse({
    message: formData.get("message"),
  });
  if (!parsed.success) {
    return unavailableState("Enter a valid evaluation question.");
  }

  if (getLumiInputRejection(parsed.data.message)) {
    return unavailableState("Use a non-sensitive WebMayestro question.");
  }

  const profile = await getDefaultLumiModelProfile();
  if (!profile || !getLumiCredential(profile.credential_key)) {
    return unavailableState("The selected Preview profile is not ready.");
  }

  const documents = resolveLumiKnowledge(parsed.data);
  if (documents.length === 0) {
    return {
      success: true,
      message: "No approved source matched the question.",
      answer: LUMI_UNSUPPORTED_ANSWER,
      modelId: profile.model_id,
      baseUrl: profile.base_url,
    };
  }

  const result = await requestLumiCompletion({
    profile,
    message: parsed.data.message,
    knowledgeContext: buildLumiKnowledgeContext(documents),
  });
  if (!result.ok) {
    return {
      ...unavailableState("The provider is temporarily unavailable."),
      modelId: profile.model_id,
      baseUrl: profile.base_url,
    };
  }

  return {
    success: true,
    message: "Grounded Preview evaluation completed.",
    answer: result.answer,
    modelId: profile.model_id,
    baseUrl: profile.base_url,
  };
}
