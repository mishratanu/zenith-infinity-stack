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

const TRAINERS = [
  {
    initials: 'MK',
    name: 'Marcus King',
    specialty: 'Strength & Conditioning',
    exp: '8 years',
    rating: 4.9,
    members: 42,
    color: '#22c55e',
    tags: ['HIIT', 'Powerlifting', 'Sports'],
  },
  {
    initials: 'AP',
    name: 'Aisha Patel',
    specialty: 'Yoga & Mindfulness',
    exp: '6 years',
    rating: 4.8,
    members: 38,
    color: '#a855f7',
    tags: ['Yoga', 'Pilates', 'Meditation'],
  },
  {
    initials: 'JR',
    name: 'James Rodriguez',
    specialty: 'Cardio & Endurance',
    exp: '10 years',
    rating: 4.9,
    members: 55,
    color: '#3b82f6',
    tags: ['Running', 'Cycling', 'CrossFit'],
  },
];

export default function TrainersSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="trainers" className="section" style={{ background: 'rgba(10,15,30,0.4)' }}>
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        background:'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(34,197,94,0.05) 0%, transparent 60%)',
      }}/>

      <div className="container" style={{ position:'relative' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign:'center', maxWidth:'600px', margin:'0 auto 72px' }}>
          <motion.span
            className="badge"
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            style={{ marginBottom:'20px' }}
          >
            Expert Trainers
          </motion.span>
          <motion.h2
            className="heading-lg"
            initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.08 }}
            style={{ color:'#f1f5f9', marginBottom:'16px' }}
          >
            World-class coaches,{' '}
            <span className="gradient-text">managed effortlessly</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.16 }}
            style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.75 }}
          >
            GymFlow gives your trainers beautiful tools to manage schedules, track progress, and delight members.
          </motion.p>
        </div>

        {/* Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px' }} className="trainers-grid">
          {TRAINERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity:0, y:28 }}
              animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.55, delay:0.1 + i*0.09, ease:[0.16,1,0.3,1] }}
              style={{
                background:'rgba(255,255,255,0.025)',
                border:'1px solid rgba(255,255,255,0.07)',
                borderRadius:'20px',
                padding:'28px',
                position:'relative',
                overflow:'hidden',
                transition:'all 0.3s ease',
                cursor:'default',
              }}
              whileHover={{ y: -4, borderColor: `${t.color}33` }}
            >
              {/* Top shimmer */}
              <div style={{
                position:'absolute', top:0, left:0, right:0, height:'1px',
                background:`linear-gradient(90deg, transparent, ${t.color}50, transparent)`,
              }}/>

              {/* Avatar + name */}
              <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'20px' }}>
                <div style={{
                  width:52, height:52, borderRadius:'50%',
                  background:`linear-gradient(135deg, ${t.color} 0%, ${t.color}88 100%)`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'0.9rem', fontWeight:700, color:'#050816',
                  border:`2px solid ${t.color}40`,
                  boxShadow:`0 4px 14px ${t.color}30`,
                  flexShrink:0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize:'0.95rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.02em', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{t.name}</div>
                  <div style={{ fontSize:'0.75rem', color:t.color, fontWeight:500, marginTop:'2px' }}>{t.specialty}</div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px', marginBottom:'16px' }}>
                {[
                  { label:'Experience', val:t.exp },
                  { label:'Members', val:t.members },
                  { label:'Rating', val:`⭐ ${t.rating}` },
                ].map(s => (
                  <div key={s.label} style={{
                    background:'rgba(255,255,255,0.03)', borderRadius:'10px', padding:'10px 8px', textAlign:'center',
                  }}>
                    <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#f1f5f9' }}>{s.val}</div>
                    <div style={{ fontSize:'0.58rem', color:'#334155', marginTop:'2px' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
                {t.tags.map(tag => (
                  <span key={tag} style={{
                    padding:'3px 9px', borderRadius:'999px', fontSize:'0.65rem', fontWeight:600,
                    background:`${t.color}14`, color:t.color,
                    border:`1px solid ${t.color}25`,
                  }}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .trainers-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 560px) { .trainers-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
