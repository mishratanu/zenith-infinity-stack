import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/* ─── Mini bar-chart component ────────────────────────────── */
const BarChart = ({ data, color = '#22c55e', height = 56 }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height }}>
    {data.map((v, i) => (
      <div
        key={i}
        style={{
          flex: 1,
          height: `${v}%`,
          background: `linear-gradient(180deg, ${color} 0%, ${color}55 100%)`,
          borderRadius: '2px 2px 0 0',
          opacity: i === data.length - 1 ? 1 : 0.65 + i * 0.04,
          transition: 'height 0.4s ease',
        }}
      />
    ))}
  </div>
);

/* ─── Mini sparkline ───────────────────────────────────────── */
const Sparkline = ({ points, color = '#22c55e', w = 100, h = 36 }) => {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const pts = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((p - min) / range) * h;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polyline
        points={`0,${h} ${pts} ${w},${h}`}
        fill={`url(#sg-${color.replace('#','')})`}
        stroke="none"
      />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/* ─── Dashboard Mockup ─────────────────────────────────────── */
const DashboardMockup = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 2000);
    return () => clearInterval(id);
  }, []);

  const revenueData = [42, 55, 48, 62, 58, 74, 68, 80, 72, 89, 84, 95];
  const attendanceData = [65, 72, 58, 80, 74, 88, 70, 92, 85, 76, 90, 83];
  const barData = [40, 65, 50, 75, 60, 85, 70];

  return (
    <motion.div
      className="animate-float"
      style={{
        background: 'rgba(8,12,28,0.96)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04), 0 0 80px rgba(34,197,94,0.06)',
        width: '100%',
        maxWidth: '580px',
        position: 'relative',
      }}
    >
      {/* Window chrome */}
      <div style={{
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <div style={{ display:'flex', gap:'6px' }}>
          {['#ff5f57','#ffbd2e','#28c840'].map((c,i) => (
            <div key={i} style={{ width:10, height:10, borderRadius:'50%', background:c, opacity:0.8 }}/>
          ))}
        </div>
        <div style={{
          flex:1, textAlign:'center',
          fontSize:'0.72rem', color:'#475569',
          fontFamily:'Inter, monospace',
        }}>
          gymflow.app/dashboard
        </div>
        <div style={{ display:'flex', gap:'4px' }}>
          <div style={{ width:16, height:16, borderRadius:'4px', background:'rgba(34,197,94,0.12)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'#22c55e', animation:'blink 1.5s ease-in-out infinite' }}/>
          </div>
        </div>
      </div>

      {/* Dashboard body */}
      <div style={{ padding:'16px', display:'flex', flexDirection:'column', gap:'12px' }}>

        {/* Top stats row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'8px' }}>
          {[
            { label:'Total Members', val:'2,847', change:'+12%', color:'#22c55e' },
            { label:'Revenue',       val:'$48.2K', change:'+8.4%', color:'#3b82f6' },
            { label:'Attendance',    val:'94.2%', change:'+3.1%', color:'#a855f7' },
            { label:'Active Plans',  val:'1,204', change:'+5.7%', color:'#f59e0b' },
          ].map(s => (
            <div key={s.label} style={{
              background:'rgba(255,255,255,0.04)',
              border:'1px solid rgba(255,255,255,0.06)',
              borderRadius:'10px',
              padding:'10px',
            }}>
              <div style={{ fontSize:'0.6rem', color:'#475569', marginBottom:'4px', fontWeight:500 }}>{s.label}</div>
              <div style={{ fontSize:'0.9rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.03em' }}>{s.val}</div>
              <div style={{ fontSize:'0.6rem', color:s.color, marginTop:'2px', fontWeight:600 }}>{s.change}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:'8px' }}>
          {/* Revenue chart */}
          <div style={{
            background:'rgba(255,255,255,0.03)',
            border:'1px solid rgba(255,255,255,0.06)',
            borderRadius:'12px',
            padding:'14px',
          }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'10px' }}>
              <div>
                <div style={{ fontSize:'0.65rem', color:'#475569', fontWeight:500 }}>Monthly Revenue</div>
                <div style={{ fontSize:'1rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.04em' }}>$48,200</div>
              </div>
              <span style={{ fontSize:'0.6rem', background:'rgba(34,197,94,0.12)', color:'#22c55e', padding:'2px 7px', borderRadius:'999px', fontWeight:600 }}>↑ 8.4%</span>
            </div>
            <Sparkline points={revenueData} color="#22c55e" w={160} h={44}/>
          </div>

          {/* Bar chart */}
          <div style={{
            background:'rgba(255,255,255,0.03)',
            border:'1px solid rgba(255,255,255,0.06)',
            borderRadius:'12px',
            padding:'14px',
          }}>
            <div style={{ fontSize:'0.65rem', color:'#475569', fontWeight:500, marginBottom:'4px' }}>Weekly Check-ins</div>
            <div style={{ fontSize:'1rem', fontWeight:700, color:'#f1f5f9', letterSpacing:'-0.04em', marginBottom:'8px' }}>1,482</div>
            <BarChart data={barData} color="#3b82f6" height={44}/>
          </div>
        </div>

        {/* Members + Notifications row */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px' }}>
          {/* Member list */}
          <div style={{
            background:'rgba(255,255,255,0.03)',
            border:'1px solid rgba(255,255,255,0.06)',
            borderRadius:'12px',
            padding:'12px',
          }}>
            <div style={{ fontSize:'0.65rem', color:'#475569', fontWeight:600, marginBottom:'8px', textTransform:'uppercase', letterSpacing:'0.05em' }}>Recent Members</div>
            {[
              { name:'Sarah Johnson', tag:'Premium', color:'#22c55e' },
              { name:'Marcus Chen',   tag:'Basic',   color:'#3b82f6' },
              { name:'Aisha Patel',   tag:'Elite',   color:'#a855f7' },
            ].map((m,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'5px 0', borderBottom: i<2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                <div style={{
                  width:26, height:26, borderRadius:'50%',
                  background: `linear-gradient(135deg, ${m.color}44, ${m.color}22)`,
                  border:`1px solid ${m.color}33`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'0.6rem', fontWeight:700, color:m.color, flexShrink:0,
                }}>
                  {m.name.split(' ').map(w=>w[0]).join('')}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:'0.65rem', fontWeight:600, color:'#e2e8f0', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{m.name}</div>
                </div>
                <span style={{ fontSize:'0.55rem', background:`${m.color}18`, color:m.color, padding:'1px 5px', borderRadius:'4px', fontWeight:600, flexShrink:0 }}>{m.tag}</span>
              </div>
            ))}
          </div>

          {/* Notifications */}
          <div style={{
            background:'rgba(255,255,255,0.03)',
            border:'1px solid rgba(255,255,255,0.06)',
            borderRadius:'12px',
            padding:'12px',
          }}>
            <div style={{ fontSize:'0.65rem', color:'#475569', fontWeight:600, marginBottom:'8px', textTransform:'uppercase', letterSpacing:'0.05em' }}>Live Activity</div>
            {[
              { msg:'New member joined Elite plan', time:'2m ago', dot:'#22c55e' },
              { msg:'Payment processed: $149', time:'5m ago', dot:'#3b82f6' },
              { msg:'Trainer slot booked: 6PM', time:'8m ago', dot:'#f59e0b' },
            ].map((n,i) => (
              <div key={i} style={{ display:'flex', gap:'7px', padding:'5px 0', borderBottom: i<2 ? '1px solid rgba(255,255,255,0.04)' : 'none', alignItems:'flex-start' }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:n.dot, marginTop:'4px', flexShrink:0, boxShadow:`0 0 6px ${n.dot}80` }}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:'0.6rem', color:'#cbd5e1', lineHeight:1.4 }}>{n.msg}</div>
                  <div style={{ fontSize:'0.55rem', color:'#475569', marginTop:'1px' }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar strip */}
        <div style={{
          background:'rgba(255,255,255,0.03)',
          border:'1px solid rgba(255,255,255,0.06)',
          borderRadius:'12px',
          padding:'12px',
          display:'flex',
          gap:'6px',
          alignItems:'center',
        }}>
          <div style={{ fontSize:'0.6rem', color:'#475569', fontWeight:600, marginRight:'4px', whiteSpace:'nowrap' }}>This Week</div>
          {['M','T','W','T','F','S','S'].map((d,i) => (
            <div key={i} style={{
              flex:1, textAlign:'center',
              padding:'6px 4px',
              borderRadius:'8px',
              background: i===2 ? 'rgba(34,197,94,0.15)' : 'transparent',
              border: i===2 ? '1px solid rgba(34,197,94,0.3)' : '1px solid transparent',
            }}>
              <div style={{ fontSize:'0.55rem', color: i===2 ? '#22c55e' : '#475569', fontWeight:600 }}>{d}</div>
              <div style={{ fontSize:'0.65rem', fontWeight:700, color: i===2 ? '#22c55e' : '#64748b', marginTop:'2px' }}>{i+18}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Green bottom glow */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:'60px', pointerEvents:'none',
        background:'linear-gradient(0deg, rgba(34,197,94,0.04) 0%, transparent 100%)',
      }}/>
    </motion.div>
  );
};

/* ─── Counter animation ────────────────────────────────────── */
const Counter = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const observed = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true;
        const startTime = performance.now();
        const update = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
      }
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ─── Hero Section ─────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Grid bg */}
      <div
        className="grid-bg"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
        }}
      />

      {/* Green top glow */}
      <div style={{
        position:'absolute', top:'-10%', left:'50%', transform:'translateX(-50%)',
        width:'900px', height:'500px', pointerEvents:'none',
        background:'radial-gradient(ellipse at center, rgba(34,197,94,0.12) 0%, transparent 65%)',
        filter:'blur(2px)',
      }}/>

      {/* Side orbs */}
      <div className="orb orb-green" style={{ top:'20%', left:'-8%', width:'500px', height:'500px' }}/>
      <div className="orb orb-blue"  style={{ bottom:'10%', right:'-5%', width:'400px', height:'400px' }}/>

      <div className="container" style={{ position:'relative', zIndex:1, paddingTop:'40px', paddingBottom:'80px' }}>
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 1fr',
          gap:'60px',
          alignItems:'center',
        }}
        className="hero-grid"
        >
          {/* Left column */}
          <motion.div
            initial={{ opacity:0, y:30 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}
          >
            {/* Badge */}
            <div className="badge" style={{ marginBottom:'24px' }}>
              <div style={{
                width:7, height:7, borderRadius:'50%', background:'#22c55e',
                boxShadow:'0 0 8px rgba(34,197,94,0.8)',
                animation:'blink 1.5s ease-in-out infinite',
              }}/>
              AI-Powered Platform
            </div>

            {/* Headline */}
            <h1
              className="heading-xl"
              style={{ color:'#f1f5f9', marginBottom:'16px' }}
            >
              The Complete{' '}
              <span className="gradient-text">AI Platform</span>
              {' '}for Modern Gyms
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize:'1.05rem',
              color:'#64748b',
              lineHeight:1.8,
              marginBottom:'36px',
              maxWidth:'480px',
              fontWeight:400,
            }}>
              GymFlow helps gyms automate memberships, attendance, billing, trainer scheduling and analytics with AI-powered insights.
            </p>

            {/* CTA Buttons */}
            <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'48px' }}>
              <Link to="/register" className="btn-primary" style={{ padding:'13px 26px', fontSize:'0.95rem' }}>
                Start Free Trial
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <button
                className="btn-secondary"
                style={{ padding:'13px 26px', fontSize:'0.95rem' }}
                onClick={() => document.querySelector('#dashboard')?.scrollIntoView({ behavior:'smooth' })}
              >
                <div style={{
                  width:30, height:30, borderRadius:'50%',
                  background:'rgba(34,197,94,0.1)',
                  border:'1px solid rgba(34,197,94,0.25)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#22c55e">
                    <polygon points="5,3 19,12 5,21"/>
                  </svg>
                </div>
                Watch Demo
              </button>
            </div>

            {/* Stats strip */}
            <div style={{
              display:'flex', gap:'32px', flexWrap:'wrap',
              paddingTop:'32px',
              borderTop:'1px solid rgba(255,255,255,0.06)',
            }}>
              {[
                { val:2500, suffix:'+', label:'Gyms' },
                { val:1200000, suffix:'+', label:'Members' },
                { val:99.9, suffix:'%', label:'Uptime', isFloat:true },
                { val:34, suffix:'%', label:'Revenue ↑' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{
                    fontSize:'1.6rem', fontWeight:800,
                    color:'#f1f5f9', letterSpacing:'-0.04em',
                    fontFamily:"'Plus Jakarta Sans', sans-serif",
                  }}>
                    {s.isFloat ? '99.9%' : <><Counter target={s.val} suffix={s.suffix}/></>}
                  </div>
                  <div style={{ fontSize:'0.78rem', color:'#475569', fontWeight:500, marginTop:'2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column – Dashboard mockup */}
          <motion.div
            initial={{ opacity:0, x:40 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:0.8, delay:0.2, ease:[0.16,1,0.3,1] }}
            style={{ display:'flex', justifyContent:'center' }}
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
        @media (max-width: 600px) {
          .hero-grid { gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
