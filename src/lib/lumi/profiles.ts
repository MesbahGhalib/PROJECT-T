import "server-only";

import { env } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase";

export const LUMI_PROVIDER_KINDS = [
  "nvidia_nim",
  "openrouter",
  "openai_compatible",
] as const;

export type LumiProviderKind = (typeof LUMI_PROVIDER_KINDS)[number];

export const LUMI_CREDENTIAL_KEYS = [
  "LUMI_NVIDIA_API_KEY",
  "LUMI_OPENROUTER_API_KEY",
  "LUMI_COMPATIBLE_API_KEY",
] as const;

export type LumiCredentialKey = (typeof LUMI_CREDENTIAL_KEYS)[number];

export type LumiModelProfile = {
  id: string;
  slug: string;
  provider_kind: LumiProviderKind;
  base_url: string;
  model_id: string;
  credential_key: LumiCredentialKey;
  fallback_profile_id: string | null;
  request_timeout_ms: number;
  temperature: number;
  max_output_tokens: number;
  supports_streaming: boolean;
  privacy_reviewed_at: string | null;
};

const approvedBases: Record<
  Exclude<LumiProviderKind, "openai_compatible">,
  string
> = {
  nvidia_nim: "https://integrate.api.nvidia.com/v1",
  openrouter: "https://openrouter.ai/api/v1",
};

export function getLumiCredential(key: LumiCredentialKey) {
  return process.env[key]?.trim() || env[key];
}

export function isApprovedLumiBaseUrl({
  providerKind,
  baseUrl,
  compatibleAllowlist = [],
}: {
  providerKind: LumiProviderKind;
  baseUrl: string;
  compatibleAllowlist?: readonly string[];
}) {
  const normalized = baseUrl.replace(/\/$/, "");

  if (providerKind === "openai_compatible") {
    return compatibleAllowlist.some(
      (candidate) => candidate.replace(/\/$/, "") === normalized,
    );
  }

  return approvedBases[providerKind] === normalized;
}

function getCompatibleBaseUrlAllowlist() {
  return env.LUMI_COMPATIBLE_BASE_URL_ALLOWLIST.split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export async function getDefaultLumiModelProfile(): Promise<LumiModelProfile | null> {
  const requestedSlug = env.LUMI_DEFAULT_MODEL_PROFILE.trim();
  if (!requestedSlug) {
    return null;
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("lumi_model_profiles")
    .select(
      "id, slug, provider_kind, base_url, model_id, credential_key, fallback_profile_id, request_timeout_ms, temperature, max_output_tokens, supports_streaming, privacy_reviewed_at",
    )
    .eq("slug", requestedSlug)
    .eq("enabled", true)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  const profile = data as LumiModelProfile;
  if (
    !profile.privacy_reviewed_at ||
    !LUMI_PROVIDER_KINDS.includes(profile.provider_kind) ||
    !LUMI_CREDENTIAL_KEYS.includes(profile.credential_key) ||
    !isApprovedLumiBaseUrl({
      providerKind: profile.provider_kind,
      baseUrl: profile.base_url,
      compatibleAllowlist: getCompatibleBaseUrlAllowlist(),
    })
  ) {
    return null;
  }

  return profile;
}
