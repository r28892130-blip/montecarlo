/* ==========================================================
   CoinSimulator — Premium redesign
   Layout: Left panel (coin + controls) | Right panel (results + chart)
   ========================================================== */

import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from "recharts";
import { useCountUp } from "@/hooks/useCountUp";

const THEORETICAL = 0.5;

interface ChartPoint { trial: number; probability: number; }
interface SimResult { heads: number; tails: number; trials: number; probability: number; chartData: ChartPoint[]; }

/* ── Animated Coin ── */
function CoinVisual({ flipping, lastResult }: { flipping: boolean; lastResult: "heads" | "tails" | null }) {
  const isHeads = lastResult === "heads";
  const isTails = lastResult === "tails";

  return (
    <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "center", gap: "1.25rem" }}>
      {/* Coin */}
      <div style={{
        width: "160px", height: "160px", borderRadius: "50%",
        position: "relative",
        animation: flipping ? "coinFlip 0.35s linear infinite" : "none",
        filter: flipping
          ? "drop-shadow(0 0 32px rgba(59,130,246,0.6))"
          : lastResult
            ? `drop-shadow(0 0 20px ${isHeads ? "rgba(245,158,11,0.4)" : "rgba(59,130,246,0.4)"})`
            : "drop-shadow(0 0 10px rgba(59,130,246,0.15))",
        transition: "filter 0.4s ease",
      }}>
        <div style={{
          width: "100%", height: "100%", borderRadius: "50%",
          background: isHeads
            ? "linear-gradient(145deg, #fbbf24 0%, #f59e0b 40%, #d97706 100%)"
            : isTails
              ? "linear-gradient(145deg, #60a5fa 0%, #3b82f6 40%, #1d4ed8 100%)"
              : "linear-gradient(145deg, #1e3a5f 0%, #1e293b 100%)",
          border: `3px solid ${isHeads ? "rgba(251,191,36,0.6)" : isTails ? "rgba(96,165,250,0.6)" : "rgba(255,255,255,0.08)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexDirection: "column" as const, gap: "0.3rem",
          boxShadow: isHeads
            ? "inset 0 3px 12px rgba(255,255,255,0.25), inset 0 -3px 12px rgba(0,0,0,0.3)"
            : "inset 0 3px 12px rgba(255,255,255,0.12), inset 0 -3px 12px rgba(0,0,0,0.4)",
          transition: "all 0.35s ease",
        }}>
          <span style={{ fontSize: "3rem", lineHeight: 1 }}>
            {isHeads ? "⭐" : isTails ? "🦅" : "🪙"}
          </span>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
            fontSize: "0.85rem", color: "rgba(255,255,255,0.9)",
            letterSpacing: "0.05em",
          }}>
            {isHeads ? "ОРЁЛ" : isTails ? "РЕШКА" : "?"}
          </span>
        </div>
      </div>

      {/* Heads / Tails pills */}
      <div style={{ display: "flex", gap: "0.6rem" }}>
        {[
          { label: "Орёл", side: "heads" as const, color: "#f59e0b", dimColor: "rgba(245,158,11,0.12)", borderColor: "rgba(245,158,11,0.3)" },
          { label: "Решка", side: "tails" as const, color: "#3b82f6", dimColor: "rgba(59,130,246,0.12)", borderColor: "rgba(59,130,246,0.3)" },
        ].map((item) => (
          <div key={item.side} style={{
            padding: "0.4rem 1.1rem",
            borderRadius: "100px",
            background: lastResult === item.side ? item.dimColor : "rgba(255,255,255,0.03)",
            border: `1px solid ${lastResult === item.side ? item.borderColor : "rgba(255,255,255,0.06)"}`,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600, fontSize: "0.82rem",
            color: lastResult === item.side ? item.color : "var(--text-muted)",
            transition: "all 0.3s ease",
          }}>
            {item.label}
          </div>
        ))}
      </div>

      {/* Probability badges */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
        <div style={{ textAlign: "center", padding: "0.5rem 1rem", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: "8px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.9rem", color: "#3b82f6", fontWeight: 700 }}>1/2</div>
          <div style={{ fontSize: "0.62rem", color: "var(--text-muted)", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginTop: "0.15rem" }}>теория</div>
        </div>
        <div style={{ textAlign: "center", padding: "0.5rem 1rem", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: "8px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.9rem", color: "#10b981", fontWeight: 700 }}>50%</div>
          <div style={{ fontSize: "0.62rem", color: "var(--text-muted)", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginTop: "0.15rem" }}>шанс</div>
        </div>
      </div>
    </div>
  );
}

/* ── Stat Card ── */
function StatCard({ value, label, color, decimals = 0, accent }: {
  value: number; label: string; color: string; decimals?: number; accent: string;
}) {
  const animated = useCountUp(value, 950, decimals);
  return (
    <div className={`stat-card stat-card-${accent}`}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% -10%, ${color}18 0%, transparent 65%)`, pointerEvents: "none" }} />
      <div className="stat-value" style={{ color }}>{decimals > 0 ? animated.toFixed(decimals) : Math.round(animated)}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="mc-tooltip">
      <p style={{ color: "var(--text-muted)", fontSize: "0.7rem", marginBottom: "0.3rem" }}>Испытание #{label?.toLocaleString("ru")}</p>
      <p style={{ color: "#3b82f6", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem" }}>
        {Number(payload[0]?.value).toFixed(6)}
      </p>
    </div>
  );
};

