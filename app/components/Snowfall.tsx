const FLAKES = Array.from({ length: 28 }, (_, i) => {
  // deterministic pseudo-random spread, so server and client render identically
  const left = (i * 37) % 100;
  const size = 2 + ((i * 13) % 5);
  const duration = 9 + ((i * 7) % 10);
  const delay = (i * 3) % 12;
  const opacity = 0.35 + ((i * 11) % 40) / 100;
  return { left, size, duration, delay, opacity };
});

export default function Snowfall() {
  return (
    <div className="snow-layer" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
