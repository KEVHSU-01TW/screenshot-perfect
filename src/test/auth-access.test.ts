import { describe, expect, it } from "vitest";
import type { ClientSession } from "@lovable.dev/lovable-auth-js";
import { isSignedIn } from "@/lib/auth-access";

describe("Authenticated app access", () => {
  it("treats a signed-out visitor as not signed in", () => {
    expect(isSignedIn(null)).toBe(false);
  });
  it("treats a session without an email address as signed in", () => {
    const session: ClientSession = {
      user: { id: "test-user" },
      session: { id: "test-session", userId: "test-user", expiresAt: new Date("2099-01-01") },
    };
    expect(isSignedIn(session)).toBe(true);
  });
});
