import { ArrowDown, Bell, Check, Mail, Plane, Radio, ShieldCheck, Sparkles, X } from "lucide-react";
import { AuthControls } from "@/components/AuthControls";
import { useDocumentHead } from "@/lib/use-document-head";

// This route ships no og:image; hosting that wants a social preview image
// should inject an explicit one or the project's latest screenshot.
export default function Home() {
  useDocumentHead({
    title: "Flight Price Notifier | 機票降價通知",
    meta: [
      {
        name: "description",
        content:
          "設定航線與目標價，機票降價就通知你。Set a route and a target price — we email you when the fare drops.",
      },
      { property: "og:title", content: "Flight Price Notifier | 機票降價通知" },
      {
        property: "og:description",
        content:
          "Less searching. More exploring. Flight price alerts for flexible travelers from Taipei.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  });

  return (
    <main>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="eyebrow">
          <span className="status-dot" /> YOUR NEXT TRIP, AT YOUR PRICE <Sparkles size={13} />
        </div>
        <h1>
          Flight Price
          <br />
          <span>
            Notifier<span className="title-dot">.</span>
          </span>
        </h1>
        <p className="hero-chinese" lang="zh-Hant">
          設定航線與目標價，
          <br className="mobile-break" />
          機票降價就通知你
        </p>
        <p className="hero-subtitle">
          Set a route and a target price —<br className="mobile-break" /> we email you when the fare
          drops.
        </p>
        <div className="hero-actions">
          <AuthControls />
          <span className="hero-assurance">
            <Check size={14} /> 少一點搜尋，多一點出發
          </span>
        </div>
        <div
          className="flight-visual"
          aria-label="Illustration of flight alerts from Taipei to Tokyo and Seoul"
        >
          <div className="flight-orbit orbit-one" />
          <div className="flight-orbit orbit-two" />
          <span className="visual-caption">A LITTLE FLEXIBILITY. A WORLD OF POSSIBILITY.</span>
          <div className="destination destination-tokyo">
            <span className="city-glyph">東</span>
            <div>
              <strong>Tokyo</strong>
              <span>東京 · NRT</span>
            </div>
            <Plane size={18} />
          </div>
          <div className="origin">
            <span className="origin-pin">
              <Plane size={24} />
            </span>
            <strong>Taipei</strong>
            <span>台北 · TPE</span>
          </div>
          <svg className="flight-lines" viewBox="0 0 860 280" aria-hidden="true">
            <path d="M430 209 Q280 184 189 92" />
            <path d="M430 209 Q561 117 679 91" />
            <circle cx="430" cy="209" r="4" />
            <circle cx="189" cy="92" r="3" />
            <circle cx="679" cy="91" r="3" />
          </svg>
          <div className="destination destination-seoul">
            <span className="city-glyph">서</span>
            <div>
              <strong>Seoul</strong>
              <span>首爾 · ICN</span>
            </div>
            <Plane size={18} />
          </div>
          <div className="notification">
            <span className="notification-icon">
              <Bell size={18} />
            </span>
            <div>
              <strong>好價格，不錯過。</strong>
              <span>Your next adventure is calling.</span>
            </div>
            <span className="notification-check">
              <Check size={13} />
            </span>
          </div>
          <span className="visual-note">Route illustration · 航線示意</span>
        </div>
        <a className="explore-link" href="#features">
          MADE FOR FLEXIBLE TRAVELERS <ArrowDown size={14} />
        </a>
      </section>
      <section className="features-section" id="features">
        <div className="section-heading">
          <div>
            <span className="section-kicker">LESS EFFORT. MORE ADVENTURE.</span>
            <h2 lang="zh-Hant">把找便宜機票的事，交給我們。</h2>
          </div>
          <p>
            You pick the destination.
            <br />
            We keep an eye on the price.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-top">
              <span className="feature-icon">
                <Radio size={23} />
              </span>
              <span className="feature-number">01</span>
            </div>
            <h3>盯緊熱門航線</h3>
            <span className="feature-english">Always-on route watching</span>
            <p>持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。</p>
            <div className="feature-bottom">
              <span className="status-dot" /> 讓我們替你盯著
            </div>
          </article>
          <article className="feature-card">
            <div className="feature-top">
              <span className="feature-icon">
                <Mail size={23} />
              </span>
              <span className="feature-number">02</span>
            </div>
            <h3>達標自動通知</h3>
            <span className="feature-english">Target-price email alerts</span>
            <p>低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。</p>
            <div className="feature-bottom">
              <Bell size={13} /> 好價格，直接進收件匣
            </div>
          </article>
          <article className="feature-card">
            <div className="feature-top">
              <span className="feature-icon">
                <ShieldCheck size={23} />
              </span>
              <span className="feature-number">03</span>
            </div>
            <h3>隨時取消</h3>
            <span className="feature-english">Cancel anytime</span>
            <p>月訂閱制，不想用隨時停，沒有綁約。</p>
            <div className="feature-bottom">
              <X size={13} /> 不綁約，沒有壓力
            </div>
          </article>
        </div>
      </section>
      <section className="closing-cta">
        <div className="closing-decoration" aria-hidden="true">
          <Plane size={100} strokeWidth={0.6} />
        </div>
        <span className="section-kicker">YOUR BUDGET. YOUR NEXT ADVENTURE.</span>
        <h2>下一趟旅行，從好價格開始。</h2>
        <p>Stop chasing fares. Let the right one come to you.</p>
        <AuthControls variant="signup" />
        <span className="closing-note">為不趕時間、只想買到好價格的你而設計。</span>
      </section>
    </main>
  );
}
