import { useState, useEffect } from "react";
import CharImg from "./CharImg";

function Chakravyuh({ size = 160 }) {
  const cx = size / 2;
  const cy = size / 2;
  const rings = 7;
  const paths = [];

  for (let r = 1; r <= rings; r++) {
    const radius = (r / rings) * (size * 0.46);
    const gapAngle = 40;
    const startAngle = (r % 2 === 0 ? 90 : 270) + r * 18;
    const endAngle = startAngle + 360 - gapAngle;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const x1 = cx + radius * Math.cos(toRad(startAngle));
    const y1 = cy + radius * Math.sin(toRad(startAngle));
    const x2 = cx + radius * Math.cos(toRad(endAngle));
    const y2 = cy + radius * Math.sin(toRad(endAngle));
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    paths.push(
      <path key={r}
        d={`M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`}
        fill="none"
        stroke={r === 1 ? "#c4922a" : r % 2 === 0 ? "#a67820" : "#8b6318"}
        strokeWidth={r === rings ? "1.2" : "0.9"}
        strokeLinecap="round"
        opacity={0.5 + (r / rings) * 0.4}
      />
    );
    if (r < rings) {
      const nextRadius = ((r + 1) / rings) * (size * 0.46);
      const spokeAngle = toRad(startAngle);
      paths.push(
        <line key={"s" + r}
          x1={cx + radius * Math.cos(spokeAngle)} y1={cy + radius * Math.sin(spokeAngle)}
          x2={cx + nextRadius * Math.cos(spokeAngle)} y2={cy + nextRadius * Math.sin(spokeAngle)}
          stroke="#a67820" strokeWidth="0.7" opacity="0.4" strokeLinecap="round"
        />
      );
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "chakraSpin 30s linear infinite", opacity: 0.3 }}
    >
      {paths}
      <circle cx={cx} cy={cy} r="3" fill="#c4922a" opacity="0.6" />
      <circle cx={cx} cy={cy} r={size * 0.47} fill="none" stroke="#8b6318" strokeWidth="0.6" opacity="0.3" />
    </svg>
  );
}

