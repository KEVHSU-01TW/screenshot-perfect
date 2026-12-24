// Vercel Edge Function: the one piece of this app that still needs a server.
// Mounts the Lovable Auth SDK's handlers at /api/auth/* (its default
// basePath), same as the former TanStack Start route at src/routes/api/auth.$.ts.
// Everything else in this project builds to a static SPA (see vite.config.ts
// and vercel.json) — this function is the exception, not the rule.
import { getAuth } from "../../src/integrations/auth/auth.server";

export const config = {
  runtime: "edge",
};

export default async function handler(request: Request): Promise<Response> {
  const routes = getAuth().routes();
  const method = request.method.toUpperCase();
  const route = method === "GET" ? routes.server.handlers.GET : routes.server.handlers.POST;
  return route({ request });
}
