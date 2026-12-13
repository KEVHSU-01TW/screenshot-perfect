import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Plane, ShieldCheck } from "lucide-react";
import { AuthControls } from "@/components/AuthControls";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { error?: string; error_description?: string } => ({ ...(typeof search["error"] === "string" ? { error: search["error"] } : {}), ...(typeof search["error_description"] === "string" ? { error_description: search["error_description"] } : {}) }),
  beforeLoad: ({ context }) => { if (context.session) throw redirect({ to: "/app" }); },
  head: () => ({ meta: [{ title: "Sign in | Flight Price Notifier" }, { name: "description", content: "Sign in or create your Flight Price Notifier account." }, { property: "og:title", content: "Sign in | Flight Price Notifier" }, { property: "og:description", content: "Your next adventure starts here." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AuthPage,
});

function AuthPage() {
  const search = Route.useSearch();
  return <main className="account-page"><section className="account-card"><span className="large-icon"><Plane size={30} /></span><span className="section-kicker">WELCOME ABOARD</span><h1>下一趟旅程，等你出發。</h1><p>Sign in to Flight Price Notifier</p>{search.error && <div role="alert" className="error-box"><strong>Sign-in didn't complete.</strong><p>{search.error_description || "Please try signing in again."}</p></div>}<AuthControls /><div className="auth-divider"><span>New here? / 還沒有帳號？</span></div><AuthControls variant="signup" /><p className="secure-note"><ShieldCheck size={14} /> Email and password are entered on our secure sign-in page.</p><Link className="back-link" to="/">← Back to home / 返回首頁</Link></section></main>;
}