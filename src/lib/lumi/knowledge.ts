import "server-only";

import { companyConfig, publicCompanyProfile } from "@/config/company";
import type { LumiChatRequest } from "@/lib/lumi/types";

export interface LumiKnowledgeDocument {
  id: string;
  title: string;
  route: string;
  canonicalUrl: string;
  keywords: readonly string[];
  content: string;
}

export interface LumiCitation {
  id: string;
  title: string;
  route: string;
  canonicalUrl: string;
}

const siteUrl = companyConfig.websiteUrl.replace(/\/$/, "");

const createDocument = (
  id: string,
  title: string,
  route: string,
  keywords: readonly string[],
  content: string,
): LumiKnowledgeDocument => ({
  id,
  title,
  route,
  canonicalUrl: siteUrl + route,
  keywords,
  content,
});

const knowledgeDocuments: readonly LumiKnowledgeDocument[] = [
  createDocument(
    "product-overview",
    "WebMayestro product overview",
    "/product",
    [
      "webmayestro",
      "product",
      "front desk",
      "automation",
      "lead",
      "appointment",
      "follow-up",
    ],
    "WebMayestro is a B2B SaaS front-desk automation system for businesses. It helps collect customer inquiries, guide appointment requests, organize follow-up work, and give a business team a workspace to review activity.",
  ),
  createDocument(
    "use-cases-overview",
    "WebMayestro use cases",
    "/use-cases",
    [
      "use case",
      "business",
      "clinic",
      "salon",
      "coaching",
      "repair",
      "real estate",
    ],
    "WebMayestro is designed around business-specific inquiry and response patterns for clinics, salons, coaching centers, repair shops, and real-estate teams. The public website describes the intended workflows; individual integrations and live operational behavior depend on each customer's configured workspace.",
  ),
  createDocument(
    "clinics",
    "Clinic inquiries and appointment guidance",
    "/use-cases/clinics",
    [
      "clinic",
      "doctor",
      "medical",
      "patient",
      "consultation",
      "health",
      "appointment",
    ],
    "For clinics, WebMayestro can help collect general customer inquiry details and guide non-sensitive appointment requests. It is not a medical-advice service and visitors should not share health records, diagnoses, or other sensitive medical information in chat.",
  ),
  createDocument(
    "salons",
    "Salon inquiry workflow",
    "/use-cases/salons",
    ["salon", "beauty", "hair", "stylist", "service", "booking"],
    "For salons, WebMayestro can organize service inquiries and guide booking requests into a follow-up workflow. The public website does not promise live staff availability, payment processing, or a connected calendar unless a business configures those capabilities in its own workspace.",
  ),
  createDocument(
    "coaching-centers",
    "Coaching-center inquiry workflow",
    "/use-cases/coaching-centers",
    ["coaching", "course", "class", "student", "admission", "training"],
    "For coaching centers, WebMayestro can capture course and admission inquiries and help teams organize follow-up. It is not presented as a student portal, payment system, or recurring-class management platform.",
  ),
  createDocument(
    "repair-shops",
    "Repair-shop inquiry workflow",
    "/use-cases/repair-shops",
    ["repair", "shop", "device", "service request", "parts", "estimate"],
    "For repair shops, WebMayestro can collect service-request details and support structured follow-up. It does not guarantee repair estimates, parts availability, repair status, or workload timing without a business's own live operations data.",
  ),
  createDocument(
    "real-estate",
    "Real-estate inquiry workflow",
    "/use-cases/real-estate",
    ["real estate", "property", "listing", "agent", "buyer", "rental"],
    "For real-estate teams, WebMayestro can collect property-interest inquiries and organize follow-up. It does not provide MLS data, legal documents, offers, valuations, or transaction advice.",
  ),
  createDocument(
    "pricing",
    "Pricing and early access",
    "/pricing",
    ["pricing", "price", "cost", "plan", "free", "trial", "early access"],
    "WebMayestro currently presents early-access and pilot information on its public pricing page. Public pricing is not a promise of a specific custom plan, feature entitlement, or long-term rate; interested businesses should request early access for the current scope.",
  ),
  createDocument(
    "demo",
    "Demo workflow",
    "/demo",
    ["demo", "preview", "try", "example", "workflow"],
    "The WebMayestro demo explains the intended front-desk inquiry and follow-up flow. It is a product preview, so it should not be treated as proof that a customer's production integrations, calendar, email, or automation workflow are already connected.",
  ),
  createDocument(
    "security",
    "Security and data handling",
    "/security",
    ["security", "privacy", "data", "gdpr", "sensitive", "api key", "password"],
    "WebMayestro publishes security and data-handling information on its public pages. Lumi must not accept passwords, API keys, authentication codes, health records, payment details, or other sensitive personal information. For account-specific security questions, contact the WebMayestro team.",
  ),
  createDocument(
    "founder-identity",
    "Founder and CTO",
    "/about",
    [
      "mesbah",
      "ghalib",
      "mesba",
      "founder",
      "cto",
      "chief technology officer",
      "owner",
      "creator",
      "created",
      "created you",
      "made you",
      "who made",
      "who created",
      "who built",
    ],
    `${publicCompanyProfile.founderPublicName} made Lumi, the WebMayestro guide, and is WebMayestro's ${publicCompanyProfile.founderTitle}. Lumi can identify the founder, creator, and WebMayestro leadership from approved public information, but should only share direct contact details when a visitor clearly asks for contact options.`,
  ),
  createDocument(
    "founder-contact",
    "Founder and CTO contact",
    "/about",
    [
      "founder portfolio",
      "founder facebook",
      "founder phone",
      "founder email",
      "founder contact",
      "cto contact",
      "mesbah contact",
      "mesbah email",
      "mesbah phone",
      "mesbah facebook",
      "mesbah portfolio",
      "contact mesbah",
      "reach mesbah",
      "message mesbah",
      "call mesbah",
      "email mesbah",
      "portfolio mesbah",
      "facebook mesbah",
    ],
    `${publicCompanyProfile.founderPublicName} is WebMayestro's ${publicCompanyProfile.founderTitle}. When a visitor asks for founder contact options, share these public details clearly: Portfolio: ${publicCompanyProfile.founderPortfolioUrl}. Facebook: ${publicCompanyProfile.founderFacebookUrl}. Phone: ${publicCompanyProfile.founderPhone}. Email: ${publicCompanyProfile.founderContactEmail}. For general WebMayestro inquiries, visitors can also use the public contact page.`,
  ),
  createDocument(
    "contact",
    "Contact WebMayestro",
    "/contact",
    ["contact", "email", "support", "founder", "hello", "talk", "sales"],
    "Visitors can use the public contact page or write to hello@webmayestro.tech for general inquiries. Founder contact is available at founder@webmayestro.tech. Lumi can guide visitors to contact or early-access routes but cannot access private inboxes or account records.",
  ),
];

