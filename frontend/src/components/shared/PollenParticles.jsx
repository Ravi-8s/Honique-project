// Gentle floating pollen particles for the hero — deterministic (no randomness)
export default function PollenParticles({ count = 14 }) {
  const dots = Array.from({ length: count }, (_, i) => i);
  return (
    <div className="absolute inset-0 pointer-events-none z-[4] overflow-hidden" aria-hidden="true">
      {dots.map((i) => {
        const left = (i * 7.7) % 100;
        const delay = (i * 0.6) % 7;
        const dur = 9 + (i % 6);
        const size = 3 + (i % 3);
        return (
          <span
            key={i}
            className="hf-pollen"
            style={{
              left: `${left}%`,
              bottom: `-${size * 3}px`,
              width: size,
              height: size,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