export default function CoinSimulator() {
  const [trialsInput, setTrialsInput] = useState("10000");
  const [result, setResult] = useState<SimResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState("");
  const [lastCoin, setLastCoin] = useState<"heads" | "tails" | null>(null);

  const run = () => {
    const trials = parseInt(trialsInput, 10);
    if (isNaN(trials) || trials < 1) { setError("Введите корректное число (минимум 1)"); return; }
    if (trials > 1_000_000) { setError("Максимум 1 000 000"); return; }
    setError(""); setIsRunning(true);
    setTimeout(() => {
      let heads = 0;
      const step = Math.max(1, Math.floor(trials / 450));
      const chartData: ChartPoint[] = [];
      for (let i = 1; i <= trials; i++) {
        if (Math.random() < 0.5) heads++;
        if (i % step === 0 || i === trials)
          chartData.push({ trial: i, probability: parseFloat((heads / i).toFixed(6)) });
      }
      const tails = trials - heads;
      setResult({ heads, tails, trials, probability: heads / trials, chartData });
      setLastCoin(Math.random() < 0.5 ? "heads" : "tails");
      setIsRunning(false);
    }, 10);
  };

  return (
    <section style={{ padding: "2.5rem 0 3rem" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.75rem", alignItems: "start" }}>

          {/* ── LEFT: Coin + Controls ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Coin card */}
            <div style={{
              background: "linear-gradient(145deg, #111827 0%, #0d1120 100%)",
              border: "1px solid rgba(59,130,246,0.15)",
              borderRadius: "20px",
              padding: "2rem 1.5rem",
              display: "flex",
              flexDirection: "column" as const,
              alignItems: "center",
              gap: "0.5rem",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)" }} />
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
              <CoinVisual flipping={isRunning} lastResult={lastCoin} />
            </div>

            {/* Controls card */}
            <div style={{ background: "rgba(13,17,32,0.8)", border: "1px solid var(--border-subtle)", borderRadius: "18px", padding: "1.5rem" }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.6rem" }}>
                Количество подбрасываний
              </div>
              <input className="mc-input" type="number" value={trialsInput}
                onChange={(e) => setTrialsInput(e.target.value)}
                min="1" max="1000000" placeholder="например: 10 000"
                onKeyDown={(e) => e.key === "Enter" && run()}
                style={{ borderColor: "rgba(59,130,246,0.2)" }} />
              {error && <p style={{ color: "#f87171", fontSize: "0.78rem", marginTop: "0.4rem" }}>{error}</p>}

              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", margin: "0.75rem 0 1.1rem" }}>
                {["100", "1000", "10000", "100000"].map((n) => (
                  <button key={n} onClick={() => setTrialsInput(n)}
                    className={`preset-btn ${trialsInput === n ? "active-blue" : ""}`}>
                    {parseInt(n).toLocaleString("ru")}
                  </button>
                ))}
              </div>

              <button className="btn-blue" onClick={run} disabled={isRunning}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem", fontSize: "0.95rem", padding: "0.9rem" }}>
                {isRunning
                  ? <><div className="running-dot" />Симуляция...</>
                  : <>▶&nbsp; Запустить симуляцию</>}
              </button>
            </div>

            {/* Code */}
            <div style={{ background: "rgba(5,7,14,0.9)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "14px", padding: "1.25rem 1.5rem" }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "#3b82f6", marginBottom: "0.75rem" }}>
                Алгоритм (Python → JS)
              </div>
              <div className="code-block" style={{ background: "transparent", border: "none", padding: 0, fontSize: "0.78rem" }}>
                <span className="code-keyword">function</span> <span className="code-function">simulateCoinFlips</span>(<span className="code-number">trials</span>) {"{"}<br />
                {"  "}<span className="code-keyword">let</span> heads = <span className="code-number">0</span>;<br />
                {"  "}<span className="code-keyword">for</span> (<span className="code-keyword">let</span> i = <span className="code-number">0</span>; i {"<"} trials; i++) {"{"}<br />
                {"    "}<span className="code-comment">// random.choice(["Орёл","Решка"])</span><br />
                {"    "}<span className="code-keyword">if</span> (Math.<span className="code-function">random</span>() {"<"} <span className="code-number">0.5</span>) heads++;<br />
                {"  "}{"}"}<br />
                {"  "}<span className="code-keyword">return</span> heads / trials;<br />
                {"}"}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Results ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {result ? (
              <>
                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.75rem" }}>
                  <StatCard value={result.heads} label="Орлов" color="#f59e0b" accent="amber" />
                  <StatCard value={result.probability} label="Эксп. P" color="#3b82f6" accent="blue" decimals={5} />
                  <StatCard value={THEORETICAL} label="Теор. P" color="#10b981" accent="green" decimals={5} />
                </div>

                {/* Heads vs Tails */}
                <div style={{ background: "rgba(13,17,32,0.8)", border: "1px solid var(--border-subtle)", borderRadius: "16px", padding: "1.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.9rem" }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "var(--text-muted)" }}>
                      Орёл vs Решка
                    </span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                      {result.heads.toLocaleString("ru")} / {result.tails.toLocaleString("ru")}
                    </span>
                  </div>

                  {/* Split bar */}
                  <div style={{ display: "flex", height: "10px", borderRadius: "100px", overflow: "hidden", gap: "2px" }}>
                    <div style={{ flex: result.heads, background: "linear-gradient(90deg, #f59e0b, #fbbf24)", borderRadius: "100px 0 0 100px", transition: "flex 0.7s ease" }} />
                    <div style={{ flex: result.tails, background: "linear-gradient(90deg, #3b82f6, #60a5fa)", borderRadius: "0 100px 100px 0", transition: "flex 0.7s ease" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "#f59e0b", fontFamily: "'Space Mono', monospace" }}>
                      Орёл {((result.heads / result.trials) * 100).toFixed(1)}%
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "#3b82f6", fontFamily: "'Space Mono', monospace" }}>
                      Решка {((result.tails / result.trials) * 100).toFixed(1)}%
                    </span>
                  </div>

                  <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                    За <strong style={{ color: "var(--text-primary)" }}>{result.trials.toLocaleString("ru")}</strong> подбрасываний орёл выпал{" "}
                    <strong style={{ color: "#f59e0b" }}>{result.heads.toLocaleString("ru")}</strong> раз. Отклонение:{" "}
                    <strong style={{
                      color: Math.abs(result.probability - THEORETICAL) < 0.01 ? "#10b981" : "#f59e0b",
                      fontFamily: "'Space Mono', monospace",
                    }}>
                      {(Math.abs(result.probability - THEORETICAL) / THEORETICAL * 100).toFixed(2)}%
                    </strong>
                  </p>
                </div>

                {/* Chart */}
                <div style={{ background: "rgba(13,17,32,0.8)", border: "1px solid var(--border-subtle)", borderRadius: "16px", padding: "1.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.1rem" }}>
                    <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                      График сходимости
                    </h4>
                    <div style={{ display: "flex", gap: "1rem", fontSize: "0.68rem", color: "var(--text-muted)" }}>
                      <span><span style={{ color: "#3b82f6" }}>—</span> Эксперимент</span>
                      <span><span style={{ color: "#10b981" }}>- -</span> Теория</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={210}>
                    <AreaChart data={result.chartData} margin={{ top: 5, right: 8, left: 0, bottom: 5 }}>
                      <defs>
                        <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                      <XAxis dataKey="trial" tick={{ fill: "#334155", fontSize: 9, fontFamily: "'Space Mono', monospace" }}
                        tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
                        axisLine={{ stroke: "rgba(255,255,255,0.04)" }} tickLine={false} />
                      <YAxis tick={{ fill: "#334155", fontSize: 9, fontFamily: "'Space Mono', monospace" }}
                        tickFormatter={(v) => v.toFixed(2)} axisLine={{ stroke: "rgba(255,255,255,0.04)" }}
                        tickLine={false} domain={[0.3, 0.7]} width={40} />
                      <Tooltip content={<ChartTooltip />} />
                      <ReferenceLine y={THEORETICAL} stroke="#10b981" strokeDasharray="5 3" strokeWidth={1.5}
                        label={{ value: "0.5", fill: "#10b981", fontSize: 9, fontFamily: "'Space Mono', monospace", position: "right" }} />
                      <Area type="monotone" dataKey="probability" stroke="#3b82f6" strokeWidth={2.5}
                        fill="url(#blueGrad)" dot={false}
                        activeDot={{ r: 4, fill: "#3b82f6", stroke: "#07090f", strokeWidth: 2 }}
                        isAnimationActive animationDuration={1000} animationEasing="ease-out" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <div style={{
                background: "rgba(13,17,32,0.5)",
                border: "1px solid rgba(255,255,255,0.04)",
                borderRadius: "20px",
                padding: "4rem 2rem",
                display: "flex", flexDirection: "column" as const,
                alignItems: "center", gap: "1.5rem",
                minHeight: "420px", justifyContent: "center", textAlign: "center",
              }}>
                <div style={{
                  width: "100px", height: "100px", borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
                  border: "1px solid rgba(59,130,246,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "3rem",
                }}>🪙</div>
                <div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 500, marginBottom: "0.4rem" }}>
                    Готов к симуляции
                  </p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                    Введите число подбрасываний и нажмите «Запустить»
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
