import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicLoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function CinematicLoader({ onComplete, reducedMotion }: CinematicLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 200);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#121612] px-6"
          aria-label="Loading Kaivalya Mohan Ajmire portfolio"
        >
          <div className="relative flex flex-col items-center">
            <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
              <div
                className="absolute inset-0 animate-spin rounded-full border border-gold-400/25 border-t-gold-400"
                style={{ animationDuration: '2.2s' }}
              />
              <div
                className="absolute inset-2 animate-spin rounded-full border border-jade-400/20 border-b-jade-300"
                style={{ animationDuration: '3.4s', animationDirection: 'reverse' }}
              />
              <span className="font-display text-lg font-semibold tracking-[0.22em] text-silver-100">
                KA
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-300">
              Kaivalya Mohan Ajmire
            </p>
            <h1 className="mt-2 font-display text-xl font-medium tracking-tight text-silver-100 sm:text-2xl">
              AI &amp; Data Science Studio
            </h1>

            <div className="mt-6 h-[2px] w-56 overflow-hidden rounded-full bg-gold-400/15">
              <div
                className="h-full bg-gradient-to-r from-jade-400 via-gold-300 to-gold-400 transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex w-56 items-center justify-between font-mono text-[11px] text-silver-400">
              <span>INITIALIZING 3D SPACE</span>
              <span>{progress}%</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="mt-6 rounded-full border border-gold-400/30 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-gold-200 transition hover:border-gold-300 hover:text-silver-100"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
