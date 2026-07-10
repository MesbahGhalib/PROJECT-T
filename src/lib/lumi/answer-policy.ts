import "server-only";

export const LUMI_UNSUPPORTED_ANSWER =
  "I do not have verified details for that yet. I can help with WebMayestro's product, use cases, demo, pricing, security, or contact options.";

export function getLumiSmallTalkAnswer(message: string): string | null {
  const normalized = message.toLocaleLowerCase("en-US").trim();
  if (
    /^(hi|hello|hey)(?:\s+lumi)?[!,. ]*$|^(assalamu alaikum|salam)[!,. ]*$/.test(
      normalized,
    )
  ) {
    return "Hi! I'm Lumi, WebMayestro's friendly guide. I can help you explore the product, use cases, demo, pricing, security, or contact options.";
  }

  if (/^(who are you|what are you)[?!. ]*$/.test(normalized)) {
    return "I'm Lumi, WebMayestro's guide. I use approved public information to help you find the right next step.";
  }

  return null;
}
