import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    'Initializing systems...',
    'Loading neural interface...',
    'Calibrating IoT sensors...',
    'Launching experience...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + (100 - p) * 0.08 + 0.5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return 100;
        }
        return next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 25) setPhase(1);
    if (progress > 55) setPhase(2);
    if (progress > 85) setPhase(3);
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: 'var(--bg)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(230,57,70,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(230,57,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.04) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-12">
        {/* Logo animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-4"
        >
          {/* Animated logo */}
          <div className="relative">
            {/* Outer rings */}
            {[60, 80, 100].map((size, i) => (
              <div
                key={size}
                className="absolute rounded-full border"
                style={{
                  width: size,
                  height: size,
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  borderColor: `rgba(230,57,70,${0.3 - i * 0.08})`,
                  animation: `rotate-slow ${6 + i * 2}s linear infinite ${i % 2 === 0 ? '' : 'reverse'}`,
                }}
              />
            ))}

            {/* Core */}
            <div
              className="relative w-12 h-12 rounded-sm flex items-center justify-center font-mono font-bold text-white text-sm"
              style={{
                background: 'var(--red)',
                boxShadow: '0 0 30px rgba(230,57,70,0.6)',
              }}
            >
              MY
            </div>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
              Mohamed Yaseen
            </span>
            <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
              Portfolio System v2.0
            </span>
          </div>
        </motion.div>

        {/* Progress */}
        <div className="flex flex-col items-center gap-4 w-64">
          {/* Phase text */}
          <AnimatePresence mode="wait">
            <motion.span
              key={phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="font-mono text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              {phases[phase]}
            </motion.span>
          </AnimatePresence>

          {/* Progress bar */}
          <div
            className="relative w-full h-px overflow-hidden"
            style={{ background: 'var(--border)' }}
          >
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--red), #ff6b6b)',
                boxShadow: '0 0 8px var(--red)',
              }}
              transition={{ duration: 0.05 }}
            />
          </div>

          {/* Percentage */}
          <span className="font-mono text-xs" style={{ color: 'var(--red)' }}>
            {Math.round(progress)}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
