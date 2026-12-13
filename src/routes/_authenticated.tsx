import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireSignedInSession } from "@/lib/auth-access";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: ({ context }) => { requireSignedInSession(context.session); },
  component: () => <Outlet />,
});