const SIMPLE_EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const DISPLAY_EMAIL_PATTERN = /^([^<>"]+?)\s*<([^<>]+)>$/;
const HEADER_UNSAFE_PATTERN = /[\r\n]/;

function normalizeSimpleEmailAddress(value: string) {
  const trimmed = value.trim().toLowerCase();
  return SIMPLE_EMAIL_PATTERN.test(trimmed) ? trimmed : null;
}

export function normalizeMailboxEmailAddress(
  value: string | null | undefined,
) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || HEADER_UNSAFE_PATTERN.test(trimmed)) {
    return null;
  }

  return normalizeSimpleEmailAddress(trimmed);
}

export function normalizeSenderEmailAddress(
  value: string | null | undefined,
) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || HEADER_UNSAFE_PATTERN.test(trimmed)) {
    return null;
  }

  const directAddress = normalizeSimpleEmailAddress(trimmed);
  if (directAddress) {
    return directAddress;
  }

  const displayMatch = trimmed.match(DISPLAY_EMAIL_PATTERN);
  if (!displayMatch) {
    return null;
  }

  const displayName = displayMatch[1]?.replace(/\s+/g, " ").trim();
  const emailAddress = normalizeSimpleEmailAddress(displayMatch[2] ?? "");

  if (!displayName || !emailAddress) {
    return null;
  }

  return `${displayName} <${emailAddress}>`;
}

export function isEnabledFlag(value: string | null | undefined) {
  return ["1", "true", "yes", "on"].includes(
    (value ?? "").trim().toLowerCase(),
  );
}
