import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { coursesTaughtData, sponsoredGrantsData } from '../data/grantsAndTeaching';
import { ViewportReveal, usePrefersReducedMotion } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

type LedgerTab = 'grants' | 'courses';

export function GrantsAndTeaching() {
  const [activeTab, setActiveTab] = useState<LedgerTab>('grants');
  const [expandedRowId, setExpandedRowId] = useState<string>(sponsoredGrantsData[0]?.id ?? '');
  const grantsTabRef = useRef<HTMLButtonElement | null>(null);
  const coursesTabRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleTabSwitch = (nextTab: LedgerTab) => {
    setActiveTab(nextTab);
    setExpandedRowId(
      nextTab === 'grants'
        ? sponsoredGrantsData[0]?.id ?? ''
        : coursesTaughtData[0]?.id ?? ''
    );
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextTab: LedgerTab = activeTab === 'grants' ? 'courses' : 'grants';
      handleTabSwitch(nextTab);
      (nextTab === 'grants' ? grantsTabRef : coursesTabRef).current?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleTabSwitch('grants');
      grantsTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      handleTabSwitch('courses');
      coursesTabRef.current?.focus();
    }
  };

  return (
    <section
      id="grants-teaching"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/20"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="04"
          eyebrow="Sponsored Portfolio & Curriculum (Sample)"
          title="Funded Grants, Patents & Courses Taught"
          subtitle="Structured laboratory ledgers highlighting illustrative Principal Investigator grants, intellectual property filings, and postgraduate seminar instruction."
          rightSlot={
            <div
              role="tablist"
              aria-label="Switch between sponsored grants and courses taught"
              className="no-print inline-flex rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] p-1 backdrop-blur-md"
            >
              <button
                ref={grantsTabRef}
                id="tab-grants"
                type="button"
                role="tab"
                aria-selected={activeTab === 'grants'}
                aria-controls="panel-grants-courses"
                tabIndex={activeTab === 'grants' ? 0 : -1}
                onClick={() => handleTabSwitch('grants')}
                onKeyDown={handleTabKeyDown}
                className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'grants'
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {activeTab === 'grants' && (
                  <motion.span
                    layoutId="grants-tab-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  Grants &amp; Patents ({sponsoredGrantsData.length})
                </span>
              </button>
              <button
                ref={coursesTabRef}
                id="tab-courses"
                type="button"
                role="tab"
                aria-selected={activeTab === 'courses'}
                aria-controls="panel-grants-courses"
                tabIndex={activeTab === 'courses' ? 0 : -1}
                onClick={() => handleTabSwitch('courses')}
                onKeyDown={handleTabKeyDown}
                className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'courses'
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {activeTab === 'courses' && (
                  <motion.span
                    layoutId="grants-tab-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  Courses Taught ({coursesTaughtData.length})
                </span>
              </button>
            </div>
          }
        />

        <div
          id="panel-grants-courses"
          role="tabpanel"
          aria-labelledby={activeTab === 'grants' ? 'tab-grants' : 'tab-courses'}
        >
          {activeTab === 'grants' ? (
            <div className="lab-glass overflow-hidden divide-y divide-[var(--border-glass)]">
              <div className="hidden md:grid md:grid-cols-12 gap-6 px-7 py-3.5 font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[var(--ink-muted)] bg-[var(--bg-surface-strong)]/60">
                <div className="col-span-2">Ref · Type</div>
                <div className="col-span-5">Program / Patent Title &amp; Agency</div>
                <div className="col-span-2">Role</div>
                <div className="col-span-3 text-right">Period · Status</div>
              </div>

              {sponsoredGrantsData.map((item, idx) => {
                const isOpen = expandedRowId === item.id;
                return (
                  <ViewportReveal key={item.id} delayMs={idx * 40} distancePx={10}>
                    <div className="hover:bg-white/[0.02] transition-colors">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedRowId(isOpen ? '' : item.id)}
                        className="w-full text-left px-5 sm:px-7 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer"
                      >
                        <div className="md:col-span-2 flex items-center justify-between md:block">
                          <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
                            {item.code}
                          </span>
                          <span className="md:block md:mt-0.5 text-[11px] text-[var(--ink-muted)]">
                            {item.kind}
                          </span>
                        </div>

                        <div className="md:col-span-5">
                          <h3 className="font-display font-semibold text-lg text-[var(--ink-primary)]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">{item.sponsor}</p>
                        </div>

                        <div className="md:col-span-2 text-xs sm:text-[13px] font-medium text-[var(--accent-secondary)]">
                          {item.role}
                        </div>

                        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-xs tabular-nums">
                          <div className="md:text-right">
                            <span className="font-mono font-medium text-[var(--ink-primary)] block">
                              {item.period}
                            </span>
                            <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                              {item.status}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-[var(--ink-secondary)] shrink-0 transition-transform duration-200 ${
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
                              <div className="md:col-start-3 md:col-span-10 pt-3 border-t border-[var(--border-glass)] space-y-2 text-sm">
                                <p className="text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
                                  {item.summary}
                                </p>
                                <p className="font-mono text-xs text-[var(--accent-primary)]">
                                  Key Outcome: {item.deliverable}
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
          ) : (
            <div className="lab-glass overflow-hidden divide-y divide-[var(--border-glass)]">
              <div className="hidden md:grid md:grid-cols-12 gap-6 px-7 py-3.5 font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[var(--ink-muted)] bg-[var(--bg-surface-strong)]/60">
                <div className="col-span-2">Course · Level</div>
                <div className="col-span-6">Course Title</div>
                <div className="col-span-2">Semester</div>
                <div className="col-span-2 text-right">Credits</div>
              </div>

              {coursesTaughtData.map((course, idx) => {
                const isOpen = expandedRowId === course.id;
                return (
                  <ViewportReveal key={course.id} delayMs={idx * 40} distancePx={10}>
                    <div className="hover:bg-white/[0.02] transition-colors">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedRowId(isOpen ? '' : course.id)}
                        className="w-full text-left px-5 sm:px-7 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer"
                      >
                        <div className="md:col-span-2 flex items-center justify-between md:block">
                          <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
                            {course.code}
                          </span>
                          <span className="md:block md:mt-0.5 text-[11px] text-[var(--ink-muted)]">
                            {course.level}
                          </span>
                        </div>

                        <div className="md:col-span-6">
                          <h3 className="font-display font-semibold text-lg text-[var(--ink-primary)]">
                            {course.title}
                          </h3>
                        </div>

                        <div className="md:col-span-2 text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                          {course.term}
                        </div>

                        <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 font-mono text-xs font-medium text-[var(--accent-secondary)] tabular-nums">
                          <span>{course.credits}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[var(--ink-secondary)] shrink-0 transition-transform duration-200 ${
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
                              <div className="md:col-start-3 md:col-span-10 pt-3 border-t border-[var(--border-glass)] space-y-2 text-sm">
                                <p className="text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
                                  {course.synopsis}
                                </p>
                                <p className="font-mono text-xs text-[var(--accent-primary)]">
                                  Learning Outcome: {course.outcomes}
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
          )}
        </div>
      </div>
    </section>
  );
}
