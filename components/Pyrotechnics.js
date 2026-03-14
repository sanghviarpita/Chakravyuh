export function SparkleRing({ x, y, color }) {
  return (
    <>
      {Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const speed = 60 + Math.random() * 40;
        return (
          <div
            key={i}
            style={{
              position: "fixed",
              left: x,
              top: y,
              fontSize: `${4 + Math.random() * 5}px`,
              color: i % 3 === 0 ? "#ffd700" : i % 3 === 1 ? color : "#fff",
              pointerEvents: "none",
              zIndex: 999,
              lineHeight: 1,
              textShadow: `0 0 8px ${color}`,
              animation: `sparkleRing 1200ms ${i * 30}ms ease-out forwards`,
              "--sx": `${Math.cos(angle) * speed}px`,
              "--sy": `${Math.sin(angle) * speed}px`,
            }}
          >
            {"✦★✿◆✸"[i % 5]}
          </div>
        );
      })}
    </>
  );
}

export function FireworkBurst({ x, y, color, large }) {
  const count = large ? 24 : 16;
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const speed = large ? 80 + Math.random() * 80 : 50 + Math.random() * 50;
        const size = large ? 4 + Math.random() * 4 : 3 + Math.random() * 3;
        return (
          <div
            key={i}
            style={{
              position: "fixed",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              pointerEvents: "none",
              zIndex: 999,
              boxShadow: `0 0 ${size * 3}px ${color}`,
              animation: `fireworkParticle 900ms ${Math.random() * 100}ms ease-out forwards`,
              "--fx": `${Math.cos(angle) * speed}px`,
              "--fy": `${Math.sin(angle) * speed}px`,
            }}
          />
        );
      })}
      {large &&
        Array.from({ length: 8 }, (_, i) => (
          <div
            key={"s" + i}
            style={{
              position: "fixed",
              left: x,
              top: y,
              fontSize: "16px",
              pointerEvents: "none",
              zIndex: 999,
              animation: `fireworkStar 1100ms ${i * 50}ms ease-out forwards`,
              "--fx": `${Math.cos((i / 8) * Math.PI * 2) * 120}px`,
              "--fy": `${Math.sin((i / 8) * Math.PI * 2) * 120}px`,
            }}
          >
            ✦
          </div>
        ))}
    </>
  );
}

export function GrandFinale() {
  const colors = [
    "#ffd700", "#ff6b6b", "#4ade80", "#60a5fa",
    "#c4b5fd", "#fb923c", "#f472b6", "#ffffff",
  ];
  return (
    <>
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            left: `${10 + Math.random() * 80}%`,
            top: `${5 + Math.random() * 70}%`,
            width: i % 4 === 0 ? 8 : 5,
            height: i % 4 === 0 ? 8 : 5,
            borderRadius: "50%",
            background: colors[i % colors.length],
            pointerEvents: "none",
            zIndex: 998,
            boxShadow: `0 0 20px ${colors[i % colors.length]}`,
            animation: `grandBurst 1.4s ${i * 150}ms ease-out forwards`,
            "--gx": `${(Math.random() - 0.5) * 200}px`,
            "--gy": `${-60 - Math.random() * 140}px`,
          }}
        />
      ))}
      {Array.from({ length: 40 }, (_, i) => (
        <div
          key={"c" + i}
          style={{
            position: "fixed",
            left: `${Math.random() * 100}%`,
            top: "-20px",
            width: `${4 + Math.random() * 6}px`,
            height: `${8 + Math.random() * 8}px`,
            background: colors[i % colors.length],
            borderRadius: "2px",
            pointerEvents: "none",
            zIndex: 997,
            opacity: 0,
            animation: `confettiFall ${2 + Math.random() * 2}s ${i * 80}ms ease-in forwards`,
            "--cr": `${(Math.random() - 0.5) * 360}deg`,
            "--cx": `${(Math.random() - 0.5) * 100}px`,
          }}
        />
      ))}
    </>
  );
}
