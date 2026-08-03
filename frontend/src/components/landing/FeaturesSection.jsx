import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    title: 'QR Attendance System',
    description: 'Members scan in instantly with a phone QR code. No hardware, no keycards, just frictionless access.',
    color: '#22c55e',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: 'AI Analytics Dashboard',
    description: 'Predictive churn analysis, revenue forecasting, and real-time attendance heatmaps powered by AI.',
    color: '#3b82f6',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Member Management CRM',
    description: 'Complete 360° member profiles with health metrics, payment history, attendance, and custom tags.',
    color: '#a855f7',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="1" y="4" width="22" height="16" rx="2"/>
        <path d="M1 10h22"/>
      </svg>
    ),
    title: 'Automated Billing',
    description: 'Recurring payments, dunning management, and instant invoicing. Eliminate revenue leakage forever.',
    color: '#f59e0b',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
      </svg>
    ),
    title: 'Trainer Scheduling',
    description: 'Smart calendar with conflict detection, auto-booking, and member-trainer matching based on goals.',
    color: '#ec4899',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Workout & Diet Plans',
    description: 'AI-generated personalized workout routines and nutrition plans. Deliver results that members notice.',
    color: '#14b8a6',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const FeatureCard = ({ feature, index }) => {
  const { ref, visible } = useInView(0.08);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="feature-card"
    >
      {/* Icon */}
      <div style={{
        width: 48, height: 48, borderRadius: '12px',
        background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}10 100%)`,
        border: `1px solid ${feature.color}28`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px',
        color: feature.color,
        boxShadow: `0 4px 16px ${feature.color}18`,
        transition: 'all 0.3s ease',
      }}>
        {feature.icon}
      </div>

      <h3 style={{
        fontSize: '1rem', fontWeight: 700, color: '#f1f5f9',
        letterSpacing: '-0.02em', marginBottom: '10px',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        {feature.title}
      </h3>

      <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.7, fontWeight: 400 }}>
        {feature.description}
      </p>

      {/* Arrow link */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        marginTop: '20px', color: feature.color,
        fontSize: '0.8rem', fontWeight: 600,
        opacity: 0.7, transition: 'opacity 0.2s ease',
      }}>
        Learn more
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </motion.div>
  );
};

export default function FeaturesSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="features" className="section" style={{ background: 'rgba(10,15,30,0.5)' }}>
      {/* Radial glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(34,197,94,0.06) 0%, transparent 60%)',
      }}/>
      <div className="section-divider" style={{ position: 'absolute', top: 0, left: '10%', right: '10%' }}/>

      <div className="container" style={{ position: 'relative' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 72px' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="badge" style={{ marginBottom: '20px' }}>Platform Features</span>
          </motion.div>
          <motion.h2
            className="heading-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            style={{ color: '#f1f5f9', marginBottom: '16px' }}
          >
            Everything to run a{' '}
            <span className="gradient-text">world-class gym</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16 }}
            style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.75 }}
          >
            One platform, infinite possibilities. From a single boutique studio to a national chain — GymFlow scales with you.
          </motion.p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
        }}
        className="features-grid"
        >
          {FEATURES.map((f, i) => <FeatureCard key={f.title} feature={f} index={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .features-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .features-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
