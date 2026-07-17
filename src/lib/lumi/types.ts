import "server-only";

import { z } from "zod";

export const LUMI_PUBLIC_ROUTES = [
  "/",
  "/product",
  "/use-cases",
  "/use-cases/clinics",
  "/use-cases/salons",
  "/use-cases/coaching-centers",
  "/use-cases/repair-shops",
  "/use-cases/real-estate",
  "/demo",
  "/beta",
  "/pricing",
  "/contact",
  "/about",
  "/architecture",
  "/security",
  "/data-handling",
  "/privacy",
  "/terms",
  "/status",
] as const;

export const lumiChatRequestSchema = z.object({
  message: z.string().trim().min(1).max(1_200),
  pageContext: z.enum(LUMI_PUBLIC_ROUTES).optional(),
  turnstileToken: z.string().max(2_048).optional(),
  honeypot: z.string().max(0).optional(),
});

export type LumiChatRequest = z.infer<typeof lumiChatRequestSchema>;

export type LumiChatErrorCode =
  | "lumi_disabled"
  | "invalid_request"
  | "sensitive_data"
  | "unsafe_request"
  | "rate_limited"
  | "spam_check_required"
  | "lumi_setup_pending"
  | "lumi_unavailable";