const normalizeMessage = (value: string): string =>
  value.toLocaleLowerCase("en-US").replace(/\s+/g, " ").trim();

function hasFounderReference(message: string) {
  return /\b(mesbah|ghalib|mesba|founder|cto|chief technology officer)\b/.test(
    message,
  );
}

function hasFounderContactIntent(message: string) {
  return (
    hasFounderReference(message) &&
    /\b(contact|email|phone|call|reach|message|facebook|portfolio)\b/.test(
      message,
    )
  );
}

const businessUseCaseDocumentIds = new Set([
  "clinics",
  "salons",
  "coaching-centers",
  "repair-shops",
  "real-estate",
]);

const scoreDocument = (
  document: LumiKnowledgeDocument,
  message: string,
  pageContext: LumiChatRequest["pageContext"],
): number => {
  const routeScore = pageContext === document.route ? 20 : 0;
  const founderContactScore =
    document.id === "founder-contact" && hasFounderContactIntent(message)
      ? 20
      : 0;
  const keywordScore = document.keywords.reduce(
    (score, keyword) =>
      score + (message.includes(keyword) ? (keyword.includes(" ") ? 5 : 3) : 0),
    0,
  );
  const businessUseCaseScore =
    businessUseCaseDocumentIds.has(document.id) && keywordScore > 0 ? 8 : 0;

  return routeScore + founderContactScore + keywordScore + businessUseCaseScore;
};

export function resolveLumiKnowledge(
  request: Pick<LumiChatRequest, "message" | "pageContext">,
  maxSources = 3,
): LumiKnowledgeDocument[] {
  const message = normalizeMessage(request.message);

  return knowledgeDocuments
    .map((document) => ({
      document,
      score: scoreDocument(document, message, request.pageContext),
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.document.route.localeCompare(right.document.route),
    )
    .slice(0, Math.max(1, Math.min(maxSources, 5)))
    .map(({ document }) => document);
}

export function createLumiCitations(
  documents: readonly LumiKnowledgeDocument[],
): LumiCitation[] {
  return documents.map((document) => ({
    id: document.id,
    title: document.title,
    route: document.route,
    canonicalUrl: document.canonicalUrl,
  }));
}

export function buildLumiKnowledgeContext(
  documents: readonly LumiKnowledgeDocument[],
): string {
  return documents
    .map((document) => "[" + document.id + "] " + document.content)
    .join("\n\n");
}
