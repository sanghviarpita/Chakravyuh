import { useState, useEffect } from "react";
import CharImg from "./CharImg";

const LEVEL_CONTENT = {
  1: {
    title: "THE SEER AWAKENS",
    subtitle: "Chapter I — Complete",
    sub2: "Sahadeva — The Silent Seer",
    message:
      "I knew the war would come. I saw it in the stars, in the movement of planets, in the silence before the storm. Yet what use is foresight when the tongue is bound? I bore the weight of knowing — and said nothing.",
    quote:
      "Wisdom sees what ambition blinds.",
    button: "CONTINUE THE PATH",
  },
  2: {
    title: "TRUTH ENDURES",
    subtitle: "Chapter II — Complete",
    sub2: "Vidura — The Half-Born Sage",
    message:
      "I warned them. Again and again I stood before the court and said: this path leads to ruin. They called me a half-born, a servant's son unworthy of counsel. Let them. Truth does not require permission to exist.",
    quote:
      "Satyameva Jayate — Truth alone triumphs. Never falsehood.",
    button: "CONTINUE THE PATH",
  },
  3: {
    title: "DHARMA REVEALED",
    subtitle: "Chapter III — Complete",
    sub2: "Yudhishthira — Son of Dharma",
    message:
      "They say I am the son of Dharma. I say Dharma is the heaviest crown ever worn. Every choice, every moment on that battlefield, every step toward Hastinapura — dharma demanded a price I was not certain I could pay.",
    quote:
      "Dharma is subtle. It protects those who protect it, and destroys those who destroy it.",
    button: "CONTINUE THE PATH",
  },
  4: {
    title: "THE ARCHER RISES",
    subtitle: "Chapter IV — Complete",
    sub2: "Arjuna — Wielder of the Gandiva",
    message:
      "I saw my teachers, my grandsires, my brothers-in-blood standing across the field. My bow slipped from my hands. Then Krishna spoke — and I understood. Grief is not devotion. Duty is the truest love.",
    quote:
      "Yield not to impotence, O Arjuna. Shake off thy faint-heartedness and arise.",
    button: "TO THE BATTLEFIELD",
  },
  5: {
    title: "SHADOWS FALL",
    subtitle: "Chapter V — Complete",
    sub2: "Shakuni — Prince of Gandhara",
    message:
      "You think I play dice for sport? Every roll was a prayer. A prayer for Gandhara, for my father's bones ground into these very dice. The Kurus took everything from us. I merely returned the favour — slowly, beautifully.",
    quote:
      "Fate is merely a die that the clever man loads himself.",
    button: "CONTINUE THE PATH",
  },
  6: {
    title: "THE OATH UNBROKEN",
    subtitle: "Chapter VI — Complete",
    sub2: "Bhishma — He of the Terrible Oath",
    message:
      "I gave up my name, my throne, my children, my future — all for a father's happiness. They called it noble. I called it necessary. The vow was terrible not because it was hard to keep, but because it was impossible to regret.",
    quote:
      "As long as I live, the sun shall not set on my defeat.",
    button: "FACE THE FINAL CHAPTER",
  },
  7: {
    title: "DHARMA PREVAILS",
    subtitle: "Final Chapter — Complete",
    sub2: "Krishna — The Dark One, Madhusudana",
    message:
      "I did not come to Kurukshetra to win a war. I came to remind one man — and through him, all of mankind — of what they truly are. Not this body. Not this grief. Not this fear. You are the eternal, the unborn, the undying.",
    quote:
      "Yato dharmastato jayah — Where there is dharma, there is victory.",
    button: "CLOSE THE EPIC",
  },
};

function Chakravyuh({ size = 300 }) {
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
      <path
        key={r}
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
        <line
          key={"s" + r}
          x1={cx + radius * Math.cos(spokeAngle)}
          y1={cy + radius * Math.sin(spokeAngle)}
          x2={cx + nextRadius * Math.cos(spokeAngle)}
          y2={cy + nextRadius * Math.sin(spokeAngle)}
          stroke="#a67820"
          strokeWidth="0.7"
          opacity="0.4"
          strokeLinecap="round"
        />
      );
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        animation: "chakraSpin 30s linear infinite",
        opacity: 0.3,
      }}
    >
      {paths}
      <circle cx={cx} cy={cy} r="3" fill="#c4922a" opacity="0.6" />
      <circle cx={cx} cy={cy} r={size * 0.47} fill="none" stroke="#8b6318" strokeWidth="0.6" opacity="0.3" />
    </svg>
  );
}

