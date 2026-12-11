import type { ReactNode } from 'react';
import { useOnceInView, usePrefersReducedMotion } from './MotionPrimitives';
import { BlurText } from './lab/MotionText';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  rightSlot,
}: SectionHeaderProps) {
  const { ref, hasEntered } = useOnceInView<HTMLDivElement>(0.08);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      className="border-b border-[var(--border-glass)] pb-8 mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
    >
      <div className="max-w-3xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] font-mono text-xs font-medium tracking-[0.18em] text-[var(--accent-primary)] tabular-nums">
            {index}
          </span>
          <span
            aria-hidden="true"
            data-motion-rail=""
            className="h-px w-10 origin-left bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: hasEntered ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1) 100ms',
                  }
            }
          />
          <span className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
            {eyebrow}
          </span>
        </div>

        <BlurText>
          <h2 className="font-display font-semibold text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-tight text-[var(--ink-primary)]">
            {title}
          </h2>
        </BlurText>

        {subtitle && (
          <BlurText delayMs={70}>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed max-w-2xl text-[var(--ink-secondary)]">
              {subtitle}
            </p>
          </BlurText>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
