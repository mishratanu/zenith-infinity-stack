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

const PLANS = [
  {
    type: 'Weight Loss',
    emoji: '🔥',
    color: '#ef4444',
    calories: 1800,
    protein: 150,
    schedule: ['Mon: HIIT 45m', 'Wed: Cardio 60m', 'Fri: Circuit 40m', 'Sun: Yoga 30m'],
    progress: 72,
  },
  {
    type: 'Muscle Gain',
    emoji: '💪',
    color: '#22c55e',
    calories: 3200,
    protein: 220,
    schedule: ['Mon: Push Day', 'Tue: Pull Day', 'Thu: Legs', 'Sat: Full Body'],
    progress: 88,
  },
  {
    type: 'Endurance',
    emoji: '🏃',
    color: '#3b82f6',
    calories: 2400,
    protein: 160,
    schedule: ['Tue: Run 5K', 'Thu: Swim 40m', 'Sat: Bike 30m', 'Sun: Rest'],
    progress: 64,
  },
];

export default function WorkoutDietSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="plans" className="section">
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>

      <div className="container" style={{ position:'relative' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign:'center', maxWidth:'600px', margin:'0 auto 72px' }}>
          <motion.span
            className="badge"
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            style={{ marginBottom:'20px' }}
          >
            AI Plans
          </motion.span>
          <motion.h2
            className="heading-lg"
            initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.08 }}
            style={{ color:'#f1f5f9', marginBottom:'16px' }}
          >
            Personalized plans,{' '}
            <span className="gradient-text">generated instantly</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.16 }}
            style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.75 }}
          >
            Our AI creates tailored workout and nutrition plans for each member based on their goals, fitness level, and schedule.
          </motion.p>
        </div>

        {/* Plan Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px' }} className="workout-grid">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.type}
              initial={{ opacity:0, y:28 }}
              animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.55, delay:0.1 + i*0.1, ease:[0.16,1,0.3,1] }}
              style={{
                background:'rgba(255,255,255,0.025)',
                border:'1px solid rgba(255,255,255,0.07)',
                borderRadius:'20px', overflow:'hidden',
                transition:'all 0.3s ease', position:'relative',
              }}
              whileHover={{ y:-4, borderColor:`${plan.color}30` }}
            >
              {/* Top accent */}
              <div style={{ height:'3px', background:`linear-gradient(90deg, ${plan.color}, ${plan.color}44)` }}/>

              <div style={{ padding:'24px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px' }}>
                  <div style={{
                    width:44, height:44, borderRadius:'12px',
                    background:`${plan.color}15`, border:`1px solid ${plan.color}25`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:'1.2rem',
                  }}>
                    {plan.emoji}
                  </div>
                  <div>
                    <div style={{ fontSize:'0.95rem', fontWeight:700, color:'#f1f5f9', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{plan.type}</div>
                    <div style={{ fontSize:'0.7rem', color:'#475569', marginTop:'1px', fontWeight:500 }}>AI Generated Plan</div>
                  </div>
                </div>

                {/* Macros */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginBottom:'16px' }}>
                  <div style={{ background:'rgba(255,255,255,0.03)', borderRadius:'10px', padding:'10px' }}>
                    <div style={{ fontSize:'1rem', fontWeight:700, color:plan.color, letterSpacing:'-0.03em' }}>{plan.calories.toLocaleString()}</div>
                    <div style={{ fontSize:'0.6rem', color:'#334155', marginTop:'1px' }}>kcal/day</div>
                  </div>
                  <div style={{ background:'rgba(255,255,255,0.03)', borderRadius:'10px', padding:'10px' }}>
                    <div style={{ fontSize:'1rem', fontWeight:700, color:plan.color, letterSpacing:'-0.03em' }}>{plan.protein}g</div>
                    <div style={{ fontSize:'0.6rem', color:'#334155', marginTop:'1px' }}>protein/day</div>
                  </div>
                </div>

                {/* Schedule */}
                <div style={{ marginBottom:'16px' }}>
                  <div style={{ fontSize:'0.6rem', color:'#1e293b', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'8px' }}>Weekly Schedule</div>
                  {plan.schedule.map((s, j) => (
                    <div key={j} style={{
                      display:'flex', alignItems:'center', gap:'8px',
                      padding:'5px 0', borderBottom: j<plan.schedule.length-1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                    }}>
                      <div style={{ width:5, height:5, borderRadius:'50%', background:plan.color, opacity:0.7, flexShrink:0 }}/>
                      <span style={{ fontSize:'0.72rem', color:'#64748b' }}>{s}</span>
                    </div>
                  ))}
                </div>

                {/* Progress */}
                <div>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
                    <span style={{ fontSize:'0.62rem', color:'#334155', fontWeight:600 }}>Member adherence</span>
                    <span style={{ fontSize:'0.62rem', color:plan.color, fontWeight:700 }}>{plan.progress}%</span>
                  </div>
                  <div style={{ height:'4px', background:'rgba(255,255,255,0.05)', borderRadius:'2px', overflow:'hidden' }}>
                    <div style={{ width:`${plan.progress}%`, height:'100%', background:`linear-gradient(90deg,${plan.color},${plan.color}88)`, borderRadius:'2px' }}/>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity:0, y:20 }}
          animate={visible ? { opacity:1, y:0 } : {}}
          transition={{ delay:0.5 }}
          style={{ textAlign:'center', marginTop:'48px' }}
        >
          <div style={{
            display:'inline-flex', alignItems:'center', gap:'12px',
            padding:'14px 28px', borderRadius:'14px',
            background:'rgba(34,197,94,0.06)', border:'1px solid rgba(34,197,94,0.18)',
          }}>
            <span style={{ fontSize:'1.2rem' }}>🤖</span>
            <span style={{ fontSize:'0.9rem', color:'#94a3b8' }}>
              AI generates a new personalized plan in{' '}
              <strong style={{ color:'#22c55e' }}>&lt; 30 seconds</strong>
            </span>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .workout-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 560px) { .workout-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
