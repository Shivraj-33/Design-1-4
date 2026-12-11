import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { leadershipData } from '../data/leadership';
import { ViewportReveal, usePrefersReducedMotion } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard, TiltedCard } from './lab/SpotlightTiltCard';

export function Leadership() {
  const [expandedRoleId, setExpandedRoleId] = useState<string>(leadershipData.roles[0]?.id ?? '');
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="leadership" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="03"
          eyebrow="Academic Governance & Service"
          title={leadershipData.sectionTitle}
          subtitle={leadershipData.sectionLead}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12 items-center">
          <ViewportReveal distancePx={14} className="lg:col-span-6">
            <TiltedCard cursorLabel="View">
              <figure className="lab-glass-elevated overflow-hidden group">
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-surface-strong)]">
                  <ResilientImage
                    src={leadershipData.featuredImage.src}
                    alt={leadershipData.featuredImage.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    wrapperClassName="w-full h-full"
                    fallbackTitle="Academic Symposium & Governance"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-[var(--ink-secondary)] border-t border-[var(--border-glass)]">
                  {leadershipData.featuredImage.caption}
                </figcaption>
              </figure>
            </TiltedCard>
          </ViewportReveal>

          <ViewportReveal delayMs={70} distancePx={12} className="lg:col-span-6">
            <SpotlightCard className="p-7 sm:p-8 space-y-4">
              <p className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[var(--accent-primary)]">
                Institutional Mandate (Illustrative)
              </p>
              <h3 className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-[var(--ink-primary)]">
                Building enduring research capacity through collaborative faculty stewardship.
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                Beyond individual laboratory inquiry, academic leadership involves cultivating
                transparent review processes, modernizing analytical infrastructure, and mentoring
                emerging investigators across departmental boundaries.
              </p>
            </SpotlightCard>
          </ViewportReveal>
        </div>

        {/* Expandable Glass Governance Ledger */}
        <div className="lab-glass divide-y divide-[var(--border-glass)] overflow-hidden">
          {leadershipData.roles.map((role, index) => {
            const isExpanded = expandedRoleId === role.id;
            return (
              <ViewportReveal key={role.id} delayMs={index * 40} distancePx={10}>
                <div className="transition-colors duration-150 hover:bg-white/[0.02]">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedRoleId(isExpanded ? '' : role.id)}
                    className="w-full text-left py-5 px-5 sm:px-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center cursor-pointer"
                  >
                    <div className="md:col-span-1 font-mono text-xs font-semibold text-[var(--accent-primary)] tabular-nums tracking-[0.16em]">
                      {role.index}
                    </div>
                    <div className="md:col-span-4">
                      <h4 className="font-display font-semibold text-lg sm:text-xl text-[var(--ink-primary)]">
                        {role.title}
                      </h4>
                    </div>
                    <div className="md:col-span-4 text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                      {role.scope}
                    </div>
                    <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 font-mono text-xs font-medium text-[var(--accent-secondary)] tabular-nums">
                      <span>{role.impactMetric}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[var(--ink-secondary)] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[var(--accent-primary)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-5 md:grid md:grid-cols-12 md:gap-6">
                          <div className="md:col-start-2 md:col-span-10 pt-3 border-t border-[var(--border-glass)]">
                            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
                              {role.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ViewportReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
