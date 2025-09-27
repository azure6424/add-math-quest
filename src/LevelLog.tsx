import { useState } from "react";

type Question = {
  q: string;
  ans: number;
};

const questions: Question[] = [
  // Indeks asas
  { q: "Jika 2^x = 8, cari x.", ans: 3 },
  { q: "Jika 5^x = 25, cari x.", ans: 2 },
  { q: "Jika 10^x = 1000, cari x.", ans: 3 },
  { q: "Jika 3^x = 81, cari x.", ans: 4 },

  // Logaritma asas
  { q: "Jika log₂ 16 = x, cari nilai x.", ans: 4 },
  { q: "Jika log₃ 27 = x, cari nilai x.", ans: 3 },
  { q: "Jika log₁₀ 10000 = x, cari nilai x.", ans: 4 },

  // Lebih mencabar
  { q: "Jika log₂ 32 = x, cari x.", ans: 5 },
  { q: "Jika log₅ (1/25) = x, cari x.", ans: -2 },
  { q: "Jika log₄ (1/16) = x, cari x.", ans: -2 },
  { q: "Jika log₉ 3 = x, cari x.", ans: 0.5 },
  { q: "Jika log₂ √2 = x, cari x.", ans: 0.5 },
];

export default function LevelLog({
  onExit,
}: {
  onExit: (points: number, completed?: "level6") => void;
}) {
  const [heroHP, setHeroHP] = useState(3);
  const [stage, setStage] = useState(0); // 0..3, bila 3 = selesai
  const [q, setQ] = useState<Question>(
    questions[Math.floor(Math.random() * questions.length)]
  );
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");

  function nextQ() {
    setQ(questions[Math.floor(Math.random() * questions.length)]);
  }

  function check() {
    const userAns = Number(input);
    if (Math.abs(userAns - q.ans) < 1e-6) {
      setMsg("✅ Betul! Hero mara ke hadapan.");
      setStage((s) => Math.min(s + 1, 3));
    } else {
      setHeroHP((hp) => hp - 1);
      setMsg("❌ Salah! Hero kehilangan HP.");
    }
    setInput("");
    nextQ();
  }

  const done = stage >= 3;

  function renderPath() {
    const tiles = ["🚪", "🚪", "🚪", "🏆"]; // semua pintu
    return tiles
      .map((tile, i) => {
        if (i === stage) return "👦"; // kedudukan hero
        if (i < stage) return "➖";   // pintu yang dah buka = jalan
        return tile;                  // pintu terkunci
      })
      .join(" ");
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial", textAlign: "center" }}>
      <h2>📘 Level 6 – Indeks & Logaritma (Final Challenge)</h2>
      <p>Bantu hero selesaikan semua soalan untuk membuka pintu terakhir!</p>
      <p>Hero HP ❤️: {heroHP}</p>

      {/* Peta */}
      <div style={{ fontSize: 40, margin: "20px 0" }}>{renderPath()}</div>

      {!done && heroHP > 0 && (
        <>
          <p>
            <b>{q.q}</b>
          </p>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Jawapan (contoh: 3, -2, 0.5)"
            style={{ padding: 6, borderRadius: 6 }}
          />
          <button onClick={check} style={{ marginLeft: 8, padding: "6px 14px" }}>
            Semak
          </button>
        </>
      )}

      {msg && (
        <p style={{ color: msg.includes("Betul") ? "green" : "red" }}>{msg}</p>
      )}

      {done && (
        <div style={{ marginTop: 30 }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>
            👦 🚪{" "}
            <span className="firework">🎆</span>
            <span className="firework delay1">🎇</span>
            <span className="firework delay2">🎆</span>
          </div>
          <h3 style={{ color: "gold" }}>
            🎉 Tahniah! Hero berjaya tamatkan Add Math Quest! 🏆
          </h3>
          <p style={{ color: "#ffeb3b" }}>
            Semua pintu sudah dibuka… pengembaraanmu lengkap!
          </p>
        </div>
      )}

      {heroHP <= 0 && <h3 style={{ color: "red" }}>😵 Hero kalah!</h3>}

      <button onClick={() => onExit(0)} style={{ marginTop: 20 }}>
        Keluar ke Menu
      </button>
      {done && (
        <button
          onClick={() => onExit(25, "level6")}
          style={{ marginLeft: 10 }}
        >
          Tamat Level (25 ⭐)
        </button>
      )}
    </div>
  );
}
