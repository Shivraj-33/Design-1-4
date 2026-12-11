import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { ViewportReveal, usePrefersReducedMotion } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const [expandedId, setExpandedId] = useState<string>(achievementsData[0]?.id ?? '');
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/20"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="08"
          eyebrow="Honors & Citations (Illustrative)"
          title="Achievements & Academic Recognition"
          subtitle="Structured institutional ledger of sample awards and citations presented for academic portfolio demonstration."
        />

        <div className="lab-glass overflow-hidden divide-y divide-[var(--border-glass)]">
          <div className="hidden md:grid md:grid-cols-12 gap-6 px-7 py-3.5 font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[var(--ink-muted)] bg-[var(--bg-surface-strong)]/60">
            <div className="col-span-2">Year · Domain</div>
            <div className="col-span-5">Distinction Title</div>
            <div className="col-span-4">Conferring Body</div>
            <div className="col-span-1 text-right">Detail</div>
          </div>

          {achievementsData.map((item, index) => {
            const isOpen = expandedId === item.id;
            return (
              <ViewportReveal key={item.id} delayMs={index * 45} distancePx={12}>
                <article className="hover:bg-white/[0.02] transition-colors duration-150">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    className="w-full text-left p-5 sm:px-7 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer"
                  >
                    <div className="md:col-span-2 flex items-center justify-between md:block">
                      <span className="font-mono font-semibold text-2xl text-[var(--accent-primary)] tabular-nums">
                        {item.year}
                      </span>
                      <span className="md:block md:mt-0.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                        {item.category}
                      </span>
                    </div>

                    <div className="md:col-span-5">
                      <h3 className="font-display font-semibold text-lg sm:text-xl text-[var(--ink-primary)]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="md:col-span-4 text-xs sm:text-[13px] font-medium text-[var(--accent-secondary)]">
                      {item.institution}
                    </div>

                    <div className="md:col-span-1 flex justify-end">
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--ink-secondary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-5 md:grid md:grid-cols-12 md:gap-6">
                          <p className="md:col-start-3 md:col-span-9 pt-3 border-t border-[var(--border-glass)] text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </ViewportReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
