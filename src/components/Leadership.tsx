import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { leadershipData } from '../data/leadership';
import { ViewportReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

export function Leadership() {
  const [expandedRoleId, setExpandedRoleId] = useState<string>(leadershipData.roles[0]?.id ?? '');

  return (
    <section id="leadership" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="03"
          eyebrow="Academic Governance & Service"
          title={leadershipData.sectionTitle}
          subtitle={leadershipData.sectionLead}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14 items-center">
          <ViewportReveal distancePx={14} className="lg:col-span-6">
            <figure className="border border-[var(--hairline)] bg-[var(--bg-card)] group editorial-lift">
              <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-tint)]">
                <ResilientImage
                  src={leadershipData.featuredImage.src}
                  alt={leadershipData.featuredImage.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  wrapperClassName="w-full h-full"
                  fallbackTitle="Academic Symposium & Governance"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[var(--ink-secondary)] border-t border-[var(--hairline)]">
                {leadershipData.featuredImage.caption}
              </figcaption>
            </figure>
          </ViewportReveal>

          <ViewportReveal delayMs={80} distancePx={12} className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--brand-primary)]">
              Institutional Mandate (Illustrative)
            </p>
            <h3 className="font-serif font-semibold text-2xl sm:text-3xl leading-snug text-[var(--ink-primary)]">
              Building enduring research capacity through collaborative faculty stewardship.
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] max-w-prose">
              Beyond individual laboratory inquiry, academic leadership involves cultivating
              transparent review processes, modernizing analytical infrastructure, and mentoring
              emerging investigators across departmental boundaries.
            </p>
          </ViewportReveal>
        </div>

        {/* Ruled Swiss Governance Ledger */}
        <div className="border-t border-[var(--hairline-strong)] divide-y divide-[var(--hairline)] bg-[var(--bg-card)]/70">
          {leadershipData.roles.map((role, index) => {
            const isExpanded = expandedRoleId === role.id;
            return (
              <ViewportReveal key={role.id} delayMs={index * 45} distancePx={10}>
                <div className="transition-colors duration-150 hover:bg-[var(--bg-card)]">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedRoleId(isExpanded ? '' : role.id)}
                    className="w-full text-left py-5 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center cursor-pointer"
                  >
                    <div className="md:col-span-1 text-xs font-semibold text-[var(--accent)] tabular-nums tracking-[0.16em]">
                      {role.index}
                    </div>
                    <div className="md:col-span-4">
                      <h4 className="font-serif font-semibold text-lg sm:text-xl text-[var(--ink-primary)]">
                        {role.title}
                      </h4>
                    </div>
                    <div className="md:col-span-4 text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                      {role.scope}
                    </div>
                    <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                      <span>{role.impactMetric}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 sm:px-6 pb-5 md:grid md:grid-cols-12 md:gap-6 animate-item-in">
                      <div className="md:col-start-2 md:col-span-10 pt-2 border-t border-[var(--hairline)]">
                        <p className="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
                          {role.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </ViewportReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
