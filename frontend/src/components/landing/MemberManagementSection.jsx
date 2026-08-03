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

export default function MemberManagementSection() {
  const { ref, visible } = useInView(0.1);

  const members = [
    { name:'Sarah Johnson', plan:'Elite', status:'Active',    initials:'SJ', color:'#22c55e', progress:87, attendance:'94%' },
    { name:'Marcus Chen',   plan:'Pro',   status:'Active',    initials:'MC', color:'#3b82f6', progress:62, attendance:'76%' },
    { name:'Aisha Patel',   plan:'Basic', status:'At Risk',   initials:'AP', color:'#f59e0b', progress:31, attendance:'42%' },
    { name:'James Moore',   plan:'Elite', status:'Active',    initials:'JM', color:'#22c55e', progress:95, attendance:'98%' },
    { name:'Luna Park',     plan:'Pro',   status:'Inactive',  initials:'LP', color:'#ef4444', progress:15, attendance:'18%' },
  ];

  return (
    <section id="members" className="section">
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>

      <div className="container" style={{ position:'relative' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'center' }} className="members-grid">
          {/* Left: CRM card */}
          <motion.div
            initial={{ opacity:0, x:-30 }}
            animate={visible ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}
            style={{
              background:'rgba(8,12,28,0.97)',
              border:'1px solid rgba(255,255,255,0.08)',
              borderRadius:'20px', overflow:'hidden',
              boxShadow:'0 30px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Header */}
            <div style={{
              padding:'14px 18px',
              borderBottom:'1px solid rgba(255,255,255,0.06)',
              display:'flex', alignItems:'center', justifyContent:'space-between',
              background:'rgba(255,255,255,0.02)',
            }}>
              <span style={{ fontSize:'0.75rem', fontWeight:700, color:'#f1f5f9', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Member Management</span>
              <div style={{ display:'flex', gap:'6px' }}>
                <div style={{ padding:'3px 10px', borderRadius:'5px', background:'rgba(34,197,94,0.1)', border:'1px solid rgba(34,197,94,0.2)', fontSize:'0.6rem', color:'#22c55e', fontWeight:600 }}>All Members</div>
                <div style={{ padding:'3px 10px', borderRadius:'5px', background:'rgba(255,255,255,0.04)', fontSize:'0.6rem', color:'#334155', fontWeight:600 }}>At Risk</div>
              </div>
            </div>

            {/* Columns */}
            <div style={{ padding:'0 18px' }}>
              <div style={{
                display:'grid', gridTemplateColumns:'1.5fr 0.8fr 0.8fr 0.8fr',
                padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,0.04)',
                fontSize:'0.58rem', color:'#1e293b', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em',
              }}>
                <span>Member</span><span>Plan</span><span>Status</span><span>Attendance</span>
              </div>

              {members.map((m, i) => (
                <div key={i} style={{
                  display:'grid', gridTemplateColumns:'1.5fr 0.8fr 0.8fr 0.8fr',
                  padding:'11px 0', borderBottom:'1px solid rgba(255,255,255,0.03)',
                  alignItems:'center',
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'9px' }}>
                    <div style={{
                      width:28, height:28, borderRadius:'50%',
                      background:`linear-gradient(135deg,${m.color}44,${m.color}22)`,
                      border:`1px solid ${m.color}33`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:'0.58rem', fontWeight:700, color:m.color, flexShrink:0,
                    }}>{m.initials}</div>
                    <div>
                      <div style={{ fontSize:'0.72rem', fontWeight:600, color:'#e2e8f0' }}>{m.name}</div>
                      <div style={{ width:'50px', height:'3px', background:'rgba(255,255,255,0.06)', borderRadius:'2px', marginTop:'4px', overflow:'hidden' }}>
                        <div style={{ width:`${m.progress}%`, height:'100%', background:`linear-gradient(90deg,${m.color},${m.color}88)`, borderRadius:'2px' }}/>
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize:'0.65rem', color:'#64748b', fontWeight:500 }}>{m.plan}</span>
                  <span style={{
                    fontSize:'0.6rem', fontWeight:600,
                    color: m.status==='Active' ? '#22c55e' : m.status==='At Risk' ? '#f59e0b' : '#ef4444',
                    background: m.status==='Active' ? 'rgba(34,197,94,0.1)' : m.status==='At Risk' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                    padding:'2px 7px', borderRadius:'4px', width:'fit-content',
                  }}>{m.status}</span>
                  <span style={{ fontSize:'0.7rem', color:'#64748b', fontWeight:500 }}>{m.attendance}</span>
                </div>
              ))}
            </div>

            <div style={{ padding:'14px 18px', background:'rgba(34,197,94,0.04)', borderTop:'1px solid rgba(34,197,94,0.08)' }}>
              <div style={{ fontSize:'0.65rem', color:'#22c55e', fontWeight:600 }}>
                ⚡ AI detected 2 at-risk members — click to view retention suggestions
              </div>
            </div>
          </motion.div>

          {/* Right: Copy */}
          <div ref={ref}>
            <motion.span
              className="badge"
              initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
              style={{ marginBottom:'20px' }}
            >
              Member CRM
            </motion.span>
            <motion.h2
              className="heading-lg"
              initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.08 }}
              style={{ color:'#f1f5f9', marginBottom:'16px' }}
            >
              Know every member,{' '}
              <span className="gradient-text">inside and out</span>
            </motion.h2>
            <motion.p
              initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.16 }}
              style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.8, marginBottom:'32px' }}
            >
              Complete member profiles with health metrics, attendance history, payment records and AI-driven retention scores. Never lose a member again.
            </motion.p>

            {[
              { icon:'🎯', title:'AI Churn Prediction', desc:'Flag at-risk members 30 days before they cancel.' },
              { icon:'📊', title:'360° Profiles',        desc:'Health data, billing, goals, and attendance in one view.' },
              { icon:'🔔', title:'Automated Alerts',     desc:'Smart notifications trigger re-engagement campaigns.' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity:0, x:20 }} animate={visible ? { opacity:1, x:0 } : {}}
                transition={{ delay:0.2 + i*0.1 }}
                style={{
                  display:'flex', gap:'14px', alignItems:'flex-start',
                  marginBottom: i < 2 ? '20px' : '0',
                }}
              >
                <div style={{
                  width:42, height:42, borderRadius:'10px', flexShrink:0,
                  background:'rgba(34,197,94,0.1)', border:'1px solid rgba(34,197,94,0.2)',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem',
                }}>
                  {f.icon}
                </div>
                <div>
                  <div style={{ fontSize:'0.9rem', fontWeight:700, color:'#f1f5f9', marginBottom:'4px', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>{f.title}</div>
                  <div style={{ fontSize:'0.82rem', color:'#64748b', lineHeight:1.6 }}>{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .members-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}
