import { useState } from "react";

function toJsExpr(expr: string): string | null {
  if (!expr) return null;
  let s = expr.toLowerCase().replace(/\s+/g, "");
  if (!/^[0-9+\-*/().x^]+$/.test(s)) return null;
  s = s.replace(/\^/g, "**");
  s = s.replace(/(\d|\))(?=x|\()/g, "$1*");
  s = s.replace(/x(?=\d|\()/g, "x*");
  return s;
}

function compileExpr(expr: string): ((x: number) => number) | null {
  const js = toJsExpr(expr);
  if (!js) return null;
  try {
    // eslint-disable-next-line no-new-func
    return new Function("x", `return (${js});`) as (x: number) => number;
  } catch {
    return null;
  }
}

function checkIntegralAnswer(userF: string, integrand: string): boolean {
  const F = compileExpr(userF);
  const f = compileExpr(integrand);
  if (!F || !f) return false;
  const h = 1e-4;
  const pts = [-2, -1, -0.5, 0.5, 1, 2];
  for (const x of pts) {
    try {
      const dF = (F(x + h) - F(x - h)) / (2 * h);
      const yf = f(x);
      if (!Number.isFinite(dF) || !Number.isFinite(yf)) return false;
      if (Math.abs(dF - yf) > 1e-2 * (1 + Math.abs(yf))) return false;
    } catch {
      return false;
    }
  }
  return true;
}

type Question = { q: string; integrandExpr: string };

const questions: Question[] = [
  { q: "∫ x² dx", integrandExpr: "x^2" },
  { q: "∫ 2x dx", integrandExpr: "2x" },
  { q: "∫ 3x² dx", integrandExpr: "3x^2" },
  { q: "∫ (x+1) dx", integrandExpr: "x+1" },
  { q: "∫ 4x³ dx", integrandExpr: "4x^3" },
];

export default function LevelIntegration({
  onExit,
}: {
  onExit: (points: number, completed?: "level3") => void;
}) {
  const [heroHP, setHeroHP] = useState(3);
  const [bridge, setBridge] = useState(0);
  const [q, setQ] = useState<Question>(
    questions[Math.floor(Math.random() * questions.length)]
  );
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");

  function nextQ() {
    setQ(questions[Math.floor(Math.random() * questions.length)]);
  }

  function check() {
    const ok = checkIntegralAnswer(input, q.integrandExpr);
    if (ok) {
      setBridge((b) => b + 1);
      setMsg("✅ Betul! Kayu diletakkan di sungai.");
    } else {
      setHeroHP((hp) => hp - 1);
      setMsg("❌ Salah! Hero kehilangan HP.");
    }
    setInput("");
    nextQ();
  }

  const done = bridge >= 5;

  return (
    <div style={{ padding: 20, fontFamily: "Arial", textAlign: "center" }}>
      <h2>🌉 Level 3 – Integrasi</h2>
      <p>Bantu hero bina jambatan kayu untuk menyeberangi sungai.</p>
      <p>Hero HP ❤️: {heroHP}</p>

      {/* Visual sungai + jambatan */}
      <div style={{ fontSize: 40, margin: "20px 0" }}>
        👦 {Array.from({ length: 5 }, (_, i) =>
          i < bridge ? "🪵" : "🌊"
        ).join("")} 🏞️
      </div>

      {!done && heroHP > 0 && (
        <>
          <p><b>{q.q}</b></p>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Jawapan (cth: 1/3 x^3)"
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

      {done && <h3 style={{ color: "green" }}>🎉 Tahniah! Hero berjaya menyeberangi sungai!</h3>}
      {heroHP <= 0 && <h3 style={{ color: "red" }}>😵 Hero kalah!</h3>}

      <button onClick={() => onExit(0)} style={{ marginTop: 20 }}>
        Keluar ke Menu
      </button>
      {done && (
        <button onClick={() => onExit(15, "level3")} style={{ marginLeft: 10 }}>
          Tamat Level (15 ⭐)
        </button>
      )}
    </div>
  );
}
