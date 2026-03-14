import { useState, useEffect } from "react";
import CharImg from "./CharImg";

export default function BookModal({ level, onClose, onComplete, unlockedUpTo }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const isDone = level.id < unlockedUpTo;
  const isCurrent = level.id === unlockedUpTo;

  useEffect(() => {
    requestAnimationFrame(() => setTimeout(() => setOpen(true), 30));
  }, []);

  const handleClose = () => {
    setClosing(true);
    setOpen(false);
    setTimeout(onClose, 700);
  };

  const handleComplete = () => {
    setClosing(true);
    setOpen(false);
    setTimeout(onComplete, 400);
  };

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(4,2,12,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        className="book-wrap"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(760px,95vw)",
          height: "min(520px,82vw)",
          maxHeight: "92vh",
        }}
      >
        <div className={`book ${open && !closing ? "open" : "closed"}`} style={{ width: "100%", height: "100%", position: "relative" }}>
          {/* Spine */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "28px",
              transform: "translateX(-50%)",
              background: "linear-gradient(90deg,#1a0a00,#5c2d08,#3d1c04,#5c2d08,#1a0a00)",
              zIndex: 10,
              boxShadow: "0 0 20px #00000099,inset 0 0 8px #00000066",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              borderTop: "2px solid #8a4a10",
              borderBottom: "2px solid #8a4a10",
            }}
          >
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ width: "60%", height: "1px", background: "#8a4a1044" }} />
            ))}
          </div>

          {/* LEFT PAGE */}
          <div className="left-page">
            <div
              className="page-inner parchment-left"
              style={{
                background: "linear-gradient(108deg,#f5e8c8,#eedcaa 30%,#e8d098 60%,#dfc886)",
                boxShadow:
                  "inset -8px 0 20px #00000022,inset 0 0 40px #c8a06018,-4px 0 15px #00000044",
                padding: "20px 16px 16px 22px",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Ruled lines */}
              {[...Array(22)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: i * 22 + 30 + "px",
                    height: "1px",
                    background:
                      "linear-gradient(90deg,transparent 5%,#8b6a2811 30%,#8b6a2815 70%,transparent 95%)",
                  }}
                />
              ))}

              {/* Corner ornaments */}
              <div
                style={{
                  position: "absolute",
                  top: "14px",
                  left: "14px",
                  width: "40px",
                  height: "40px",
                  borderTop: "2px solid #8b6a2855",
                  borderLeft: "2px solid #8b6a2855",
                  borderRadius: "4px 0 0 0",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "14px",
                  left: "14px",
                  width: "40px",
                  height: "40px",
                  borderBottom: "2px solid #8b6a2855",
                  borderLeft: "2px solid #8b6a2855",
                  borderRadius: "0 0 0 4px",
                }}
              />

              {/* OM watermark */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  fontSize: "80px",
                  animation: "runeFloat 5s ease-in-out infinite",
                  userSelect: "none",
                  pointerEvents: "none",
                  color: "#8b6a28",
                  opacity: 0.06,
                }}
              >
                ॐ
              </div>

              <div
                className="ink-text"
                style={{
                  fontFamily: "'Cinzel',serif",
                  fontSize: "10px",
                  letterSpacing: "4px",
                  color: "#8b4a14",
                  textTransform: "uppercase",
                  textAlign: "center",
                  marginBottom: "8px",
                  borderBottom: "1px solid #8b6a2833",
                  paddingBottom: "6px",
                }}
              >
                {level.chapter}
              </div>

              {/* Character image */}
              <div
                className="ink-text ink-delay-1"
                style={{
                  flex: 1,
                  position: "relative",
                  minHeight: 0,
                  animation: "charFloat 3s ease-in-out infinite",
                  animationDelay: ".35s",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    filter: `drop-shadow(0 4px 16px ${level.glow}66)`,
                  }}
                >
                  <CharImg id={level.id} />
                </div>
              </div>

              <div
                className="ink-text ink-delay-2"
                style={{
                  fontFamily: "'EB Garamond',serif",
                  fontSize: "clamp(16px,3vw,22px)",
                  color: "#6b3a10",
                  textAlign: "center",
                  letterSpacing: "5px",
                  marginBottom: "2px",
                  marginTop: "6px",
                }}
              >
                {level.sanskrit}
              </div>
              <div
                className="ink-text ink-delay-2"
                style={{
                  fontFamily: "'Cinzel Decorative',serif",
                  fontSize: "clamp(14px,2.5vw,19px)",
                  color: "#3a1a04",
                  textAlign: "center",
                  letterSpacing: "2px",
                  marginBottom: "3px",
                }}
              >
                {level.name}
              </div>
              <div
                className="ink-text ink-delay-3"
                style={{
                  fontFamily: "'EB Garamond',serif",
                  fontStyle: "italic",
                  fontSize: "clamp(9px,1.8vw,12px)",
                  color: "#8b5a20",
                  textAlign: "center",
                  letterSpacing: "1px",
                  marginBottom: "10px",
                }}
              >
                {level.epithet}
              </div>

              <div
                className="ink-text ink-delay-3"
                style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}
              >
                <div
                  style={{
                    flex: 1,
                    height: "1px",
                    background: "linear-gradient(90deg,transparent,#8b6a2866)",
                  }}
                />
                <span style={{ color: "#8b4a14", fontSize: "12px" }}>❖</span>
                <div
                  style={{
                    flex: 1,
                    height: "1px",
                    background: "linear-gradient(90deg,#8b6a2866,transparent)",
                  }}
                />
              </div>

              <div
                className="ink-text ink-delay-4"
                style={{
                  fontFamily: "'EB Garamond',serif",
                  fontStyle: "italic",
                  fontSize: "clamp(10px,1.9vw,13px)",
                  color: "#4a2a08",
                  textAlign: "center",
                  lineHeight: 1.65,
                  padding: "0 6px",
                }}
              >
                {level.verse}
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  right: "14px",
                  fontFamily: "'EB Garamond',serif",
                  fontSize: "11px",
                  color: "#8b6a2866",
                  fontStyle: "italic",
                }}
              >
                {level.id * 2 - 1}
              </div>
            </div>
          </div>

          {/* RIGHT PAGE */}
          <div className="right-page">
            <div
              className="page-inner parchment-right"
              style={{
                background: "linear-gradient(72deg,#eedcaa,#f0e0b0 30%,#f3e5bc 70%,#f7eacc)",
                boxShadow:
                  "inset 8px 0 20px #00000018,inset 0 0 40px #c8a06012,4px 0 15px #00000033",
                padding: "20px 22px 16px 16px",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {[...Array(22)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: i * 22 + 30 + "px",
                    height: "1px",
                    background:
                      "linear-gradient(90deg,transparent 5%,#8b6a2811 30%,#8b6a2815 70%,transparent 95%)",
                  }}
                />
              ))}
              <div
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "40px",
                  height: "40px",
                  borderTop: "2px solid #8b6a2855",
                  borderRight: "2px solid #8b6a2855",
                  borderRadius: "0 4px 0 0",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "14px",
                  right: "14px",
                  width: "40px",
                  height: "40px",
                  borderBottom: "2px solid #8b6a2855",
                  borderRight: "2px solid #8b6a2855",
                  borderRadius: "0 0 4px 0",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  fontSize: "70px",
                  opacity: 0.04,
                  animation: "runeFloat 6s ease-in-out infinite reverse",
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              >
                ⚔️
              </div>

              <div
                className="ink-text"
                style={{
                  fontFamily: "'Cinzel',serif",
                  fontSize: "10px",
                  letterSpacing: "4px",
                  color: "#8b4a14",
                  textTransform: "uppercase",
                  textAlign: "center",
                  marginBottom: "10px",
                  borderBottom: "1px solid #8b6a2833",
                  paddingBottom: "6px",
                }}
              >
                The Legend
              </div>

              <div
                className="ink-text ink-delay-2"
                style={{
                  fontFamily: "'EB Garamond',serif",
                  fontSize: "clamp(12px,2.4vw,15px)",
                  color: "#2e1608",
                  lineHeight: 1.9,
                  textAlign: "justify",
                  flex: 1,
                }}
              >
                {level.lore}
              </div>

              <div
                className="ink-text ink-delay-3"
                style={{
                  marginTop: "12px",
                  padding: "8px 10px",
                  background: isDone ? "#d4edda44" : isCurrent ? `${level.color}22` : "#00000018",
                  border: `1px solid ${isDone ? "#22c55e44" : isCurrent ? level.color + "44" : "#8b6a2833"}`,
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cinzel',serif",
                    fontSize: "9px",
                    letterSpacing: "2px",
                    color: isDone ? "#16a34a" : isCurrent ? level.color : "#8b6a28",
                    textTransform: "uppercase",
                  }}
                >
                  {isDone ? "✦ Completed" : isCurrent ? "⚡ Current Chapter" : "🔒 Sealed"}
                </span>
                <span
                  style={{
                    fontFamily: "'EB Garamond',serif",
                    fontStyle: "italic",
                    fontSize: "11px",
                    color: "#8b6a28",
                  }}
                >
                  Level {level.id} of 7
                </span>
              </div>

              <div
                className="ink-text ink-delay-5"
                style={{ display: "flex", gap: "8px", marginTop: "10px" }}
              >
                {isCurrent && (
                  <button
                    className="complete-btn"
                    onClick={handleComplete}
                    style={{
                      flex: 1,
                      background: `linear-gradient(135deg,${level.color}dd,${level.glow}cc)`,
                      border: "none",
                      borderRadius: "8px",
                      padding: "10px 14px",
                      color: level.isRoot ? "#3a1a00" : "#1a0a00",
                      fontWeight: "bold",
                      fontSize: "clamp(10px,1.8vw,13px)",
                      cursor: "pointer",
                      letterSpacing: "1.5px",
                      fontFamily: "'Cinzel',serif",
                      boxShadow: `0 4px 20px ${level.glow}66`,
                    }}
                  >
                    {level.id === 7 ? "🏆 Complete Journey" : "⚔️ Complete Chapter"}
                  </button>
                )}
                <button
                  className="close-btn"
                  onClick={handleClose}
                  style={{
                    flex: isCurrent ? "0 0 76px" : 1,
                    background: "rgba(139,106,40,0.12)",
                    border: "1px solid #8b6a2855",
                    borderRadius: "8px",
                    padding: "10px 10px",
                    color: "#8b6a28",
                    fontSize: "clamp(10px,1.8vw,12px)",
                    cursor: "pointer",
                    fontFamily: "'Cinzel',serif",
                    letterSpacing: "1px",
                    transition: "background .2s,color .2s",
                  }}
                >
                  Close
                </button>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "14px",
                  fontFamily: "'EB Garamond',serif",
                  fontSize: "11px",
                  color: "#8b6a2866",
                  fontStyle: "italic",
                }}
              >
                {level.id * 2}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
