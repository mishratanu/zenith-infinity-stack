import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function useInView(threshold = 0.1) {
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

const TESTIMONIALS = [
  {
    quote: "GymFlow completely transformed how we manage our 12-location chain. Revenue is up 38% and churn dropped by half. It's genuinely the best investment we've ever made.",
    name: 'Derek Sullivan',
    title: 'CEO, IronCore Fitness',
    initials: 'DS',
    color: '#22c55e',
    rating: 5,
  },
  {
    quote: "The AI-powered churn prediction alone paid for the subscription 10x over. We recovered 94 at-risk members in the first month. Absolutely incredible product.",
    name: 'Priya Sharma',
    title: 'Operations Director, FitZone',
    initials: 'PS',
    color: '#3b82f6',
    rating: 5,
  },
  {
    quote: "Switching from our old software to GymFlow was the best decision of the year. Setup took 2 hours, and our staff actually enjoys using it. Members love the app too.",
    name: 'Michael Torres',
    title: 'Owner, Power Plate Gym',
    initials: 'MT',
    color: '#a855f7',
    rating: 5,
  },
  {
    quote: "The QR attendance system is genius. We eliminated our front desk bottleneck entirely. Members flow in smoothly and our staff focuses on what actually matters.",
    name: 'Lisa Nakamura',
    title: 'Founder, Zen Athletics',
    initials: 'LN',
    color: '#f59e0b',
    rating: 5,
  },
  {
    quote: "Reporting used to take our manager 3 hours every Monday. Now it's automatic. The dashboard shows everything we need in real time. Game changer.",
    name: 'Robert Chen',
    title: 'General Manager, Peak Performance',
    initials: 'RC',
    color: '#ec4899',
    rating: 5,
  },
  {
    quote: "GymFlow's billing automation recovered over $12,000 in failed payments in the first quarter. That ROI alone makes it a no-brainer for any serious gym owner.",
    name: 'Amanda Foster',
    title: 'CFO, UrbanFit Group',
    initials: 'AF',
    color: '#14b8a6',
    rating: 5,
  },
];

const Stars = ({ count = 5 }) => (
  <div style={{ display:'flex', gap:'2px' }}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
);

export default function TestimonialsSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="testimonials" className="section" style={{ background:'rgba(10,15,30,0.4)' }}>
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        background:'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(34,197,94,0.05) 0%, transparent 55%)',
      }}/>

      <div className="container" style={{ position:'relative' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign:'center', maxWidth:'600px', margin:'0 auto 72px' }}>
          <motion.span
            className="badge"
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            style={{ marginBottom:'20px' }}
          >
            Testimonials
          </motion.span>
          <motion.h2
            className="heading-lg"
            initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.08 }}
            style={{ color:'#f1f5f9', marginBottom:'16px' }}
          >
            Loved by{' '}
            <span className="gradient-text">gym owners worldwide</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.16 }}
            style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.75 }}
          >
            Join 2,500+ fitness businesses who've made the switch to GymFlow.
          </motion.p>
        </div>

        {/* Grid */}
        <div style={{
          display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px',
        }} className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity:0, y:28 }}
              animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.55, delay:0.08 + i*0.07, ease:[0.16,1,0.3,1] }}
              style={{
                background:'rgba(255,255,255,0.025)',
                border:'1px solid rgba(255,255,255,0.07)',
                borderRadius:'20px', padding:'28px',
                position:'relative', overflow:'hidden',
                transition:'all 0.3s ease',
              }}
              whileHover={{ y:-4, borderColor:`${t.color}25`, boxShadow:`0 20px 60px rgba(0,0,0,0.4)` }}
            >
              {/* Top shimmer */}
              <div style={{
                position:'absolute', top:0, left:0, right:0, height:'1px',
                background:`linear-gradient(90deg, transparent, ${t.color}40, transparent)`,
              }}/>

              {/* Stars */}
              <Stars count={t.rating}/>

              {/* Quote */}
              <p style={{
                fontSize:'0.875rem', color:'#94a3b8', lineHeight:1.75,
                marginTop:'16px', marginBottom:'24px', fontStyle:'italic',
              }}>
                "{t.quote}"
              </p>

              {/* Author */}
              <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                <div style={{
                  width:42, height:42, borderRadius:'50%',
                  background:`linear-gradient(135deg, ${t.color}, ${t.color}80)`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'0.8rem', fontWeight:700, color:'#050816',
                  border:`2px solid ${t.color}30`,
                  flexShrink:0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize:'0.875rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.02em' }}>{t.name}</div>
                  <div style={{ fontSize:'0.75rem', color:'#475569', marginTop:'1px' }}>{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .testimonials-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 560px) { .testimonials-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
