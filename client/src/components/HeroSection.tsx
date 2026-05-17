/* ==========================================================
   HeroSection — Data Observatory design
   Full-screen hero with animated particle grid and title
   ========================================================== */

import { useEffect, useRef } from "react";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      radius: number; opacity: number; color: string;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#f5a623", "#3b82f6", "#10b981", "#a78bfa"];
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2.2 + 0.4,
        opacity: Math.random() * 0.55 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(245, 166, 35, ${0.07 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #080c18 0%, #0d1530 50%, #080c18 100%)",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(245,166,35,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "2rem 1rem" }}>
        <div className="animate-fade-in" style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "rgba(245, 166, 35, 0.1)", border: "1px solid rgba(245, 166, 35, 0.3)",
          borderRadius: "100px", padding: "0.35rem 1rem",
          fontSize: "0.75rem", fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const,
          color: "#f5a623", marginBottom: "1.5rem",
          animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" as const,
        }}>
          <span style={{ fontSize: "0.9rem" }}>◆</span>
          Индивидуальный проект по математике
        </div>

        <h1 className="animate-fade-in-up" style={{
          fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
          fontSize: "clamp(2rem, 6vw, 4rem)", lineHeight: 1.1, color: "#e2e8f0",
          marginBottom: "1rem", animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" as const,
        }}>
          Симулятор вероятностей
          <br />
          <span style={{ background: "linear-gradient(135deg, #f5a623 0%, #fbbf47 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            методом Монте-Карло
          </span>
        </h1>

        <p className="animate-fade-in-up" style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(0.95rem, 2.5vw, 1.15rem)",
          color: "#94a3b8", maxWidth: "600px", margin: "0 auto 2.5rem", lineHeight: 1.7,
          animationDelay: "0.35s", opacity: 0, animationFillMode: "forwards" as const,
        }}>
          Сайт демонстрирует моделирование случайных событий и вычисление вероятностей с помощью компьютерного кода.
        </p>

        <div className="animate-fade-in-up" style={{
          display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap",
          animationDelay: "0.5s", opacity: 0, animationFillMode: "forwards" as const,
        }}>
          <a href="#roulette" style={{ textDecoration: "none" }}>
            <button className="btn-amber">🎰 Симуляция рулетки</button>
          </a>
          <a href="#coin" style={{ textDecoration: "none" }}>
            <button style={{
              background: "transparent", border: "1px solid rgba(245,166,35,0.4)", color: "#f5a623",
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "0.9rem",
              padding: "0.75rem 2rem", borderRadius: "10px", cursor: "pointer", transition: "all 0.2s ease",
            }}
              onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.background = "rgba(245,166,35,0.1)"; (e.target as HTMLButtonElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.background = "transparent"; (e.target as HTMLButtonElement).style.transform = "translateY(0)"; }}
            >
              🪙 Симуляция монетки
            </button>
          </a>
        </div>

        <div className="animate-fade-in-up" style={{
          display: "flex", gap: "0", justifyContent: "center", marginTop: "4rem",
          flexWrap: "wrap", animationDelay: "0.65s", opacity: 0, animationFillMode: "forwards" as const,
        }}>
          {[
            { value: "37", label: "секторов рулетки" },
            { value: "1/37", label: "вероятность числа" },
            { value: "∞", label: "испытаний" },
          ].map((stat, i) => (
            <div key={stat.label} style={{
              textAlign: "center", padding: "0 2rem",
              borderRight: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "1.5rem", fontWeight: 700, color: "#f5a623", marginBottom: "0.25rem" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "0.75rem", color: "#4a5568", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontWeight: 500 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="animate-fade-in" style={{
          display: "flex", flexDirection: "column" as const, alignItems: "center", gap: "0.5rem",
          marginTop: "3.5rem", paddingBottom: "2rem",
          fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase" as const,
          animationDelay: "1s", opacity: 0, animationFillMode: "forwards" as const,
        }}>
          <span style={{ color: "#2d3748" }}>прокрутите вниз</span>
          <div style={{ width: "1px", height: "32px", background: "linear-gradient(to bottom, rgba(245,166,35,0.4), transparent)" }} />
        </div>
      </div>
    </section>
  );
}
