import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { coursesTaughtData, sponsoredGrantsData } from '../data/grantsAndTeaching';
import { ViewportReveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

type LedgerTab = 'grants' | 'courses';

export function GrantsAndTeaching() {
  const [activeTab, setActiveTab] = useState<LedgerTab>('grants');
  const [expandedRowId, setExpandedRowId] = useState<string>(sponsoredGrantsData[0]?.id ?? '');
  const grantsTabRef = useRef<HTMLButtonElement | null>(null);
  const coursesTabRef = useRef<HTMLButtonElement | null>(null);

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
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-tint)]/45 border-t border-[var(--hairline)] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="04"
          eyebrow="Sponsored Portfolio & Curriculum (Sample)"
          title="Funded Grants, Patents & Courses Taught"
          subtitle="Structured Swiss editorial ledgers highlighting illustrative Principal Investigator grants, intellectual property filings, and postgraduate seminar instruction."
          rightSlot={
            <div
              role="tablist"
              aria-label="Switch between sponsored grants and courses taught"
              className="no-print inline-flex border border-[var(--hairline-strong)] bg-[var(--bg-card)] p-1"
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
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'grants'
                    ? 'bg-[var(--brand-primary)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Grants &amp; Patents ({sponsoredGrantsData.length})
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
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'courses'
                    ? 'bg-[var(--brand-primary)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Courses Taught ({coursesTaughtData.length})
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
          <div className="border-y border-[var(--hairline-strong)] bg-[var(--bg-card)] divide-y divide-[var(--hairline)] animate-item-in">
            <div className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[var(--ink-secondary)] bg-[var(--bg-tint)]/55">
              <div className="col-span-2">Ref · Type</div>
              <div className="col-span-5">Program / Patent Title &amp; Agency</div>
              <div className="col-span-2">Role</div>
              <div className="col-span-3 text-right">Period · Status</div>
            </div>

            {sponsoredGrantsData.map((item, idx) => {
              const isOpen = expandedRowId === item.id;
              return (
                <ViewportReveal key={item.id} delayMs={idx * 45} distancePx={10}>
                  <div className="hover:bg-[var(--bg-paper)]/60 transition-colors">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedRowId(isOpen ? '' : item.id)}
                      className="w-full text-left px-4 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer"
                    >
                      <div className="md:col-span-2 flex items-center justify-between md:block">
                        <span className="font-mono text-xs font-semibold text-[var(--brand-primary)] tabular-nums">
                          {item.code}
                        </span>
                        <span className="md:block md:mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                          {item.kind}
                        </span>
                      </div>

                      <div className="md:col-span-5">
                        <h3 className="font-serif font-semibold text-lg text-[var(--ink-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">{item.sponsor}</p>
                      </div>

                      <div className="md:col-span-2 text-xs sm:text-[13px] font-medium text-[var(--brand-primary)]">
                        {item.role}
                      </div>

                      <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-xs tabular-nums">
                        <div className="md:text-right">
                          <span className="font-medium text-[var(--ink-primary)] block">
                            {item.period}
                          </span>
                          <span className="text-[11px] text-[var(--accent)]">{item.status}</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--ink-secondary)] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-5 md:grid md:grid-cols-12 md:gap-6 animate-item-in">
                        <div className="md:col-start-3 md:col-span-10 pt-3 border-t border-[var(--hairline)] space-y-1.5 text-sm">
                          <p className="text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
                            {item.summary}
                          </p>
                          <p className="text-xs font-medium text-[var(--brand-primary)]">
                            Key Outcome: {item.deliverable}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </ViewportReveal>
              );
            })}
          </div>
        ) : (
          <div className="border-y border-[var(--hairline-strong)] bg-[var(--bg-card)] divide-y divide-[var(--hairline)] animate-item-in">
            <div className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[var(--ink-secondary)] bg-[var(--bg-tint)]/55">
              <div className="col-span-2">Course · Level</div>
              <div className="col-span-6">Course Title</div>
              <div className="col-span-2">Semester</div>
              <div className="col-span-2 text-right">Credits</div>
            </div>

            {coursesTaughtData.map((course, idx) => {
              const isOpen = expandedRowId === course.id;
              return (
                <ViewportReveal key={course.id} delayMs={idx * 45} distancePx={10}>
                  <div className="hover:bg-[var(--bg-paper)]/60 transition-colors">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedRowId(isOpen ? '' : course.id)}
                      className="w-full text-left px-4 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline cursor-pointer"
                    >
                      <div className="md:col-span-2 flex items-center justify-between md:block">
                        <span className="font-mono text-xs font-semibold text-[var(--brand-primary)] tabular-nums">
                          {course.code}
                        </span>
                        <span className="md:block md:mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                          {course.level}
                        </span>
                      </div>

                      <div className="md:col-span-6">
                        <h3 className="font-serif font-semibold text-lg text-[var(--ink-primary)]">
                          {course.title}
                        </h3>
                      </div>

                      <div className="md:col-span-2 text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                        {course.term}
                      </div>

                      <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                        <span>{course.credits}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--ink-secondary)] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-5 md:grid md:grid-cols-12 md:gap-6 animate-item-in">
                        <div className="md:col-start-3 md:col-span-10 pt-3 border-t border-[var(--hairline)] space-y-1.5 text-sm">
                          <p className="text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
                            {course.synopsis}
                          </p>
                          <p className="text-xs font-medium text-[var(--brand-primary)]">
                            Learning Outcome: {course.outcomes}
                          </p>
                        </div>
                      </div>
                    )}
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
