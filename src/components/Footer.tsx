import { Github, Twitter, Linkedin, Dribbble } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <a href="#" className="text-xl font-display font-bold tracking-tight text-white mb-2">
              Debanjan<span className="text-blue-500">.</span>
            </a>
            <p className="text-zinc-500 text-sm text-center md:text-left">
              Building premium digital experiences.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors">
              <Dribbble size={20} />
            </a>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-600">
          <p>&copy; {currentYear} Debanjan Ghosh. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
