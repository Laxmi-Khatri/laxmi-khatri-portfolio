import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react';

const ROLES = [
  "Senior Full Stack Developer",
  "Tech Lead & Team Builder",
  "AI Integration Expert",
  "Real-Time Systems Architect"
];

export function Hero() {
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleType = () => {
      const i = loopNum % ROLES.length;
      const fullText = ROLES[i];

      setCurrentText(
        isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && currentText === fullText) {
        timer = setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      } else {
        timer = setTimeout(handleType, typingSpeed);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, loopNum, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-magenta/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col md:grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-violet animate-pulse" />
            Hello, World!
          </div>
          
          <h1 className="text-[2.5rem] md:text-5xl lg:text-7xl font-display font-bold text-white tracking-tight mb-4 leading-tight">
            I'm <span className="text-gradient text-glow">Laxmi Khatri</span>
          </h1>
          
          <div className="h-16 md:h-16 mb-6 flex items-center">
            <p className="text-xl md:text-2xl lg:text-3xl font-medium text-purple">
              {currentText}
              <span className="animate-[pulse_1s_infinite] border-r-2 border-purple ml-1 h-6 md:h-8 inline-block align-middle"></span>
            </p>
          </div>

          <p className="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
            Building scalable products used by 12M+ users. Specializing in real-time systems, AI integrations, and high-performance web applications.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full">
            <a
              href="#projects"
              className="w-full sm:w-auto justify-center px-8 py-4 rounded-full glass-card border-violet/50 text-white font-semibold hover:border-violet hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all flex items-center gap-2 group min-h-[44px]"
            >
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-transparent border border-white text-white font-semibold hover:bg-white/5 transition-colors min-h-[44px]"
            >
              Hire Me
            </a>
          </div>

          <div className="flex items-center gap-6">
            <SocialLink href="https://linkedin.com/in/laxmi-khatri" icon={<Linkedin size={22} />} />
            <SocialLink href="https://github.com/laxmi-khatri" icon={<Github size={22} />} />
            <SocialLink href="mailto:laxmi64khatri@gmail.com" icon={<Mail size={22} />} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative block h-[320px] md:h-[500px] lg:h-[600px] w-full mt-10 md:mt-0"
        >
          {/* Abstract Tech Visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="relative w-[280px] md:w-full md:max-w-md aspect-square rounded-full border border-white/10"
              style={{ animation: 'spin 60s linear infinite' }}
            >
              <FloatingIcon icon="Node.js" className="-top-6 left-1/2 -translate-x-1/2" delay={0} reverseAnim="spin 60s linear infinite reverse" />
              <FloatingIcon icon="React" className="top-1/2 -right-6 -translate-y-1/2" delay={1} reverseAnim="spin 60s linear infinite reverse" />
              <FloatingIcon icon="TS" className="-bottom-6 left-1/2 -translate-x-1/2" delay={2} reverseAnim="spin 60s linear infinite reverse" />
              <FloatingIcon icon="MongoDB" className="top-1/2 -left-6 -translate-y-1/2" delay={3} reverseAnim="spin 60s linear infinite reverse" />
            </div>
            <div 
              className="absolute w-3/4 aspect-square rounded-full border border-white/5"
              style={{ animation: 'spin 40s linear infinite reverse' }}
            >
               <FloatingIcon icon="AWS" className="top-1/4 -right-4" delay={0.5} reverseAnim="spin 40s linear infinite" />
               <FloatingIcon icon="Docker" className="bottom-1/4 -left-4" delay={1.5} reverseAnim="spin 40s linear infinite" />
            </div>
            <div className="absolute w-1/2 aspect-square rounded-full bg-gradient-accent opacity-20 blur-3xl animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}

function FloatingIcon({ icon, className, delay, reverseAnim }: { icon: string; className: string; delay: number; reverseAnim: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div style={{ animation: reverseAnim }}>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
          className="px-4 py-2 rounded-xl glass-card text-sm font-mono text-violet-light shadow-xl whitespace-nowrap"
        >
          {icon}
        </motion.div>
      </div>
    </div>
  );
}
