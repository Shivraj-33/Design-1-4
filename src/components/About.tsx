import { profileData } from '../data/profile';
import { ViewportReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';
import { WordScrollQuote } from './lab/MotionText';
import { SpotlightCard, TiltedCard } from './lab/SpotlightTiltCard';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="01"
          eyebrow="Academic Biography & Philosophy"
          title={profileData.about.sectionTitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Microscopy Specimen + Word-by-Word Pull Quote */}
          <div className="lg:col-span-5 space-y-6">
            <ViewportReveal distancePx={14}>
              <TiltedCard cursorLabel="View">
                <figure className="lab-glass-elevated overflow-hidden group">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-glass)] font-mono text-[10.5px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
                    <span className="text-[var(--accent-primary)]">Lab Specimen 01</span>
                    <span>Microscopy</span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-surface-strong)]">
                    <ResilientImage
                      src={profileData.aboutPortrait.src}
                      alt={profileData.aboutPortrait.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      wrapperClassName="w-full h-full"
                      fallbackTitle="Materials Characterization Laboratory"
                    />
                  </div>
                  <figcaption className="px-5 py-3 text-xs text-[var(--ink-secondary)] border-t border-[var(--border-glass)]">
                    {profileData.aboutPortrait.caption}
                  </figcaption>
                </figure>
              </TiltedCard>
            </ViewportReveal>

            <ViewportReveal delayMs={70} distancePx={12}>
              <blockquote className="lab-glass p-6 sm:p-7">
                <WordScrollQuote
                  text={profileData.about.pullQuote}
                  className="font-display text-xl sm:text-2xl leading-[1.42] text-[var(--ink-primary)]"
                />
                <cite className="block not-italic mt-4 pt-4 border-t border-[var(--border-glass)] font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                  — {profileData.fullName} · Sample Academic Statement
                </cite>
              </blockquote>
            </ViewportReveal>
          </div>

          {/* Right Column: Floating Expertise Grid + Pedagogical Bento Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <ViewportReveal distancePx={12}>
              <SpotlightCard className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--accent-primary)] mb-3">
                  Executive Narrative
                </p>
                <p className="text-base sm:text-[17px] leading-[1.78] text-[var(--ink-primary)]/90">
                  {profileData.about.leadParagraph}
                </p>
              </SpotlightCard>
            </ViewportReveal>

            {/* 6 Floating Expertise Nodes */}
            <ViewportReveal delayMs={60} distancePx={12}>
              <div>
                <h3 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-3">
                  Core Areas of Expertise
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {profileData.about.areasOfExpertise.map((area, idx) => (
                    <div
                      key={area}
                      className="lab-glass px-4 py-3.5 flex items-center justify-between gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60"
                    >
                      <span className="text-xs sm:text-[13px] font-medium text-[var(--ink-primary)]">
                        {area}
                      </span>
                      <span className="font-mono text-[10.5px] text-[var(--accent-primary)] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ViewportReveal>

            {/* 5 Pedagogical Pillars in Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileData.about.pillars.map((pillar, index) => {
                const isWide = index === profileData.about.pillars.length - 1;
                return (
                  <ViewportReveal
                    key={pillar.heading}
                    delayMs={index * 55}
                    distancePx={12}
                    className={isWide ? 'sm:col-span-2' : ''}
                  >
                    <SpotlightCard className="p-5 sm:p-6 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2.5">
                          <span className="font-mono text-[11px] text-[var(--accent-secondary)] tabular-nums tracking-[0.16em]">
                            PILLAR 0{index + 1}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-lg text-[var(--ink-primary)]">
                          {pillar.heading}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {pillar.body}
                        </p>
                      </div>
                    </SpotlightCard>
                  </ViewportReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
