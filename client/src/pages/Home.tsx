/* ==========================================================
   Home — Main page
   Structure: Header → Tab Switcher → Simulation Panel → Footer
   No hero screen — simulations are the star
   ========================================================== */

import { useState } from "react";
import RouletteSimulator from "@/components/RouletteSimulator";
import CoinSimulator from "@/components/CoinSimulator";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"roulette" | "coin">("roulette");

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-deep)", display: "flex", flexDirection: "column" }}>

      {/* ── TOP HEADER ── */}
      <header style={{
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        background: "rgba(7,9,15,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px" }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
              Монте-Карло
            </span>
            <span style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.1)" }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 400 }}>
              Симулятор вероятностей
            </span>
          </div>
          {/* Badge */}
          <div style={{
            display: "flex", alignItems: "center", gap: "0.4rem",
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: "100px",
            padding: "0.3rem 0.85rem",
            fontSize: "0.7rem",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase" as const,
            color: "var(--amber)",
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--amber)", flexShrink: 0 }} />
            Индивидуальный проект
          </div>
        </div>
      </header>

      {/* ── PAGE TITLE ── */}
      <div style={{
        background: "linear-gradient(180deg, rgba(245,158,11,0.04) 0%, transparent 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        padding: "3rem 0 2.5rem",
      }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h1 className="animate-fade-in-up" style={{
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "0.75rem",
            animationDelay: "0.05s",
          }}>
            Вычисление вероятности
            <br />
            <span style={{
              background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #f59e0b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              методом Монте-Карло
            </span>
          </h1>
          <p className="animate-fade-in-up" style={{
            fontSize: "clamp(0.9rem, 2vw, 1.05rem)",
            color: "var(--text-secondary)",
            maxWidth: "560px",
            margin: "0 auto",
            lineHeight: 1.7,
            animationDelay: "0.15s",
          }}>
            Моделирование случайных событий и вычисление вероятностей с помощью компьютерного кода.
            Сравните экспериментальные результаты с теоретическими значениями.
          </p>

          {/* Stats row */}
          <div className="animate-fade-in-up" style={{
            display: "flex",
            justifyContent: "center",
            gap: "0",
            marginTop: "2rem",
            flexWrap: "wrap",
            animationDelay: "0.25s",
          }}>
            {[
              { val: "P(A) = m/n", desc: "формула вероятности" },
              { val: "1/37", desc: "вероятность числа в рулетке" },
              { val: "1/2", desc: "вероятность орла" },
            ].map((s, i) => (
              <div key={s.desc} style={{
                padding: "0 2rem",
                borderRight: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
                textAlign: "center",
              }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "1.1rem", fontWeight: 700, color: "var(--amber)", marginBottom: "0.2rem" }}>
                  {s.val}
                </div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontWeight: 500 }}>
                  {s.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TAB SWITCHER ── */}
      <div className="container" style={{ paddingTop: "2rem", paddingBottom: "0.5rem" }}>
        <div className="tab-bar animate-fade-in" style={{ animationDelay: "0.3s", maxWidth: "520px", margin: "0 auto" }}>
          <button
            className={`tab-btn ${activeTab === "roulette" ? "active-amber" : ""}`}
            onClick={() => setActiveTab("roulette")}
          >
            <span style={{ fontSize: "1.1rem" }}>🎰</span>
            Европейская рулетка
          </button>
          <button
            className={`tab-btn ${activeTab === "coin" ? "active-blue" : ""}`}
            onClick={() => setActiveTab("coin")}
          >
            <span style={{ fontSize: "1.1rem" }}>🪙</span>
            Монетка
          </button>
        </div>
      </div>

      {/* ── SIMULATION PANEL ── */}
      <main style={{ flex: 1 }}>
        {activeTab === "roulette" ? (
          <div className="animate-slide-left" key="roulette">
            <RouletteSimulator />
          </div>
        ) : (
          <div className="animate-slide-right" key="coin">
            <CoinSimulator />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
