import "server-only";

import type { LumiKnowledgeDocument } from "@/lib/lumi/knowledge";

export const LUMI_UNSUPPORTED_ANSWER =
  "I do not have verified details for that yet. I can help with WebMayestro's product, use cases, demo, pricing, security, or contact options, or you can use the contact page for a team follow-up.";

const founderIdentityAnswer =
  "Mesbah Ghalib made me, Lumi, as WebMayestro's product assistant. He is WebMayestro's Founder and CTO. I use approved public WebMayestro information to answer product, company, and next-step questions. I only share direct founder contact details when someone clearly asks for contact options.";

const founderContactAnswer = [
  "Mesbah Ghalib made me, Lumi, and is WebMayestro's Founder and CTO.",
  "Public founder contact options:",
  "Portfolio: https://mesbahghalib.me",
  "Facebook: https://www.facebook.com/devMesbahGhalib/",
  "Phone: +8801717136140",
  "Email: mesbah.ghalib@gmail.com",
  "For general WebMayestro inquiries, visitors can also use /contact.",
].join("\n");

export function getLumiSmallTalkAnswer(message: string): string | null {
  const normalized = message.toLocaleLowerCase("en-US").trim();
  if (
    /^(hi|hello|hey)(?:\s+lumi)?[!,. ]*$|^(assalamu alaikum|salam)[!,. ]*$/.test(
      normalized,
    )
  ) {
    return "Hi, I'm Lumi, WebMayestro's product assistant. I can help with the product, use cases, demo, pricing, security, or contact options.";
  }

  if (/^(who are you|what are you)[?!. ]*$/.test(normalized)) {
    return "I'm Lumi, WebMayestro's product assistant. Mesbah Ghalib made me to help visitors find the right next step using approved public information.";
  }

  return null;
}

export function getLumiGroundedFallbackAnswer(
  documents: readonly LumiKnowledgeDocument[],
) {
  const [primaryDocument] = documents;
  if (!primaryDocument) {
    return LUMI_UNSUPPORTED_ANSWER;
  }

  if (primaryDocument.id === "founder-identity") {
    return founderIdentityAnswer;
  }

  if (primaryDocument.id === "founder-contact") {
    return founderContactAnswer;
  }

  const supportingRoutes = documents
    .slice(1)
    .map((document) => document.route)
    .join(", ");

  return [
    primaryDocument.content,
    supportingRoutes
      ? `You can also review related pages: ${supportingRoutes}.`
      : `You can review more details on ${primaryDocument.route}.`,
  ].join(" ");
}
