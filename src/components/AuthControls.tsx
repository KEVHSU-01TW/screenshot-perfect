import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, LoaderCircle, LogOut } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";

export function AuthControls({ variant = "full" }: { variant?: "header" | "full" | "signup" }) {
  const { data, isPending } = lovable.auth.useSession();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className={`auth-controls auth-controls-${variant}`}>
      {data ? (
        <>
          {variant === "header" && (
            <Link to="/app" className="account-link">
              Dashboard
            </Link>
          )}
          <button
            className="button button-quiet account-manage"
            onClick={() => {
              const result = lovable.auth.openAccount({ locale: "zh-TW" });
              setError(result.error ? "Account settings couldn't open. Please try again." : "");
            }}
          >
            Manage account
          </button>
          <button
            className="button button-outline"
            disabled={busy}
            onClick={async () => {
              const task = lovable.auth.signOut({ callbackURL: "/" });
              setBusy(true);
              setError("");
              try {
                const result = await task;
                if (result.error) {
                  setError("Sign-out didn't complete. Please try again.");
                  return;
                }
                await queryClient.cancelQueries();
                queryClient.clear();
                navigate("/", { replace: true });
              } catch {
                setError("Sign-out didn't complete. Please try again.");
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? <LoaderCircle size={15} className="spin" /> : <LogOut size={15} />}
            <span>Sign out</span>
          </button>
        </>
      ) : (
        <>
          <button
            className={`button ${variant === "header" ? "button-outline" : "button-primary"}`}
            disabled={busy || isPending}
            onClick={async () => {
              const options = {
                callbackURL: "/app",
                errorCallbackURL: "/auth",
                locale: "zh-TW",
                loginMethod: "email" as const,
              };
              const task =
                variant === "signup" ? lovable.auth.signUp(options) : lovable.auth.signIn(options);
              setBusy(true);
              setError("");
              try {
                const result = await task;
                if (result.error) {
                  setError("Sign-in didn't complete. Please try again.");
                  return;
                }
                navigate("/app");
              } catch {
                setError("We couldn't open sign-in. Please try again.");
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? <LoaderCircle size={17} className="spin" /> : null}
            {variant === "signup"
              ? "Create account / 註冊"
              : variant === "header"
                ? "Sign in / 登入"
                : "開始探索 / Get started"}
            {!busy && <ArrowRight size={16} />}
          </button>
        </>
      )}
      {error && (
        <p className="action-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
