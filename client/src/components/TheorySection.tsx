/* ==========================================================
   TheorySection — Theory block about Monte Carlo method
   Design: Data Observatory — timeline cards, formula display
   ========================================================== */

import { useReveal } from "@/hooks/useReveal";

const steps = [
  {
    num: "01",
    title: "Определить модель",
    desc: "Задаём случайный эксперимент: рулетка, монета, кубик — любое событие с вероятностным исходом.",
    color: "#f5a623",
  },
  {
    num: "02",
    title: "Генерировать испытания",
    desc: "Запускаем большое число случайных испытаний (10 000, 100 000 и более) с помощью генератора псевдослучайных чисел.",
    color: "#3b82f6",
  },
  {
    num: "03",
    title: "Считать успехи",
    desc: "Подсчитываем количество благоприятных исходов (выигрышей) среди всех испытаний.",
    color: "#10b981",
  },
  {
    num: "04",
    title: "Вычислить вероятность",
    desc: "Экспериментальная вероятность = число успехов / общее число испытаний. Чем больше испытаний — тем точнее результат.",
    color: "#a78bfa",
  },
];

export default function TheorySection() {
  const ref = useReveal(0.1) as React.RefObject<HTMLDivElement>;

  return (
    <section
      id="theory"
      ref={ref}
      className="reveal"
      style={{
        padding: "5rem 0",
        background: "linear-gradient(180deg, #080c18 0%, #0a0e18 100%)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          {/* Left: Theory text */}
          <div>
            <div className="section-tag">
              <span>📐</span> Теория
            </div>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: "1.25rem",
              }}
            >
              Метод Монте-Карло
            </h2>
            <p
              style={{
                color: "#94a3b8",
                lineHeight: 1.8,
                marginBottom: "1.25rem",
                fontSize: "0.95rem",
              }}
            >
              Метод Монте-Карло — численный метод, основанный на многократном
              случайном повторении эксперимента. Назван в честь знаменитого
              казино в Монако, так как напоминает игру: многократное повторение
              и подсчёт результатов.
            </p>
            <p
              style={{
                color: "#94a3b8",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
                fontSize: "0.95rem",
              }}
            >
              Метод разработан в середине XX века математиком{" "}
              <strong style={{ color: "#e2e8f0" }}>Станиславом Уламом</strong>{" "}
              и физиком{" "}
              <strong style={{ color: "#e2e8f0" }}>Джоном фон Нейманом</strong>{" "}
              в рамках Манхэттенского проекта. Сегодня применяется в физике,
              финансах, инженерии, медицине и теории игр.
            </p>

            {/* Formula */}
            <div
              style={{
                background: "rgba(245,166,35,0.06)",
                border: "1px solid rgba(245,166,35,0.2)",
                borderRadius: "12px",
                padding: "1.25rem 1.5rem",
                marginBottom: "1.5rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#f5a623",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                  marginBottom: "0.75rem",
                }}
              >
                Классическая формула вероятности
              </p>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "1.2rem",
                  color: "#e2e8f0",
                  textAlign: "center",
                  padding: "0.5rem 0",
                }}
              >
                P(A) = m / n
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "1.5rem",
                  justifyContent: "center",
                  marginTop: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                {[
                  { sym: "m", desc: "благоприятные исходы" },
                  { sym: "n", desc: "все возможные исходы" },
                  { sym: "P(A)", desc: "вероятность события" },
                ].map((item) => (
                  <div key={item.sym} style={{ textAlign: "center" }}>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        color: "#f5a623",
                        fontSize: "1rem",
                      }}
                    >
                      {item.sym}
                    </span>
                    <p style={{ fontSize: "0.7rem", color: "#4a5568", marginTop: "0.2rem" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key principle */}
            <div
              style={{
                background: "rgba(16,185,129,0.06)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "12px",
                padding: "1rem 1.25rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start",
              }}
            >
              <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>💡</span>
              <p style={{ fontSize: "0.875rem", color: "#94a3b8", lineHeight: 1.6, margin: 0 }}>
                <strong style={{ color: "#10b981" }}>Закон больших чисел:</strong> чем больше
                испытаний проводится, тем ближе экспериментальная вероятность к
                теоретической. Именно это наглядно демонстрируют графики ниже.
              </p>
            </div>
          </div>

          {/* Right: Steps */}
          <div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 600,
                color: "#94a3b8",
                marginBottom: "1.5rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Как работает метод
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className="glass-card"
                  style={{
                    padding: "1.25rem",
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: step.color,
                      opacity: 0.4,
                      flexShrink: 0,
                      lineHeight: 1,
                    }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "#e2e8f0",
                        marginBottom: "0.35rem",
                      }}
                    >
                      {step.title}
                    </h4>
                    <p style={{ fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.6, margin: 0 }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Probability examples */}
            <div
              style={{
                marginTop: "1.5rem",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
            >
              {[
                { label: "Рулетка (число)", formula: "1/37", value: "≈ 2.7%", color: "#f5a623" },
                { label: "Монета (орёл)", formula: "1/2", value: "= 50%", color: "#3b82f6" },
                { label: "Кубик (шестёрка)", formula: "1/6", value: "≈ 16.7%", color: "#10b981" },
                { label: "Рулетка (красное)", formula: "18/37", value: "≈ 48.6%", color: "#a78bfa" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "10px",
                    padding: "0.875rem",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "1rem",
                      color: item.color,
                      fontWeight: 700,
                      marginBottom: "0.2rem",
                    }}
                  >
                    {item.formula}
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "#4a5568", marginBottom: "0.2rem" }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "#94a3b8",
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
