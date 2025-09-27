import { useState } from "react";

export default function Welcome({ onStart }: { onStart: () => void }) {
  const [opened, setOpened] = useState(false);

  function handleOpen() {
    setOpened(true);
    setTimeout(() => onStart(), 1500); // tunggu sekejap sebelum masuk Level 1
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: 40,
        fontFamily: "Arial",
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #1e3c72, #2a5298)",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "2.5rem" }}>📚 Add Math Quest</h1>
      <p>Selamat datang, wira!</p>
      <p>Di hadapanmu ada pintu misteri… hanya mereka yang berani boleh membukanya.</p>

      {/* Hero & pintu */}
      <div style={{ fontSize: 80, margin: "30px 0" }}>
        👦 {opened ? "🔓" : "🚪"}
      </div>

      {!opened && (
        <button
          onClick={handleOpen}
          style={{
            padding: "12px 24px",
            background: "#ff9800",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 18,
            boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
          }}
        >
          Buka Pintu & Mulakan Pengembaraan 🔑
        </button>
      )}

      {opened && <p style={{ fontSize: "1.2rem", marginTop: 20 }}>✨ Pintu terbuka! Wira melangkah masuk…</p>}
    </div>
  );
}
