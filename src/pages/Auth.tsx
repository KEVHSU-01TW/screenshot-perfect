import { Navigate, Link, useSearchParams } from "react-router-dom";
import { Plane, ShieldCheck } from "lucide-react";
import { AuthControls } from "@/components/AuthControls";
import { lovable } from "@/integrations/lovable-client";
import { useDocumentHead } from "@/lib/use-document-head";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const error = searchParams.get("error") ?? undefined;
  const errorDescription = searchParams.get("error_description") ?? undefined;
  const { data, isPending } = lovable.auth.useSession();

  useDocumentHead({
    title: "Sign in | Flight Price Notifier",
    meta: [
      { name: "description", content: "Sign in or create your Flight Price Notifier account." },
      { property: "og:title", content: "Sign in | Flight Price Notifier" },
      { property: "og:description", content: "Your next adventure starts here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  });

  // Mirrors the previous beforeLoad guard: a signed-in visitor has no reason
  // to see the sign-in page. Wait for isPending so we don't redirect a
  // signed-in visitor back here for a flash before the session resolves.
  if (!isPending && data) return <Navigate to="/app" replace />;

  return (
    <main className="account-page">
      <section className="account-card">
        <span className="large-icon">
          <Plane size={30} />
        </span>
        <span className="section-kicker">WELCOME ABOARD</span>
        <h1>下一趟旅程，等你出發。</h1>
        <p>Sign in to Flight Price Notifier</p>
        {error && (
          <div role="alert" className="error-box">
            <strong>Sign-in didn't complete.</strong>
            <p>{errorDescription || "Please try signing in again."}</p>
          </div>
        )}
        <AuthControls />
        <div className="auth-divider">
          <span>New here? / 還沒有帳號？</span>
        </div>
        <AuthControls variant="signup" />
        <p className="secure-note">
          <ShieldCheck size={14} /> Email and password are entered on our secure sign-in page.
        </p>
        <Link className="back-link" to="/">
          ← Back to home / 返回首頁
        </Link>
      </section>
    </main>
  );
}
