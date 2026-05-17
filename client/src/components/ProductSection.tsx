/* ==========================================================
   ProductSection — Project product description block
   Design: Data Observatory — full-width feature card
   ========================================================== */

import { useReveal } from "@/hooks/useReveal";

const features = [
  {
    icon: "🎰",
    title: "Симуляция рулетки",
    desc: "Европейская рулетка с 37 секторами. Ставка на число 7, вероятность 1/37 ≈ 2.7%.",
    color: "#f5a623",
  },
  {
    icon: "🪙",
    title: "Симуляция монетки",
    desc: "Подбрасывание честной монеты. Вероятность орла P = 0.5 = 50%.",
    color: "#3b82f6",
  },
  {
    icon: "📊",
    title: "Графики сходимости",
    desc: "Интерактивные графики показывают, как экспериментальная вероятность стремится к теоретической.",
    color: "#10b981",
  },
  {
    icon: "🔢",
    title: "До 1 000 000 испытаний",
    desc: "Запускайте от 100 до 1 000 000 испытаний прямо в браузере без установки Python.",
    color: "#a78bfa",
  },
];

export default function ProductSection() {
  const ref = useReveal(0.1) as React.RefObject<HTMLDivElement>;

  return (
    <section
      id="product"
      ref={ref}
      className="reveal"
      style={{
        padding: "5rem 0",
        background: "linear-gradient(180deg, #0a1020 0%, #080c18 100%)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div
            className="section-tag"
            style={{
              background: "rgba(167, 139, 250, 0.1)",
              border: "1px solid rgba(167, 139, 250, 0.3)",
              color: "#a78bfa",
              margin: "0 auto 1rem",
            }}
          >
            <span>🏆</span> Продукт проекта
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 700,
              color: "#e2e8f0",
              marginBottom: "1.25rem",
            }}
          >
            Веб-приложение для моделирования
          </h2>
          <p
            style={{
              color: "#94a3b8",
              maxWidth: "680px",
              margin: "0 auto",
              lineHeight: 1.8,
              fontSize: "1rem",
            }}
          >
            Продуктом проекта является веб-приложение для моделирования
            вероятностных событий методом Монте-Карло. Приложение позволяет
            проводить симуляции рулетки и подбрасывания монеты, вычислять
            вероятности и анализировать результаты случайных экспериментов.
          </p>
        </div>

        {/* Feature cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="glass-card"
              style={{ padding: "1.5rem", textAlign: "center" }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{f.icon}</div>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: f.color,
                  marginBottom: "0.5rem",
                }}
              >
                {f.title}
              </h3>
              <p style={{ fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.6, margin: 0 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Big highlight card */}
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(245,166,35,0.08) 0%, rgba(59,130,246,0.08) 100%)",
            border: "1px solid rgba(245,166,35,0.2)",
            borderRadius: "20px",
            padding: "2.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: "0.75rem",
              }}
            >
              Закон больших чисел в действии
            </h3>
            <p style={{ color: "#94a3b8", lineHeight: 1.7, fontSize: "0.9rem", margin: 0 }}>
              Проект наглядно демонстрирует фундаментальный принцип теории
              вероятностей: при увеличении числа испытаний экспериментальная
              вероятность стремится к теоретической. Это основа метода
              Монте-Карло.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.75rem",
            }}
          >
            {[
              { n: "100", acc: "~85%" },
              { n: "1 000", acc: "~95%" },
              { n: "10 000", acc: "~99%" },
              { n: "100 000", acc: "~99.9%" },
            ].map((item) => (
              <div
                key={item.n}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                  padding: "0.875rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.9rem",
                    color: "#f5a623",
                    fontWeight: 700,
                    marginBottom: "0.2rem",
                  }}
                >
                  {item.n}
                </div>
                <div style={{ fontSize: "0.65rem", color: "#4a5568", marginBottom: "0.2rem" }}>
                  испытаний
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "#10b981",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  {item.acc}
                </div>
                <div style={{ fontSize: "0.65rem", color: "#4a5568" }}>точность</div>
              </div>
            ))}
          </div>
        </div>

        {/* Author info */}
        <div
          style={{
            marginTop: "2.5rem",
            padding: "1.5rem",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "12px",
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.75rem",
                color: "#4a5568",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.35rem",
              }}
            >
              Проект подготовил
            </p>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              Юлин Артём, группа П-24
            </p>
            <p style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
              Специальность 09.02.07 — Информационные системы и программирование
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                fontSize: "0.75rem",
                color: "#4a5568",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.35rem",
              }}
            >
              Проверил
            </p>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              Бурова Т.Н.
            </p>
            <p style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
              Преподаватель математики
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
