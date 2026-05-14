// MoodBackground — Animated SVG waves for Holographic Foil.

export default function MoodBackground({ className = "" }) {
  return (
    <section aria-hidden="true" className={"aurora-bg noise relative overflow-hidden pointer-events-none absolute inset-0 " + className}>
      <h1 className="text-gradient sr-only">Holographic Background</h1>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="holo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"  stopColor="#ff80ff" />
            <stop offset="33%" stopColor="#1e3a5f" />
            <stop offset="66%" stopColor="#80ffff" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M 0,${300 + i * 120} C 300,${250 + i * 120} 600,${350 + i * 120} 1200,${300 + i * 120}`}
            fill="none"
            stroke="url(#holo-grad)"
            strokeWidth={1.5}
            opacity={0.55}
            style={{
              filter: "blur(0.5px)",
              animation: `wave ${10 + i * 2}s ease-in-out infinite alternate`,
              animationDelay: `-${i * 1.5}s`,
            }}
          />
        ))}
      </svg>
      <style>{`
        @keyframes wave {
          0%   { transform: translateY(0) scaleY(1); opacity: 0.55; }
          50%  { transform: translateY(-30px) scaleY(1.1); opacity: 0.8; }
          100% { transform: translateY(0) scaleY(1); opacity: 0.55; }
        }
      `}</style>
    </section>
  );
}