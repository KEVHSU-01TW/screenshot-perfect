import { Route, Outlet, createRoutesFromElements } from "react-router-dom";
import { SiteHeader, SiteFooter } from "@/components/SiteShell";
import { RequireAuth } from "@/components/RequireAuth";
import Home from "@/pages/Home";
import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/NotFound";

function Layout() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  );
}

// The route tree as JSX, shared between the app (rendered inside a
// BrowserRouter, see App.tsx) and tests (matched without rendering, see
// src/test/app-routing.test.tsx).
export const routeElements = (
  <Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="auth" element={<Auth />} />
    <Route element={<RequireAuth />}>
      <Route path="app" element={<Dashboard />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Route>
);

export const routeObjects = createRoutesFromElements(routeElements);
