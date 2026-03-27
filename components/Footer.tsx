'use client'
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-transparent border-t border-violet/20 relative z-10 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <a href="#" className="text-3xl font-display font-bold text-white tracking-tight">
              LK<span className="text-violet">.</span>
            </a>
            <div className="flex items-center gap-2 glass-card rounded-full px-4 py-2 box-glow">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple"></span>
              </span>
              <span className="text-xs font-medium text-slate-200">Available for Freelance Work</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:gap-8">
            <a href="#about" className="text-sm font-medium text-slate-400 hover:text-white hover:text-glow transition-all py-2">About</a>
            <a href="#projects" className="text-sm font-medium text-slate-400 hover:text-white hover:text-glow transition-all py-2">Projects</a>
            <a href="#services" className="text-sm font-medium text-slate-400 hover:text-white hover:text-glow transition-all py-2">Services</a>
            <a href="#contact" className="text-sm font-medium text-slate-400 hover:text-white hover:text-glow transition-all py-2">Contact</a>
          </div>

          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-violet/50 hover:bg-violet/20 transition-all hover:-translate-y-1 box-glow-hover"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div className="text-center border-t border-violet/20 pt-8">
          <p className="text-sm text-slate-500">
            © 2026 Laxmi Khatri. All rights reserved. Built with passion in Jaipur, India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
