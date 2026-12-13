import { describe, expect, it } from "vitest";
import { isRedirect } from "@tanstack/react-router";
import type { ClientSession } from "@lovable.dev/lovable-auth-js";
import { requireSignedInSession } from "@/lib/auth-access";

describe("Authenticated app access", () => {
  it("redirects signed-out visitors to sign-in", () => {
    try {
      requireSignedInSession(null);
      expect.fail("A signed-out visitor must not enter the app");
    } catch (error) {
      expect(isRedirect(error)).toBe(true);
      if (isRedirect(error)) expect(error.options.to).toBe("/auth");
    }
  });
  it("allows a session without an email address", () => {
    const session: ClientSession = { user: { id: "test-user" }, session: { id: "test-session", userId: "test-user", expiresAt: new Date("2099-01-01") } };
    expect(requireSignedInSession(session)).toBe(session);
  });
});