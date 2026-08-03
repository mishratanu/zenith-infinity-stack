import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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
    name: 'Starter',
    price: 49,
    description: 'Perfect for independent gyms and personal training studios.',
    color: '#64748b',
    features: [
      { text: 'Up to 100 members',     included: true },
      { text: '1 location',            included: true },
      { text: 'QR attendance',         included: true },
      { text: 'Basic analytics',       included: true },
      { text: 'Automated billing',     included: true },
      { text: 'AI insights',           included: false },
      { text: 'Custom branding',       included: false },
      { text: 'Priority support',      included: false },
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Pro',
    price: 129,
    description: 'For growing gym chains with multiple locations.',
    color: '#22c55e',
    features: [
      { text: 'Up to 1,000 members',   included: true },
      { text: 'Up to 5 locations',     included: true },
      { text: 'QR attendance',         included: true },
      { text: 'Advanced analytics',    included: true },
      { text: 'Automated billing',     included: true },
      { text: 'AI insights & churn prediction', included: true },
      { text: 'Custom branding',       included: true },
      { text: 'Priority support',      included: false },
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 299,
    description: 'For large gym networks that demand the very best.',
    color: '#3b82f6',
    features: [
      { text: 'Unlimited members',     included: true },
      { text: 'Unlimited locations',   included: true },
      { text: 'QR + biometric access', included: true },
      { text: 'Custom dashboards',     included: true },
      { text: 'Automated billing + tax',included: true },
      { text: 'Full AI suite',         included: true },
      { text: 'White-label branding',  included: true },
      { text: 'Dedicated 24/7 support',included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function PricingSection() {
  const { ref, visible } = useInView(0.1);
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="section">
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none',
        background:'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(34,197,94,0.06) 0%, transparent 60%)',
      }}/>

      <div className="container" style={{ position:'relative' }}>
        {/* Header */}
        <div ref={ref} style={{ textAlign:'center', maxWidth:'600px', margin:'0 auto 56px' }}>
          <motion.span
            className="badge"
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            style={{ marginBottom:'20px' }}
          >
            Simple Pricing
          </motion.span>
          <motion.h2
            className="heading-lg"
            initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.08 }}
            style={{ color:'#f1f5f9', marginBottom:'16px' }}
          >
            Transparent pricing,{' '}
            <span className="gradient-text">no surprises</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.16 }}
            style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.75 }}
          >
            Start free, scale as you grow. Cancel anytime.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.24 }}
            style={{ display:'inline-flex', alignItems:'center', gap:'12px', marginTop:'28px',
              background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)',
              borderRadius:'999px', padding:'4px' }}
          >
            {['Monthly','Annual'].map((opt, i) => (
              <button
                key={opt}
                onClick={() => setAnnual(i === 1)}
                style={{
                  padding:'6px 18px', borderRadius:'999px', border:'none', cursor:'pointer',
                  fontSize:'0.85rem', fontWeight:600, transition:'all 0.2s ease',
                  background: (i===1) === annual ? 'rgba(34,197,94,0.15)' : 'transparent',
                  color: (i===1) === annual ? '#22c55e' : '#64748b',
                }}
              >
                {opt} {i===1 && <span style={{ fontSize:'0.7rem', color:'#22c55e' }}>−20%</span>}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px', alignItems:'start' }} className="pricing-grid">
          {PLANS.map((plan, i) => {
            const price = annual ? Math.floor(plan.price * 0.8) : plan.price;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity:0, y:32 }}
                animate={visible ? { opacity:1, y:0 } : {}}
                transition={{ duration:0.6, delay:0.15 + i*0.1, ease:[0.16,1,0.3,1] }}
                style={{
                  background: plan.popular ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.025)',
                  border: plan.popular ? '1px solid rgba(34,197,94,0.25)' : '1px solid rgba(255,255,255,0.07)',
                  borderRadius:'24px', padding:'36px',
                  position:'relative', overflow:'hidden',
                  boxShadow: plan.popular ? '0 0 60px rgba(34,197,94,0.08), 0 20px 60px rgba(0,0,0,0.4)' : '0 8px 40px rgba(0,0,0,0.3)',
                  transform: plan.popular ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div style={{
                    position:'absolute', top:'-1px', left:'50%', transform:'translateX(-50%)',
                    background:'linear-gradient(135deg, #22c55e, #16a34a)',
                    color:'#050816', fontSize:'0.7rem', fontWeight:700,
                    padding:'4px 16px', borderRadius:'0 0 10px 10px',
                    boxShadow:'0 4px 14px rgba(34,197,94,0.35)',
                  }}>
                    ⚡ Most Popular
                  </div>
                )}

                {/* Top shimmer line */}
                <div style={{
                  position:'absolute', top:0, left:0, right:0, height:'1px',
                  background:`linear-gradient(90deg, transparent, ${plan.color}60, transparent)`,
                }}/>

                <div style={{
                  width:40, height:40, borderRadius:'10px',
                  background:`linear-gradient(135deg, ${plan.color}22, ${plan.color}10)`,
                  border:`1px solid ${plan.color}25`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  marginBottom:'20px',
                }}>
                  <div style={{ width:14, height:14, borderRadius:'50%', background:plan.color, opacity:0.8 }}/>
                </div>

                <h3 style={{
                  fontSize:'1.1rem', fontWeight:700, color:'#f1f5f9',
                  letterSpacing:'-0.02em', fontFamily:"'Plus Jakarta Sans',sans-serif",
                  marginBottom:'6px',
                }}>
                  {plan.name}
                </h3>
                <p style={{ fontSize:'0.82rem', color:'#475569', lineHeight:1.6, marginBottom:'24px' }}>
                  {plan.description}
                </p>

                {/* Price */}
                <div style={{ marginBottom:'28px', paddingBottom:'24px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ display:'flex', alignItems:'flex-end', gap:'4px' }}>
                    <span style={{ fontSize:'2.8rem', fontWeight:800, color:'#f1f5f9', letterSpacing:'-0.05em', lineHeight:1, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
                      ${price}
                    </span>
                    <span style={{ fontSize:'0.82rem', color:'#334155', marginBottom:'8px' }}>/mo</span>
                  </div>
                  {annual && (
                    <div style={{ fontSize:'0.75rem', color:'#22c55e', marginTop:'4px', fontWeight:500 }}>
                      Save ${(plan.price - price) * 12}/year with annual billing
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'10px', marginBottom:'28px' }}>
                  {plan.features.map(f => (
                    <li key={f.text} style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                      <div style={{
                        width:18, height:18, borderRadius:'50%', flexShrink:0,
                        background: f.included ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                        border: f.included ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(255,255,255,0.06)',
                        display:'flex', alignItems:'center', justifyContent:'center',
                      }}>
                        {f.included
                          ? <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                          : <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#334155" strokeWidth="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        }
                      </div>
                      <span style={{ fontSize:'0.82rem', color: f.included ? '#94a3b8' : '#334155' }}>{f.text}</span>
                    </li>
                  ))}
                </ul>

                {plan.cta === 'Contact Sales'
                  ? (
                    <a
                      href="#contact"
                      onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' }); }}
                      className="btn-secondary"
                      style={{ width:'100%', justifyContent:'center' }}
                    >
                      {plan.cta}
                    </a>
                  )
                  : (
                    <Link
                      to="/register"
                      className={plan.popular ? 'btn-primary' : 'btn-secondary'}
                      style={{ display:'flex', width:'100%', justifyContent:'center' }}
                    >
                      {plan.cta}
                    </Link>
                  )
                }
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity:0 }} animate={visible ? { opacity:1 } : {}}
          transition={{ delay:0.5 }}
          style={{ textAlign:'center', marginTop:'40px', color:'#334155', fontSize:'0.82rem' }}
        >
          All plans include a 14-day free trial · No credit card required · Cancel anytime
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .pricing-grid { grid-template-columns: 1fr !important; max-width: 480px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
