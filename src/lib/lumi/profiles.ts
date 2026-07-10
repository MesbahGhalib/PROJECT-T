import "server-only";

import { env } from "@/lib/env";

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

const approvedBases: Record<
  Exclude<LumiProviderKind, "openai_compatible">,
  string
> = {
  nvidia_nim: "https://integrate.api.nvidia.com/v1",
  openrouter: "https://openrouter.ai/api/v1",
};

export function getLumiCredential(key: LumiCredentialKey) {
  return env[key];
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
