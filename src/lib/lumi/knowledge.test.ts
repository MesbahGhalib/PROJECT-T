import { describe, expect, it } from "vitest";

import {
  buildLumiKnowledgeContext,
  createLumiCitations,
  resolveLumiKnowledge,
} from "@/lib/lumi/knowledge";

describe("Lumi knowledge registry", () => {
  it("prioritizes the active salon route for a salon question", () => {
    const documents = resolveLumiKnowledge({
      message: "Can a salon organize booking requests?",
      pageContext: "/use-cases/salons",
    });

    expect(documents[0]?.id).toBe("salons");
    expect(createLumiCitations(documents)[0]).toMatchObject({
      route: "/use-cases/salons",
      canonicalUrl: "https://webmayestro.tech/use-cases/salons",
    });
  });

  it("returns the reviewed pricing source for a pricing question", () => {
    const documents = resolveLumiKnowledge({
      message: "Is there a free plan or early-access price?",
      pageContext: "/pricing",
    });

    expect(documents.some((document) => document.id === "pricing")).toBe(true);
  });

  it("builds provider context only from approved public knowledge", () => {
    const documents = resolveLumiKnowledge({
      message: "What does WebMayestro do?",
      pageContext: "/product",
    });
    const context = buildLumiKnowledgeContext(documents);

    expect(context).toContain(
      "WebMayestro is a B2B SaaS front-desk automation system",
    );
    expect(context.toLocaleLowerCase("en-US")).not.toContain("api key");
  });
});
