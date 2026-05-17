/* ==========================================================
   RouletteSimulator — Premium redesign
   Layout: Left panel (wheel + controls) | Right panel (results + chart)
   ========================================================== */

import { useRef, useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer, Area, AreaChart,
} from "recharts";
import { useCountUp } from "@/hooks/useCountUp";

const THEORETICAL = 1 / 37;
const WINNING_NUMBER = 7;

interface ChartPoint { trial: number; probability: number; }
interface SimResult { wins: number; trials: number; probability: number; chartData: ChartPoint[]; }

/* ── Roulette Wheel Canvas ── */
function RouletteWheel({ spinning }: { spinning: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);
  const rafRef = useRef<number>(0);
  const speedRef = useRef(0.07);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const S = canvas.width;
    const cx = S / 2, cy = S / 2, r = S / 2 - 6;
    const redNums = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
    const sectors = 37;
    const slice = (2 * Math.PI) / sectors;

    const draw = () => {
      ctx.clearRect(0, 0, S, S);

      // Outer glow ring
      const grad = ctx.createRadialGradient(cx, cy, r - 8, cx, cy, r + 4);
      grad.addColorStop(0, "rgba(245,158,11,0.0)");
      grad.addColorStop(1, spinning ? "rgba(245,158,11,0.25)" : "rgba(245,158,11,0.08)");
      ctx.beginPath();
      ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Sectors
      for (let i = 0; i < sectors; i++) {
        const start = angleRef.current + i * slice;
        const end = start + slice;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, end);
        ctx.closePath();
        const n = i;
        ctx.fillStyle = n === 0 ? "#059669" : redNums.has(n) ? "#dc2626" : "#1e1b4b";
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.4)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Number
        const mid = start + slice / 2;
        const tx = cx + r * 0.72 * Math.cos(mid);
        const ty = cy + r * 0.72 * Math.sin(mid);
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(mid + Math.PI / 2);
        ctx.fillStyle = "#fff";
        ctx.font = `bold ${S < 240 ? 7 : 9}px 'Space Mono', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(n), 0, 0);
        ctx.restore();
      }

      // Inner decorative ring
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
      const hubGrad = ctx.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, r * 0.22);
      hubGrad.addColorStop(0, "#fbbf24");
      hubGrad.addColorStop(1, "#b45309");
      ctx.fillStyle = hubGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Outer border
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = spinning ? "rgba(245,158,11,0.7)" : "rgba(245,158,11,0.3)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Ball marker
      ctx.beginPath();
      ctx.moveTo(cx, cy - r - 3);
      ctx.lineTo(cx - 7, cy - r + 12);
      ctx.lineTo(cx + 7, cy - r + 12);
      ctx.closePath();
      ctx.fillStyle = "#fbbf24";
      ctx.fill();

      if (spinning) {
        angleRef.current += speedRef.current;
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    if (spinning) {
      speedRef.current = 0.07;
      rafRef.current = requestAnimationFrame(draw);
    } else {
      draw();
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [spinning]);

  return (
    <canvas
      ref={canvasRef}
      width={260}
      height={260}
      style={{
        borderRadius: "50%",
        filter: spinning
          ? "drop-shadow(0 0 30px rgba(245,158,11,0.5))"
          : "drop-shadow(0 0 12px rgba(245,158,11,0.15))",
        transition: "filter 0.4s ease",
        maxWidth: "100%",
      }}
    />
  );
}

/* ── Stat Card ── */
function StatCard({ value, label, color, decimals = 0, accent }: {
  value: number; label: string; color: string; decimals?: number; accent: string;
}) {
  const animated = useCountUp(value, 950, decimals);
  return (
    <div className={`stat-card stat-card-${accent}`} style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% -10%, ${color}18 0%, transparent 65%)`, pointerEvents: "none" }} />
      <div className="stat-value" style={{ color }}>{decimals > 0 ? animated.toFixed(decimals) : Math.round(animated)}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ── Custom Tooltip ── */
const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="mc-tooltip">
      <p style={{ color: "var(--text-muted)", fontSize: "0.7rem", marginBottom: "0.3rem" }}>Испытание #{label?.toLocaleString("ru")}</p>
      <p style={{ color: "#f59e0b", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem" }}>
        {Number(payload[0]?.value).toFixed(6)}
      </p>
    </div>
  );
};

