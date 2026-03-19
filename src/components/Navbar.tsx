import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';

type NavbarProps = {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
};

export function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-accent origin-left z-50"
        style={{ scaleX }}
      />
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="text-2xl font-display font-bold text-white tracking-tight">
            LK<span className="text-violet">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs lg:text-sm font-medium text-slate-300 hover:text-white hover:text-glow transition-all"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 availability-badge rounded-full px-4 py-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-violet shadow-[0_0_10px_rgba(139,92,246,0.8)]"></span>
                </span>
                <span className="text-xs font-medium text-slate-200">Available for freelance</span>
              </div>
              {/* Theme Toggle - Desktop */}
              <button
                onClick={toggleTheme}
                className="p-2 glass-card rounded-full hover:border-violet/50 transition-all box-glow-hover flex items-center justify-center min-h-[40px] min-w-[40px]"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={theme}
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === 'dark' ? (
                      <Moon size={18} className="text-violet" />
                    ) : (
                      <Sun size={18} className="text-violet" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </nav>

          {/* Mobile Right Side: Theme toggle + menu */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 glass-card rounded-full hover:border-violet/50 transition-all box-glow-hover flex items-center justify-center min-h-[40px] min-w-[40px]"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? (
                    <Moon size={18} className="text-violet" />
                  ) : (
                    <Sun size={18} className="text-violet" />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>
            <button
              className="p-2 -mr-2 text-slate-300 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full glass-nav border-t-0 py-4 px-6 md:hidden flex flex-col gap-4 shadow-xl"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-base font-medium text-slate-300 hover:text-white hover:text-glow transition-all py-3"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-2 availability-badge rounded-full px-3 py-2 w-fit">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-violet shadow-[0_0_10px_rgba(139,92,246,0.8)]"></span>
                  </span>
                  <span className="text-sm font-medium text-slate-200">Available for freelance</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
