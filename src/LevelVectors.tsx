import { useState } from "react";

/** Tukar string nombor / pecahan ke nombor */
function parseNumberOrFraction(s: string): number | null {
  if (!s) return null;
  const t = s.trim();
  if (/^[+-]?\d+\/\d+$/.test(t)) {
    const [p, q] = t.split("/").map(Number);
    if (q === 0) return null;
    return p / q;
  }
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}

/** ai+bj style */
function parseVectorIJ(raw: string): { x: number; y: number } | null {
  if (!raw) return null;
  let s = raw.toLowerCase().replace(/\s+/g, "");
  if (!/[ij]/.test(s)) return null;
  const termRegex = /([+-]?\d*\.?\d*(?:\/\d+)?)[ij]/g;
  let mx: number | null = null;
  let my: number | null = null;
  let m: RegExpExecArray | null;
  while ((m = termRegex.exec(s)) !== null) {
    const coefStr = m[1];
    const unit = s[m.index + (coefStr.length || 0)];
    const coef =
      coefStr === "" || coefStr === "+" ? 1 :
      coefStr === "-" ? -1 :
      parseNumberOrFraction(coefStr);
    if (coef == null) return null;
    if (unit === "i") mx = (mx ?? 0) + coef;
    if (unit === "j") my = (my ?? 0) + coef;
  }
  if (mx === null && my === null) return null;
  return { x: mx ?? 0, y: my ?? 0 };
}

/** [a;b] style */
function parseVectorMatrix(raw: string): { x: number; y: number } | null {
  if (!raw) return null;
  const m = raw.trim().replace(/\s+/g, "")
    .match(/^\[\s*([+-]?\d*\.?\d*(?:\/\d+)?)\s*[,;]\s*([+-]?\d*\.?\d*(?:\/\d+)?)\s*\]$/i);
  if (!m) return null;
  const x = parseNumberOrFraction(m[1]);
  const y = parseNumberOrFraction(m[2]);
  if (x == null || y == null) return null;
  return { x, y };
}

function parseVector(raw: string): { x: number; y: number } | null {
  return parseVectorIJ(raw) || parseVectorMatrix(raw);
}

function approxEqual(a: number, b: number, tol = 1e-2) {
  return Math.abs(a - b) <= tol;
}

/** ===== Soalan ===== */
type Question = { q: string; ans: { x: number; y: number } };

const questions: Question[] = [
  { q: "Hitung paduan 3i + 4j dengan -i + 2j", ans: { x: 2, y: 6 } },
  { q: "Nyatakan unit vector bagi ( -5i + 12j )", ans: { x: -5 / 13, y: 12 / 13 } },
  { q: "Cari paduan vektor (2i - j) + (i + 3j)", ans: { x: 3, y: 2 } },
  { q: "Jika v = 4i, w = -3j, cari v+w", ans: { x: 4, y: -3 } },
  { q: "Tentukan paduan vektor ( -2i + j ) + ( 5i - 4j )", ans: { x: 3, y: -3 } },
];

/** ===== Game Component ===== */
export default function LevelVectors({
  onExit,
}: {
  onExit: (points: number, completed?: "level5") => void;
}) {
  const [heroHP, setHeroHP] = useState(3);
  const [stage, setStage] = useState(0); // 0..3, bila 3 = sampai destinasi
  const [q, setQ] = useState<Question>(questions[Math.floor(Math.random() * questions.length)]);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");

  function nextQ() {
    setQ(questions[Math.floor(Math.random() * questions.length)]);
  }

  function check() {
    const v = parseVector(input);
    if (v && approxEqual(v.x, q.ans.x) && approxEqual(v.y, q.ans.y)) {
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

  // bina laluan dengan halangan/jalan
  function renderPath() {
    const tiles = ["➖", "🚧", "🚧", "🚧", "🏆"];
    // hero position ikut stage
    return tiles.map((tile, i) => {
      if (i === stage) return "👦";
      if (i <= stage) return "➖";
      return tile;
    }).join(" ");
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial", textAlign: "center" }}>
      <h2>🗺️ Level 5 – Vektor (Adventure Map)</h2>
      <p>Jawab soalan untuk lepasi halangan dan sampai ke destinasi.</p>
      <p>Hero HP ❤️: {heroHP}</p>

      {/* Peta */}
      <div style={{ fontSize: 40, margin: "20px 0" }}>
        {renderPath()}
      </div>

      {!done && heroHP > 0 && (
        <>
          <p><b>{q.q}</b></p>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Cth: 3i+2j atau [3;2]"
            style={{ padding: 6, borderRadius: 6 }}
          />
          <button onClick={check} style={{ marginLeft: 8, padding: "6px 14px" }}>
            Semak
          </button>
        </>
      )}

      {msg && <p style={{ color: msg.includes("Betul") ? "green" : "red" }}>{msg}</p>}

      {done && <h3 style={{ color: "green" }}>🎉 Tahniah! Hero sampai ke destinasi!</h3>}
      {heroHP <= 0 && <h3 style={{ color: "red" }}>😵 Hero kalah!</h3>}

      <button onClick={() => onExit(0)} style={{ marginTop: 20 }}>
        Keluar ke Menu
      </button>
      {done && (
        <button onClick={() => onExit(20, "level5")} style={{ marginLeft: 10 }}>
          Tamat Level (20 ⭐)
        </button>
      )}
    </div>
  );
}
