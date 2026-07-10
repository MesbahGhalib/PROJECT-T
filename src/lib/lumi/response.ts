import "server-only";

import type { LumiCitation } from "@/lib/lumi/knowledge";

const encoder = new TextEncoder();

export type LumiCompletionPayload = {
  requestId: string;
  answer: string;
  citations: LumiCitation[];
};

export function createLumiCompletionStream(
  payload: LumiCompletionPayload,
): ReadableStream<Uint8Array> {
  const event = "event: complete\ndata: " + JSON.stringify(payload) + "\n\n";

  return new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(event));
      controller.close();
    },
  });
}
