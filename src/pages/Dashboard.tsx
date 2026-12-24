import { Bell, Plane } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";
import { useDocumentHead } from "@/lib/use-document-head";

export default function Dashboard() {
  const { data } = lovable.auth.useSession();

  useDocumentHead({
    title: "Your dashboard | Flight Price Notifier",
    meta: [
      { name: "description", content: "Your Flight Price Notifier dashboard." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Your dashboard | Flight Price Notifier" },
      { property: "og:description", content: "Your next adventure starts here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  });

  return (
    <main className="dashboard">
      <span className="section-kicker">YOUR TRAVEL SPACE</span>
      <h1>
        Hi {data?.user.email || data?.user.name || "traveler"}
        <span className="welcome-wave">✦</span>
      </h1>
      <p className="dashboard-intro">歡迎登機。你的下一趟冒險，就從這裡開始。</p>
      <section className="dashboard-empty">
        <div className="empty-illustration">
          <span className="empty-orbit" />
          <Plane size={48} strokeWidth={1.2} />
          <span className="empty-bell">
            <Bell size={19} />
          </span>
        </div>
        <span className="eyebrow">COMING SOON / 即將上線</span>
        <h2>好價格，值得等待。</h2>
        <p>你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。</p>
        <p className="empty-english">
          Your dashboard is coming soon. Route-subscription will be added in the next milestone.
        </p>
        <div className="empty-footnote">
          <span className="status-dot" /> 期待下一次，為你找到出發的理由。
        </div>
      </section>
    </main>
  );
}
