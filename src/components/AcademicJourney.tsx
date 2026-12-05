import { educationHistory, experienceHistory } from '../data/journey';
import { TimelineRailDraw, ViewportReveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

export function AcademicJourney() {
  return (
    <section
      id="journey"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-tint)]/55 border-y border-[var(--hairline)] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="02"
          eyebrow="Chronology & Credentials"
          title="Academic Journey & Appointments"
          subtitle="Illustrative progression across foundational chemical engineering training, doctoral materials research, and academic leadership."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-[var(--hairline-strong)]">
              <h3 className="font-serif font-semibold text-2xl text-[var(--ink-primary)]">
                Education
              </h3>
              <span className="text-xs tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                2001 – 2008
              </span>
            </div>

            <TimelineRailDraw lineColorClass="bg-[var(--accent)]/65">
              {educationHistory.map((item, idx) => (
                <li key={item.id} className="pl-7 relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[4.5px] top-1.5 w-2.5 h-2.5 bg-[var(--bg-paper)] border-2 border-[var(--accent)]"
                  />
                  <ViewportReveal delayMs={idx * 90} distancePx={12}>
                    <div className="text-xs font-semibold tracking-[0.18em] text-[var(--brand-primary)] tabular-nums">
                      {item.year}
                    </div>
                    <h4 className="mt-1 font-serif font-semibold text-xl text-[var(--ink-primary)]">
                      {item.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]/85">
                      {item.institution}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">{item.location}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.focus}
                    </p>
                  </ViewportReveal>
                </li>
              ))}
            </TimelineRailDraw>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-[var(--hairline-strong)]">
              <h3 className="font-serif font-semibold text-2xl text-[var(--ink-primary)]">
                Professional Experience
              </h3>
              <span className="text-xs tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                2008 – Present
              </span>
            </div>

            <TimelineRailDraw lineColorClass="bg-[var(--brand-primary)]/40" className="space-y-10">
              {experienceHistory.map((item, idx) => (
                <li key={item.id} className="pl-7 relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5.5px] top-1.5 w-3 h-3 bg-[var(--brand-primary)] border-2 border-[var(--bg-paper)]"
                  />
                  <ViewportReveal delayMs={idx * 110} distancePx={14}>
                    <div className="inline-block text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent)] tabular-nums">
                      {item.period}
                    </div>
                    <h4 className="mt-1 font-serif font-semibold text-2xl text-[var(--ink-primary)]">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--brand-primary)]">
                      {item.institution} · {item.department}
                    </p>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-primary)]/85 max-w-prose">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[var(--hairline)] pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-[var(--ink-secondary)] flex items-start gap-2.5"
                        >
                          <span aria-hidden="true" className="text-[var(--accent)] mt-1">
                            —
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </ViewportReveal>
                </li>
              ))}
            </TimelineRailDraw>
          </div>
        </div>
      </div>
    </section>
  );
}
