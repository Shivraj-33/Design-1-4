import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../MotionPrimitives';

export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [suspended, setSuspended] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [interactive, setInteractive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      document.body.classList.remove('lab-custom-cursor');
      return;
    }

    const check = () => {
      const fine = window.matchMedia('(pointer: fine)').matches;
      const desktop = window.innerWidth >= 1024;
      const modalOpen = Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
      const active = fine && desktop && !reducedMotion;
      setEnabled(active);
      setSuspended(modalOpen);
      if (active && !modalOpen) {
        document.body.classList.add('lab-custom-cursor');
      } else {
        document.body.classList.remove('lab-custom-cursor');
      }
    };

    check();
    const domObserver = new MutationObserver(check);
    domObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('resize', check, { passive: true });
    return () => {
      domObserver.disconnect();
      window.removeEventListener('resize', check);
      document.body.classList.remove('lab-custom-cursor');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled || suspended) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      setPos({ x: currentX, y: currentY });
      rafId = window.requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[role="dialog"]')) {
        setVisible(false);
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      const actionEl = target?.closest<HTMLElement>('a, button, [role="tab"], input, select, textarea');

      if (cursorEl?.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        setInteractive(true);
      } else if (actionEl) {
        setLabel('');
        setInteractive(true);
      } else {
        setLabel('');
        setInteractive(false);
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled, suspended]);

  if (!enabled || suspended || !visible) return null;

  const size = label ? 68 : interactive ? 44 : 28;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 left-0 z-[95] flex items-center justify-center rounded-full border border-[var(--accent-primary)]/75 transition-[width,height,background-color] duration-150"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        backgroundColor: label ? 'var(--bg-pill)' : 'var(--glow-primary)',
        boxShadow: '0 0 24px var(--glow-primary)',
      }}
    >
      {label ? (
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-primary)]">
          {label}
        </span>
      ) : (
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
      )}
    </div>
  );
}
