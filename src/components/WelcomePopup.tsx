import React, { useEffect, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRightIcon, FountainPenIcon } from './Icons';

interface WelcomePopupProps {
  isOpen: boolean;
  onEnter: () => void;
}

const TITLE_NAME_WORDS = ['Abdullah', "Hashmi’s"];

const BURST_PARTICLES = [
  { angle: -155, distance: 150, color: '#38BDF8', size: 8, shape: 'dot', delay: 0.28 },
  { angle: -130, distance: 185, color: '#FACC15', size: 10, shape: 'star', delay: 0.31 },
  { angle: -102, distance: 165, color: '#0284C7', size: 6, shape: 'dot', delay: 0.26 },
  { angle: -78, distance: 190, color: '#FEF08A', size: 11, shape: 'star', delay: 0.3 },
  { angle: -52, distance: 160, color: '#38BDF8', size: 7, shape: 'diamond', delay: 0.33 },
  { angle: -25, distance: 175, color: '#FACC15', size: 8, shape: 'dot', delay: 0.29 },
  { angle: 12, distance: 165, color: '#0284C7', size: 9, shape: 'diamond', delay: 0.34 },
  { angle: 36, distance: 195, color: '#38BDF8', size: 11, shape: 'star', delay: 0.27 },
  { angle: 148, distance: 170, color: '#FACC15', size: 9, shape: 'diamond', delay: 0.32 },
  { angle: 172, distance: 150, color: '#0284C7', size: 7, shape: 'dot', delay: 0.28 },
  { angle: 195, distance: 185, color: '#FEF08A', size: 10, shape: 'star', delay: 0.35 },
  { angle: -175, distance: 135, color: '#7DD3FC', size: 6, shape: 'diamond', delay: 0.31 },
];

const FLOAT_DECOR = [
  { top: '12%', left: '8%', color: '#38BDF8', size: 18, duration: 5.2, delay: 0.1, rotate: 14, type: 'sparkle' },
  { top: '18%', right: '10%', color: '#EAB308', size: 22, duration: 6.1, delay: 0.4, rotate: -12, type: 'sparkle' },
  { bottom: '16%', left: '12%', color: '#0284C7', size: 14, duration: 5.8, delay: 0.2, rotate: 24, type: 'ring' },
  { bottom: '20%', right: '9%', color: '#FACC15', size: 16, duration: 4.9, delay: 0.6, rotate: -18, type: 'sparkle' },
  { top: '48%', left: '4%', color: '#7DD3FC', size: 12, duration: 6.6, delay: 0.3, rotate: 45, type: 'diamond' },
  { top: '52%', right: '5%', color: '#38BDF8', size: 15, duration: 5.4, delay: 0.5, rotate: -20, type: 'ring' },
] as const;

const HIGHLIGHT_TABS = [
  { label: 'Full-Stack Web', bg: 'bg-[#E0F2FE]', border: 'border-[#7DD3FC]', tilt: '-rotate-2' },
  { label: 'AI Applications', bg: 'bg-[#FEF9C3]', border: 'border-[#FDE047]', tilt: 'rotate-1' },
  { label: 'Interactive Journal', bg: 'bg-[#FFFDF5]', border: 'border-[#7DD3FC]', tilt: '-rotate-1' },
];

const SparkleSvg: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z"
      fill={color}
    />
  </svg>
);

