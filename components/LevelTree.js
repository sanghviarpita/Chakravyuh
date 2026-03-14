import { useState, useRef } from "react";
import CharImg from "./CharImg";
import BattlePopup from "./BattlePopup";
import FinalChapterPopup from "./FinalChapterPopup";
import VictoryPopup from "./VictoryPopup";
import { levels, branches } from "./data";

function useStable(fn) {
  const ref = useRef(null);
  if (!ref.current) ref.current = fn();
  return ref.current;
}

export default function LevelTree() {
  const [activeLeaf, setActiveLeaf] = useState(null);
  const [showBattle, setShowBattle] = useState(false);
  const [showFinalWarning, setShowFinalWarning] = useState(false);
  const [victoryLevel, setVictoryLevel] = useState(null);

  const stars = useStable(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 70,
      size: Math.random() * 2 + 0.5,
      dur: 2 + Math.random() * 3,
      delay: Math.random() * 4,
    }))
  );

  const handleComplete = (lvl) => {
    if (!lvl) return;
    setActiveLeaf(lvl.id);
    setTimeout(() => setVictoryLevel(lvl.id), 300);
  };

  const handleVictoryClose = () => {
    const justCompleted = victoryLevel;
    setVictoryLevel(null);
    setActiveLeaf(null);

    if (justCompleted === 4) {
      setTimeout(() => setShowBattle(true), 300);
    } else if (justCompleted === 6) {
      setTimeout(() => setShowFinalWarning(true), 300);
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "radial-gradient(ellipse at 50% 0%,#1a0e2e,#0d0a1a 40%,#060410)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        fontFamily: "Palatino,serif",
        padding: "8px 8px 4px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Chakravyuh animated background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        <svg
          viewBox="0 0 800 800"
          style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "max(100vw,100vh)", height: "max(100vw,100vh)", opacity: 0.18 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <style>{`
              @keyframes spinCW  { from { transform: rotate(0deg);   } to { transform: rotate(360deg);  } }
              @keyframes spinCCW { from { transform: rotate(0deg);   } to { transform: rotate(-360deg); } }
              .cw1  { transform-origin: 400px 400px; animation: spinCW  60s linear infinite; }
              .ccw1 { transform-origin: 400px 400px; animation: spinCCW 45s linear infinite; }
              .cw2  { transform-origin: 400px 400px; animation: spinCW  30s linear infinite; }
              .ccw2 { transform-origin: 400px 400px; animation: spinCCW 22s linear infinite; }
              .cw3  { transform-origin: 400px 400px; animation: spinCW  16s linear infinite; }
              .ccw3 { transform-origin: 400px 400px; animation: spinCCW 12s linear infinite; }
              .cw4  { transform-origin: 400px 400px; animation: spinCW   8s linear infinite; }
            `}</style>
            <radialGradient id="sandGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#ffd700" stopOpacity="1" />
              <stop offset="40%"  stopColor="#c8960c" stopOpacity="1" />
              <stop offset="100%" stopColor="#7a4f00" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ring 1 — outermost, slowest */}
          <g className="cw1">
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i / 24) * 360;
              const r = 370;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 60) * Math.cos(((angle + 7) * Math.PI) / 180);
              const y2 = 400 + (r - 60) * Math.sin(((angle + 7) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c8960c" strokeWidth="2" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="370" fill="none" stroke="#b8760a" strokeWidth="1.2" strokeDasharray="8 6" />
            <circle cx="400" cy="400" r="340" fill="none" stroke="#d4a020" strokeWidth="0.6" />
          </g>

          {/* Ring 2 */}
          <g className="ccw1">
            {Array.from({ length: 20 }).map((_, i) => {
              const angle = (i / 20) * 360;
              const r = 305;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 50) * Math.cos(((angle + 9) * Math.PI) / 180);
              const y2 = 400 + (r - 50) * Math.sin(((angle + 9) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e0a820" strokeWidth="1.8" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="305" fill="none" stroke="#c8960c" strokeWidth="1.5" strokeDasharray="12 5" />
            <circle cx="400" cy="400" r="275" fill="none" stroke="#a06808" strokeWidth="0.5" />
          </g>

          {/* Ring 3 */}
          <g className="cw2">
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i / 16) * 360;
              const r = 245;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 45) * Math.cos(((angle + 11) * Math.PI) / 180);
              const y2 = 400 + (r - 45) * Math.sin(((angle + 11) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffd700" strokeWidth="1.6" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="245" fill="none" stroke="#d4a020" strokeWidth="1.8" strokeDasharray="6 4" />
            <circle cx="400" cy="400" r="215" fill="none" stroke="#b8800a" strokeWidth="0.5" />
          </g>

          {/* Ring 4 */}
          <g className="ccw2">
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i / 12) * 360;
              const r = 190;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 40) * Math.cos(((angle + 13) * Math.PI) / 180);
              const y2 = 400 + (r - 40) * Math.sin(((angle + 13) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c8960c" strokeWidth="1.5" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="190" fill="none" stroke="#e8b030" strokeWidth="2" strokeDasharray="9 5" />
            <circle cx="400" cy="400" r="162" fill="none" stroke="#906010" strokeWidth="0.5" />
          </g>

          {/* Ring 5 */}
          <g className="cw3">
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i / 10) * 360;
              const r = 140;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 35) * Math.cos(((angle + 15) * Math.PI) / 180);
              const y2 = 400 + (r - 35) * Math.sin(((angle + 15) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffd700" strokeWidth="1.4" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="140" fill="none" stroke="#c8960c" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="400" cy="400" r="115" fill="none" stroke="#a07010" strokeWidth="0.5" />
          </g>

          {/* Ring 6 */}
          <g className="ccw3">
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * 360;
              const r = 95;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 28) * Math.cos(((angle + 18) * Math.PI) / 180);
              const y2 = 400 + (r - 28) * Math.sin(((angle + 18) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e8b030" strokeWidth="1.2" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="95" fill="none" stroke="#ffd700" strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="400" cy="400" r="72" fill="none" stroke="#c8960c" strokeWidth="0.5" />
          </g>

          {/* Core */}
          <g className="cw4">
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (i / 6) * 360;
              const r = 55;
              const x1 = 400 + r * Math.cos((angle * Math.PI) / 180);
              const y1 = 400 + r * Math.sin((angle * Math.PI) / 180);
              const x2 = 400 + (r - 20) * Math.cos(((angle + 22) * Math.PI) / 180);
              const y2 = 400 + (r - 20) * Math.sin(((angle + 22) * Math.PI) / 180);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffd700" strokeWidth="1.2" strokeLinecap="round" />;
            })}
            <circle cx="400" cy="400" r="55" fill="none" stroke="#ffd700" strokeWidth="2.5" />
            <circle cx="400" cy="400" r="30" fill="none" stroke="#c8960c" strokeWidth="1.5" />
            <circle cx="400" cy="400" r="10" fill="#ffd70044" stroke="#ffd700" strokeWidth="1" />
          </g>

          {/* Radial fade overlay */}
          <circle cx="400" cy="400" r="400" fill="url(#sandGrad)" opacity="0.08" />
        </svg>
      </div>

      {/* Stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            borderRadius: "50%",
            width: s.size + "px",
            height: s.size + "px",
            background: s.size > 2 ? "#fff9c4" : "#fff",
            left: s.x + "%",
            top: s.y + "%",
            animation: `twinkle ${s.dur}s ${s.delay}s infinite ease-in-out`,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "2px", zIndex: 20, flexShrink: 0 }}>

        <h1
          style={{
            fontFamily: "'Cinzel Decorative',serif",
            fontSize: "clamp(20px,4.5vw,42px)",
            background: "linear-gradient(180deg,#fff6c0,#ffd700 35%,#ff8c00 70%,#c85000)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "3px",
            margin: 0,
            lineHeight: 1.05,
            filter: "drop-shadow(0 0 20px #ffd70066)",
            animation: "float 4s ease-in-out infinite",
          }}
        >
          CHAKRAVYUH 
        </h1>
        <div
          style={{
            fontFamily: "'EB Garamond',serif",
            fontSize: "clamp(10px,1.6vw,13px)",
            color: "#9d7e3a",
            letterSpacing: "5px",
            textTransform: "uppercase",
            marginTop: "2px",
            fontStyle: "italic",
          }}
        >
          The Eternal Path of Dharma
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            margin: "3px 0",
          }}
        >
          <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg,transparent,#b8960c)" }} />
          <span style={{ color: "#ffd700", fontSize: "14px" }}>❖</span>
          <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg,#b8960c,transparent)" }} />
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: "min(380px,88vw)", marginBottom: "4px", zIndex: 20, flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontFamily: "'Cinzel',serif", color: "#8a6a2a", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase" }}>
            Journey
          </span>
          <span style={{ fontFamily: "'Cinzel',serif", color: "#b8960c", fontSize: "10px", letterSpacing: "1px" }}>
            7 / 7 Chapters
          </span>
        </div>
        <div style={{ height: "6px", borderRadius: "99px", background: "#ffffff0a", border: "1px solid #ffffff0f", overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              borderRadius: "99px",
              background: "linear-gradient(90deg,#16a34a,#ffd700,#ff8c00)",
              backgroundSize: "200% 100%",
              width: "100%",
              animation: "shimmer 2.5s infinite linear",
            }}
          />
        </div>
      </div>

      {/* Tree */}
      <div style={{ position: "relative", width: "min(520px,96vw)", flex: "1 1 auto", minHeight: 0, zIndex: 10 }}>
        <svg
          viewBox="0 0 100 100"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, overflow: "visible" }}
          preserveAspectRatio="none"
        >
          {branches.map((b, i) => (
            <g key={i}>
              <line x1={b.x1 + "%"} y1={b.y1 + "%"} x2={b.x2 + "%"} y2={b.y2 + "%"} stroke="#000" strokeWidth="2.5" strokeLinecap="round" opacity=".25" />
              <line x1={b.x1 + "%"} y1={b.y1 + "%"} x2={b.x2 + "%"} y2={b.y2 + "%"} stroke={i === branches.length - 1 ? "#6b3a0f" : "#2d5016"} strokeWidth={i === branches.length - 1 ? "2" : "1.1"} strokeLinecap="round" opacity=".9" />
              <line x1={b.x1 + "%"} y1={b.y1 + "%"} x2={b.x2 + "%"} y2={b.y2 + "%"} stroke={i === branches.length - 1 ? "#b86020" : "#5a9f1a"} strokeWidth=".3" strokeLinecap="round" opacity=".5" />
            </g>
          ))}

        </svg>



        {/* Nodes */}
        {levels.map((level) => {
          const isActive = activeLeaf === level.id;
          const nodeSize = level.isRoot ? "88px" : "clamp(58px,13vw,70px)";

          return (
            <div
              key={level.id}
              className="node-btn"
              onClick={() => handleComplete(level)}
              style={{
                position: "absolute",
                left: level.position.x + "%",
                top: level.position.y + "%",
                transform: "translate(-50%,-50%)",
                zIndex: 10,
                animation: !level.isRoot
                  ? `leafSway ${2.5 + level.id * 0.4}s ease-in-out infinite`
                  : level.isRoot
                  ? "crownPulse 2.5s infinite"
                  : "none",
              }}
            >
              {/* Glow ring on tap */}
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    inset: "-10px",
                    borderRadius: level.isRoot ? "50%" : "50% 8% 50% 8%",
                    boxShadow: `0 0 20px 8px ${level.glow}cc, 0 0 50px 16px ${level.glow}55`,
                    border: `2px solid ${level.color}`,
                    animation: "divineRing 1s ease-in-out infinite alternate",
                    pointerEvents: "none",
                    zIndex: 3,
                  }}
                />
              )}

              <div
                style={{
                  width: nodeSize,
                  height: nodeSize,
                  borderRadius: level.isRoot ? "50%" : "50% 8% 50% 8%",
                  background: "#000",
                  border: isActive
                    ? `2px solid ${level.color}`
                    : level.isRoot
                    ? "3px solid #ffd700"
                    : "2px solid #222",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "visible",
                  boxShadow: isActive ? `0 0 24px 6px ${level.glow}88` : "none",
                  transition: "box-shadow .3s ease, border-color .3s ease",
                }}
              >
                <div style={{ position: "absolute", inset: 0 }}>
                  <CharImg id={level.id} />
                </div>
              </div>

              <div style={{ textAlign: "center", marginTop: "5px", fontFamily: "'Cinzel',serif" }}>
                <div
                  style={{
                    color: level.isRoot ? "#ffd700" : level.color,
                    fontSize: "clamp(8px,1.9vw,11px)",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    textShadow: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {level.name}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Overlays */}
      {victoryLevel && (
        <VictoryPopup levelId={victoryLevel} onClose={handleVictoryClose} />
      )}
      {showBattle && <BattlePopup onClose={() => setShowBattle(false)} />}
      {showFinalWarning && <FinalChapterPopup onClose={() => setShowFinalWarning(false)} />}
    </div>
  );
}