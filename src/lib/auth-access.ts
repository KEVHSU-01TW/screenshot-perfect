/**
 * True once a visitor has a signed-in session; false for signed-out.
 * Deliberately untyped against a specific session shape: callers pass either
 * the client's `Session` (from `useSession()`) or the lighter `ClientSession`
 * used in tests, and all this needs to know is whether one is present.
 */
export function isSignedIn(session: unknown): boolean {
  return session !== null && session !== undefined;
}
