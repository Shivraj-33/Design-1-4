import { profileData } from '../data/profile';
import { ViewportReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="01"
          eyebrow="Academic Biography & Philosophy"
          title={profileData.about.sectionTitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <ViewportReveal distancePx={14}>
              <figure className="border border-[var(--hairline)] bg-[var(--bg-card)] group editorial-lift">
                <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-tint)]">
                  <ResilientImage
                    src={profileData.aboutPortrait.src}
                    alt={profileData.aboutPortrait.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    wrapperClassName="w-full h-full"
                    fallbackTitle="Materials Characterization Laboratory"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-serif italic text-[var(--ink-secondary)] border-t border-[var(--hairline)]">
                  {profileData.aboutPortrait.caption}
                </figcaption>
              </figure>
            </ViewportReveal>

            <ViewportReveal delayMs={80} distancePx={12}>
              <blockquote className="py-6 border-y border-[var(--accent)]/60">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[var(--ink-primary)]">
                  “{profileData.about.pullQuote}”
                </p>
                <cite className="block not-italic mt-3 text-xs tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                  — {profileData.fullName} · Sample Academic Statement
                </cite>
              </blockquote>
            </ViewportReveal>

            <ViewportReveal delayMs={120} distancePx={12}>
              <div>
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--brand-primary)] mb-4">
                  Core Areas of Expertise
                </h3>
                <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                  {profileData.about.areasOfExpertise.map((area, idx) => (
                    <li
                      key={area}
                      className="py-2.5 flex items-center justify-between text-sm text-[var(--ink-primary)] hover:pl-1.5 transition-all duration-150"
                    >
                      <span>{area}</span>
                      <span className="text-xs text-[var(--accent)] tabular-nums">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ViewportReveal>
          </div>

          <div className="lg:col-span-7">
            <ViewportReveal distancePx={12}>
              <p className="text-base sm:text-[17px] leading-[1.8] text-[var(--ink-primary)] max-w-prose first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[var(--brand-primary)]">
                {profileData.about.leadParagraph}
              </p>
            </ViewportReveal>

            <div className="mt-10 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
              {profileData.about.pillars.map((pillar, index) => (
                <ViewportReveal key={pillar.heading} delayMs={index * 60} distancePx={12}>
                  <article className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                    <div className="sm:col-span-4 flex items-baseline gap-2.5">
                      <span className="text-xs font-medium text-[var(--accent)] tabular-nums">
                        0{index + 1}
                      </span>
                      <h3 className="font-serif font-semibold text-lg text-[var(--ink-primary)]">
                        {pillar.heading}
                      </h3>
                    </div>
                    <p className="sm:col-span-8 text-sm sm:text-[15px] leading-[1.7] text-[var(--ink-secondary)] max-w-prose">
                      {pillar.body}
                    </p>
                  </article>
                </ViewportReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
