# Current work
- [x] Build bilingual dark landing page with exactly three features.
- [x] Wire hosted email/password sign-up and sign-in, protected app shell, account management and sign-out.
- [x] Verify desktop/mobile presentation, signed-out guard, signed-in dashboard, session reload, account navigation, auth errors, and hosted sign-in/sign-up/logout handoffs; all 3 tests pass.
- [x] Convert from TanStack Start (SSR, nitro/Cloudflare target) to a plain Vite + React Router static SPA for Vercel. The session is now resolved client-side (`useSession()`), `<RequireAuth>` guards `/app`, and the only server-side piece left is the `/api/auth/*` Vercel Edge Function.
- [ ] Verify full email/password sign-up/sign-in and sign-out completion on a non-localhost app URL. Hosted authentication rejects localhost callbacks, so this requires the live preview or published app.
- [ ] Verify the `/api/auth/*` Edge Function against a real Vercel deployment (sign-in, callback, sign-out, session refresh) — only built and unit-tested locally so far, not exercised against Vercel's actual Edge runtime.