export default function VictoryPopup({ onClose, levelId = 7 }) {
  const [phase, setPhase] = useState(0);
  const [titleChars, setTitleChars] = useState(0);
  const [subChars, setSubChars] = useState(0);
  const [showBody, setShowBody] = useState(false);
  const [particles, setParticles] = useState([]);
  const [countdown, setCountdown] = useState(null);

  const content = LEVEL_CONTENT[levelId] || LEVEL_CONTENT[7];
  const isFinal = levelId === 7;

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 3,
        dur: 4 + Math.random() * 4,
        size: 1 + Math.random() * 2,
      }))
    );
    setTimeout(() => setPhase(1), 400);
    setTimeout(() => {
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setTitleChars(i);
        if (i >= content.title.length) clearInterval(iv);
      }, 65);
    }, 700);
    setTimeout(() => {
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setSubChars(i);
        if (i >= content.sub2.length) clearInterval(iv);
      }, 40);
    }, 2200);
    setTimeout(() => setShowBody(true), 3200);
  }, []);

  const handleEnter = () => {
    if (isFinal) {
      let c = 3;
      setCountdown(c);
      const iv = setInterval(() => {
        c--;
        if (c <= 0) { clearInterval(iv); setCountdown(null); onClose(); }
        else setCountdown(c);
      }, 900);
    } else {
      onClose();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(ellipse at 50% 30%, #1a1000, #0e0900 50%, #000)",
        pointerEvents: "all",
        overflow: "hidden",
      }}
    >
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: p.x + "%",
            bottom: 0,
            width: p.size + "px",
            height: p.size + "px",
            borderRadius: "50%",
            background: "#c4922a",
            opacity: 0,
            animation: `dustRise ${p.dur}s ${p.delay}s ease-out infinite`,
            pointerEvents: "none",
            zIndex: 1,
            "--dx": `${(Math.random() - 0.5) * 60}px`,
          }}
        />
      ))}

      {[20, 40, 60, 80].map((y, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: y + "%",
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, #c4922a0a, transparent)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "clamp(140px,28vw,220px)",
          height: "clamp(200px,38vw,320px)",
          opacity: 0.07,
          filter: "sepia(1) saturate(0.5) brightness(0.8)",
          animation: "ghostFloat 5s ease-in-out infinite",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <CharImg id={levelId} />
      </div>

      {phase >= 1 && (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            background: "linear-gradient(170deg, #100c00, #1c1400, #100c00)",
            border: "1px solid #8b6318",
            borderTop: "2px solid #c4922a",
            borderRadius: "2px",
            padding: "clamp(22px,4vw,40px) clamp(18px,4vw,36px) clamp(20px,3vw,30px)",
            maxWidth: "500px",
            width: "92vw",
            textAlign: "center",
            boxShadow: "0 2px 40px #00000088, inset 0 1px 0 #c4922a22",
            animation: "popIn 0.7s cubic-bezier(.2,1.2,.4,1) both",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: "2px",
              background: "linear-gradient(90deg, transparent, #c4922a, #e8b84b, #c4922a, transparent)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "2px",
              padding: "1px",
              background: "linear-gradient(90deg, #8b6318, #c4922a, #e8b84b, #c4922a, #8b6318)",
              backgroundSize: "300% 100%",
              animation: "borderCrawl 5s linear infinite",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <Chakravyuh size={320} />
          </div>

          {[
            "top:10px;left:12px",
            "top:10px;right:12px",
            "bottom:10px;left:12px",
            "bottom:10px;right:12px",
          ].map((pos, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                ...Object.fromEntries(pos.split(";").map((p) => { const [k, v] = p.split(":"); return [k.trim(), v.trim()]; })),
                width: "12px",
                height: "12px",
                borderTop: i < 2 ? "1px solid #c4922a55" : "none",
                borderBottom: i >= 2 ? "1px solid #c4922a55" : "none",
                borderLeft: i % 2 === 0 ? "1px solid #c4922a55" : "none",
                borderRight: i % 2 === 1 ? "1px solid #c4922a55" : "none",
              }}
            />
          ))}

          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: "clamp(9px,1.8vw,11px)",
              color: "#8b6318",
              letterSpacing: "6px",
              textTransform: "uppercase",
              marginBottom: "6px",
            }}
          >
            {content.subtitle}
          </div>

          <div
            style={{
              height: "clamp(80px,14vw,110px)",
              marginBottom: "8px",
              display: "flex",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div style={{ width: "auto", height: "100%", position: "relative", aspectRatio: "0.7", filter: "sepia(0.3) saturate(1.1) brightness(0.95)" }}>
              <CharImg id={levelId} />
            </div>
          </div>

          <h2
            style={{
              fontFamily: "'Cinzel Decorative',serif",
              fontSize: "clamp(16px,3.5vw,26px)",
              color: "#e8b84b",
              letterSpacing: "2px",
              margin: "0 0 6px",
              lineHeight: 1.25,
              minHeight: "clamp(52px,7vw,68px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {content.title.split("").map((ch, i) => (
              <span
                key={i}
                style={{
                  opacity: i < titleChars ? 1 : 0,
                  transition: "opacity 0.05s",
                  whiteSpace: ch === " " ? "pre" : "normal",
                  color: i < 4 ? "#f0cc6a" : "#e8b84b",
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </h2>

          <div
            style={{
              fontFamily: "'Cinzel',serif",
              fontSize: "clamp(9px,1.8vw,11px)",
              color: "#8b6318",
              letterSpacing: "2px",
              marginBottom: "12px",
              minHeight: "16px",
            }}
          >
            {content.sub2.split("").map((ch, i) => (
              <span key={i} style={{ opacity: i < subChars ? 1 : 0, transition: "opacity 0.03s" }}>{ch}</span>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 14px" }}>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #8b631855)" }} />
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c4922a", opacity: 0.6 }} />
            <div style={{ width: "4px", height: "4px", transform: "rotate(45deg)", background: "#c4922a", opacity: 0.5 }} />
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c4922a", opacity: 0.6 }} />
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #8b631855, transparent)" }} />
          </div>

          {showBody && (
            <>
              {/* Character quote in first person */}
              <div
                style={{
                  background: "#c4922a08",
                  border: "1px solid #8b631833",
                  borderLeft: "2px solid #c4922a66",
                  borderRadius: "2px",
                  padding: "12px 16px",
                  marginBottom: "14px",
                  textAlign: "left",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cinzel',serif",
                    fontSize: "8px",
                    letterSpacing: "2px",
                    color: "#8b6318",
                    marginBottom: "7px",
                    textTransform: "uppercase",
                  }}
                >
                  {content.sub2.split("—")[0].trim()} speaks
                </div>
                <p
                  style={{
                    fontFamily: "'EB Garamond',serif",
                    fontStyle: "italic",
                    color: "#c4a055",
                    fontSize: "clamp(13px,2.4vw,15px)",
                    lineHeight: 1.85,
                    margin: 0,
                  }}
                >
                  &ldquo;{content.message}&rdquo;
                </p>
              </div>

              {/* Verse / quote */}
              <div
                style={{
                  marginBottom: "20px",
                  padding: "8px 0",
                  borderTop: "1px solid #8b631822",
                  borderBottom: "1px solid #8b631822",
                }}
              >
                <div
                  style={{
                    fontFamily: "'EB Garamond',serif",
                    fontStyle: "italic",
                    color: "#e8b84b99",
                    fontSize: "clamp(11px,2.2vw,13px)",
                    lineHeight: 1.65,
                    letterSpacing: "0.5px",
                  }}
                >
                  ❖ &ldquo;{content.quote}&rdquo; ❖
                </div>
              </div>

              {countdown !== null ? (
                <div style={{ height: "52px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div
                    key={countdown}
                    style={{
                      fontFamily: "'Cinzel Decorative',serif",
                      fontSize: "clamp(28px,6vw,42px)",
                      color: "#e8b84b",
                      animation: "countDown 0.85s ease-out both",
                    }}
                  >
                    {countdown}
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleEnter}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "linear-gradient(135deg,#8b6318,#c4922a,#8b6318)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "linear-gradient(135deg,#6b4a10,#a67820,#6b4a10)")}
                  style={{
                    width: "100%",
                    background: "linear-gradient(135deg,#6b4a10,#a67820,#6b4a10)",
                    border: "1px solid #c4922a",
                    borderTop: "1px solid #e8b84b88",
                    borderRadius: "2px",
                    padding: "clamp(11px,2.5vw,15px) 24px",
                    color: "#f0d898",
                    fontFamily: "'Cinzel',serif",
                    fontSize: "clamp(10px,2vw,12px)",
                    letterSpacing: "4px",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    transition: "background 0.2s",
                  }}
                >
                  {content.button}
                </button>
              )}

              <div
                style={{
                  marginTop: "10px",
                  fontFamily: "'EB Garamond',serif",
                  fontStyle: "italic",
                  fontSize: "11px",
                  color: "#4a3010",
                  letterSpacing: "1px",
                }}
              >
                {isFinal ? "The eternal path of dharma is now complete." : "The path of dharma continues."}
              </div>
            </>
          )}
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
          from { transform: scale(0.88) translateY(40px); opacity: 0; }
          to   { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes borderCrawl {
          0%   { background-position: 0% center; }
          100% { background-position: 300% center; }
        }
        @keyframes ghostFloat {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(-12px); }
        }
        @keyframes countDown {
          from { transform: scale(1.4); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}