export const WelcomePopup: React.FC<WelcomePopupProps> = ({ isOpen, onEnter }) => {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Pointer-driven subtle 3D parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22, mass: 0.6 });
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.focus({ preventScroll: true });
    }, 100);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEnter();
      } else if (
        event.key === 'Enter' &&
        (event.target === dialogRef.current || event.target === document.body)
      ) {
        event.preventDefault();
        onEnter();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onEnter]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          key="welcome-popup-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-heading"
          aria-describedby="welcome-popup-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onEnter();
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="no-print fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none focus:outline-none"
          style={{
            background:
              'radial-gradient(circle at 22% 20%, rgba(56, 189, 248, 0.28) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(254, 240, 138, 0.38) 0%, transparent 48%), rgba(15, 23, 42, 0.34)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          {/* Floating ambient stationery sparkles & ink rings */}
          {!shouldReduceMotion && (
            <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
              {FLOAT_DECOR.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="absolute hidden sm:block"
                  style={{
                    top: 'top' in item ? item.top : undefined,
                    bottom: 'bottom' in item ? item.bottom : undefined,
                    left: 'left' in item ? item.left : undefined,
                    right: 'right' in item ? item.right : undefined,
                  }}
                  initial={{ opacity: 0, scale: 0.4, rotate: item.rotate - 20 }}
                  animate={{
                    opacity: [0, 0.85, 0.55, 0.85],
                    scale: [0.7, 1.08, 0.96, 1.08],
                    y: [0, -14, 4, -14],
                    rotate: [item.rotate, item.rotate + 18, item.rotate - 8, item.rotate],
                  }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{
                    duration: item.duration,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {item.type === 'sparkle' && <SparkleSvg size={item.size} color={item.color} />}
                  {item.type === 'ring' && (
                    <span
                      className="block rounded-full border-2 border-dashed"
                      style={{ width: item.size, height: item.size, borderColor: item.color }}
                    />
                  )}
                  {item.type === 'diamond' && (
                    <span
                      className="block rounded-[3px] rotate-45"
                      style={{ width: item.size, height: item.size, backgroundColor: item.color }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* 3D Perspective Stage */}
          <div className="relative w-full max-w-[580px] [perspective:1400px]">
            {/* Celebratory Radial Burst Behind Card */}
            {!shouldReduceMotion && (
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
                aria-hidden="true"
              >
                {BURST_PARTICLES.map((p, idx) => {
                  const rad = (p.angle * Math.PI) / 180;
                  const tx = Math.cos(rad) * (p.distance + 135);
                  const ty = Math.sin(rad) * (p.distance + 95);
                  return (
                    <motion.span
                      key={idx}
                      className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
                      initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                      animate={{
                        x: [0, tx * 0.72, tx],
                        y: [0, ty * 0.72, ty + 14],
                        scale: [0, 1.25, 0.7],
                        opacity: [0, 1, 0],
                        rotate: [0, 140, 260],
                      }}
                      transition={{
                        duration: 1.55,
                        delay: p.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {p.shape === 'star' ? (
                        <SparkleSvg size={p.size + 4} color={p.color} />
                      ) : (
                        <span
                          className={`block ${p.shape === 'diamond' ? 'rotate-45 rounded-[2px]' : 'rounded-full'}`}
                          style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                          }}
                        />
                      )}
                    </motion.span>
                  );
                })}
              </div>
            )}

            {/* Main Animated Notebook Welcome Card */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0, scale: 0.96 }
                  : { opacity: 0, scale: 0.78, y: 54, rotateX: 22, rotateZ: -2.2 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1, y: 0, rotateX: 0, rotateZ: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0, scale: 0.97 }
                  : { opacity: 0, scale: 0.9, y: -32, rotateX: -12, rotateZ: 1.2 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { type: 'spring', stiffness: 175, damping: 19, mass: 0.9 }
              }
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: tiltRotateX,
                      rotateY: tiltRotateY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative z-10 pt-3"
            >
              {/* Animated Corner Washi Tapes slapping onto the card */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0, y: -26, scale: 0.85, rotate: -18 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: -8 }}
                transition={{ delay: 0.34, type: 'spring', stiffness: 260, damping: 17 }}
                className="washi-tape-sky pointer-events-none absolute -top-0.5 left-8 sm:left-12 w-20 sm:w-24 h-5 sm:h-6 rounded-sm z-30"
              />
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0, y: -26, scale: 0.85, rotate: 16 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 7 }}
                transition={{ delay: 0.42, type: 'spring', stiffness: 260, damping: 17 }}
                className="washi-tape-yellow pointer-events-none absolute -top-0.5 right-8 sm:right-12 w-20 sm:w-24 h-5 sm:h-6 rounded-sm z-30"
              />

              {/* Layered Bullet Journal Cover Body */}
              <div
                className="relative flex overflow-hidden rounded-l-[10px] rounded-r-[22px] bg-[#FFFDF5] border-2 border-[#7DD3FC]"
                style={{
                  boxShadow:
                    '4px 4px 0 #FEF9C3, 5px 5px 0 #BAE6FD, 9px 9px 0 #FFFDF5, 10px 10px 0 #7DD3FC, 0 32px 72px -16px rgba(2, 132, 199, 0.42)',
                }}
              >
                {/* Left Book Binding Spine with stitched highlights */}
                <div
                  aria-hidden="true"
                  className="relative w-4 sm:w-6 shrink-0 bg-gradient-to-b from-[#0369A1] via-[#0284C7] to-[#38BDF8] border-r border-[#075985]/30 flex flex-col items-center justify-between py-6 sm:py-8"
                >
                  {[0, 1, 2, 3, 4].map((stitch) => (
                    <motion.span
                      key={stitch}
                      initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.25 + stitch * 0.06, duration: 0.3 }}
                      className="w-2.5 sm:w-3.5 h-[2.5px] rounded-full bg-white/55"
                    />
                  ))}
                </div>

                {/* Inner Dotted Grid Paper Canvas */}
                <div className="paper-dot-grid relative flex-1 px-5 py-7 sm:px-9 sm:py-9 text-center overflow-hidden">
                  <div className="paper-grain-overlay" aria-hidden="true" />
                  <div
                    aria-hidden="true"
                    className="paper-spine-crease pointer-events-none absolute inset-y-0 left-0 w-7"
                  />
                  <div
                    aria-hidden="true"
                    className="margin-rule-line pointer-events-none hidden sm:block absolute inset-y-0 left-7"
                  />

                  {/* Subtle warm yellow corner wash */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -bottom-12 w-44 h-44 rounded-full bg-[#FEF08A]/40 blur-2xl"
                  />

                  {/* Close Button */}
                  <motion.button
                    type="button"
                    onClick={onEnter}
                    aria-label="Close welcome popup"
                    whileHover={shouldReduceMotion ? undefined : { rotate: 90, scale: 1.06 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-9 h-9 rounded-xl bg-[#FFFDF5]/95 hover:bg-[#0284C7] text-[#0284C7] hover:text-white border border-[#7DD3FC] font-bold text-sm transition-colors cursor-pointer flex items-center justify-center shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="w-4 h-4"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </motion.button>

                  {/* Content Column */}
                  <div className="relative z-10 flex flex-col items-center">
                    {/* Animated Ink Stamp Crest with Self-Drawing Ring */}
                    <div className="relative flex items-center justify-center w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] mb-3.5 sm:mb-4">
                      {/* Soft sunlit glow behind emblem */}
                      <motion.div
                        aria-hidden="true"
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : { scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }
                        }
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-1 rounded-full bg-[#FEF08A]/70 blur-md"
                      />

                      {/* Rotating outer dashed compass ring */}
                      <motion.svg
                        viewBox="0 0 100 100"
                        className="absolute inset-0 w-full h-full"
                        aria-hidden="true"
                        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          fill="none"
                          stroke="#7DD3FC"
                          strokeWidth="1.5"
                          strokeDasharray="4 6"
                        />
                      </motion.svg>

                      {/* Self-drawing solid sky ink ring */}
                      <svg
                        viewBox="0 0 100 100"
                        className="absolute inset-1.5 w-[calc(100%-12px)] h-[calc(100%-12px)]"
                        aria-hidden="true"
                      >
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="44"
                          fill="#E0F2FE"
                          stroke="#0284C7"
                          strokeWidth="2.4"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.18, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </svg>

                      {/* Fountain Pen Nib welcoming bounce */}
                      <motion.div
                        initial={shouldReduceMotion ? { scale: 1 } : { scale: 0, rotate: -38 }}
                        animate={
                          shouldReduceMotion
                            ? { scale: 1 }
                            : {
                                scale: 1,
                                rotate: [0, -10, 6, 0],
                              }
                        }
                        transition={{
                          scale: { delay: 0.28, type: 'spring', stiffness: 260, damping: 14 },
                          rotate: { delay: 0.7, duration: 0.9, ease: 'easeInOut' },
                        }}
                        className="relative text-[#0284C7]"
                      >
                        <FountainPenIcon className="w-7 h-7 sm:w-8 sm:h-8" />
                      </motion.div>
                    </div>

                    {/* Handwritten Edition Stamp */}
                    <motion.p
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.28, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0284C7] mb-2"
                    >
                      Edition 2026 &middot; Lahore, Pakistan
                    </motion.p>

                    {/* Kinetic Welcome Headline */}
                    <h1
                      id="welcome-popup-heading"
                      aria-label="Welcome to Abdullah Hashmi’s Portfolio"
                      className="w-full flex flex-col items-center"
                    >
                      <motion.span
                        aria-hidden="true"
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, rotate: -2 }}
                        animate={{ opacity: 1, y: 0, rotate: -1.5 }}
                        transition={{ delay: 0.36, type: 'spring', stiffness: 190, damping: 18 }}
                        className="font-handwritten text-[30px] sm:text-[38px] font-bold text-[#0284C7] leading-none mb-0.5"
                      >
                        Welcome to
                      </motion.span>

                      {/* Masked kinetic word/letter reveal for Abdullah Hashmi's */}
                      <span
                        aria-hidden="true"
                        className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 text-[30px] sm:text-[42px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.08]"
                      >
                        {TITLE_NAME_WORDS.map((word, wordIdx) => (
                          <span key={word} className="inline-flex overflow-hidden py-0.5">
                            {word.split('').map((char, charIdx) => {
                              const overallIdx = wordIdx * 9 + charIdx;
                              return (
                                <motion.span
                                  key={`${word}-${charIdx}`}
                                  initial={
                                    shouldReduceMotion
                                      ? { opacity: 1, y: 0 }
                                      : { opacity: 0, y: '105%' }
                                  }
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    delay: 0.42 + overallIdx * 0.028,
                                    duration: 0.46,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className="inline-block"
                                >
                                  {char}
                                </motion.span>
                              );
                            })}
                          </span>
                        ))}
                      </span>

                      <motion.span
                        aria-hidden="true"
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.72, type: 'spring', stiffness: 210, damping: 17 }}
                        className="mt-0.5 text-[28px] sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0284C7] leading-[1.08]"
                      >
                        Portfolio
                      </motion.span>
                    </h1>

                    {/* Animated Self-Drawing Double Hand-Drawn Swoosh */}
                    <div className="mt-1.5 sm:mt-2 w-full max-w-[300px] sm:max-w-[350px]" aria-hidden="true">
                      <svg
                        viewBox="0 0 360 20"
                        fill="none"
                        preserveAspectRatio="none"
                        className="w-full h-3.5 sm:h-4"
                      >
                        <motion.path
                          d="M4 13.5C74 4.5 188 2 356 9.5"
                          stroke="#38BDF8"
                          strokeWidth="4.6"
                          strokeLinecap="round"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.82, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                        />
                        <motion.path
                          d="M32 16.5C114 11 226 9.5 330 14"
                          stroke="#FEF08A"
                          strokeWidth="3.6"
                          strokeLinecap="round"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.98, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </svg>
                    </div>

                    {/* Subtitle Copy */}
                    <motion.p
                      id="welcome-popup-description"
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.94, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-3.5 sm:mt-4 max-w-[410px] text-xs sm:text-[15px] font-medium text-[#334155] leading-relaxed"
                    >
                      Step into my digital desk — flip through my portfolio notebook, unroll
                      project scrolls, chat with the magic diary, or leave a note on the wall.
                    </motion.p>

                    {/* Pinned Mini Stationery Highlight Tabs */}
                    <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                      {HIGHLIGHT_TABS.map((tab, idx) => (
                        <motion.span
                          key={tab.label}
                          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.85 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          whileHover={shouldReduceMotion ? undefined : { y: -3, rotate: 0, scale: 1.04 }}
                          transition={{
                            delay: 1.04 + idx * 0.08,
                            type: 'spring',
                            stiffness: 260,
                            damping: 18,
                          }}
                          className={`inline-flex items-center px-2.5 sm:px-3 py-1 rounded-lg border ${tab.bg} ${tab.border} ${tab.tilt} font-mono-stamp text-[10px] sm:text-[11px] font-semibold text-[#0F172A] shadow-[0_3px_10px_-4px_rgba(2,132,199,0.22)]`}
                        >
                          {tab.label}
                        </motion.span>
                      ))}
                    </div>

                    {/* Signature Tactile CTA Button with Shimmer Sweep */}
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 1.22, type: 'spring', stiffness: 210, damping: 18 }}
                      className="mt-6 sm:mt-7 w-full sm:w-auto"
                    >
                      <button
                        type="button"
                        id="welcome-popup-enter-btn"
                        onClick={onEnter}
                        className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 sm:px-8 py-3 sm:py-3.5 min-h-[48px] rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm sm:text-base shadow-[0_4px_0_#075985,0_14px_26px_-10px_rgba(2,132,199,0.58)] active:translate-y-0.5 active:shadow-[0_2px_0_#075985] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF5]"
                      >
                        {/* One-time + hover soft light sweep */}
                        {!shouldReduceMotion && (
                          <span
                            aria-hidden="true"
                            className="welcome-btn-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
                          />
                        )}
                        <span className="relative z-10">Explore the Portfolio</span>
                        <motion.span
                          aria-hidden="true"
                          className="relative z-10 inline-flex"
                          animate={shouldReduceMotion ? undefined : { x: [0, 4, 0] }}
                          transition={{
                            delay: 1.6,
                            duration: 1.6,
                            repeat: Infinity,
                            repeatDelay: 1.2,
                            ease: 'easeInOut',
                          }}
                        >
                          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </motion.span>
                      </button>
                    </motion.div>

                    {/* Subtle Signature Hint */}
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.38, duration: 0.45 }}
                      className="mt-3 font-mono-stamp text-[10px] sm:text-[11px] text-[#64748B]"
                    >
                      @hashmer.dev &middot; press Esc or click outside to enter
                    </motion.p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
