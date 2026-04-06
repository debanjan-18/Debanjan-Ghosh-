import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <div className="aspect-square rounded-full overflow-hidden relative border-4 border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    src="https://api.dicebear.com/9.x/avataaars/svg?seed=Debanjan&backgroundColor=3b82f6&accessories=round&facialHair=beardMedium&top=frizzle&skinColor=ae5d29" 
                    alt="Debanjan Ghosh" 
                    className="w-full h-full object-cover transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
              {/* Decorative background element */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.5, 0.8, 0.5],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-4 bg-gradient-to-tr from-blue-600/30 to-purple-600/30 rounded-full -z-10 blur-2xl" 
              />
            </div>
          </motion.div>

          <div className="w-full lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-6"
            >
              Hi, I'm <span className="text-gradient-primary">Debanjan</span>
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6 text-zinc-400 text-lg leading-relaxed"
            >
              <p>
                I am a freelance Web Developer, Designer, and Digital Creator passionate about building experiences that look great and perform even better.
              </p>
              <p>
                With over 5 years of experience, I've helped startups and established brands transform their digital presence. I believe that a website shouldn't just be a digital brochure—it should be your hardest-working sales asset.
              </p>
              <p>
                What sets me apart? I bridge the gap between aesthetics and engineering. I don't just write code; I understand business goals, user psychology, and conversion strategies.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'UI/UX', 'SEO'].map((skill) => (
                <span key={skill} className="px-4 py-2 rounded-full glass text-sm font-medium text-zinc-300">
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
