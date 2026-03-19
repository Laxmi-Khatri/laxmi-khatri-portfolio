import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [particles, setParticles] = useState<{id: number, x: number, y: number, size: number, duration: number}[]>([]);

  useEffect(() => {
    // Generate random particles for the background
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 2 + 1.5
    }));
    setParticles(newParticles);

    // Total loading time: 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const name = "LAXMI KHATRI".split("");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const letter = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space overflow-hidden"
        >
          {/* Particle/Star Effect */}
          {particles.map(p => (
            <motion.div
              key={p.id}
              className="absolute bg-white rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                boxShadow: '0 0 10px #8b5cf6, 0 0 20px #8b5cf6'
              }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}

          <div className="relative flex flex-col items-center z-10 w-full px-6">
            {/* Animated Name */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex text-[2.5rem] md:text-[4rem] font-display font-bold text-white tracking-widest"
              style={{ textShadow: '0 0 20px rgba(139,92,246,0.8)' }}
            >
              {name.map((char, index) => (
                <motion.span key={index} variants={letter}>
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              initial={{ width: "0%", opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ duration: 1, delay: 1.2, ease: "easeInOut" }}
              className="h-[2px] bg-violet mt-6 w-full max-w-[280px] md:max-w-md rounded-full shadow-[0_0_10px_#8b5cf6]"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="mt-6 text-sm md:text-base text-slate-300 font-medium tracking-wide"
            >
              Building scalable products...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
