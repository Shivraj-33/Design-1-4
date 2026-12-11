import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  computeParallaxOffset,
  computeScrollProgress,
  formatInterpolatedMetric,
  parseMetricValue,
} from '../utils/motion';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useOnceInView<T extends HTMLElement>(threshold = 0.08) {
  const ref = useRef<T | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hasEntered, setHasEntered] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setHasEntered(true);
      return;
    }
    const el = ref.current;
    if (!el || hasEntered) return;

    const checkVisibleOrPassed = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setHasEntered(true);
        return true;
      }
      return false;
    };

    if (checkVisibleOrPassed()) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            setHasEntered(true);
            observer.disconnect();
            window.removeEventListener('scroll', onScrollFallback);
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const onScrollFallback = () => {
      if (checkVisibleOrPassed()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollFallback);
      }
    };

    const onBeforePrint = () => {
      setHasEntered(true);
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };

    observer.observe(el);
    window.addEventListener('scroll', onScrollFallback, { passive: true });
    window.addEventListener('beforeprint', onBeforePrint);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
      window.removeEventListener('beforeprint', onBeforePrint);
    };
  }, [hasEntered, reducedMotion, threshold]);

  return { ref, hasEntered: hasEntered || reducedMotion };
}

interface ViewportRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  distancePx?: number;
  threshold?: number;
}

export function ViewportReveal({
  children,
  className = '',
  delayMs = 0,
  distancePx = 16,
  threshold = 0.06,
}: ViewportRevealProps) {
  const { ref, hasEntered } = useOnceInView<HTMLDivElement>(threshold);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      data-motion-reveal=""
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              opacity: hasEntered ? 1 : 0,
              transform: hasEntered ? 'translate3d(0, 0, 0)' : `translate3d(0, ${distancePx}px, 0)`,
              transitionProperty: 'opacity, transform',
              transitionDuration: '560ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: hasEntered ? `${delayMs}ms` : '0ms',
            }
      }
    >
      {children}
    </div>
  );
}

interface TimelineRailDrawProps {
  children: ReactNode;
  lineColorClass?: string;
  className?: string;
}

export function TimelineRailDraw({
  children,
  lineColorClass = 'bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--border-glass)]',
  className = '',
}: TimelineRailDrawProps) {
  const { ref, hasEntered } = useOnceInView<HTMLDivElement>(0.08);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div ref={ref} className="relative ml-3">
      <span
        aria-hidden="true"
        data-motion-rail=""
        className={`absolute left-0 top-0 bottom-0 w-px origin-top ${lineColorClass}`}
        style={
          reducedMotion
            ? undefined
            : {
                transform: hasEntered ? 'scaleY(1)' : 'scaleY(0)',
                transition: 'transform 780ms cubic-bezier(0.16, 1, 0.3, 1)',
              }
        }
      />
      <ol className={`space-y-8 ${className}`}>{children}</ol>
    </div>
  );
}

interface MetricCounterProps {
  value: string;
  className?: string;
  durationMs?: number;
}

export function MetricCounter({
  value,
  className = '',
  durationMs = 950,
}: MetricCounterProps) {
  const { ref, hasEntered } = useOnceInView<HTMLSpanElement>(0.05);
  const reducedMotion = usePrefersReducedMotion();
  const parsed = useMemo(() => parseMetricValue(value), [value]);
  const [displayValue, setDisplayValue] = useState<string>(() =>
    reducedMotion ? value : formatInterpolatedMetric(parsed, 0)
  );
  const animatedValueRef = useRef<string | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!hasEntered || animatedValueRef.current === value) return;
    animatedValueRef.current = value;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      setDisplayValue(formatInterpolatedMetric(parsed, progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationMs, hasEntered, parsed, reducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      <span className="print:hidden">{displayValue}</span>
      <span className="hidden print:inline">{value}</span>
    </span>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  maxShiftPx?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  maxShiftPx = 18,
  className = '',
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setOffset(0);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (window.innerWidth < 1024) {
        setOffset(0);
        return;
      }
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      setOffset(computeParallaxOffset(centerY, window.innerHeight, maxShiftPx));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [maxShiftPx, reducedMotion]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `translate3d(0, ${offset}px, 0)`,
              transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: 'transform',
            }
      }
    >
      {children}
    </div>
  );
}

export function ReadingProgressBar({ className = '' }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const next = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setProgress(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`no-print fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none overflow-hidden ${className}`}
    >
      <div
        data-testid="reading-progress-bar"
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-amber)]"
        style={{
          transform: `scaleX(${progress})`,
          transition: reducedMotion ? 'none' : 'transform 85ms linear',
        }}
      />
    </div>
  );
}
