import { describe, expect, it } from "vitest";
import {
  ContactMessageInput,
  contactMessageSchema,
  DemoRequestInput,
  demoRequestSchema,
  WaitlistInput,
  waitlistSchema,
} from "./validations";

describe("Validation Schemas", () => {
  describe("Waitlist Schema", () => {
    it("should validate a valid waitlist input", () => {
      const validInput: WaitlistInput = {
        name: "Test User",
        email: "test@example.com",
        business_type: "clinic",
        website: "",
        message: "Hello!",
        consent: true,
        honeypot: "",
      };

      const result = waitlistSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const invalidInput: WaitlistInput = {
        name: "Test User",
        email: "invalid-email",
        business_type: "clinic",
        consent: true,
        honeypot: "",
      };

      const result = waitlistSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
    });

    it("should reject missing name", () => {
      const invalidInput = {
        email: "test@example.com",
        business_type: "clinic",
        consent: true,
        honeypot: "",
      } as WaitlistInput;

      const result = waitlistSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
    });

    it("normalizes email casing and surrounding whitespace", () => {
      const result = waitlistSchema.parse({
        name: " Test User ",
        email: " Test@Example.COM ",
        business_type: "clinic",
        website: "https://example.com",
        consent: true,
        honeypot: "",
      });

      expect(result.name).toBe("Test User");
      expect(result.email).toBe("test@example.com");
    });

    it("rejects non-http website URLs", () => {
      const result = waitlistSchema.safeParse({
        name: "Test User",
        email: "test@example.com",
        business_type: "clinic",
        website: "ftp://example.com/file",
        consent: true,
        honeypot: "",
      });

      expect(result.success).toBe(false);
    });
  });

  describe("Demo Request Schema", () => {
    it("should validate valid demo request input", () => {
      const validInput: DemoRequestInput = {
        name: "Test User",
        email: "test@example.com",
        business_type: "salon",
        use_case: "I want to book appointments",
        consent: true,
        honeypot: "",
      };

      const result = demoRequestSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("requires a meaningful use case", () => {
      const result = demoRequestSchema.safeParse({
        name: "Test User",
        email: "test@example.com",
        business_type: "salon",
        use_case: "short",
        consent: true,
        honeypot: "",
      });

      expect(result.success).toBe(false);
    });
  });

  describe("Contact Message Schema", () => {
    it("should validate valid contact message input", () => {
      const validInput: ContactMessageInput = {
        name: "Test User",
        email: "test@example.com",
        subject: "Hello",
        message: "Hi there!",
        consent: true,
        honeypot: "",
      };

      const result = contactMessageSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("rejects sensitive medical/payment details", () => {
      const result = contactMessageSchema.safeParse({
        name: "Test User",
        email: "test@example.com",
        subject: "Urgent",
        message:
          "My card number is 4242 4242 4242 4242 and diagnosis notes are attached",
        consent: true,
        honeypot: "",
      });

      expect(result.success).toBe(false);
    });
  });

  describe("Demo Request Guardrails", () => {
    it("rejects sensitive medical/payment language in use cases", () => {
      const result = demoRequestSchema.safeParse({
        name: "Test User",
        email: "test@example.com",
        business_type: "clinic",
        use_case:
          "Automate patient diagnosis records and card number collection",
        consent: true,
        honeypot: "",
      });

      expect(result.success).toBe(false);
    });
  });
});
