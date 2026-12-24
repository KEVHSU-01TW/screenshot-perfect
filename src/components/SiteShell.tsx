import { Link } from "react-router-dom";
import { ArrowUpRight, Plane } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";
import { AuthControls } from "./AuthControls";

export function SiteHeader() {
  const { data } = lovable.auth.useSession();
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Flight Price Notifier home">
        <span className="brand-mark">
          <Plane size={21} strokeWidth={1.8} />
        </span>
        <span>
          Flight Price <strong>Notifier</strong>
          <small>機票降價通知</small>
        </span>
      </Link>
      <nav aria-label="Main navigation">
        {!data && (
          <a className="nav-how" href="/#features">
            How it works <ArrowUpRight size={13} />
          </a>
        )}
        <AuthControls variant="header" />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>© 2026 Flight Price Notifier</p>
      <span>
        Less searching. More exploring.
        <Plane size={14} />
      </span>
    </footer>
  );
}
