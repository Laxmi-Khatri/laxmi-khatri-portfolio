'use client'
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LOADING_MESSAGES } from '../data/constants';

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const [viewport, setViewport] = useState({ width: 1024, height: 768 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Initialize viewport
    setViewport({ width: window.innerWidth, height: window.innerHeight });
    
    // Check theme
    const checkTheme = () => {
      const isDarkMode =
        document.documentElement.classList.contains('dark') ||
        document.body.classList.contains('dark') ||
        document.documentElement.getAttribute('data-theme') !== 'light' ||
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(isDarkMode);
    };
    checkTheme();

    const hideTimer = setTimeout(() => setIsLoading(false), 2500);
    const messageTimer = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 900);

    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(hideTimer);
      clearInterval(messageTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Responsive calculations based on viewport
  const isMobile = viewport.width < 768;
  const isTablet = viewport.width >= 768 && viewport.width < 1024;
  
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

  // Responsive orb sizes
  const orbSizes = {
    orb1: { width: isMobile ? 300 : isTablet ? 400 : 500, height: isMobile ? 300 : isTablet ? 400 : 500 },
    orb2: { width: isMobile ? 250 : isTablet ? 320 : 400, height: isMobile ? 250 : isTablet ? 320 : 400 },
    orb3: { width: isMobile ? 180 : isTablet ? 220 : 280, height: isMobile ? 180 : isTablet ? 220 : 280 },
  };

  // Responsive positions for orbs
  const orbPositions = {
    orb1: isMobile ? { top: '-80px', right: '-80px' } : isTablet ? { top: '-100px', right: '-100px' } : { top: '-100px', right: '-100px' },
    orb2: isMobile ? { bottom: '-60px', left: '-60px' } : isTablet ? { bottom: '-80px', left: '-80px' } : { bottom: '-80px', left: '-80px' },
    orb3: isMobile ? { top: '35%', right: '10%' } : isTablet ? { top: '40%', right: '10%' } : { top: '40%', right: '15%' },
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
    padding: '20px',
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
    gap: isMobile ? '12px' : '18px',
    maxWidth: '100%',
  };

  const logoStyle: React.CSSProperties = {
    fontSize: isMobile ? 'clamp(2.5rem, 8vw, 5rem)' : 'clamp(3rem, 6vw, 5rem)',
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
    fontSize: isMobile ? 'clamp(1rem, 5vw, 1.8rem)' : 'clamp(1.2rem, 4vw, 1.8rem)',
    fontWeight: 700,
    letterSpacing: isMobile ? '0.2em' : '0.4em',
    color: theme.nameColor,
    flexWrap: 'wrap',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: isMobile ? 'clamp(0.5rem, 2.5vw, 0.72rem)' : 'clamp(0.6rem, 1.5vw, 0.72rem)',
    letterSpacing: isMobile ? '0.15em' : '0.25em',
    textTransform: 'uppercase' as const,
    color: theme.titleColor,
    marginTop: '-4px',
    textAlign: 'center',
  };

  const trackWrapStyle: React.CSSProperties = {
    width: isMobile ? '120px' : isTablet ? '150px' : '180px',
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
    fontSize: isMobile ? 'clamp(0.5rem, 2vw, 0.7rem)' : 'clamp(0.6rem, 1.5vw, 0.7rem)',
    color: theme.textColor,
    letterSpacing: '0.08em',
    marginTop: '-4px',
    textAlign: 'center',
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
                width: orbSizes.orb1.width,
                height: orbSizes.orb1.height,
                background: theme.orb1,
                ...orbPositions.orb1,
                opacity: 0.6,
              }}
              animate={{ y: [0, 30, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              style={{
                ...orbBase,
                width: orbSizes.orb2.width,
                height: orbSizes.orb2.height,
                background: theme.orb2,
                ...orbPositions.orb2,
                opacity: 0.55,
              }}
              animate={{ y: [0, -25, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <motion.div
              style={{
                ...orbBase,
                width: orbSizes.orb3.width,
                height: orbSizes.orb3.height,
                background: theme.orb3,
                ...orbPositions.orb3,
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
              Full Stack Developer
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