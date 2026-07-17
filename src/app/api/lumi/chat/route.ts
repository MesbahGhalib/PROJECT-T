import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

import { assessFormSubmission } from "@/lib/forms/protection";
import {
  getLumiInputRejection,
  getLumiSafeErrorMessage,
} from "@/lib/lumi/guardrails";
import {
  getDefaultLumiModelProfile,
  getLumiCredential,
} from "@/lib/lumi/profiles";
import {
  buildLumiKnowledgeContext,
  createLumiCitations,
  resolveLumiKnowledge,
} from "@/lib/lumi/knowledge";
import { requestLumiCompletion } from "@/lib/lumi/provider";
import { createLumiCompletionStream } from "@/lib/lumi/response";
import {
  getLumiSmallTalkAnswer,
  getLumiGroundedFallbackAnswer,
  LUMI_UNSUPPORTED_ANSWER,
} from "@/lib/lumi/answer-policy";
import {
  LUMI_SESSION_COOKIE,
  LUMI_SESSION_TTL_SECONDS,
  provisionLumiSession,
  recordLumiEvent,
} from "@/lib/lumi/telemetry";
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

function unavailable(
  code: "lumi_disabled" | "lumi_setup_pending" | "lumi_unavailable",
) {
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

function protectionFailureResponse(reason: string) {
  const code =
    reason === "rate_limited"
      ? "rate_limited"
      : reason === "turnstile_failed" || reason === "setup_required"
        ? "spam_check_required"
        : "lumi_unavailable";

  return NextResponse.json(
    { code, message: getLumiSafeErrorMessage(code) },
    {
      status: reason === "rate_limited" ? 429 : 400,
      headers: { "cache-control": "no-store" },
    },
  );
}

function attachSessionCookie(response: NextResponse, sessionId: string | null) {
  if (sessionId) {
    response.cookies.set(LUMI_SESSION_COOKIE, sessionId, {
      httpOnly: true,
      maxAge: LUMI_SESSION_TTL_SECONDS,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  return response;
}

function completionStreamResponse({
  requestId,
  answer,
  citations,
}: Parameters<typeof createLumiCompletionStream>[0]) {
  return new NextResponse(
    createLumiCompletionStream({ requestId, answer, citations }),
    {
      status: 200,
      headers: {
        "cache-control": "no-store",
        "content-type": "text/event-stream; charset=utf-8",
        connection: "keep-alive",
        "x-accel-buffering": "no",
      },
    },
  );
}

function getRequestCookie(request: Request, name: string) {
  const prefix = name + "=";
  const match = request.headers
    .get("cookie")
    ?.split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith(prefix));

  return match ? decodeURIComponent(match.slice(prefix.length)) : undefined;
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        code: "invalid_request",
        message: getLumiSafeErrorMessage("invalid_request"),
      },
      { status: 400, headers: { "cache-control": "no-store" } },
    );
  }

  const parsed = lumiChatRequestSchema.safeParse(body);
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
    void recordLumiEvent({
      status: "rejected",
      inputCharacterCount: parsed.data.message.length,
      sanitizedErrorClass: rejection,
    });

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
    return protectionFailureResponse(protection.reason);
  }

  const profile = await getDefaultLumiModelProfile();
  const sessionId = await provisionLumiSession(
    getRequestCookie(request, LUMI_SESSION_COOKIE),
  );
  const requestId = randomUUID();
  const knowledgeDocuments = resolveLumiKnowledge(parsed.data);
  if (knowledgeDocuments.length === 0) {
    const answer =
      getLumiSmallTalkAnswer(parsed.data.message) ?? LUMI_UNSUPPORTED_ANSWER;
    void recordLumiEvent({
      requestId,
      sessionId,
      profile,
      status: "completed",
      inputCharacterCount: parsed.data.message.length,
    });

    return attachSessionCookie(
      completionStreamResponse({
        requestId,
        answer,
        citations: [],
      }),
      sessionId,
    );
  }

  const fallbackAnswer = getLumiGroundedFallbackAnswer(knowledgeDocuments);

  if (!profile || !getLumiCredential(profile.credential_key)) {
    void recordLumiEvent({
      requestId,
      sessionId,
      profile,
      status: "completed",
      inputCharacterCount: parsed.data.message.length,
      sanitizedErrorClass: "provider_setup_pending_local_fallback",
    });

    return attachSessionCookie(
      completionStreamResponse({
        requestId,
        answer: fallbackAnswer,
        citations: createLumiCitations(knowledgeDocuments),
      }),
      sessionId,
    );
  }

  const startedAt = Date.now();
  const completion = await requestLumiCompletion({
    profile,
    message: parsed.data.message,
    knowledgeContext: buildLumiKnowledgeContext(knowledgeDocuments),
    requestSignal: request.signal,
  });

  if (!completion.ok) {
    void recordLumiEvent({
      requestId,
      sessionId,
      profile,
      status: "failed",
      inputCharacterCount: parsed.data.message.length,
      latencyMs: Date.now() - startedAt,
      sanitizedErrorClass: completion.errorClass,
    });

    return attachSessionCookie(
      completionStreamResponse({
        requestId,
        answer: fallbackAnswer,
        citations: createLumiCitations(knowledgeDocuments),
      }),
      sessionId,
    );
  }

  void recordLumiEvent({
    requestId,
    sessionId,
    profile,
    status: "completed",
    inputCharacterCount: parsed.data.message.length,
    latencyMs: Date.now() - startedAt,
    outputTokenCount: completion.outputTokenCount,
  });

  return attachSessionCookie(
    completionStreamResponse({
      requestId,
      answer: completion.answer,
      citations: createLumiCitations(knowledgeDocuments),
    }),
    sessionId,
  );
}
