import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes } from "react-router-dom";
import { AuthSessionProvider } from "@lovable.dev/lovable-auth-js";
import { lovable } from "@/integrations/lovable-client";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { routeElements } from "@/routes";

// One client for the life of the app: this is a client-only SPA now, so there
// is no per-request SSR boundary to isolate a module-level QueryClient from.
const queryClient = new QueryClient();

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        {/* No server-rendered session to seed this with: useSession() fetches
            it client-side on mount, and shows isPending until it resolves. */}
        <AuthSessionProvider client={lovable.auth} session={null}>
          <BrowserRouter>
            <Routes>{routeElements}</Routes>
          </BrowserRouter>
        </AuthSessionProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
