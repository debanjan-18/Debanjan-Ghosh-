import { motion } from 'motion/react';
import { Code2, PenTool, LineChart, Lightbulb, ArrowRight, Smartphone, Megaphone } from 'lucide-react';

const services = [
  {
    icon: <Code2 size={24} />,
    title: 'Website Development',
    description: 'Custom, fast, and responsive websites built with modern frameworks like React and Next.js. Optimized for performance and SEO.',
  },
  {
    icon: <Smartphone size={24} />,
    title: 'Application Development',
    description: 'Cross-platform mobile and web applications built for scale, performance, and exceptional user experience.',
  },
  {
    icon: <PenTool size={24} />,
    title: 'UI/UX Design',
    description: 'Intuitive and visually stunning interfaces that engage users and elevate your brand identity.',
  },
  {
    icon: <Megaphone size={24} />,
    title: 'Digital Marketing',
    description: 'Strategic growth campaigns, SEO, and performance marketing to drive targeted traffic and maximize ROI.',
  },
  {
    icon: <LineChart size={24} />,
    title: 'Landing Page Optimization',
    description: 'Data-driven landing pages designed specifically to convert visitors into leads and paying customers.',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'Freelance Consulting',
    description: 'Strategic guidance on digital presence, tech stack selection, and product roadmap for startups.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold mb-6"
          >
            Services that drive <span className="text-gradient-primary">results</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg"
          >
            I don't just build websites; I build digital assets that work for your business 24/7.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl group hover:bg-white/[0.08] transition-colors duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">{service.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a href="#contact" className="inline-flex items-center gap-2 text-white font-medium hover:text-blue-400 transition-colors">
            Get a custom quote <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
