import { motion } from 'framer-motion';
import { HiOutlineLightningBolt, HiOutlineShieldCheck, HiOutlineDesktopComputer } from 'react-icons/hi';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';

const SERVICES = [
  {
    title: 'Custom Branded App',
    description: 'Give your members a premium mobile experience with your own branded iOS and Android app for bookings, payments, and tracking.',
    icon: HiOutlineDesktopComputer,
    color: '#10B981',
  },
  {
    title: 'Automated Billing',
    description: 'Never chase a payment again. GymFlow handles recurring billing, failed payments, and financial reporting automatically.',
    icon: HiOutlineLightningBolt,
    color: '#3B82F6',
  },
  {
    title: 'Secure Access Control',
    description: 'Integrated door access control with QR codes, RFID tags, or biometrics to ensure only active members can enter your facility.',
    icon: HiOutlineShieldCheck,
    color: '#F59E0B',
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useAnimateOnScroll(0.1);

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-2/3 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em' }}
          >
            Premium Services for Your Gym
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="max-w-2xl mx-auto text-slate-400 text-lg"
          >
            Enhance your member experience and streamline operations with our suite of integrated services.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 32 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 relative group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}22 0%, ${service.color}0d 100%)`,
                    border: `1px solid ${service.color}30`,
                    color: service.color,
                  }}
                >
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-display">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
                <div
                  className="absolute inset-0 border border-white/0 group-hover:border-emerald-500/30 rounded-3xl transition-colors duration-300 pointer-events-none"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
