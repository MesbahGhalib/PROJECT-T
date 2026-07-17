import "server-only";

import { createHmac } from "crypto";
import { headers } from "next/headers";

import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export const FORM_KINDS = [
  "waitlist",
  "demo-request",
  "contact",
  "lumi-chat",
] as const;

export type FormKind = (typeof FORM_KINDS)[number];

type ProtectionFailure =
  | "invalid_request"
  | "rate_limited"
  | "turnstile_failed"
  | "setup_required"
  | "temporary_error";

export type ProtectionResult =
  | { ok: true; fingerprint: string }
  | { ok: false; reason: ProtectionFailure };

interface TurnstileResponse {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
}

interface LocalRateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_SECONDS = 10 * 60;
const RATE_LIMIT_MAX_REQUESTS = 5;
const LUMI_RATE_LIMIT_MAX_REQUESTS = 20;

const developmentRateLimits = new Map<string, LocalRateLimitEntry>();

function isKnownTurnstileTestKey(value: string) {
  return /^[123]x0{18,}[A-Za-z]{2}$/.test(value);
}

function isUsingTurnstileTestCredentials() {
  return (
    isKnownTurnstileTestKey(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) &&
    isKnownTurnstileTestKey(env.TURNSTILE_SECRET_KEY)
  );
}

function getAbuseSecret() {
  return (
    env.FORM_ABUSE_SECRET ||
    env.SUPABASE_SERVICE_ROLE_KEY ||
    "webmayestro-development-only"
  );
}

function createPrivateHash(value: string) {
  return createHmac("sha256", getAbuseSecret()).update(value).digest("hex");
}

function isSameOriginRequest(requestHeaders: Headers) {
  if (requestHeaders.get("sec-fetch-site") === "cross-site") {
    return false;
  }

  const origin = requestHeaders.get("origin");
  if (!origin) {
    return true;
  }

  const expectedHost =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (!expectedHost) {
    return false;
  }

  try {
    return new URL(origin).host === expectedHost;
  } catch {
    return false;
  }
}

function getClientAddress(requestHeaders: Headers) {
  return (
    requestHeaders.get("cf-connecting-ip") ??
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local"
  );
}

function consumeDevelopmentRateLimit(key: string, maxRequests: number) {
  const now = Date.now();
  const current = developmentRateLimits.get(key);

  if (!current || current.resetAt <= now) {
    developmentRateLimits.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000,
    });
    return true;
  }

  if (current.count >= maxRequests) {
    return false;
  }

  current.count += 1;
  return true;
}

async function consumeRateLimit(kind: FormKind, addressHash: string) {
  const maxRequests =
    kind === "lumi-chat"
      ? LUMI_RATE_LIMIT_MAX_REQUESTS
      : RATE_LIMIT_MAX_REQUESTS;
  const key = `${kind}:${addressHash}`;

  if (!env.isSupabaseConfigured) {
    return consumeDevelopmentRateLimit(key, maxRequests);
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase.rpc("consume_form_rate_limit", {
    p_key_hash: addressHash,
    p_form_kind: kind,
    p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
    p_max_requests: maxRequests,
  });

  if (error) {
    throw new Error("Rate-limit storage is unavailable.");
  }

  return data === true;
}

async function verifyTurnstile(
  kind: FormKind,
  token: string | undefined,
  requestHeaders: Headers,
) {
  const hasSiteKey = Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const hasSecretKey = Boolean(env.TURNSTILE_SECRET_KEY);
  const usingTestCredentials = isUsingTurnstileTestCredentials();

  if (!hasSiteKey && !hasSecretKey && process.env.NODE_ENV !== "production") {
    return "skipped" as const;
  }

  if (!hasSiteKey || !hasSecretKey) {
    return "setup_required" as const;
  }

  if (!token) {
    return "failed" as const;
  }

  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
  });
  const clientAddress = getClientAddress(requestHeaders);
  if (clientAddress !== "local") {
    body.set("remoteip", clientAddress);
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
        signal: AbortSignal.timeout(8_000),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return "error" as const;
    }

    const result = (await response.json()) as TurnstileResponse;
    if (!result.success || (result.action && result.action !== kind)) {
      return "failed" as const;
    }

    const expectedHost =
      requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
    if (
      process.env.NODE_ENV === "production" &&
      result.hostname &&
      expectedHost &&
      !usingTestCredentials &&
      result.hostname !== expectedHost.split(":")[0]
    ) {
      return "failed" as const;
    }

    return "verified" as const;
  } catch {
    return "error" as const;
  }
}

export function createSubmissionFingerprint(
  kind: FormKind,
  normalizedValues: readonly string[],
) {
  return createPrivateHash(`${kind}\u001f${normalizedValues.join("\u001f")}`);
}

export async function assessFormSubmission({
  kind,
  normalizedValues,
  turnstileToken,
}: {
  kind: FormKind;
  normalizedValues: readonly string[];
  turnstileToken?: string;
}): Promise<ProtectionResult> {
  const requestHeaders = await headers();

  if (!isSameOriginRequest(requestHeaders)) {
    return { ok: false, reason: "invalid_request" };
  }

  const addressHash = createPrivateHash(getClientAddress(requestHeaders));

  try {
    const [withinRateLimit, turnstileResult] = await Promise.all([
      consumeRateLimit(kind, addressHash),
      verifyTurnstile(kind, turnstileToken, requestHeaders),
    ]);

    if (!withinRateLimit) {
      return { ok: false, reason: "rate_limited" };
    }
    if (turnstileResult === "setup_required") {
      return { ok: false, reason: "setup_required" };
    }
    if (turnstileResult === "failed") {
      return { ok: false, reason: "turnstile_failed" };
    }
    if (turnstileResult === "error") {
      return { ok: false, reason: "temporary_error" };
    }

    return {
      ok: true,
      fingerprint: createSubmissionFingerprint(kind, normalizedValues),
    };
  } catch {
    return { ok: false, reason: "temporary_error" };
  }
}
