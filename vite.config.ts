import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Plain Vite + React SPA: vite build emits a static dist/ suitable for any
// static host (Vercel included). No SSR, no server entry, no Cloudflare/nitro
// build target — those lived in @lovable.dev/vite-tanstack-config, which this
// project no longer uses.
export default defineConfig({
  plugins: [react(), tailwindcss(), tsConfigPaths()],
});
