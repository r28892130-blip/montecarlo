/* ==========================================================
   Navbar — sticky top navigation
   Design: Data Observatory — glass blur, amber accent
   ========================================================== */

import { useEffect, useState } from "react";

const navItems = [
  { href: "#hero", label: "Главная" },
  { href: "#roulette", label: "Рулетка" },
  { href: "#coin", label: "Монетка" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navItems.map((item) => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(8, 12, 24, 0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}
      >
        <a href="#hero" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#e2e8f0", letterSpacing: "-0.01em" }}>
            Монте-Карло
          </span>
        </a>

        <div style={{ display: "flex", gap: "1.75rem", alignItems: "center" }} className="desktop-nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link"
              style={{ color: active === item.href ? "#f5a623" : undefined }}>
              {item.label}
            </a>
          ))}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "transparent", border: "none", color: "#94a3b8", fontSize: "1.5rem", cursor: "pointer", padding: "0.25rem" }}
          className="mobile-burger" aria-label="Меню">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "rgba(8,12,24,0.97)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "1rem" }}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
              style={{
                display: "block", padding: "0.75rem 1rem",
                color: active === item.href ? "#f5a623" : "#94a3b8",
                textDecoration: "none", fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 500, fontSize: "0.95rem", borderRadius: "8px",
                background: active === item.href ? "rgba(245,166,35,0.08)" : "transparent",
                transition: "all 0.2s ease",
              }}>
              {item.label}
            </a>
          ))}

        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
