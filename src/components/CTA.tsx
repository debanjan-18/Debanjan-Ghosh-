import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight"
        >
          Ready to grow your business with a <span className="text-gradient-primary">powerful website?</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto"
        >
          Let's turn your vision into a digital reality. I'm currently accepting new projects.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95"
          >
            Start a Project <ArrowRight size={18} />
          </a>
          <a
            href="mailto:debanjanghoshofficial@gmail.com"
            className="w-full sm:w-auto px-8 py-4 rounded-full glass text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
          >
            Book a Call <Calendar size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
