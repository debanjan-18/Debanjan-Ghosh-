import { motion } from 'motion/react';
import { Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-zinc-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-5/12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-6"
            >
              Let's build something <span className="text-gradient">great.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-zinc-400 text-lg mb-12"
            >
              Fill out the form and I'll get back to you within 24 hours. Let's discuss your project and see how I can help.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 text-zinc-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Email</p>
                  <a href="mailto:debanjanghoshofficial@gmail.com" className="font-medium hover:text-white transition-colors">
                    debanjanghoshofficial@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-zinc-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-blue-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Location</p>
                  <p className="font-medium">Available Worldwide (Remote)</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-zinc-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-blue-400">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Response Time</p>
                  <p className="font-medium">Usually within 24 hours</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-7/12"
          >
            <form action="https://formsubmit.co/debanjanghoshofficial@gmail.com" method="POST" className="glass-card p-8 md:p-10 rounded-3xl space-y-6">
              {/* Optional: formsubmit configuration */}
              <input type="hidden" name="_subject" value="New Project Inquiry from Portfolio" />
              <input type="hidden" name="_captcha" value="false" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-zinc-400">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-400">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-zinc-400">Service Required</label>
                <select 
                  id="service"
                  name="service"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none"
                >
                  <option value="" className="bg-zinc-900">Select a service...</option>
                  <option value="web" className="bg-zinc-900">Website Development</option>
                  <option value="app" className="bg-zinc-900">Application Development</option>
                  <option value="design" className="bg-zinc-900">UI/UX Design</option>
                  <option value="marketing" className="bg-zinc-900">Digital Marketing</option>
                  <option value="landing" className="bg-zinc-900">Landing Page</option>
                  <option value="consulting" className="bg-zinc-900">Consulting</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-400">Project Details</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project goals, timeline, and budget..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
