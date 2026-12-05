import { ArrowDownRight, Check } from 'lucide-react';
import { prospectiveScholarsData } from '../data/grantsAndTeaching';
import { phdGuidanceData } from '../data/leadership';
import { MetricCounter, ViewportReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface PhDGuidanceProps {
  onDraftPhdInquiry: (subject: string) => void;
}

export function PhDGuidance({ onDraftPhdInquiry }: PhDGuidanceProps) {
  return (
    <section
      id="phd-guidance"
      aria-labelledby="phd-guidance-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-tint)]/45 border-t border-[var(--hairline)] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="07"
          eyebrow="Mentorship & Doctoral Supervision"
          title={phdGuidanceData.heading}
          rightSlot={
            <div className="border-t lg:border-t-0 pt-4 lg:pt-0 text-left lg:text-right">
              <MetricCounter
                value={phdGuidanceData.statValue}
                className="font-serif font-semibold text-4xl sm:text-5xl text-[var(--brand-primary)] tabular-nums"
              />
              <div className="mt-1 text-xs tracking-wide text-[var(--ink-secondary)]">
                {phdGuidanceData.statLabel}
              </div>
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <ViewportReveal distancePx={14}>
              <figure className="border border-[var(--hairline-strong)] bg-[var(--bg-card)] group">
                <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-tint)]">
                  <ResilientImage
                    src={phdGuidanceData.image.src}
                    alt={phdGuidanceData.image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    wrapperClassName="w-full h-full"
                    fallbackTitle="Doctoral Research Mentorship"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-serif italic text-[var(--ink-secondary)] border-t border-[var(--hairline)]">
                  {phdGuidanceData.image.caption}
                </figcaption>
              </figure>
            </ViewportReveal>

            <ViewportReveal delayMs={80} distancePx={12}>
              <blockquote className="py-5 border-y border-[var(--accent)]/50">
                <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-[var(--ink-primary)]">
                  “{phdGuidanceData.philosophy}”
                </p>
              </blockquote>
            </ViewportReveal>
          </div>

          <div className="lg:col-span-7">
            <h3 id="phd-guidance-heading" className="sr-only">
              Supervision Pillars
            </h3>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline-strong)] bg-[var(--bg-card)]/70">
              {phdGuidanceData.pillars.map((pillar, index) => (
                <ViewportReveal key={pillar.id} delayMs={index * 65} distancePx={12}>
                  <article className="py-6 px-5 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="text-xs font-medium text-[var(--accent)] tabular-nums tracking-[0.16em]">
                        0{index + 1}
                      </span>
                      <h4 className="font-serif font-semibold text-lg sm:text-xl text-[var(--ink-primary)] tracking-wide">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] tracking-[0.01em]">
                      {pillar.description}
                    </p>
                  </article>
                </ViewportReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Prospective Ph.D. Scholars & Collaboration Guide */}
        <ViewportReveal delayMs={100} distancePx={14} className="mt-16 pt-12 border-t border-[var(--hairline-strong)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--brand-primary)]">
                {prospectiveScholarsData.eyebrow}
              </p>
              <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[var(--ink-primary)]">
                {prospectiveScholarsData.heading}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
                {prospectiveScholarsData.overview}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[var(--bg-card)] border border-[var(--hairline-strong)] p-5">
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--brand-primary)] mb-3">
                Prospective Applicant Preparation
              </h4>
              <ul className="space-y-2 text-xs sm:text-[13px] text-[var(--ink-primary)]">
                {prospectiveScholarsData.applicationChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--hairline-strong)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)] bg-[var(--bg-card)]">
            {prospectiveScholarsData.tracks.map((track) => (
              <article
                key={track.id}
                className="p-6 flex flex-col justify-between gap-5 hover:bg-[var(--bg-paper)]/65 transition-colors"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] tabular-nums">
                    {track.code}
                  </span>
                  <h4 className="mt-2 font-serif font-semibold text-lg text-[var(--ink-primary)] leading-snug">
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

                <div className="pt-4 border-t border-[var(--hairline)]">
                  <button
                    type="button"
                    onClick={() => onDraftPhdInquiry(track.inquirySubject)}
                    className="no-print w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-medium bg-[var(--bg-paper)] border border-[var(--hairline-strong)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Draft Doctoral Inquiry</span>
                    <ArrowDownRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </ViewportReveal>
      </div>
    </section>
  );
}
