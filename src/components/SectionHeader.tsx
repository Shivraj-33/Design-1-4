import type { ReactNode } from 'react';
import { useOnceInView, usePrefersReducedMotion } from './MotionPrimitives';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'light' | 'dark';
  rightSlot?: ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  theme = 'light',
  rightSlot,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';
  const { ref, hasEntered } = useOnceInView<HTMLDivElement>(0.08);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      data-motion-reveal=""
      className={`border-b pb-8 mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 ${
        isDark ? 'border-white/15' : 'border-[var(--hairline-strong)]'
      }`}
      style={
        reducedMotion
          ? undefined
          : {
              opacity: hasEntered ? 1 : 0,
              transform: hasEntered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
              transition:
                'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1), transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
    >
      <div className="max-w-3xl">
        <div className="flex items-center gap-3 mb-4">
          <span
            className={`text-xs font-medium tracking-[0.22em] tabular-nums ${
              isDark ? 'text-[var(--accent)]' : 'text-[var(--brand-primary)]'
            }`}
          >
            {index}
          </span>
          <span
            aria-hidden="true"
            data-motion-rail=""
            className={`h-px w-8 origin-left bg-[var(--accent)] ${isDark ? 'opacity-80' : ''}`}
            style={
              reducedMotion
                ? undefined
                : {
                    transform: hasEntered ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1) 120ms',
                  }
            }
          />
          <span
            className={`text-xs font-medium tracking-[0.16em] uppercase ${
              isDark ? 'text-white/75' : 'text-[var(--ink-secondary)]'
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className={`font-serif font-semibold text-3xl sm:text-4xl lg:text-[2.625rem] leading-[1.16] tracking-tight ${
            isDark ? 'text-white' : 'text-[var(--ink-primary)]'
          }`}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className={`mt-4 text-base sm:text-[17px] leading-relaxed max-w-2xl ${
              isDark ? 'text-white/80' : 'text-[var(--ink-secondary)]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
