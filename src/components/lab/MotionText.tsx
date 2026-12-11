import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useOnceInView, usePrefersReducedMotion } from '../MotionPrimitives';

interface SplitTextProps {
  text: string;
  className?: string;
  delayStepMs?: number;
  initialDelayMs?: number;
}

export function SplitText({
  text,
  className = '',
  delayStepMs = 26,
  initialDelayMs = 80,
}: SplitTextProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
          {Array.from(word).map((char, cIdx) => {
            const idx = charIndex++;
            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.56,
                  delay: (initialDelayMs + idx * delayStepMs) / 1000,
                  ease: [0.16, 1, 0.3, 1],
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
  );
}

interface BlurTextProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function BlurText({ children, className = '', delayMs = 0 }: BlurTextProps) {
  const { ref, hasEntered } = useOnceInView<HTMLDivElement>(0.06);
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      data-motion-reveal=""
      className={className}
      style={{
        opacity: hasEntered ? 1 : 0,
        filter: hasEntered ? 'blur(0px)' : 'blur(6px)',
        transform: hasEntered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
        transition: `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, filter 600ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function WordScrollQuote({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.52'],
  });

  if (reducedMotion) {
    return <p className={className}>“{text}”</p>;
  }

  const words = text.split(/\s+/);

  return (
    <p ref={containerRef} className={className} aria-label={`"${text}"`}>
      <span aria-hidden="true" className="text-[var(--accent-primary)] mr-1">
        “
      </span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const start = (index / words.length) * 0.85;
          const end = Math.min(1, start + 0.25);
          return (
            <ScrollWord
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </span>
      <span aria-hidden="true" className="text-[var(--accent-primary)]">
        ”
      </span>
    </p>
  );
}
