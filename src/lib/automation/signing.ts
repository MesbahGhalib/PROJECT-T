import "server-only";

import { createHmac } from "crypto";

import type { AutomationEvent } from "@/lib/automation/events";

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(",")}]`;
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(
      ([left], [right]) => left.localeCompare(right),
    );

    return `{${entries
      .map(([key, entryValue]) => {
        return `${JSON.stringify(key)}:${stableStringify(entryValue)}`;
      })
      .join(",")}}`;
  }

  return JSON.stringify(value);
}

export function createCanonicalAutomationPayload(event: AutomationEvent) {
  return stableStringify(event);
}

export function createAutomationSignature({
  event,
  timestamp,
  secret,
}: {
  event: AutomationEvent;
  timestamp: string;
  secret: string;
}) {
  const canonicalPayload = createCanonicalAutomationPayload(event);
  return createHmac("sha256", secret)
    .update(`${timestamp}.${canonicalPayload}`)
    .digest("hex");
}

export function createAutomationHeaders({
  event,
  secret,
  timestamp,
}: {
  event: AutomationEvent;
  secret: string;
  timestamp?: string;
}) {
  const resolvedTimestamp =
    timestamp ?? Math.floor(Date.now() / 1000).toString();
  const signature = createAutomationSignature({
    event,
    timestamp: resolvedTimestamp,
    secret,
  });

  return {
    "content-type": "application/json",
    "x-webmayestro-timestamp": resolvedTimestamp,
    "x-webmayestro-signature": signature,
    "x-webmayestro-event-id": event.event_id,
    "x-webmayestro-event-type": event.event_type,
    "x-webmayestro-idempotency-key": event.idempotency_key,
  };
}

export function sanitizeAutomationError(
  message: string,
  secrets: readonly string[],
) {
  let sanitized = message;
  for (const secret of secrets) {
    if (!secret) continue;
    sanitized = sanitized.split(secret).join("[REDACTED]");
  }
  return sanitized;
}
