import "server-only";

import { env } from "@/lib/env";
import {
  DemoAIProviderImpl,
  type DemoAIProvider,
  type DemoFollowup,
  type DemoInquiry,
  type DemoResponse,
} from "./index";

type ExternalOperation =
  | { operation: "response"; inquiry: DemoInquiry }
  | { operation: "followup"; leadId: string; appointmentDate?: string };

export class ExternalAIProvider implements DemoAIProvider {
  constructor(
    private readonly endpoint: string,
    private readonly apiKey: string,
  ) {}

  private async request<T>(payload: ExternalOperation): Promise<T> {
    if (!this.endpoint || !this.apiKey) {
      throw new Error("External AI provider is not configured.");
    }
    const response = await fetch(this.endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5_000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("External AI provider request failed.");
    return (await response.json()) as T;
  }

  generateResponse(inquiry: DemoInquiry) {
    return this.request<DemoResponse>({ operation: "response", inquiry });
  }

  generateFollowup(leadId: string, appointmentDate?: Date) {
    return this.request<DemoFollowup>({
      operation: "followup",
      leadId,
      appointmentDate: appointmentDate?.toISOString(),
    });
  }
}

export class FallbackAIProvider implements DemoAIProvider {
  constructor(
    private readonly primary: DemoAIProvider,
    private readonly fallback: DemoAIProvider,
  ) {}

  async generateResponse(inquiry: DemoInquiry) {
    try {
      return await this.primary.generateResponse(inquiry);
    } catch {
      return this.fallback.generateResponse(inquiry);
    }
  }

  async generateFollowup(leadId: string, appointmentDate?: Date) {
    try {
      return await this.primary.generateFollowup(leadId, appointmentDate);
    } catch {
      return this.fallback.generateFollowup(leadId, appointmentDate);
    }
  }
}

const deterministicProvider = new DemoAIProviderImpl();

export function getDemoAIProvider(): DemoAIProvider {
  if (env.DEMO_AI_PROVIDER !== "external") return deterministicProvider;
  return new FallbackAIProvider(
    new ExternalAIProvider(env.EXTERNAL_AI_API_URL, env.EXTERNAL_AI_API_KEY),
    deterministicProvider,
  );
}
