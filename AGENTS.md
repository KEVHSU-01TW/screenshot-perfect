<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project conventions
- Keep authentication on the generated Lovable Auth client/server; hosted pages own email and password entry so credentials are never handled by application UI.
- The app is a static SPA with no server-rendered session: `useSession()` resolves client-side, and `<RequireAuth>` (src/components/RequireAuth.tsx) guards `/app` by redirecting once `isPending` is false and no session is present. The one server-side piece is the `/api/auth/*` Vercel Edge Function (api/auth/[[...slug]].ts); any handler on it must independently verify the request's own session.
- Keep the product authentication-only: no custom data tables, RPCs, or application-data queries; future flight data belongs in AWS services.
- Use PascalCase for new React component modules. Routes are declared explicitly in src/routes.tsx (React Router), not file-based.
- Keep theme colors and visual treatments in src/styles.css with semantic tokens so the dark brand remains consistent.
