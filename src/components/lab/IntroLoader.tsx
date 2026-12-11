import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from '../MotionPrimitives';

export function IntroLoader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.search.includes('skipIntro=1')) return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible || reducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setVisible(false), 1100);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Laboratory portfolio intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="no-print fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#FBF7F3] text-[#1C130E] px-6"
        >
          <div className="relative flex flex-col items-center text-center gap-6">
            <motion.svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: 60 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            >
              <polygon
                points="36,6 62,21 62,51 36,66 10,51 10,21"
                fill="none"
                stroke="#B45309"
                strokeWidth="1.6"
              />
              <polygon
                points="36,16 53,26 53,46 36,56 19,46 19,26"
                fill="none"
                stroke="#BE123C"
                strokeWidth="1.3"
              />
              <circle cx="36" cy="36" r="4" fill="#B45309" />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="space-y-1.5"
            >
              <p className="font-mono text-xs tracking-[0.26em] uppercase text-[#B45309]">
                Materials Science Monograph
              </p>
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C130E]">
                Dr. Arjun Mehta
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-2 px-4 py-2 rounded-full border border-[#1C130E]/15 text-xs font-mono tracking-wider text-[#5B493E] hover:text-[#1C130E] hover:border-[#B45309] transition-colors cursor-pointer"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
