export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(255,255,255,0.04)",
      padding: "1.5rem 0",
      background: "rgba(5,7,14,0.6)",
    }}>
      <div className="container" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", color: "var(--text-muted)" }}>
          © 2026
        </span>
      </div>
    </footer>
  );
}
