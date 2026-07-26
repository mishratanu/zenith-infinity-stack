import { motion } from 'framer-motion';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { TRAINERS } from '../../utils/data';

const TrainersSection = () => {
  const { ref, isVisible } = useAnimateOnScroll(0.1);

  return (
    <section id="trainers" className="py-32 relative overflow-hidden">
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
            Meet Our Expert Trainers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="max-w-2xl mx-auto text-slate-400 text-lg"
          >
            Train with industry-leading professionals dedicated to helping you achieve your fitness goals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.slice(0, 3).map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 32 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-3xl p-6 hover:border-emerald-500/30 transition-colors duration-300 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                  {trainer.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">{trainer.name}</h3>
                  <p className="text-emerald-400 text-sm font-medium">{trainer.specialty}</p>
                </div>
              </div>
              <div className="space-y-2 mt-4 pt-4 border-t border-white/5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Experience</span>
                  <span className="text-white font-medium">{trainer.experience}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Rating</span>
                  <span className="text-white font-medium flex items-center gap-1">
                    ★ {trainer.rating}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
