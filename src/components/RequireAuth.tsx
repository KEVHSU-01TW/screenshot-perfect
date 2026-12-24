import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";
import { isSignedIn } from "@/lib/auth-access";

/**
 * Route guard for pages that require a signed-in session.
 *
 * There is no server-side render to pre-check the session (the app is a
 * static SPA), so this guards purely on the client: show a loading state
 * while `useSession()` is still confirming, then redirect signed-out
 * visitors to /auth. Act on a missing session only once `isPending` is
 * false, per the auth SDK's guidance.
 */
export function RequireAuth() {
  const { data, isPending } = lovable.auth.useSession();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <LoaderCircle className="spin text-muted-foreground" size={28} />
      </div>
    );
  }

  if (!isSignedIn(data)) return <Navigate to="/auth" replace />;

  return <Outlet />;
}