export default function BattlePopup({ onClose }) {
  const [show, setShow] = useState(false);
  const [textReveal, setTextReveal] = useState(0);
  const [particles, setParticles] = useState([]);
  const warText = "THE BATTLE OF KURUKSHETRA";

  useEffect(() => {
    setParticles(Array.from({ length: 20 }, (_, i) => ({
      id: i, x: Math.random() * 100,
      delay: Math.random() * 3, dur: 4 + Math.random() * 4,
      size: 1 + Math.random() * 2,
    })));
    setTimeout(() => setShow(true), 300);
    setTimeout(() => {
      let i = 0;
      const iv = setInterval(() => {
        i++; setTextReveal(i);
        if (i >= warText.length) clearInterval(iv);
      }, 70);
    }, 500);
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 500,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse at 50% 30%, #1a1000, #0e0900 50%, #000)",
      pointerEvents: "all", overflow: "hidden",
    }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute", left: p.x + "%", bottom: 0,
          width: p.size + "px", height: p.size + "px",
          borderRadius: "50%", background: "#c4922a", opacity: 0,
          animation: `dustRise ${p.dur}s ${p.delay}s ease-out infinite`,
          pointerEvents: "none", zIndex: 1,
          "--dx": `${(Math.random() - 0.5) * 60}px`,
        }} />
      ))}

      {[20, 40, 60, 80].map((y, i) => (
        <div key={i} style={{
          position: "absolute", top: y + "%", left: 0, right: 0, height: "1px",
          background: "linear-gradient(90deg, transparent, #c4922a0a, transparent)",
          pointerEvents: "none", zIndex: 1,
        }} />
      ))}

      {show && (
        <div style={{
          position: "relative", zIndex: 10,
          background: "linear-gradient(170deg, #100c00, #1c1400, #100c00)",
          border: "1px solid #8b6318",
          borderTop: "2px solid #c4922a",
          borderRadius: "2px",
          padding: "clamp(22px,4vw,40px) clamp(18px,4vw,36px) clamp(20px,3vw,30px)",
          maxWidth: "500px", width: "92vw",
          textAlign: "center",
          boxShadow: "0 2px 40px #00000088, inset 0 1px 0 #c4922a22",
          animation: "popIn 0.5s cubic-bezier(.34,1.4,.64,1) both",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "2px",
            background: "linear-gradient(90deg, transparent, #c4922a, #e8b84b, #c4922a, transparent)",
          }} />

          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <Chakravyuh size={300} />
          </div>

          {["top:10px;left:12px","top:10px;right:12px","bottom:10px;left:12px","bottom:10px;right:12px"].map((pos,i) => (
            <div key={i} style={{
              position: "absolute",
              ...Object.fromEntries(pos.split(";").map(p => { const [k,v] = p.split(":"); return [k.trim(), v.trim()]; })),
              width: "12px", height: "12px",
              borderTop: i < 2 ? "1px solid #c4922a55" : "none",
              borderBottom: i >= 2 ? "1px solid #c4922a55" : "none",
              borderLeft: i % 2 === 0 ? "1px solid #c4922a55" : "none",
              borderRight: i % 2 === 1 ? "1px solid #c4922a55" : "none",
            }} />
          ))}

          <div style={{
            fontFamily: "'Cinzel',serif", fontSize: "clamp(9px,1.8vw,11px)",
            color: "#8b6318", letterSpacing: "6px",
            textTransform: "uppercase", marginBottom: "10px",
          }}>Chapter IV — Complete</div>

          {/* Characters */}
          <div style={{
            display: "flex", justifyContent: "center",
            alignItems: "flex-end", gap: "clamp(4px,2vw,12px)",
            marginBottom: "10px",
            height: "clamp(70px,14vw,100px)",
          }}>
            {[1, 2, 3, 4, 5].map((id, idx) => (
              <div key={id} style={{
                height: idx === 2 ? "100%" : "80%",
                aspectRatio: "0.7",
                position: "relative",
                filter: "sepia(0.4) saturate(1.1) brightness(0.9)",
              }}>
                <CharImg id={id} />
              </div>
            ))}
          </div>

          {/* Title */}
          <h2 style={{
            fontFamily: "'Cinzel Decorative',serif",
            fontSize: "clamp(17px,3.8vw,26px)",
            color: "#e8b84b", letterSpacing: "3px",
            margin: "0 0 4px",
            minHeight: "clamp(44px,6vw,58px)",
            display: "flex", alignItems: "center",
            justifyContent: "center", flexWrap: "wrap",
          }}>
            {warText.split("").map((c, i) => (
              <span key={i} style={{
                opacity: i < textReveal ? 1 : 0,
                transition: "opacity 0.06s",
                whiteSpace: c === " " ? "pre" : "normal",
                color: i < 4 ? "#f0cc6a" : "#e8b84b",
              }}>{c === " " ? "\u00A0" : c}</span>
            ))}
          </h2>

          <div style={{
            fontFamily: "'Cinzel',serif", fontSize: "clamp(9px,1.8vw,11px)",
            color: "#8b6318", letterSpacing: "3px",
            marginBottom: "12px", fontStyle: "italic",
          }}>Begins at Dawn</div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 14px" }}>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #8b631855)" }} />
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c4922a", opacity: 0.6 }} />
            <div style={{ width: "4px", height: "4px", transform: "rotate(45deg)", background: "#c4922a", opacity: 0.5 }} />
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c4922a", opacity: 0.6 }} />
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #8b631855, transparent)" }} />
          </div>

          <div style={{
            background: "#c4922a08",
            border: "1px solid #8b631833",
            borderLeft: "2px solid #c4922a66",
            borderRadius: "2px",
            padding: "10px 14px", marginBottom: "18px",
            textAlign: "left",
          }}>
            <div style={{
              fontFamily: "'Cinzel',serif", fontSize: "8px",
              letterSpacing: "2px", color: "#8b6318",
              textTransform: "uppercase", marginBottom: "5px",
            }}>Ancient Verse</div>
            <div style={{
              fontFamily: "'EB Garamond',serif", fontStyle: "italic",
              color: "#c4922a88", fontSize: "clamp(11px,2.2vw,13px)",
              lineHeight: 1.65,
            }}>
              &ldquo;When dharma is threatened, war becomes sacred duty.&rdquo;
            </div>
          </div>

          <button onClick={onClose}
            onMouseEnter={e => e.currentTarget.style.background = "linear-gradient(135deg,#8b6318,#c4922a,#8b6318)"}
            onMouseLeave={e => e.currentTarget.style.background = "linear-gradient(135deg,#6b4a10,#a67820,#6b4a10)"}
            style={{
              width: "100%",
              background: "linear-gradient(135deg,#6b4a10,#a67820,#6b4a10)",
              border: "1px solid #c4922a",
              borderTop: "1px solid #e8b84b88",
              borderRadius: "2px",
              padding: "clamp(11px,2.5vw,14px) 24px",
              color: "#f0d898",
              fontFamily: "'Cinzel',serif",
              fontSize: "clamp(10px,2vw,12px)",
              letterSpacing: "3px", cursor: "pointer",
              textTransform: "uppercase",
              transition: "background 0.2s",
            }}
          >MARCH TO KURUKSHETRA</button>

          <div style={{
            marginTop: "10px",
            fontFamily: "'EB Garamond',serif", fontStyle: "italic",
            fontSize: "11px", color: "#4a3010", letterSpacing: "1px",
          }}>There is no turning back from Kurukshetra.</div>
        </div>
      )}

      <style>{`
        @keyframes dustRise {
          0%   { transform: translateY(0) translateX(0); opacity: 0.5; }
          100% { transform: translateY(-70vh) translateX(var(--dx)); opacity: 0; }
        }
        @keyframes chakraSpin {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to   { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @keyframes popIn {
          from { transform: scale(0.9) translateY(40px); opacity: 0; }
          to   { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}