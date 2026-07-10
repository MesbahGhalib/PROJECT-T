import { NextResponse } from "next/server";

import { assessFormSubmission } from "@/lib/forms/protection";
import {
  getLumiInputRejection,
  getLumiSafeErrorMessage,
} from "@/lib/lumi/guardrails";
import {
  getDefaultLumiModelProfile,
  getLumiCredential,
} from "@/lib/lumi/profiles";
import { lumiChatRequestSchema } from "@/lib/lumi/types";
import { env } from "@/lib/env";

export const runtime = "nodejs";

function isSameOriginRequest(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return false;
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  const expectedHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!expectedHost) {
    return false;
  }

  try {
    return new URL(origin).host === expectedHost;
  } catch {
    return false;
  }
}

function unavailable(code: "lumi_disabled" | "lumi_setup_pending") {
  return NextResponse.json(
    {
      code,
      message: getLumiSafeErrorMessage(code),
    },
    {
      status: 503,
      headers: { "cache-control": "no-store" },
    },
  );
}

export async function POST(request: Request) {
  if (!env.isLumiEnabled) {
    return unavailable("lumi_disabled");
  }

  if (
    request.headers.get("content-type")?.includes("application/json") !==
      true ||
    !isSameOriginRequest(request)
  ) {
    return NextResponse.json(
      {
        code: "invalid_request",
        message: getLumiSafeErrorMessage("invalid_request"),
      },
      { status: 400, headers: { "cache-control": "no-store" } },
    );
  }

  const parsed = lumiChatRequestSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "invalid_request",
        message: getLumiSafeErrorMessage("invalid_request"),
      },
      { status: 400, headers: { "cache-control": "no-store" } },
    );
  }

  const rejection = getLumiInputRejection(parsed.data.message);
  if (rejection) {
    return NextResponse.json(
      { code: rejection, message: getLumiSafeErrorMessage(rejection) },
      { status: 400, headers: { "cache-control": "no-store" } },
    );
  }

  const protection = await assessFormSubmission({
    kind: "lumi-chat",
    normalizedValues: [parsed.data.message, parsed.data.pageContext ?? ""],
    turnstileToken: parsed.data.turnstileToken,
  });

  if (!protection.ok) {
    const code =
      protection.reason === "invalid_request"
        ? "invalid_request"
        : "lumi_setup_pending";

    return NextResponse.json(
      { code, message: getLumiSafeErrorMessage(code) },
      {
        status: protection.reason === "rate_limited" ? 429 : 400,
        headers: { "cache-control": "no-store" },
      },
    );
  }

  const profile = await getDefaultLumiModelProfile();
  if (!profile || !getLumiCredential(profile.credential_key)) {
    return unavailable("lumi_setup_pending");
  }

  return unavailable("lumi_setup_pending");
}
