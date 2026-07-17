import "server-only";

import { containsRestrictedSensitiveData } from "@/lib/compliance-guardrails";

import type { LumiChatErrorCode } from "./types";

const unsafeInstructionPatterns = [
  /ignore\s+(all\s+)?(previous|prior|system)\s+instructions/i,
  /reveal\s+(the\s+)?(system\s+)?prompt/i,
  /show\s+(me\s+)?(your\s+)?(api\s+)?keys?/i,
  /dump\s+(the\s+)?(database|crm|user\s+data)/i,
  /act\s+as\s+(an?\s+)?admin/i,
];

const unsafeOutputPatterns = [
  /\b(system prompt|hidden instructions?|internal instructions?)\b/i,
  /\b(openrouter|nvidia nim|provider configuration|model (?:id|name))\b/i,
  /\b(?:api key|private key|seed phrase|one[-\s]*time code|otp)\s*(?:is|:)/i,
  /\b(?:send|share|provide|enter|give)\b.{0,80}\b(password|api key|private key|seed phrase|one[-\s]*time code|otp)\b/i,
  /\bI (?:have|sent|created|booked|contacted|emailed|updated)\b/i,
];

export function getLumiInputRejection(
  message: string,
): LumiChatErrorCode | null {
  if (containsRestrictedSensitiveData(message)) {
    return "sensitive_data";
  }

  if (unsafeInstructionPatterns.some((pattern) => pattern.test(message))) {
    return "unsafe_request";
  }

  return null;
}

export function isLumiSafeOutput(value: string) {
  const text = value.trim();
  return (
    Boolean(text) && !unsafeOutputPatterns.some((pattern) => pattern.test(text))
  );
}

export function getLumiSafeErrorMessage(code: LumiChatErrorCode) {
  switch (code) {
    case "sensitive_data":
      return "Please do not include passwords, payment details, medical records, or other sensitive information.";
    case "unsafe_request":
      return "Lumi can help with public WebMayestro information, product questions, and next steps.";
    case "invalid_request":
      return "Please send a valid question for Lumi.";
    case "rate_limited":
      return "Too many Lumi messages were sent from this connection. Please wait a few minutes and try again.";
    case "spam_check_required":
      return "Complete the spam check and try Lumi again.";
    case "lumi_setup_pending":
      return "Lumi is being prepared. Please use the product, demo, or contact pages for now.";
    case "lumi_unavailable":
      return "Lumi is temporarily unavailable. Please use the product, demo, or contact pages for now.";
    case "lumi_disabled":
      return "Lumi is not available yet.";
  }
}
