import { motion } from 'framer-motion';

const BRANDS = [
  'FitnessFirst', 'Equinox', 'Anytime Fitness', "Gold's Gym", 'Planet Fitness', 'Crunch', 'LA Fitness', 'YMCA', 'CrossFit', 'F45 Training',
  'FitnessFirst', 'Equinox', 'Anytime Fitness', "Gold's Gym", 'Planet Fitness', 'Crunch', 'LA Fitness', 'YMCA', 'CrossFit', 'F45 Training',
];

export default function BrandsSection() {
  return (
    <section style={{ padding: '60px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Section divider */}
      <div className="section-divider" style={{ marginBottom: '40px' }} />

      <div className="container" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <p style={{ fontSize: '0.82rem', color: '#334155', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Trusted by 2,500+ fitness brands worldwide
        </p>
      </div>

      {/* Marquee */}
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        {/* Left fade */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: '120px', zIndex: 2,
          background: 'linear-gradient(90deg, #050816, transparent)',
          pointerEvents: 'none',
        }} />
        {/* Right fade */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '120px', zIndex: 2,
          background: 'linear-gradient(-90deg, #050816, transparent)',
          pointerEvents: 'none',
        }} />

        <div className="marquee-track">
          {BRANDS.map((b, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 20px',
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '10px',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: '6px',
                background: 'rgba(34,197,94,0.12)',
                border: '1px solid rgba(34,197,94,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: 10, height: 10, borderRadius: '2px', background: '#22c55e', opacity: 0.7 }} />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569', letterSpacing: '-0.01em' }}>
                {b}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
