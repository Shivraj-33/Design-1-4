import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { galleryCategories, galleryItems, type GalleryCategory, type GalleryItem } from '../data/gallery';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const wasLightboxOpenRef = useRef(false);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem: GalleryItem | null =
    activeItemIndex !== null && visibleItems[activeItemIndex]
      ? visibleItems[activeItemIndex]
      : null;

  const isLightboxOpen = activeItem !== null;

  const closeLightbox = () => {
    setActiveItemIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const goPrev = () => {
    setActiveItemIndex((idx) => {
      if (idx === null || visibleItems.length <= 1) return idx;
      return (idx - 1 + visibleItems.length) % visibleItems.length;
    });
  };

  const goNext = () => {
    setActiveItemIndex((idx) => {
      if (idx === null || visibleItems.length <= 1) return idx;
      return (idx + 1) % visibleItems.length;
    });
  };

  useEffect(() => {
    if (!isLightboxOpen) {
      wasLightboxOpenRef.current = false;
      return;
    }

    if (!wasLightboxOpenRef.current) {
      wasLightboxOpenRef.current = true;
      closeButtonRef.current?.focus();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Tab' && dialogPanelRef.current) {
        const focusable = Array.from(
          dialogPanelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, visibleItems.length]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-exhibition)] text-white border-t border-white/10 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="09"
          eyebrow="Exhibition Room · Campus, Conferences & Laboratories"
          title="Academic Activities & Archival Plates"
          subtitle="Illustrative visual plates spanning research laboratories, international conferences, technical seminars, guest lectures, award ceremonies, and doctoral mentorship."
          theme="dark"
        />

        <div
          role="group"
          aria-label="Filter academic gallery by activity category"
          className="no-print flex flex-wrap items-center gap-2 mb-10"
        >
          {galleryCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setActiveItemIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--accent)] text-[#16181B] font-semibold'
                    : 'bg-[var(--bg-exhibition-card)] text-white/85 border border-white/15 hover:border-[var(--accent)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          data-testid="gallery-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleItems.map((item, idx) => {
            const isHeroTile = activeCategory === 'All' && idx === 0;
            const plateNumber = `Plate ${String(idx + 1).padStart(2, '0')}`;
            return (
              <article
                key={`${activeCategory}-${item.id}`}
                style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                className={`bg-[var(--bg-exhibition-card)] border border-white/15 flex flex-col justify-between group transition-colors duration-200 hover:border-[var(--accent)]/70 animate-item-in ${
                  isHeroTile ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveItemIndex(idx);
                  }}
                  aria-label={`Open image lightbox for ${item.title}`}
                  className="w-full text-left flex-1 flex flex-col items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-black/30 ${
                      isHeroTile
                        ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[420px]'
                        : 'aspect-[4/3] shrink-0'
                    }`}
                  >
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        isHeroTile ? 'object-[68%_center]' : 'object-center'
                      }`}
                      wrapperClassName="w-full h-full"
                      fallbackTitle={item.title}
                    />
                    <span
                      aria-hidden="true"
                      className="no-print absolute bottom-3 right-3 w-9 h-9 bg-[var(--bg-exhibition)]/90 border border-white/20 flex items-center justify-center text-white opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-150"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div
                    className={`p-5 sm:p-6 flex flex-col justify-between ${
                      isHeroTile ? 'lg:p-8 shrink-0' : 'flex-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-2 text-[11px] font-medium text-[var(--accent)]">
                        <span className="tabular-nums uppercase tracking-[0.14em]">{plateNumber}</span>
                        <span aria-hidden="true" className="hidden sm:inline text-white/35">
                          ·
                        </span>
                        <span className="text-white/90">{item.activityType}</span>
                        <span aria-hidden="true" className="hidden sm:inline text-white/35">
                          ·
                        </span>
                        <span className="text-white/65">{item.dateLabel}</span>
                      </div>

                      <h3
                        className={`mt-2 font-serif font-semibold text-white group-hover:text-[var(--accent)] transition-colors ${
                          isHeroTile ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm text-white/75 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>

                    <p className="mt-4 pt-3 border-t border-white/10 text-xs text-white/60">
                      {item.location}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {activeItem && activeItemIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery lightbox: ${activeItem.title}`}
          className="no-print fixed inset-0 z-50 bg-[var(--bg-exhibition)]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-backdrop-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div
            ref={dialogPanelRef}
            className="relative w-full max-w-5xl bg-[var(--bg-paper)] border border-white/20 shadow-2xl overflow-hidden animate-panel-in"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--hairline)] bg-[var(--bg-card)]">
              <div className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
                Plate {String(activeItemIndex + 1).padStart(2, '0')} of{' '}
                {String(visibleItems.length).padStart(2, '0')} · {activeItem.activityType}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div
              key={activeItem.id}
              className="bg-[var(--bg-exhibition)] flex items-center justify-center max-h-[62vh] overflow-hidden animate-backdrop-in"
            >
              <ResilientImage
                src={activeItem.src}
                alt={activeItem.alt}
                eager={true}
                className="w-full max-h-[62vh] object-contain"
                wrapperClassName="w-full h-80"
                fallbackTitle={activeItem.title}
              />
            </div>

            <div className="p-5 sm:p-6 bg-[var(--bg-paper)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[var(--hairline)]">
              <div className="max-w-2xl">
                <h3 className="font-serif font-semibold text-xl text-[var(--ink-primary)]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{activeItem.caption}</p>
                <p className="mt-1 text-xs text-[var(--brand-primary)]">
                  {activeItem.location} · {activeItem.dateLabel}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={visibleItems.length <= 1}
                  aria-label="Previous gallery image"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[var(--bg-card)] border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--brand-primary)] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={visibleItems.length <= 1}
                  aria-label="Next gallery image"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-hover)] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
