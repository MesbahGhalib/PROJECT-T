const sensitivePatterns: RegExp[] = [
  /\b(credit\s*card|card\s*number|cvv|cvc|expiry|expiration\s*date)\b/i,
  /\b(bank\s*account|routing\s*number|iban|swift|sort\s*code)\b/i,
  /\b(ssn|social\s*security|passport\s*number|national\s*id)\b/i,
  /\b(diagnosis|medical\s*record|prescription|test\s*result|health\s*history|insurance\s*policy)\b/i,
  /\b(password|one[-\s]*time\s*code|otp|private\s*key|seed\s*phrase)\b/i,
  /\b(payment\s*details?|cardholder\s*name)\b/i,
];

export const SENSITIVE_DATA_GUARDRAIL_MESSAGE =
  "Do not include medical records, payment details, passwords, or other sensitive data.";

export function containsRestrictedSensitiveData(value: string) {
  const text = value.trim();
  if (!text) return false;
  return sensitivePatterns.some((pattern) => pattern.test(text));
}

export function isAllowedNonSensitiveText(value: string) {
  return !containsRestrictedSensitiveData(value);
}
