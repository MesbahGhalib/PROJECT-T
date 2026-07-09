import {
  isAllowedNonSensitiveText,
  SENSITIVE_DATA_GUARDRAIL_MESSAGE,
} from "@/lib/compliance-guardrails";
import { z } from "zod";

const BUSINESS_TYPES = [
  "clinic",
  "salon",
  "coaching-center",
  "repair-shop",
  "real-estate",
  "other",
] as const;

export const waitlistSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address")
    .max(255, "Email is too long")
    .toLowerCase(),
  business_type: z.enum(BUSINESS_TYPES),
  website: z
    .string()
    .trim()
    .max(255, "Website is too long")
    .url("Enter a complete http:// or https:// URL")
    .refine(
      (value) => value.startsWith("http://") || value.startsWith("https://"),
      { message: "Website must use http:// or https://" },
    )
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(2000, "Message is too long")
    .refine(isAllowedNonSensitiveText, {
      message: SENSITIVE_DATA_GUARDRAIL_MESSAGE,
    })
    .optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Consent is required",
  }),
  // Honeypot field - should be empty
  honeypot: z.string().max(0, "Invalid submission"),
  turnstileToken: z.string().max(2048).optional(),
});

export const demoRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address")
    .max(255, "Email is too long")
    .toLowerCase(),
  company: z.string().trim().max(100, "Company name is too long").optional(),
  business_type: z.enum(BUSINESS_TYPES),
  use_case: z
    .string()
    .trim()
    .min(10, "Tell us briefly what you want to automate")
    .max(500, "Use case is too long")
    .refine(isAllowedNonSensitiveText, {
      message: SENSITIVE_DATA_GUARDRAIL_MESSAGE,
    }),
  preferred_time: z
    .string()
    .trim()
    .max(100, "Preferred time is too long")
    .optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Consent is required",
  }),
  // Honeypot field
  honeypot: z.string().max(0, "Invalid submission"),
  turnstileToken: z.string().max(2048).optional(),
});

export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address")
    .max(255, "Email is too long")
    .toLowerCase(),
  subject: z
    .string()
    .trim()
    .min(1, "Subject is required")
    .max(200, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(2000, "Message is too long")
    .refine(isAllowedNonSensitiveText, {
      message: SENSITIVE_DATA_GUARDRAIL_MESSAGE,
    }),
  consent: z.boolean().refine((val) => val === true, {
    message: "Consent is required",
  }),
  // Honeypot field
  honeypot: z.string().max(0, "Invalid submission"),
  turnstileToken: z.string().max(2048).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