export default function RouletteSimulator() {
  const [trialsInput, setTrialsInput] = useState("10000");
  const [result, setResult] = useState<SimResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState("");

  const run = () => {
    const trials = parseInt(trialsInput, 10);
    if (isNaN(trials) || trials < 1) { setError("Введите корректное число (минимум 1)"); return; }
    if (trials > 1_000_000) { setError("Максимум 1 000 000"); return; }
    setError(""); setIsRunning(true);
    setTimeout(() => {
      let wins = 0;
      const step = Math.max(1, Math.floor(trials / 450));
      const chartData: ChartPoint[] = [];
      for (let i = 1; i <= trials; i++) {
        if (Math.floor(Math.random() * 37) === WINNING_NUMBER) wins++;
        if (i % step === 0 || i === trials)
          chartData.push({ trial: i, probability: parseFloat((wins / i).toFixed(6)) });
      }
      setResult({ wins, trials, probability: wins / trials, chartData });
      setIsRunning(false);
    }, 10);
  };

  return (
    <section style={{ padding: "2.5rem 0 3rem" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.75rem", alignItems: "start" }}>

          {/* ── LEFT: Wheel + Controls ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Wheel card */}
            <div style={{
              background: "linear-gradient(145deg, #111827 0%, #0d1120 100%)",
              border: "1px solid rgba(245,158,11,0.15)",
              borderRadius: "20px",
              padding: "2rem 1.5rem",
              display: "flex",
              flexDirection: "column" as const,
              alignItems: "center",
              gap: "1.25rem",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Top glow */}
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.4), transparent)" }} />
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

              <RouletteWheel spinning={isRunning} />

              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.65rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: "0.3rem" }}>
                  Ставка на число
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "3rem", fontWeight: 700, color: "#f59e0b", lineHeight: 1, textShadow: "0 0 30px rgba(245,158,11,0.4)" }}>
                  7
                </div>
              </div>

              {/* Probability badge */}
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <div style={{ textAlign: "center", padding: "0.5rem 1rem", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: "8px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.9rem", color: "#f59e0b", fontWeight: 700 }}>1/37</div>
                  <div style={{ fontSize: "0.62rem", color: "var(--text-muted)", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginTop: "0.15rem" }}>теория</div>
                </div>
                <div style={{ textAlign: "center", padding: "0.5rem 1rem", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: "8px" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.9rem", color: "#10b981", fontWeight: 700 }}>≈ 2.7%</div>
                  <div style={{ fontSize: "0.62rem", color: "var(--text-muted)", textTransform: "uppercase" as const, letterSpacing: "0.08em", marginTop: "0.15rem" }}>шанс</div>
                </div>
              </div>
            </div>

            {/* Controls card */}
            <div style={{
              background: "rgba(13,17,32,0.8)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "18px",
              padding: "1.5rem",
            }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "0.6rem" }}>
                Количество испытаний
              </div>
              <input className="mc-input" type="number" value={trialsInput}
                onChange={(e) => setTrialsInput(e.target.value)}
                min="1" max="1000000" placeholder="например: 10 000"
                onKeyDown={(e) => e.key === "Enter" && run()} />
              {error && <p style={{ color: "#f87171", fontSize: "0.78rem", marginTop: "0.4rem" }}>{error}</p>}

              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", margin: "0.75rem 0 1.1rem" }}>
                {["100", "1000", "10000", "100000"].map((n) => (
                  <button key={n} onClick={() => setTrialsInput(n)}
                    className={`preset-btn ${trialsInput === n ? "active-amber" : ""}`}>
                    {parseInt(n).toLocaleString("ru")}
                  </button>
                ))}
              </div>

              <button className="btn-amber" onClick={run} disabled={isRunning}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem", fontSize: "0.95rem", padding: "0.9rem" }}>
                {isRunning
                  ? <><div className="running-dot" style={{ background: "#07090f" }} />Симуляция...</>
                  : <>▶&nbsp; Запустить симуляцию</>}
              </button>
            </div>

            {/* Code */}
            <div style={{ background: "rgba(5,7,14,0.9)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "14px", padding: "1.25rem 1.5rem" }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "#3b82f6", marginBottom: "0.75rem" }}>
                Алгоритм (Python → JS)
              </div>
              <div className="code-block" style={{ background: "transparent", border: "none", padding: 0, fontSize: "0.78rem" }}>
                <span className="code-keyword">function</span> <span className="code-function">simulateRoulette</span>(<span className="code-number">trials</span>) {"{"}<br />
                {"  "}<span className="code-keyword">let</span> wins = <span className="code-number">0</span>;<br />
                {"  "}<span className="code-keyword">for</span> (<span className="code-keyword">let</span> i = <span className="code-number">0</span>; i {"<"} trials; i++) {"{"}<br />
                {"    "}<span className="code-keyword">const</span> r = Math.<span className="code-function">floor</span>(Math.<span className="code-function">random</span>() * <span className="code-number">37</span>);<br />
                {"    "}<span className="code-keyword">if</span> (r === <span className="code-number">7</span>) wins++; <span className="code-comment">// ставка на 7</span><br />
                {"  "}{"}"}<br />
                {"  "}<span className="code-keyword">return</span> wins / trials;<br />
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
                  <StatCard value={result.wins} label="Выигрышей" color="#f59e0b" accent="amber" />
                  <StatCard value={result.probability} label="Эксп. P" color="#3b82f6" accent="blue" decimals={5} />
                  <StatCard value={THEORETICAL} label="Теор. P" color="#10b981" accent="green" decimals={5} />
                </div>

                {/* Deviation */}
                <div style={{ background: "rgba(13,17,32,0.8)", border: "1px solid var(--border-subtle)", borderRadius: "16px", padding: "1.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.9rem" }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "var(--text-muted)" }}>
                      Отклонение от теории
                    </span>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", fontSize: "1.05rem", fontWeight: 700,
                      color: Math.abs(result.probability - THEORETICAL) / THEORETICAL < 0.05 ? "#10b981" : "#f59e0b",
                    }}>
                      {(Math.abs(result.probability - THEORETICAL) / THEORETICAL * 100).toFixed(2)}%
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill-amber" style={{ width: `${Math.min(100, result.probability / THEORETICAL * 100)}%` }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem", fontSize: "0.68rem", color: "var(--text-muted)" }}>
                    <span>0</span>
                    <span>Теория: {THEORETICAL.toFixed(5)}</span>
                  </div>
                  <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                    За <strong style={{ color: "var(--text-primary)" }}>{result.trials.toLocaleString("ru")}</strong> испытаний число{" "}
                    <strong style={{ color: "#f59e0b" }}>7</strong> выпало{" "}
                    <strong style={{ color: "#f59e0b" }}>{result.wins.toLocaleString("ru")}</strong> раз.
                    Закон больших чисел подтверждён — экспериментальная вероятность стремится к <strong style={{ color: "#10b981", fontFamily: "'Space Mono', monospace" }}>1/37</strong>.
                  </p>
                </div>

                {/* Chart */}
                <div style={{ background: "rgba(13,17,32,0.8)", border: "1px solid var(--border-subtle)", borderRadius: "16px", padding: "1.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.1rem" }}>
                    <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                      График сходимости
                    </h4>
                    <div style={{ display: "flex", gap: "1rem", fontSize: "0.68rem", color: "var(--text-muted)" }}>
                      <span><span style={{ color: "#f59e0b" }}>—</span> Эксперимент</span>
                      <span><span style={{ color: "#10b981" }}>- -</span> Теория</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={210}>
                    <AreaChart data={result.chartData} margin={{ top: 5, right: 8, left: 0, bottom: 5 }}>
                      <defs>
                        <linearGradient id="amberGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                      <XAxis dataKey="trial" tick={{ fill: "#334155", fontSize: 9, fontFamily: "'Space Mono', monospace" }}
                        tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
                        axisLine={{ stroke: "rgba(255,255,255,0.04)" }} tickLine={false} />
                      <YAxis tick={{ fill: "#334155", fontSize: 9, fontFamily: "'Space Mono', monospace" }}
                        tickFormatter={(v) => v.toFixed(3)} axisLine={{ stroke: "rgba(255,255,255,0.04)" }}
                        tickLine={false} width={52} />
                      <Tooltip content={<ChartTooltip />} />
                      <ReferenceLine y={THEORETICAL} stroke="#10b981" strokeDasharray="5 3" strokeWidth={1.5}
                        label={{ value: "1/37", fill: "#10b981", fontSize: 9, fontFamily: "'Space Mono', monospace", position: "right" }} />
                      <Area type="monotone" dataKey="probability" stroke="#f59e0b" strokeWidth={2.5}
                        fill="url(#amberGrad)" dot={false}
                        activeDot={{ r: 4, fill: "#f59e0b", stroke: "#07090f", strokeWidth: 2 }}
                        isAnimationActive animationDuration={1000} animationEasing="ease-out" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              /* Empty state */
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
                  background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)",
                  border: "1px solid rgba(245,158,11,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "3rem",
                }}>🎰</div>
                <div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 500, marginBottom: "0.4rem" }}>
                    Готов к симуляции
                  </p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                    Введите число испытаний и нажмите «Запустить»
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
