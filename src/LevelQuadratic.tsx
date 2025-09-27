import { useState, useRef, useEffect } from "react";

const WIDTH = 600;
const HEIGHT = 400;

function randomTarget() {
  const aOptions = [-2, -1, -0.5, 0.5, 1, 2];
  const bOptions = [-3, -2, -1, 0, 1, 2, 3];
  const cOptions = [-4, -2, 0, 2, 4];
  return {
    a: aOptions[Math.floor(Math.random() * aOptions.length)],
    b: bOptions[Math.floor(Math.random() * bOptions.length)],
    c: cOptions[Math.floor(Math.random() * cOptions.length)],
  };
}

function toPx(x: number, y: number): [number, number] {
  const scale = 40;
  const ox = WIDTH / 2;
  const oy = HEIGHT / 2;
  return [ox + x * scale, oy - y * scale];
}

function drawAxes(ctx: CanvasRenderingContext2D) {
  const ox = WIDTH / 2;
  const oy = HEIGHT / 2;
  ctx.strokeStyle = "#aaa";

  // x-axis
  ctx.beginPath();
  ctx.moveTo(0, oy);
  ctx.lineTo(WIDTH, oy);
  ctx.stroke();

  // y-axis
  ctx.beginPath();
  ctx.moveTo(ox, 0);
  ctx.lineTo(ox, HEIGHT);
  ctx.stroke();
}

function drawQuadratic(
  ctx: CanvasRenderingContext2D,
  a: number,
  b: number,
  c: number,
  color: string = "black"
) {
  ctx.beginPath();
  let first = true;
  for (let x = -WIDTH / 80; x <= WIDTH / 80; x += 0.05) {
    const y = a * x * x + b * x + c;
    const [px, py] = toPx(x, y);
    if (first) {
      ctx.moveTo(px, py);
      first = false;
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
}

export default function LevelQuadratic({
  onExit,
}: {
  onExit: (points: number, completed?: "level1" | "level2" | "level3" | "level4") => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [player, setPlayer] = useState({ a: 1, b: 0, c: 0 });
  const [target, setTarget] = useState(randomTarget());
  const [message, setMessage] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    drawAxes(ctx);
    // Graf sasaran (merah) & graf murid (biru)
    drawQuadratic(ctx, target.a, target.b, target.c, "#d32f2f");
    drawQuadratic(ctx, player.a, player.b, player.c, "#1976d2");
  }, [player, target]);

  function checkMatch() {
    let error = 0;
    for (let x of [-3, -2, -1, 0, 1, 2, 3]) {
      const yt = target.a * x * x + target.b * x + target.c;
      const yp = player.a * x * x + player.b * x + player.c;
      error += Math.abs(yt - yp);
    }
    error = error / 7;
    if (error < 1) {
      setMessage("🎉 Tahniah! Graf sepadan, portal dunia terbuka.");
    } else {
      setMessage("Belum tepat, cuba lagi hingga graf sepadan.");
    }
  }

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        textAlign: "center",
        background: "linear-gradient(to bottom, #e8f5e9, #c8e6c9)",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ color: "#2e7d32" }}>Level 1 – Dunia Kuadratik</h2>

      {/* Intro RPG */}
      <p style={{ fontWeight: "bold" }}>
        🧑‍🎓 Hero berdiri di hadapan Portal 🔮. Untuk membuka jalan, kuasai
        <b> kuasa graf kuadratik</b>.
      </p>

      {/* Arahan praktikal */}
      <p style={{ fontStyle: "italic" }}>
        Laraskan nilai <b>a</b>, <b>b</b> dan <b>c</b> untuk melihat perubahan
        graf kuadratik. <br />
        <b>Padankan</b> graf anda (biru) dengan <b>graf sasaran</b> (merah) untuk
        membuka portal dunia seterusnya.
      </p>

      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        style={{
          border: "4px double #333",
          background: "#ffffff",
          boxShadow: "4px 6px 12px rgba(0,0,0,0.3)",
          margin: "12px auto",
          display: "block",
          maxWidth: "100%",
        }}
      />

      <div style={{ marginTop: "10px" }}>
        <label style={{ marginRight: 12 }}>
          a:
          <input
            type="range"
            min="-3"
            max="3"
            step="0.1"
            value={player.a}
            onChange={(e) =>
              setPlayer({ ...player, a: parseFloat(e.target.value) })
            }
            style={{ marginLeft: 8, width: 220 }}
          />
          <span style={{ marginLeft: 6 }}>{player.a}</span>
        </label>
        <label style={{ marginRight: 12 }}>
          b:
          <input
            type="range"
            min="-3"
            max="3"
            step="0.1"
            value={player.b}
            onChange={(e) =>
              setPlayer({ ...player, b: parseFloat(e.target.value) })
            }
            style={{ marginLeft: 8, width: 220 }}
          />
          <span style={{ marginLeft: 6 }}>{player.b}</span>
        </label>
        <label>
          c:
          <input
            type="range"
            min="-5"
            max="5"
            step="0.1"
            value={player.c}
            onChange={(e) =>
              setPlayer({ ...player, c: parseFloat(e.target.value) })
            }
            style={{ marginLeft: 8, width: 220 }}
          />
          <span style={{ marginLeft: 6 }}>{player.c}</span>
        </label>
      </div>

      <div style={{ marginTop: 12 }}>
        <button
          onClick={checkMatch}
          style={{
            margin: "6px",
            padding: "8px 16px",
            background: "#2e7d32",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Semak Padanan
        </button>
        <button
          onClick={() => {
            setTarget(randomTarget());
            setMessage("");
          }}
          style={{
            margin: "6px",
            padding: "8px 16px",
            background: "#f57c00",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Tukar Sasaran
        </button>
      </div>

      <p
        style={{
          fontWeight: "bold",
          color: message.includes("Tahniah") ? "green" : "red",
          minHeight: 24,
        }}
      >
        {message}
      </p>

      <button
        onClick={() => onExit(0)}
        style={{
          marginTop: "10px",
          padding: "8px 16px",
          background: "#757575",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Keluar ke Menu
      </button>
      {message.includes("Tahniah") && (
        <button
          onClick={() => onExit(10, "level1")}
          style={{
            marginLeft: "10px",
            padding: "8px 16px",
            background: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Tamat Level (Dapat 10 ⭐)
        </button>
      )}
    </div>
  );
}
