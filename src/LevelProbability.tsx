import { useState } from "react";

type Question = {
  q: string;
  answer: number; // jawapan dalam bentuk perpuluhan
};

const questions: Question[] = [
  { q: "Sebiji dadu adil dilontar. Apakah kebarangkalian mendapat nombor genap?", answer: 0.5 }, // 3/6
  { q: "Sekeping kad dipilih dari dek 52. Apakah kebarangkalian mendapat hati (♥)?", answer: 0.25 }, // 13/52
  { q: "Sebuah bekas mengandungi 3 bola merah & 2 bola biru. Apakah kebarangkalian mendapat bola merah?", answer: 0.6 }, // 3/5
  { q: "Sebuah bekas mempunyai 4 bola hijau & 1 bola kuning. Apakah kebarangkalian mendapat bola kuning?", answer: 0.2 }, // 1/5
  { q: "Dua syiling dilambung. Apakah kebarangkalian mendapat 2 kepala?", answer: 0.25 }, // 1/4
];

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function LevelProbability({
  onExit,
}: {
  onExit: (points: number, completed?: "level4") => void;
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
    const userAns = parseFloat(input);
    if (Math.abs(userAns - q.answer) < 0.01) {
      const newStreak = streak + 1;
      setStreak(newStreak);

      if (newStreak >= 2) {
        setBossHP((hp) => hp - 2);
        setMsg("🔥 Serangan Kritikal! Boss kehilangan 2 HP.");
        setStreak(0);
      } else {
        setBossHP((hp) => hp - 1);
        setMsg("🎯 Tepat! Boss kehilangan HP.");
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
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        textAlign: "center",
        background: "linear-gradient(to bottom, #fff3e0, #ffe0b2)",
        minHeight: "100vh",
      }}
    >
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

      <h2 style={{ color: "#ef6c00" }}>Level 4 – Boss Kebarangkalian</h2>
      <p>Selesaikan soalan kebarangkalian untuk kalahkan boss!</p>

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
          <p><b>{q.q}</b></p>
          <input
            type="number"
            step="0.01"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Jawapan (contoh 0.5)"
            style={{ padding: "6px", borderRadius: "6px" }}
          />
          <button
            onClick={checkAnswer}
            style={{ marginLeft: "10px", padding: "6px 14px", background: "#ef6c00", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Semak
          </button>
        </>
      )}

      {msg && <p style={{ color: msg.includes("Tepat") || msg.includes("Kritikal") ? "green" : "red", fontWeight: "bold" }}>{msg}</p>}

      {bossHP <= 0 && (
        <div>
          <h3 style={{ color: "green" }}>🎉 Tahniah! Boss ditewaskan.</h3>
          <p>🎁 Peti harta karun muncul!</p>
          <div style={{ fontSize: "80px" }}>🧰</div>
          <p>Anda dapat ⭐ bonus + item khas!</p>
        </div>
      )}
      {heroHP <= 0 && <h3 style={{ color: "red" }}>😵 Hero kalah. Cuba lagi!</h3>}

      <button onClick={() => onExit(0)} style={btn("#757575")}>Keluar ke Menu</button>
      {bossHP <= 0 && (
        <button onClick={() => onExit(15, "level4")} style={btn("#2196F3")}>
          Tamat Level (Dapat 15 ⭐)
        </button>
      )}
    </div>
  );
}

function btn(color: string) {
  return { margin: "10px", padding: "8px 16px", backgroundColor: color, color: "white", border: "none", borderRadius: "6px", cursor: "pointer" } as React.CSSProperties;
}
