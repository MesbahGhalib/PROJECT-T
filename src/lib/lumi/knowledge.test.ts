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

  it("prioritizes a specific business type over the generic product source", () => {
    const documents = resolveLumiKnowledge({
      message: "What can WebMayestro do for a clinic?",
    });

    expect(documents[0]?.id).toBe("clinics");
  });

  it("returns the reviewed pricing source for a pricing question", () => {
    const documents = resolveLumiKnowledge({
      message: "Is there a free plan or early-access price?",
      pageContext: "/pricing",
    });

    expect(documents.some((document) => document.id === "pricing")).toBe(true);
  });

  it("returns founder identity without direct contact details for broad Mesbah Ghalib questions", () => {
    const documents = resolveLumiKnowledge({
      message: "Who is Mesbah Ghalib?",
    });
    const context = buildLumiKnowledgeContext(documents);

    expect(documents[0]?.id).toBe("founder-identity");
    expect(context).toContain("Mesbah Ghalib made Lumi");
    expect(context).toContain("WebMayestro's Founder and CTO");
    expect(context).not.toContain("https://mesbahghalib.me");
    expect(context).not.toContain("+8801717136140");
    expect(context).not.toContain("mesbah.ghalib@gmail.com");
  });

  it("returns founder contact details for explicit Mesbah Ghalib contact questions", () => {
    const documents = resolveLumiKnowledge({
      message: "Who is Mesbah Ghalib and how can I contact him?",
    });
    const context = buildLumiKnowledgeContext(documents);

    expect(documents[0]?.id).toBe("founder-contact");
    expect(context).toContain("Mesbah Ghalib is WebMayestro's Founder and CTO");
    expect(context).toContain("https://mesbahghalib.me");
    expect(context).toContain("https://www.facebook.com/devMesbahGhalib/");
    expect(context).toContain("+8801717136140");
    expect(context).toContain("mesbah.ghalib@gmail.com");
  });

  it("keeps general company email questions on the contact source", () => {
    const documents = resolveLumiKnowledge({
      message: "What email should I use to contact WebMayestro support?",
    });

    expect(documents[0]?.id).toBe("contact");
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
