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

export default function QRAttendanceSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="attendance" className="section" style={{ background:'rgba(10,15,30,0.4)' }}>
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>

      <div className="container" style={{ position:'relative' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'center' }} className="qr-grid">
          {/* Left: copy */}
          <div ref={ref}>
            <motion.span
              className="badge"
              initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
              style={{ marginBottom:'20px' }}
            >
              Hardware Free
            </motion.span>
            <motion.h2
              className="heading-lg"
              initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.08 }}
              style={{ color:'#f1f5f9', marginBottom:'16px' }}
            >
              QR check-ins in{' '}
              <span className="gradient-text">under 2 seconds</span>
            </motion.h2>
            <motion.p
              initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.16 }}
              style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.8, marginBottom:'32px' }}
            >
              Ditch the key fobs and reception queues. Members scan their unique QR code from the GymFlow app and walk straight in. Works on any tablet or smartphone.
            </motion.p>

            {[
              { stat:'0.8s',  label:'Average check-in time' },
              { stat:'99.9%', label:'Scan success rate' },
              { stat:'$0',    label:'Hardware cost' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity:0, x:-20 }} animate={visible ? { opacity:1, x:0 } : {}}
                transition={{ delay:0.2 + i*0.1 }}
                style={{ display:'flex', alignItems:'center', gap:'20px', marginBottom: i<2 ? '20px' : '0' }}
              >
                <div style={{
                  fontSize:'2rem', fontWeight:800, color:'#22c55e',
                  fontFamily:"'Plus Jakarta Sans',sans-serif", letterSpacing:'-0.04em',
                  minWidth:'80px',
                }}>
                  {s.stat}
                </div>
                <div style={{ width:'1px', height:'40px', background:'rgba(34,197,94,0.2)' }}/>
                <div style={{ fontSize:'0.9rem', color:'#64748b', fontWeight:500 }}>{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Right: QR mockup */}
          <motion.div
            initial={{ opacity:0, x:30 }}
            animate={visible ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}
            style={{ display:'flex', justifyContent:'center' }}
          >
            <div style={{
              position:'relative', width:'280px', height:'340px',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              {/* Green glow */}
              <div style={{
                position:'absolute', inset:'-40px', borderRadius:'50%',
                background:'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)',
                filter:'blur(20px)',
              }}/>

              {/* Phone frame */}
              <div style={{
                width:'240px', height:'320px', borderRadius:'24px',
                background:'rgba(8,12,28,0.97)',
                border:'2px solid rgba(255,255,255,0.1)',
                boxShadow:'0 30px 80px rgba(0,0,0,0.6)',
                display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                position:'relative', overflow:'hidden', gap:'16px', padding:'24px',
              }}>
                {/* Status bar */}
                <div style={{
                  position:'absolute', top:'12px', left:0, right:0,
                  display:'flex', justifyContent:'space-between', padding:'0 16px',
                }}>
                  <span style={{ fontSize:'0.6rem', color:'#334155' }}>9:41</span>
                  <div style={{ display:'flex', gap:'4px' }}>
                    {[8,10,12,14].map((h,i) => (
                      <div key={i} style={{ width:3, height:h, background:i<3?'#22c55e':'rgba(255,255,255,0.15)', borderRadius:'1px', alignSelf:'flex-end' }}/>
                    ))}
                  </div>
                </div>

                <div style={{ fontSize:'0.65rem', color:'#334155', marginTop:'24px', fontWeight:600, letterSpacing:'0.04em' }}>GYMFLOW PASS</div>

                {/* QR code visual */}
                <div style={{
                  width:'120px', height:'120px', borderRadius:'12px',
                  background:'#f1f5f9', padding:'10px', position:'relative',
                }}>
                  {/* QR pattern */}
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:'1.5px', width:'100%', height:'100%' }}>
                    {Array.from({length:49}).map((_,i) => {
                      const corners = [0,1,2,7,8,9,14,15,16,32,33,34,39,40,41,46,47,48];
                      const center = [3,5,17,19,24,29,31,43,45];
                      const isCorner = corners.includes(i);
                      const isCenter = center.includes(i);
                      const rand = ((i*17+13)%7) < 3;
                      return (
                        <div key={i} style={{
                          background: (isCorner||isCenter||rand) ? '#050816' : 'transparent',
                          borderRadius: isCorner ? '1px' : '0',
                        }}/>
                      );
                    })}
                  </div>
                  {/* Center logo */}
                  <div style={{
                    position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
                    width:'22px', height:'22px', borderRadius:'5px',
                    background:'linear-gradient(135deg,#22c55e,#16a34a)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      <path d="M4 8h4v8H4zM10 4h4v16h-4zM16 10h4v6h-4z" fill="#050816"/>
                    </svg>
                  </div>
                </div>

                {/* Member info */}
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'0.8rem', fontWeight:700, color:'#f1f5f9', fontFamily:"'Plus Jakarta Sans',sans-serif" }}>Sarah Johnson</div>
                  <div style={{ fontSize:'0.62rem', color:'#22c55e', fontWeight:600, marginTop:'2px' }}>Elite Member</div>
                </div>

                {/* Scan button */}
                <div style={{
                  padding:'8px 20px', borderRadius:'999px',
                  background:'linear-gradient(135deg,#22c55e,#16a34a)',
                  fontSize:'0.7rem', fontWeight:700, color:'#050816',
                  boxShadow:'0 4px 14px rgba(34,197,94,0.35)',
                }}>
                  ✓ Ready to Scan
                </div>
              </div>

              {/* Floating success toast */}
              <motion.div
                animate={{ y:[0,-6,0] }}
                transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }}
                style={{
                  position:'absolute', bottom:'-20px', right:'-30px',
                  background:'rgba(34,197,94,0.12)', border:'1px solid rgba(34,197,94,0.25)',
                  borderRadius:'12px', padding:'10px 14px',
                  display:'flex', alignItems:'center', gap:'8px',
                  backdropFilter:'blur(10px)',
                }}
              >
                <div style={{ width:20, height:20, borderRadius:'50%', background:'#22c55e', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#050816" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <div style={{ fontSize:'0.65rem', fontWeight:700, color:'#22c55e' }}>Check-in Success</div>
                  <div style={{ fontSize:'0.58rem', color:'#475569' }}>0.7s scan time</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .qr-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}
