import { ArrowDownRight, Check } from 'lucide-react';
import { prospectiveScholarsData } from '../data/grantsAndTeaching';
import { phdGuidanceData } from '../data/leadership';
import { MetricCounter, ViewportReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard, TiltedCard } from './lab/SpotlightTiltCard';

interface PhDGuidanceProps {
  onDraftPhdInquiry: (subject: string) => void;
}

export function PhDGuidance({ onDraftPhdInquiry }: PhDGuidanceProps) {
  return (
    <section
      id="phd-guidance"
      aria-labelledby="phd-guidance-heading"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)]"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="07"
          eyebrow="Mentorship & Doctoral Supervision"
          title={phdGuidanceData.heading}
          rightSlot={
            <div className="lab-glass px-6 py-4 text-left lg:text-right">
              <MetricCounter
                value={phdGuidanceData.statValue}
                className="font-display font-semibold text-4xl sm:text-5xl text-[var(--accent-primary)] tabular-nums"
              />
              <div className="mt-1 font-mono text-xs tracking-wide text-[var(--ink-secondary)]">
                {phdGuidanceData.statLabel}
              </div>
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <ViewportReveal distancePx={14}>
              <TiltedCard cursorLabel="View">
                <figure className="lab-glass-elevated overflow-hidden group">
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-surface-strong)]">
                    <ResilientImage
                      src={phdGuidanceData.image.src}
                      alt={phdGuidanceData.image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      wrapperClassName="w-full h-full"
                      fallbackTitle="Doctoral Research Mentorship"
                    />
                  </div>
                  <figcaption className="px-5 py-3 text-xs text-[var(--ink-secondary)] border-t border-[var(--border-glass)]">
                    {phdGuidanceData.image.caption}
                  </figcaption>
                </figure>
              </TiltedCard>
            </ViewportReveal>

            <ViewportReveal delayMs={70} distancePx={12}>
              <blockquote className="lab-glass p-6">
                <p className="font-display italic text-lg sm:text-xl leading-relaxed text-[var(--ink-primary)]">
                  “{phdGuidanceData.philosophy}”
                </p>
              </blockquote>
            </ViewportReveal>
          </div>

          <div className="lg:col-span-7">
            <h3 id="phd-guidance-heading" className="sr-only">
              Supervision Pillars
            </h3>
            <div className="lab-glass divide-y divide-[var(--border-glass)] overflow-hidden">
              {phdGuidanceData.pillars.map((pillar, index) => (
                <ViewportReveal key={pillar.id} delayMs={index * 60} distancePx={12}>
                  <article className="py-6 px-5 sm:px-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums tracking-[0.16em]">
                        0{index + 1}
                      </span>
                      <h4 className="font-display font-semibold text-lg sm:text-xl text-[var(--ink-primary)]">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.description}
                    </p>
                  </article>
                </ViewportReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Prospective Ph.D. Scholars & Collaboration Guide */}
        <ViewportReveal
          delayMs={90}
          distancePx={14}
          className="mt-16 pt-12 border-t border-[var(--border-glass)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--accent-primary)]">
                {prospectiveScholarsData.eyebrow}
              </p>
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--ink-primary)]">
                {prospectiveScholarsData.heading}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
                {prospectiveScholarsData.overview}
              </p>
            </div>

            <SpotlightCard className="lg:col-span-5 p-6">
              <h4 className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary)] mb-3">
                Prospective Applicant Preparation
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-[var(--ink-primary)]">
                {prospectiveScholarsData.applicationChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {prospectiveScholarsData.tracks.map((track) => (
              <SpotlightCard key={track.id} className="p-6 flex flex-col justify-between gap-5">
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent-secondary)] tabular-nums">
                    {track.code}
                  </span>
                  <h4 className="mt-2 font-display font-semibold text-lg text-[var(--ink-primary)] leading-snug">
                    {track.title}
                  </h4>

                  <div className="mt-4 space-y-2.5 text-xs text-[var(--ink-secondary)]">
                    <p>
                      <strong className="font-semibold text-[var(--ink-primary)]">Background:</strong>{' '}
                      {track.idealBackground}
                    </p>
                    <p>
                      <strong className="font-semibold text-[var(--ink-primary)]">Methods:</strong>{' '}
                      {track.methodsUsed}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-glass)]">
                  <button
                    type="button"
                    data-cursor="Apply"
                    onClick={() => onDraftPhdInquiry(track.inquirySubject)}
                    className="no-print w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-[var(--bg-surface-strong)] border border-[var(--border-glass)] text-[var(--ink-primary)] hover:bg-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                  >
                    <span>Draft Doctoral Inquiry</span>
                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </ViewportReveal>
      </div>
    </section>
  );
}
