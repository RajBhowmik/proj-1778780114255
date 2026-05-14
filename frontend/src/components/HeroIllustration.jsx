// HeroIllustration — pre-generated SVG hero asset for the Holographic Foil mood.

const SVG_MARKUP = `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="holo-0.2019" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff80ff" />
      <stop offset="20%" stop-color="#80ffff" />
      <stop offset="40%" stop-color="#1e3a5f" />
      <stop offset="60%" stop-color="#ffff80" />
      <stop offset="80%" stop-color="#ff8080" />
      <stop offset="100%" stop-color="#f59e0b" />
    </linearGradient>
    <filter id="holo-blur-0.2019"><feGaussianBlur stdDeviation="8" /></filter>
  </defs>
  <rect width="600" height="400" fill="#0a0a0c" />
  <circle cx="300" cy="200" r="140" fill="url(#holo-0.2019)" opacity="0.92" filter="url(#holo-blur-0.2019)" />
  <text x="300" y="208" font-family="Inter, system-ui, sans-serif" font-size="48" font-weight="900" fill="white" text-anchor="middle" letter-spacing="4" class="text-gradient">DROP №3</text>
</svg>`;

export default function HeroIllustration({ className = "", style }) {
  return (
    <section
      className={`aurora-bg noise relative overflow-hidden ${className}`}
      style={style}
      aria-hidden="true"
    >
      <h1 className="text-gradient sr-only">Hero Illustration</h1>
      <div
        dangerouslySetInnerHTML={{ __html: SVG_MARKUP }}
      />
    </section>
  );
}