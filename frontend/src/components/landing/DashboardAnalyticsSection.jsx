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

const Sparkline = ({ points, color = '#22c55e', w = 120, h = 40 }) => {
  const max = Math.max(...points), min = Math.min(...points);
  const range = max - min || 1;
  const pts = points.map((p, i) => `${(i / (points.length - 1)) * w},${h - ((p - min) / range) * h}`).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

const BarChart = ({ data, color }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '40px' }}>
    {data.map((v, i) => (
      <div key={i} style={{
        flex: 1, height: `${v}%`,
        background: `linear-gradient(180deg, ${color} 0%, ${color}50 100%)`,
        borderRadius: '2px 2px 0 0',
        opacity: 0.5 + (i / data.length) * 0.5,
      }}/>
    ))}
  </div>
);

export default function DashboardAnalyticsSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="dashboard" className="section">
      <div className="section-divider" style={{ position: 'absolute', top: 0, left: '10%', right: '10%' }}/>

      <div className="container" style={{ position: 'relative' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 72px' }}>
          <motion.span
            className="badge"
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ duration:0.5 }}
            style={{ marginBottom:'20px' }}
          >
            Analytics
          </motion.span>
          <motion.h2
            className="heading-lg"
            initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ duration:0.6, delay:0.08 }}
            style={{ color:'#f1f5f9', marginBottom:'16px' }}
          >
            Real-time insights that{' '}
            <span className="gradient-text">drive growth</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ duration:0.5, delay:0.16 }}
            style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.75 }}
          >
            Beautiful dashboards give you instant visibility into every metric that matters for your gym's success.
          </motion.p>
        </div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity:0, y:40 }}
          animate={visible ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8, delay:0.2, ease:[0.16,1,0.3,1] }}
        >
          {/* Laptop frame */}
          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            position: 'relative',
          }}>
            {/* Screen glow */}
            <div style={{
              position: 'absolute', inset: '-30px', zIndex: 0, pointerEvents: 'none',
              background: 'radial-gradient(ellipse at 50% 40%, rgba(34,197,94,0.1) 0%, transparent 60%)',
              filter: 'blur(30px)',
            }}/>

            {/* Laptop top (screen) */}
            <div style={{
              background: 'rgba(8,12,28,0.97)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px 16px 0 0',
              overflow: 'hidden',
              position: 'relative', zIndex: 1,
              boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
            }}>
              {/* Menu bar */}
              <div style={{
                background: 'rgba(255,255,255,0.025)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                padding: '10px 18px',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <div style={{ display:'flex', gap:'6px' }}>
                  {['#ff5f57','#ffbd2e','#28c840'].map((c,i) => (
                    <div key={i} style={{ width:9, height:9, borderRadius:'50%', background:c, opacity:0.8 }}/>
                  ))}
                </div>
                <div style={{ flex:1, display:'flex', justifyContent:'center' }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius:'6px', padding:'3px 14px', fontSize:'0.7rem', color:'#334155',
                    fontFamily:'Inter, monospace',
                  }}>
                    app.gymflow.io/analytics
                  </div>
                </div>
              </div>

              {/* Sidebar + content */}
              <div style={{ display:'flex', minHeight:'420px' }}>
                {/* Sidebar */}
                <div style={{
                  width: '180px', flexShrink: 0,
                  background: 'rgba(255,255,255,0.02)',
                  borderRight: '1px solid rgba(255,255,255,0.05)',
                  padding: '20px 12px',
                  display:'flex', flexDirection:'column', gap:'4px',
                }}>
                  <div style={{
                    display:'flex', alignItems:'center', gap:'8px',
                    padding: '8px 10px', borderRadius:'8px',
                    background: 'rgba(34,197,94,0.1)',
                    border: '1px solid rgba(34,197,94,0.2)',
                    marginBottom: '16px',
                  }}>
                    <div style={{ width:22, height:22, borderRadius:'6px', background:'linear-gradient(135deg,#22c55e,#16a34a)', display:'flex',alignItems:'center',justifyContent:'center' }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M4 8h4v8H4zM10 4h4v16h-4zM16 10h4v6h-4z" fill="#050816"/></svg>
                    </div>
                    <span style={{ fontSize:'0.75rem', fontWeight:700, color:'#22c55e', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>GymFlow</span>
                  </div>
                  {[
                    { icon:'📊', label:'Analytics', active:true },
                    { icon:'👥', label:'Members',   active:false },
                    { icon:'📅', label:'Schedule',  active:false },
                    { icon:'💰', label:'Revenue',   active:false },
                    { icon:'🏋️', label:'Trainers',  active:false },
                    { icon:'⚙️', label:'Settings',  active:false },
                  ].map(item => (
                    <div key={item.label} style={{
                      display:'flex', alignItems:'center', gap:'8px',
                      padding:'7px 10px', borderRadius:'8px',
                      background: item.active ? 'rgba(255,255,255,0.06)' : 'transparent',
                      cursor:'default',
                    }}>
                      <span style={{ fontSize:'0.75rem' }}>{item.icon}</span>
                      <span style={{ fontSize:'0.75rem', color: item.active ? '#f1f5f9' : '#334155', fontWeight: item.active ? 600 : 400 }}>{item.label}</span>
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div style={{ flex:1, padding:'20px', display:'flex', flexDirection:'column', gap:'14px', overflowX:'hidden' }}>
                  {/* Top metrics */}
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'10px' }}>
                    {[
                      { label:'Revenue',  val:'$48.2K', delta:'+8.4%',  color:'#22c55e', data:[40,55,48,62,58,74,68,80] },
                      { label:'Members',  val:'2,847',  delta:'+12%',   color:'#3b82f6', data:[60,70,65,80,75,90,88,95] },
                      { label:'Attendance',val:'94.2%', delta:'+3.1%',  color:'#a855f7', data:[70,75,72,85,80,88,84,90] },
                      { label:'Plans',    val:'1,204',  delta:'+5.7%',  color:'#f59e0b', data:[50,60,55,68,64,72,70,78] },
                    ].map(m => (
                      <div key={m.label} style={{
                        background:'rgba(255,255,255,0.03)',
                        border:`1px solid rgba(255,255,255,0.06)`,
                        borderRadius:'10px', padding:'12px',
                      }}>
                        <div style={{ fontSize:'0.6rem', color:'#334155', fontWeight:500, marginBottom:'4px' }}>{m.label}</div>
                        <div style={{ fontSize:'0.9rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.03em' }}>{m.val}</div>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginTop:'8px' }}>
                          <span style={{ fontSize:'0.58rem', color:m.color, fontWeight:600 }}>{m.delta}</span>
                          <Sparkline points={m.data} color={m.color} w={50} h={22}/>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Charts */}
                  <div style={{ display:'grid', gridTemplateColumns:'1.8fr 1fr', gap:'12px', flex:1 }}>
                    {/* Revenue chart */}
                    <div style={{
                      background:'rgba(255,255,255,0.025)',
                      border:'1px solid rgba(255,255,255,0.06)',
                      borderRadius:'12px', padding:'16px',
                    }}>
                      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'12px' }}>
                        <div>
                          <div style={{ fontSize:'0.65rem', color:'#334155', fontWeight:500 }}>Revenue Overview</div>
                          <div style={{ fontSize:'1.1rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.04em' }}>$48,200 <span style={{ fontSize:'0.7rem', color:'#22c55e', fontWeight:600 }}>↑ 8.4%</span></div>
                        </div>
                        <div style={{ display:'flex', gap:'6px' }}>
                          {['1W','1M','3M','1Y'].map((t,i) => (
                            <div key={t} style={{
                              padding:'2px 7px', borderRadius:'5px', fontSize:'0.58rem', fontWeight:600,
                              background: i===1 ? 'rgba(34,197,94,0.12)' : 'transparent',
                              color: i===1 ? '#22c55e' : '#334155',
                              border: i===1 ? '1px solid rgba(34,197,94,0.2)' : 'none',
                            }}>{t}</div>
                          ))}
                        </div>
                      </div>
                      <BarChart data={[42,55,48,62,58,74,68,80,72,89,84,95]} color="#22c55e"/>
                      <div style={{ display:'flex', justifyContent:'space-between', marginTop:'6px' }}>
                        {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => (
                          <span key={m} style={{ fontSize:'0.5rem', color:'#1e293b' }}>{m}</span>
                        ))}
                      </div>
                    </div>

                    {/* Right mini charts */}
                    <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                      <div style={{
                        background:'rgba(255,255,255,0.025)',
                        border:'1px solid rgba(255,255,255,0.06)',
                        borderRadius:'10px', padding:'12px', flex:1,
                      }}>
                        <div style={{ fontSize:'0.62rem', color:'#334155', fontWeight:500, marginBottom:'4px' }}>Attendance Rate</div>
                        <div style={{ fontSize:'1rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.03em', marginBottom:'8px' }}>94.2%</div>
                        <div style={{ background:'rgba(255,255,255,0.04)', borderRadius:'4px', height:'6px', overflow:'hidden' }}>
                          <div style={{ width:'94.2%', height:'100%', background:'linear-gradient(90deg,#22c55e,#4ade80)', borderRadius:'4px' }}/>
                        </div>
                      </div>
                      <div style={{
                        background:'rgba(255,255,255,0.025)',
                        border:'1px solid rgba(255,255,255,0.06)',
                        borderRadius:'10px', padding:'12px', flex:1,
                      }}>
                        <div style={{ fontSize:'0.62rem', color:'#334155', fontWeight:500, marginBottom:'4px' }}>Member Retention</div>
                        <div style={{ fontSize:'1rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.03em', marginBottom:'8px' }}>87.5%</div>
                        <Sparkline points={[70,74,72,78,75,80,79,84,82,87]} color="#3b82f6" w={100} h={28}/>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop base */}
            <div style={{
              height: '18px',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
              borderRadius: '0 0 4px 4px',
              position: 'relative', zIndex: 1,
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
            }}/>
            <div style={{
              height: '6px', width: '55%', margin: '0 auto',
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '0 0 8px 8px',
            }}/>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
