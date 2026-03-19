import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LOADING_MESSAGES = [
  'Initializing...',
  'Loading projects...',
  'Almost ready...',
];

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkTheme = () => {
      const isDarkMode =
        document.documentElement.classList.contains('dark') ||
        document.body.classList.contains('dark') ||
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(isDarkMode);
    };
    checkTheme();

    const hideTimer = setTimeout(() => setIsLoading(false), 2500);
    const messageTimer = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 900);

    return () => {
      clearTimeout(hideTimer);
      clearInterval(messageTimer);
    };
  }, []);

  const name = 'LAXMI KHATRI'.split('');

  const theme = {
    bg:         isDark ? '#080810'                : '#f5f3ff',
    orb1:       isDark ? '#4c1d95'                : '#ddd6fe',
    orb2:       isDark ? '#7c3aed'                : '#c4b5fd',
    orb3:       isDark ? '#be185d'                : '#fce7f3',
    nameColor:  isDark ? '#ffffff'                : '#1e1b4b',
    titleColor: isDark ? '#c4b5fd'                : '#6d28d9',
    textColor:  isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.35)',
    trackColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(139,92,246,0.15)',
  };

  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 99999,
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.bg,
  };

  const orbBase: React.CSSProperties = {
    position: 'absolute',
    borderRadius: '50%',
    filter: 'blur(80px)',
    pointerEvents: 'none',
  };

  const centerWrapStyle: React.CSSProperties = {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '18px',
  };

  const logoStyle: React.CSSProperties = {
    fontSize: '5rem',
    fontWeight: 800,
    letterSpacing: '-0.02em',
    background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    filter: 'drop-shadow(0 0 40px rgba(139,92,246,0.9))',
    lineHeight: 1,
  };

  const nameWrapStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.25em',
    fontSize: '1.8rem',
    fontWeight: 700,
    letterSpacing: '0.4em',
    color: theme.nameColor,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '0.72rem',
    letterSpacing: '0.25em',
    textTransform: 'uppercase' as const,
    color: theme.titleColor,
    marginTop: '-4px',
  };

  const trackWrapStyle: React.CSSProperties = {
    width: '180px',
    height: '2px',
    borderRadius: '999px',
    background: theme.trackColor,
    overflow: 'hidden',
    marginTop: '4px',
  };

  const fillStyle: React.CSSProperties = {
    height: '100%',
    borderRadius: '999px',
    background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
    boxShadow: '0 0 14px rgba(139,92,246,0.9)',
  };

  const loadingTextStyle: React.CSSProperties = {
    fontSize: '0.7rem',
    color: theme.textColor,
    letterSpacing: '0.08em',
    marginTop: '-4px',
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          style={overlayStyle}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* ── Orbs ── */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <motion.div
              style={{
                ...orbBase,
                width: '500px',
                height: '500px',
                background: theme.orb1,
                top: '-100px',
                right: '-100px',
                opacity: 0.6,
              }}
              animate={{ y: [0, 30, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              style={{
                ...orbBase,
                width: '400px',
                height: '400px',
                background: theme.orb2,
                bottom: '-80px',
                left: '-80px',
                opacity: 0.55,
              }}
              animate={{ y: [0, -25, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <motion.div
              style={{
                ...orbBase,
                width: '280px',
                height: '280px',
                background: theme.orb3,
                top: '40%',
                right: '15%',
                opacity: 0.4,
              }}
              animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </div>

          {/* ── Center content — no card/box ── */}
          <div style={centerWrapStyle}>

            {/* LK Logo */}
            <motion.span
              style={logoStyle}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              LK
            </motion.span>

            {/* Name letter by letter */}
            <motion.div style={nameWrapStyle}>
              {name.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + i * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.div>

            {/* Title */}
            <motion.p
              style={titleStyle}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
            >
              Senior Full Stack Developer
            </motion.p>

            {/* Progress bar */}
            <motion.div
              style={trackWrapStyle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.2 }}
            >
              <motion.div
                style={fillStyle}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Cycling loading text */}
            <AnimatePresence mode="wait">
              <motion.p
                key={loadingMessageIndex}
                style={loadingTextStyle}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                {LOADING_MESSAGES[loadingMessageIndex]}
              </motion.p>
            </AnimatePresence>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}