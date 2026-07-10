import "server-only";

import { randomUUID } from "crypto";

import { env } from "@/lib/env";
import type { LumiModelProfile } from "@/lib/lumi/profiles";
import { createServiceClient } from "@/lib/supabase";

export const LUMI_SESSION_COOKIE = "lumi_session";
export const LUMI_SESSION_TTL_SECONDS = 24 * 60 * 60;

type LumiEventStatus =
  | "accepted"
  | "rejected"
  | "rate_limited"
  | "completed"
  | "failed"
  | "disabled"
  | "setup_pending";

export function isLumiSessionId(value: string | undefined): value is string {
  return Boolean(
    value &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      value,
    ),
  );
}

export async function provisionLumiSession(
  existingSessionId: string | undefined,
): Promise<string | null> {
  if (!env.isSupabaseConfigured) {
    return null;
  }

  const id = isLumiSessionId(existingSessionId)
    ? existingSessionId
    : randomUUID();
  const expiresAt = new Date(
    Date.now() + LUMI_SESSION_TTL_SECONDS * 1000,
  ).toISOString();

  try {
    const { error } = await createServiceClient()
      .from("lumi_chat_sessions")
      .upsert(
        {
          id,
          expires_at: expiresAt,
          last_activity_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );

    return error ? null : id;
  } catch {
    return null;
  }
}

export async function recordLumiEvent({
  requestId = randomUUID(),
  sessionId,
  profile,
  status,
  inputCharacterCount,
  latencyMs,
  sanitizedErrorClass,
  outputTokenCount,
}: {
  requestId?: string;
  sessionId?: string | null;
  profile?: LumiModelProfile | null;
  status: LumiEventStatus;
  inputCharacterCount: number;
  latencyMs?: number;
  sanitizedErrorClass?: string;
  outputTokenCount?: number;
}): Promise<void> {
  if (!env.isSupabaseConfigured) {
    return;
  }

  try {
    await createServiceClient()
      .from("lumi_chat_events")
      .insert({
        request_id: requestId,
        session_id: sessionId ?? null,
        profile_id: profile?.id ?? null,
        provider_kind: profile?.provider_kind ?? null,
        status,
        input_character_count: Math.max(
          0,
          Math.min(inputCharacterCount, 1_200),
        ),
        latency_ms: latencyMs,
        sanitized_error_class: sanitizedErrorClass,
        output_token_count: outputTokenCount,
      });
  } catch {
    // Observability must never prevent the public chat route from responding.
  }
}
