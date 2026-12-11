import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { educationHistory, experienceHistory } from '../data/journey';
import {
  TimelineRailDraw,
  ViewportReveal,
  usePrefersReducedMotion,
} from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './lab/SpotlightTiltCard';

gsap.registerPlugin(ScrollTrigger);

export function AcademicJourney() {
  const reducedMotion = usePrefersReducedMotion();
  const pinSectionRef = useRef<HTMLDivElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const pinEl = pinSectionRef.current;
    const clipEl = clipRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !clipEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () =>
        Math.max(0, trackEl.scrollWidth - clipEl.clientWidth);

      if (getScrollDistance() <= 24) return;

      gsap.to(trackEl, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          scrub: 0.75,
          start: 'top 100px',
          end: () => `+=${Math.max(240, getScrollDistance() + 140)}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-y border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/25 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="02"
          eyebrow="Chronology & Credentials"
          title="Academic Journey & Appointments"
          subtitle="Illustrative progression across foundational chemical engineering training, doctoral materials research, and academic leadership."
        />

        {/* Pinned Horizontal Education Track (Desktop GSAP ScrollTrigger, responsive grid below lg) */}
        <div ref={pinSectionRef} className="mb-16 sm:mb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-7 border-b border-[var(--border-glass)]">
            <div className="flex items-center gap-3">
              <h3 className="font-display font-semibold text-2xl text-[var(--ink-primary)]">
                Education Milestones
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full border border-[var(--border-glass)] text-[var(--accent-primary)]">
                2001 – 2008
              </span>
            </div>
            <span className="hidden lg:inline font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
              Scroll to traverse chronology →
            </span>
          </div>

          <div ref={clipRef} className="overflow-hidden py-1.5">
            <div
              ref={trackRef}
              className="grid grid-cols-1 md:grid-cols-3 lg:flex lg:flex-nowrap gap-6 will-change-transform"
            >
              {educationHistory.map((item, idx) => (
                <div
                  key={item.id}
                  className="lg:w-[460px] xl:w-[490px] shrink-0"
                >
                <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--accent-primary)] tabular-nums">
                        {item.year}
                      </span>
                      <span className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[var(--border-glass)] text-[var(--ink-secondary)]">
                        Stage 0{idx + 1}
                      </span>
                    </div>
                    <h4 className="font-display font-semibold text-xl sm:text-2xl text-[var(--ink-primary)]">
                      {item.degree}
                    </h4>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent-secondary)]">
                      {item.institution}
                    </p>
                    <p className="font-mono text-xs text-[var(--ink-muted)] mt-0.5">
                      {item.location}
                    </p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-[var(--border-glass)] text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.focus}
                  </p>
                </SpotlightCard>
              </div>
            ))}
            </div>
          </div>
        </div>

        {/* Vertical Animated Experience Appointments */}
        <div>
          <div className="flex items-center justify-between pb-4 mb-8 border-b border-[var(--border-glass)]">
            <h3 className="font-display font-semibold text-2xl text-[var(--ink-primary)]">
              Professional Experience
            </h3>
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[var(--accent-primary)]">
              2008 – Present
            </span>
          </div>

          <TimelineRailDraw className="space-y-8">
            {experienceHistory.map((item, idx) => (
              <li key={item.id} className="pl-7 relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5.5px] top-6 w-3 h-3 rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-primary)] border-2 border-[var(--bg-base)]"
                />
                <ViewportReveal delayMs={idx * 90} distancePx={14}>
                  <SpotlightCard className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary)] tabular-nums">
                        {item.period}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {item.department}
                      </span>
                    </div>

                    <h4 className="font-display font-semibold text-2xl text-[var(--ink-primary)]">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--border-glass)] pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-[var(--ink-secondary)] flex items-start gap-2.5"
                        >
                          <span aria-hidden="true" className="text-[var(--accent-primary)] mt-0.5">
                            —
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </ViewportReveal>
              </li>
            ))}
          </TimelineRailDraw>
        </div>
      </div>
    </section>
  );
}
