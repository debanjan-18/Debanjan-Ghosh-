import { motion } from 'motion/react';

const stats = [
  { value: '50+', label: 'Projects Completed' },
  { value: '99%', label: 'Client Satisfaction' },
  { value: '5+', label: 'Years Experience' },
  { value: '12', label: 'Awards Won' },
];

const logos = [
  'Acme Corp', 'GlobalTech', 'Nexus', 'Stark Ind', 'Wayne Ent'
];

export default function Trust() {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="w-full md:w-1/3">
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xl font-display font-medium text-zinc-300"
            >
              Trusted by innovative companies and ambitious founders worldwide.
            </motion.h3>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col gap-1"
              >
                <span className="text-4xl font-display font-bold text-white">{stat.value}</span>
                <span className="text-sm text-zinc-500">{stat.label}</span>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Logos Marquee (Simplified for now, can be animated) */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale">
          {logos.map((logo, i) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-xl font-display font-bold text-zinc-400"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
