import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  Copy,
  Quote,
  RotateCcw,
  Search,
} from 'lucide-react';
import { publicationsData, type Publication, type PublicationCategory } from '../data/publications';
import { formatApaCitation, formatBibtexCitation } from '../utils/citations';
import {
  filterAndSortPublications,
  getPublicationCategories,
  getPublicationYears,
  paginatePublications,
  type PublicationSortOrder,
} from '../utils/publications';
import { ViewportReveal, usePrefersReducedMotion } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './lab/SpotlightTiltCard';

const PAGE_SIZE = 5;

function CitationDrawer({
  pub,
  isOpen,
  onClose,
}: {
  pub: Publication;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [format, setFormat] = useState<'apa' | 'bibtex'>('apa');
  const [copyFeedback, setCopyFeedback] = useState<{
    format: 'apa' | 'bibtex';
    status: 'copied' | 'error';
  } | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const citationText =
    format === 'apa' ? formatApaCitation(pub) : formatBibtexCitation(pub);

  const scheduleFeedbackReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyFeedback(null);
      resetTimerRef.current = null;
    }, 2200);
  };

  const handleCopy = async () => {
    let copied = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(citationText);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const helper = document.createElement('textarea');
        helper.value = citationText;
        helper.setAttribute('readonly', 'true');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        helper.remove();
      } catch {
        copied = false;
      }
    }

    setCopyFeedback({
      format,
      status: copied ? 'copied' : 'error',
    });
    scheduleFeedbackReset();
  };

  const isCopied = copyFeedback?.format === format && copyFeedback.status === 'copied';
  const isError = copyFeedback?.format === format && copyFeedback.status === 'error';

  return (
    <div
      data-testid={`citation-drawer-${pub.id}`}
      className="no-print mt-4 p-4 rounded-2xl bg-[var(--bg-surface-strong)]/90 border border-[var(--border-glass)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div
          role="group"
          aria-label="Citation format"
          className="inline-flex rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] p-0.5"
        >
          <button
            type="button"
            onClick={() => {
              setFormat('apa');
              setCopyFeedback(null);
            }}
            aria-pressed={format === 'apa'}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
              format === 'apa'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            APA 7th
          </button>
          <button
            type="button"
            onClick={() => {
              setFormat('bibtex');
              setCopyFeedback(null);
            }}
            aria-pressed={format === 'bibtex'}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
              format === 'bibtex'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            BibTeX
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-colors cursor-pointer"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied {format === 'apa' ? 'APA' : 'BibTeX'}</span>
              </>
            ) : isError ? (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clipboard blocked — select text</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy {format === 'apa' ? 'APA' : 'BibTeX'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1.5 text-[11px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>

      <pre className="text-xs font-mono whitespace-pre-wrap break-words text-[var(--ink-primary)] bg-[var(--bg-base)]/75 border border-[var(--border-glass)] rounded-xl p-3 leading-relaxed select-all">
        {citationText}
      </pre>
    </div>
  );
}

export function Publications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PublicationCategory>('All');
  const [selectedYear, setSelectedYear] = useState<'All' | number>('All');
  const [sortOrder, setSortOrder] = useState<PublicationSortOrder>('newest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [openCitationId, setOpenCitationId] = useState<string | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const categories = useMemo(() => getPublicationCategories(publicationsData), []);
  const years = useMemo(() => getPublicationYears(publicationsData), []);
  const featuredPub = useMemo(
    () => publicationsData.find((item) => item.featured) ?? publicationsData[0],
    []
  );

  const filteredPublications = useMemo(
    () =>
      filterAndSortPublications(publicationsData, {
        searchQuery,
        category: selectedCategory,
        year: selectedYear,
        sortOrder,
      }),
    [searchQuery, selectedCategory, selectedYear, sortOrder]
  );

  const { visibleItems, hasMore, remainingCount } = useMemo(
    () => paginatePublications(filteredPublications, visibleCount),
    [filteredPublications, visibleCount]
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'All' ||
    selectedYear !== 'All' ||
    sortOrder !== 'newest';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedYear('All');
    setSortOrder('newest');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="publications"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/20"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="06"
          eyebrow="Scholarly Output (Fictional Demo Archive)"
          title="Selected Publications & Monographs"
          subtitle="All publication titles, author lists, journal names, and sample reference codes below are fictional illustrative entries with one-click APA and BibTeX citation export."
        />

        {featuredPub && (
          <ViewportReveal distancePx={14} className="mb-10">
            <SpotlightCard className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary)]">
                    Featured Sample Publication
                  </span>
                  <span aria-hidden="true">/</span>
                  <span className="text-[var(--ink-secondary)]">{featuredPub.category}</span>
                  <span aria-hidden="true">/</span>
                  <span className="text-[var(--ink-secondary)] tabular-nums">
                    {featuredPub.year}
                  </span>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full border border-[var(--border-glass)] text-[var(--ink-secondary)]">
                  {featuredPub.type}
                </span>
              </div>

              <h3 className="font-display font-semibold text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink-primary)] max-w-4xl">
                {featuredPub.title}
              </h3>

              <p className="mt-2.5 text-sm font-medium text-[var(--accent-secondary)]">
                {featuredPub.authors}
              </p>
              <p className="mt-0.5 text-sm italic text-[var(--ink-secondary)]">
                {featuredPub.venue}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-primary)]/85 max-w-3xl">
                {featuredPub.description}
              </p>

              <div className="mt-5 pt-4 border-t border-[var(--border-glass)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-secondary)]">
                <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                  {featuredPub.sampleRef}
                </span>

                <button
                  type="button"
                  data-cursor="Cite"
                  onClick={() =>
                    setOpenCitationId((prev) =>
                      prev === `featured-${featuredPub.id}` ? null : `featured-${featuredPub.id}`
                    )
                  }
                  aria-expanded={openCitationId === `featured-${featuredPub.id}`}
                  className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[var(--border-glass)] text-[var(--ink-primary)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  <Quote className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Cite (APA / BibTeX)</span>
                </button>
              </div>

              <CitationDrawer
                pub={featuredPub}
                isOpen={openCitationId === `featured-${featuredPub.id}`}
                onClose={() => setOpenCitationId(null)}
              />
            </SpotlightCard>
          </ViewportReveal>
        )}

        {/* Filter Controls */}
        <ViewportReveal delayMs={50} distancePx={10}>
          <div className="no-print lab-glass p-5 sm:p-6 mb-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-6">
                <label
                  htmlFor="publication-search"
                  className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                >
                  Search Publications
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="publication-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="Search by title, author, or journal..."
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="md:col-span-3">
                <label
                  htmlFor="publication-year"
                  className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                >
                  Filter by Year
                </label>
                <div className="relative">
                  <select
                    id="publication-year"
                    value={selectedYear}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedYear(val === 'All' ? 'All' : Number(val));
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl appearance-none bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] focus:border-[var(--accent-primary)] cursor-pointer transition-colors"
                  >
                    {years.map((yr) => (
                      <option key={String(yr)} value={String(yr)}>
                        {yr === 'All' ? 'All Years' : yr}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[var(--ink-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="md:col-span-3">
                <label
                  htmlFor="publication-sort"
                  className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                >
                  Sort Order
                </label>
                <div className="relative">
                  <select
                    id="publication-sort"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as PublicationSortOrder)}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl appearance-none bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] focus:border-[var(--accent-primary)] cursor-pointer transition-colors"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                  <ArrowUpDown
                    className="w-4 h-4 text-[var(--ink-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-[var(--border-glass)]">
              <div
                role="group"
                aria-label="Filter publications by research category"
                className="flex flex-wrap items-center gap-1.5"
              >
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedCategory(category);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)] font-semibold'
                          : 'bg-[var(--bg-surface-strong)]/70 text-[var(--ink-secondary)] border border-[var(--border-glass)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span
                  data-testid="publications-count"
                  className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums"
                >
                  Showing {visibleItems.length} of {filteredPublications.length} matching entries
                </span>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[var(--accent-primary)] border border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </ViewportReveal>

        {visibleItems.length === 0 ? (
          <div className="lab-glass py-16 px-6 text-center">
            <p className="font-display text-xl text-[var(--ink-primary)]">
              No sample publications match your current filter criteria.
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Try adjusting the search keywords, year, or research category.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <ol data-testid="publications-list" className="space-y-4">
            <AnimatePresence initial={false}>
              {visibleItems.map((pub, index) => {
                const citeOpen = openCitationId === pub.id;
                return (
                  <motion.li
                    key={pub.id}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="lab-glass p-6 sm:p-7 hover:border-[var(--border-strong)] transition-colors duration-150"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                      <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-medium text-[var(--accent-secondary)] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-mono font-semibold text-lg text-[var(--accent-primary)] tabular-nums">
                            {pub.year}
                          </span>
                        </div>
                        <div className="text-xs text-[var(--ink-secondary)] space-y-0.5">
                          <p className="font-medium text-[var(--ink-primary)]">{pub.category}</p>
                          <p>{pub.type}</p>
                        </div>
                      </div>

                      <div className="lg:col-span-9">
                        <h4 className="font-display font-semibold text-lg sm:text-xl leading-snug text-[var(--ink-primary)]">
                          {pub.title}
                        </h4>

                        <p className="mt-2 text-xs sm:text-[13px] font-medium text-[var(--accent-secondary)]">
                          {pub.authors}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-[13px] italic text-[var(--ink-secondary)]">
                          {pub.venue}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
                          {pub.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[var(--border-glass)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
                          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                            {pub.sampleRef}
                          </span>

                          <button
                            type="button"
                            data-cursor="Cite"
                            onClick={() =>
                              setOpenCitationId((prev) => (prev === pub.id ? null : pub.id))
                            }
                            aria-expanded={citeOpen}
                            className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium border border-[var(--border-glass)] text-[var(--ink-primary)] bg-[var(--bg-surface-strong)]/70 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                          >
                            <Quote className="w-3 h-3 text-[var(--accent-primary)]" aria-hidden="true" />
                            <span>{citeOpen ? 'Hide Citation' : 'Cite (APA / BibTeX)'}</span>
                          </button>
                        </div>

                        <CitationDrawer
                          pub={pub}
                          isOpen={citeOpen}
                          onClose={() => setOpenCitationId(null)}
                        />
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        )}

        {hasMore && (
          <div className="no-print mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-7 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide border border-[var(--accent-primary)] text-[var(--accent-primary)] bg-[var(--bg-surface)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] transition-all duration-150 hover:-translate-y-px cursor-pointer"
            >
              Load More Publications ({remainingCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
