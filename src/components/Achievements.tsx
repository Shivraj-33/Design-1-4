import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { ViewportReveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const [expandedId, setExpandedId] = useState<string>(achievementsData[0]?.id ?? '');

  return (
    <section id="achievements" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="08"
          eyebrow="Honors & Citations (Illustrative)"
          title="Achievements & Academic Recognition"
          subtitle="Ruled Swiss ledger of sample institutional awards and citations presented for academic portfolio demonstration."
        />

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline-strong)] bg-[var(--bg-card)]">
          <div className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[var(--ink-secondary)] bg-[var(--bg-tint)]/55">
            <div className="col-span-2">Year · Domain</div>
            <div className="col-span-5">Distinction Title</div>
            <div className="col-span-4">Conferring Body</div>
            <div className="col-span-1 text-right">Detail</div>
          </div>

          {achievementsData.map((item, index) => {
            const isOpen = expandedId === item.id;
            return (
              <ViewportReveal key={item.id} delayMs={index * 50} distancePx={12}>
                <article className="hover:bg-[var(--bg-paper)]/65 transition-colors duration-150">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    className="w-full text-left p-5 sm:px-6 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer"
                  >
                    <div className="md:col-span-2 flex items-center justify-between md:block">
                      <span className="font-serif font-semibold text-2xl text-[var(--accent)] tabular-nums">
                        {item.year}
                      </span>
                      <span className="md:block md:mt-0.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                        {item.category}
                      </span>
                    </div>

                    <div className="md:col-span-5">
                      <h3 className="font-serif font-semibold text-lg sm:text-xl text-[var(--ink-primary)]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="md:col-span-4 text-xs sm:text-[13px] font-medium text-[var(--brand-primary)]">
                      {item.institution}
                    </div>

                    <div className="md:col-span-1 flex justify-end">
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--ink-secondary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 md:grid md:grid-cols-12 md:gap-6 animate-item-in">
                      <p className="md:col-start-3 md:col-span-9 pt-3 border-t border-[var(--hairline)] text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  )}
                </article>
              </ViewportReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
