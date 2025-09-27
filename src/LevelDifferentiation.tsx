import { useState } from "react";

type Question = { expr: string; answer: string };

const questions: Question[] = [
  { expr: "x²", answer: "2x" },
  { expr: "3x³", answer: "9x²" },
  { expr: "2x + 5", answer: "2" },
  { expr: "4x² + 7x", answer: "8x+7" },
  { expr: "5x³ + 2x", answer: "15x²+2" },
  { expr: "6x² - 4x + 3", answer: "12x-4" },
  { expr: "x³ + x² + x", answer: "3x²+2x+1" },
];

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3");
}

function equalPoly(a: string, b: string): boolean {
  return normalize(a) === normalize(b);
}

export default function LevelDifferentiation({
  onExit,
}: {
  onExit: (points: number, completed?: "level2") => void;
}) {
  const [heroHP, setHeroHP] = useState(3);
  const [bossHP, setBossHP] = useState(5);
  const [queue, setQueue] = useState<Question[]>(shuffleArray(questions));
  const [q, setQ] = useState<Question>(queue[0]);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [streak, setStreak] = useState(0);
  const [heroShake, setHeroShake] = useState(false);
  const [bossShake, setBossShake] = useState(false);

  function nextQuestion() {
    let rest = queue.slice(1);
    if (rest.length === 0) rest = shuffleArray(questions);
    setQueue(rest);
    setQ(rest[0]);
  }

  function checkAnswer() {
    if (equalPoly(input, q.answer)) {
      const newStreak = streak + 1;
      setStreak(newStreak);

      if (newStreak >= 2) {
        setBossHP((hp) => hp - 2);
        setMsg("🔥 Serangan Kritikal! Boss kehilangan 2 HP.");
        setStreak(0);
      } else {
        setBossHP((hp) => hp - 1);
        setMsg("⚔️ Serangan tepat! Boss kehilangan HP.");
      }
      setBossShake(true);
      setTimeout(() => setBossShake(false), 500);
    } else {
      setHeroHP((hp) => hp - 1);
      setMsg("💥 Salah! Boss counter attack.");
      setHeroShake(true);
      setTimeout(() => setHeroShake(false), 500);
      setStreak(0);
    }
    setInput("");
    nextQuestion();
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", textAlign: "center", background: "linear-gradient(to bottom, #fce4ec, #f8bbd0)", minHeight: "100vh" }}>
      <style>{`
        @keyframes shake {
          0% { transform: translate(0px, 0px); }
          25% { transform: translate(-5px, 0px); }
          50% { transform: translate(5px, 0px); }
          75% { transform: translate(-5px, 0px); }
          100% { transform: translate(0px, 0px); }
        }
        .shake { animation: shake 0.5s; }
      `}</style>

      <h2 style={{ color: "#d81b60" }}>Level 2 – Boss Pembezaan</h2>
      <p>Bezakan ungkapan algebra berikut untuk kalahkan boss!</p>

      {/* Hero & Boss */}
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", margin: "20px 0" }}>
        {/* Hero */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "80px" }} className={heroShake ? "shake" : ""}>🧑‍🎓</div>
          <p>Hero</p>
          <div style={{ background: "#ddd", width: "120px", borderRadius: "6px", margin: "0 auto" }}>
            <div style={{ width: `${(heroHP / 3) * 100}%`, height: "15px", background: "#4CAF50", borderRadius: "6px" }} />
          </div>
        </div>

        {/* Boss */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "80px" }} className={bossShake ? "shake" : ""}>👹</div>
          <p>Boss</p>
          <div style={{ background: "#ddd", width: "120px", borderRadius: "6px", margin: "0 auto" }}>
            <div style={{ width: `${(bossHP / 5) * 100}%`, height: "15px", background: "#f44336", borderRadius: "6px" }} />
          </div>
        </div>
      </div>

      {heroHP > 0 && bossHP > 0 && (
        <>
          <p>Bezakan: <b>{q.expr}</b></p>
          <input
            type="text" value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="Contoh: 9x^2 atau 9x², 8x+7 atau 7+8x"
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", width: "260px" }}
          />
          <button onClick={checkAnswer} style={{ marginLeft: "10px", padding: "8px 16px", background: "#8e24aa", color: "white", border: "none", borderRadius: "6px" }}>Semak</button>
        </>
      )}

      {msg && <p style={{ color: msg.includes("Salah") ? "red" : "green", fontWeight: "bold" }}>{msg}</p>}

      {bossHP <= 0 && (
        <div>
          <h3 style={{ color: "green" }}>🎉 Tahniah! Boss berjaya dikalahkan.</h3>
          <p>🎁 Peti harta karun muncul!</p>
          <div style={{ fontSize: "80px" }}>🧰</div>
          <p>Anda dapat ⭐ bonus + item khas!</p>
        </div>
      )}
      {heroHP <= 0 && <h3 style={{ color: "red" }}>😵 Hero tewas. Cuba lagi!</h3>}

      <button onClick={() => onExit(0)} style={btn("#757575")}>Keluar ke Menu</button>
      {bossHP <= 0 && <button onClick={() => onExit(20, "level2")} style={btn("#2196F3")}>Tamat Level (Dapat 20 ⭐)</button>}
    </div>
  );
}

function btn(color: string) {
  return { margin: "10px", padding: "8px 16px", backgroundColor: color, color: "white", border: "none", borderRadius: "6px", cursor: "pointer" } as React.CSSProperties;
}
