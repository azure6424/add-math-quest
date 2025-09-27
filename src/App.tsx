import { useState } from "react";
import Welcome from "./Welcome";
import Level1 from "./LevelQuadratic";
import Level2 from "./LevelDifferentiation";
import Level3 from "./LevelIntegration";
import Level4 from "./LevelProbability";
import Level5 from "./LevelVectors";
import Level6 from "./LevelLog";

export default function App() {
  const [screen, setScreen] = useState<
    | "welcome"
    | "menu"
    | "level1"
    | "level2"
    | "level3"
    | "level4"
    | "level5"
    | "level6"
  >("welcome");

  const [score, setScore] = useState(0);
  const [unlocked, setUnlocked] = useState<{ [key: string]: boolean }>({
    level1: true,
  });
  const [finalDoor, setFinalDoor] = useState(false);

  function handleExit(
    points: number,
    completed?:
      | "level1"
      | "level2"
      | "level3"
      | "level4"
      | "level5"
      | "level6"
  ) {
    setScore((s) => s + points);
    if (completed) {
      setUnlocked((u) => ({ ...u, [completed]: true }));
      if (completed === "level6") setFinalDoor(true); // buka pintu terakhir
    }
    setScreen("menu");
  }

  // Paparan ikut screen
  if (screen === "welcome") return <Welcome onStart={() => setScreen("level1")} />;
  if (screen === "level1") return <Level1 onExit={handleExit} />;
  if (screen === "level2") return <Level2 onExit={handleExit} />;
  if (screen === "level3") return <Level3 onExit={handleExit} />;
  if (screen === "level4") return <Level4 onExit={handleExit} />;
  if (screen === "level5") return <Level5 onExit={handleExit} />;
  if (screen === "level6") return <Level6 onExit={handleExit} />;

  // Menu utama
  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Arial",
        textAlign: "center",
        background: "linear-gradient(to bottom, #222, #444)",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: 10 }}>📚 Add Math Quest</h1>
      <p style={{ marginBottom: 30 }}>Jumlah Bintang ⭐: {score}</p>

      {/* Button menu */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: 320,
          margin: "0 auto",
        }}
      >
        <button style={btnStyle("#1976d2")} onClick={() => setScreen("level1")}>
          🧮 Level 1 – Graf Kuadratik
        </button>

        <button
          style={btnStyle("#9c27b0", !unlocked.level1)}
          onClick={() => setScreen("level2")}
          disabled={!unlocked.level1}
        >
          ➗ Level 2 – Pembezaan
        </button>

        <button
          style={btnStyle("#d32f2f", !unlocked.level2)}
          onClick={() => setScreen("level3")}
          disabled={!unlocked.level2}
        >
          ∫ Level 3 – Integrasi
        </button>

        <button
          style={btnStyle("#ef6c00", !unlocked.level3)}
          onClick={() => setScreen("level4")}
          disabled={!unlocked.level3}
        >
          🎲 Level 4 – Kebarangkalian
        </button>

        <button
          style={btnStyle("#009688", !unlocked.level4)}
          onClick={() => setScreen("level5")}
          disabled={!unlocked.level4}
        >
          📐 Level 5 – Vektor
        </button>

        <button
          style={btnStyle("#fbc02d", !unlocked.level5)}
          onClick={() => setScreen("level6")}
          disabled={!unlocked.level5}
        >
          📊 Level 6 – Indeks & Logaritma
        </button>
      </div>

      {finalDoor && (
        <div style={{ marginTop: 40, fontSize: 22, color: "#4caf50" }}>
          🚪 Pintu terakhir telah dibuka! <br />
          🎉 Hero berjaya tamatkan Add Math Quest! 🏆
        </div>
      )}
    </div>
  );
}

// 🎨 Style untuk butang RPG
function btnStyle(color: string, locked?: boolean): React.CSSProperties {
  return {
    padding: "12px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: locked ? "not-allowed" : "pointer",
    background: locked ? "#555" : color,
    color: "white",
    boxShadow: locked ? "none" : "0 4px 6px rgba(0,0,0,0.3)",
    transition: "all 0.2s ease-in-out",
  };
}
