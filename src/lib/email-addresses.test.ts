import { describe, expect, it } from "vitest";

import {
  isEnabledFlag,
  normalizeMailboxEmailAddress,
  normalizeSenderEmailAddress,
} from "./email-addresses";

describe("email address helpers", () => {
  it("normalizes mailbox addresses", () => {
    expect(normalizeMailboxEmailAddress(" Owner@Example.COM ")).toBe(
      "owner@example.com",
    );
  });

  it("rejects display names for mailbox-only fields", () => {
    expect(
      normalizeMailboxEmailAddress("WebMayestro <hello@webmayestro.tech>"),
    ).toBeNull();
  });

  it("normalizes sender addresses with display names", () => {
    expect(
      normalizeSenderEmailAddress(
        "  WebMayestro Alerts  <HELLO@WEBMAYESTRO.TECH> ",
      ),
    ).toBe("WebMayestro Alerts <hello@webmayestro.tech>");
  });

  it("rejects header injection characters", () => {
    expect(
      normalizeSenderEmailAddress("hello@webmayestro.tech\r\nBcc: bad@x.test"),
    ).toBeNull();
  });

  it("accepts common enabled flag values", () => {
    expect(isEnabledFlag(" TRUE ")).toBe(true);
    expect(isEnabledFlag("0")).toBe(false);
  });
});
