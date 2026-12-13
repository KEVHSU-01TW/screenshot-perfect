import { redirect } from "@tanstack/react-router";
import type { ClientSession } from "@lovable.dev/lovable-auth-js";

export function requireSignedInSession(session: ClientSession | null) {
  if (!session) throw redirect({ to: "/auth" });
  return session;
}