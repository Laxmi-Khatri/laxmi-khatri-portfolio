import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem('theme');
    return stored === 'light' || stored === 'dark' ? (stored as 'light' | 'dark') : 'dark';
  });

  const [konamiActive, setKonamiActive] = useState(false);

  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiActive(true);
          konamiIndex = 0;
          setTimeout(() => setKonamiActive(false), 5000);
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen font-sans selection:bg-violet/30 selection:text-white overflow-x-hidden relative">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full orb-primary blur-[100px] animate-[float-orb_20s_ease-in-out_infinite]" />
        <div className="absolute top-[40%] right-[-10%] w-[35vw] h-[35vw] rounded-full orb-secondary blur-[100px] animate-[float-orb_25s_ease-in-out_infinite_reverse]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] rounded-full orb-tertiary blur-[120px] animate-[float-orb_30s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10">
        <LoadingScreen />
        <Navbar
          theme={theme}
          toggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
        />
        
        <main>
          <Hero />
          <TechMarquee />
          <Stats />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Services />
          <Testimonials />
          <Contact />
        </main>

        <Footer />

        <AnimatePresence>
          {konamiActive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 180 }}
              className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center bg-space/80 backdrop-blur-md"
            >
              <div className="text-center glass-card p-12 box-glow">
                <div className="text-9xl mb-4">🚀</div>
                <h2 className="text-4xl font-display font-bold text-white text-gradient">
                  Easter Egg Found!
                </h2>
                <p className="text-xl text-slate-300 mt-2">You're awesome!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
