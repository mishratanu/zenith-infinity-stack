import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

const FAQS = [
  {
    q: 'How long does it take to set up GymFlow?',
    a: 'Most gyms are fully onboarded within 2-4 hours. We provide a concierge setup call, data migration tools, and white-glove onboarding for Pro and Enterprise plans.',
  },
  {
    q: 'Can I migrate my existing member data?',
    a: 'Yes — we support CSV imports and direct migrations from Mindbody, Glofox, Zen Planner, and 15+ other platforms. Your historical data comes with you.',
  },
  {
    q: 'Does GymFlow work for multi-location gyms?',
    a: 'Absolutely. Our Pro plan supports up to 5 locations, and Enterprise is unlimited. You get a unified dashboard with location-level drill-down analytics.',
  },
  {
    q: 'How does the AI churn prediction work?',
    a: 'Our AI analyzes 40+ behavioral signals (attendance frequency, class cancellations, billing history, app engagement) to flag at-risk members up to 30 days before they cancel, giving you time to intervene.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes — every plan includes a 14-day free trial with full access to all features. No credit card required to start.',
  },
  {
    q: 'What payment methods do you support?',
    a: 'GymFlow processes payments via Stripe, supporting cards, bank transfers (ACH), and local payment methods in 40+ countries. Your members can pay in their local currency.',
  },
];

const FAQItem = ({ q, a, index }) => {
  const [open, setOpen] = useState(false);
  const { ref, visible } = useInView(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity:0, y:20 }}
      animate={visible ? { opacity:1, y:0 } : {}}
      transition={{ duration:0.45, delay:index * 0.06, ease:[0.16,1,0.3,1] }}
      style={{
        background: open ? 'rgba(34,197,94,0.04)' : 'rgba(255,255,255,0.025)',
        border: open ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius:'14px',
        overflow:'hidden',
        transition:'all 0.3s ease',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width:'100%', padding:'20px 24px',
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:'16px',
          background:'none', border:'none', cursor:'pointer', textAlign:'left',
        }}
      >
        <span style={{
          fontSize:'0.95rem', fontWeight:600, color: open ? '#f1f5f9' : '#cbd5e1',
          letterSpacing:'-0.02em', fontFamily:"'Plus Jakarta Sans',sans-serif",
        }}>
          {q}
        </span>
        <div style={{
          width:28, height:28, borderRadius:'50%', flexShrink:0,
          background: open ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.05)',
          border: open ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(255,255,255,0.08)',
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:'all 0.3s ease',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={open ? '#22c55e' : '#64748b'} strokeWidth="2.5">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height:0, opacity:0 }}
            animate={{ height:'auto', opacity:1 }}
            exit={{ height:0, opacity:0 }}
            transition={{ duration:0.3, ease:[0.4,0,0.2,1] }}
            style={{ overflow:'hidden' }}
          >
            <p style={{
              padding:'0 24px 20px',
              fontSize:'0.875rem', color:'#64748b', lineHeight:1.8,
            }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function FAQSection() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="faq" className="section">
      <div className="section-divider" style={{ position:'absolute', top:0, left:'10%', right:'10%' }}/>

      <div className="container" style={{ position:'relative' }}>
        <div ref={ref} style={{ textAlign:'center', maxWidth:'580px', margin:'0 auto 64px' }}>
          <motion.span
            className="badge"
            initial={{ opacity:0, y:12 }} animate={visible ? { opacity:1, y:0 } : {}}
            style={{ marginBottom:'20px' }}
          >
            FAQ
          </motion.span>
          <motion.h2
            className="heading-lg"
            initial={{ opacity:0, y:20 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.08 }}
            style={{ color:'#f1f5f9', marginBottom:'16px' }}
          >
            Everything you need{' '}
            <span className="gradient-text">to know</span>
          </motion.h2>
          <motion.p
            initial={{ opacity:0, y:16 }} animate={visible ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.16 }}
            style={{ color:'#64748b', fontSize:'1.05rem', lineHeight:1.75 }}
          >
            Still have questions? Email us at{' '}
            <a href="mailto:hello@gymflow.io" style={{ color:'#22c55e', textDecoration:'none' }}>hello@gymflow.io</a>
          </motion.p>
        </div>

        <div style={{ maxWidth:'760px', margin:'0 auto', display:'flex', flexDirection:'column', gap:'10px' }}>
          {FAQS.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i}/>
          ))}
        </div>
      </div>
    </section>
  );
}
