import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface MobileScrollTopButtonProps {
  onScrollTop: () => void;
  hidden?: boolean;
}

export function MobileScrollTopButton({
  onScrollTop,
  hidden = false,
}: MobileScrollTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > 320);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const showButton = visible && !hidden;

  return (
    <AnimatePresence>
      {showButton && (
        <motion.button
          type="button"
          onClick={onScrollTop}
          aria-label="Scroll back to top"
          initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.92 }}
          transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="no-print lg:hidden fixed bottom-5 right-4 z-35 w-11 h-11 rounded-full bg-[var(--accent-primary)] text-[var(--accent-ink)] border border-[var(--border-glass)] shadow-[0_10px_28px_rgba(28,19,14,0.22)] inline-flex items-center justify-center hover:brightness-110 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
