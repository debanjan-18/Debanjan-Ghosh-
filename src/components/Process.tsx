import { motion } from 'motion/react';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We start by understanding your goals, target audience, and business objectives. No coding until the strategy is clear.',
  },
  {
    num: '02',
    title: 'Planning',
    desc: 'Creating wireframes, user flows, and a solid technical architecture to ensure a scalable foundation.',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Crafting pixel-perfect, high-converting UI/UX designs that align with your brand identity.',
  },
  {
    num: '04',
    title: 'Development',
    desc: 'Writing clean, optimized, and responsive code using modern tech stacks for maximum performance.',
  },
  {
    num: '05',
    title: 'Delivery',
    desc: 'Rigorous testing, SEO optimization, and a smooth launch. Plus, training on how to manage your new asset.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold mb-6"
          >
            A proven <span className="text-gradient-primary">process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg"
          >
            Predictable results come from a predictable process. Here is how we go from idea to launch.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-0 bottom-0 left-[27px] md:left-1/2 w-px bg-white/10 md:-translate-x-1/2 hidden sm:block" />

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col sm:flex-row gap-8 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Number node */}
                <div className="absolute left-0 md:left-1/2 top-0 w-14 h-14 rounded-full bg-zinc-900 border-4 border-black text-white font-display font-bold flex items-center justify-center z-10 md:-translate-x-1/2 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  {step.num}
                </div>

                {/* Content */}
                <div className={`sm:ml-20 md:ml-0 w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 lg:pr-24 text-left md:text-right' : 'md:pl-16 lg:pl-24 text-left'}`}>
                  <div className="glass-card p-8 rounded-2xl hover:border-blue-500/30 transition-colors">
                    <h3 className="text-2xl font-display font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
