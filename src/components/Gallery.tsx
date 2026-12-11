import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, MoveHorizontal, X } from 'lucide-react';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { usePrefersReducedMotion } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [carouselIndex, setCarouselIndex] = useState<number>(0);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const wasLightboxOpenRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const safeCarouselIndex =
    visibleItems.length === 0 ? 0 : Math.min(carouselIndex, visibleItems.length - 1);

  const activeItem: GalleryItem | null =
    activeItemIndex !== null && visibleItems[activeItemIndex]
      ? visibleItems[activeItemIndex]
      : null;

  const isLightboxOpen = activeItem !== null;

  const rotateCarousel = (delta: number) => {
    if (visibleItems.length <= 1) return;
    setCarouselIndex((prev) => (prev + delta + visibleItems.length) % visibleItems.length);
  };

  const handleTrackDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (visibleItems.length <= 1) return;
    if (info.offset.x < -55 || info.velocity.x < -300) {
      rotateCarousel(1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      rotateCarousel(-1);
    }
  };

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

  const orderedCarouselItems = useMemo(() => {
    if (visibleItems.length <= 1) return visibleItems.map((item, idx) => ({ item, origIndex: idx }));
    const res: Array<{ item: GalleryItem; origIndex: number }> = [];
    for (let i = 0; i < visibleItems.length; i++) {
      const idx = (safeCarouselIndex + i) % visibleItems.length;
      res.push({ item: visibleItems[idx], origIndex: idx });
    }
    return res;
  }, [safeCarouselIndex, visibleItems]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)] overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="09"
          eyebrow="Exhibition Room · Campus, Conferences & Laboratories"
          title="Academic Activities & Archival Plates"
          subtitle="Illustrative visual plates spanning research laboratories, international conferences, technical seminars, guest lectures, award ceremonies, and doctoral mentorship."
        />

        {/* Category Filter Strip + Draggable Carousel Controls */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
          <div
            role="group"
            aria-label="Filter academic gallery by activity category"
            className="flex flex-wrap items-center gap-2"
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
                    setCarouselIndex(0);
                    setActiveItemIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)] font-semibold'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-glass)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {visibleItems.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)] mr-2">
                <MoveHorizontal className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                Drag or cycle plates
              </span>
              <button
                type="button"
                onClick={() => rotateCarousel(-1)}
                aria-label="Rotate gallery plates backward"
                className="w-9 h-9 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => rotateCarousel(1)}
                aria-label="Rotate gallery plates forward"
                className="w-9 h-9 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Draggable Circular Plate Carousel */}
        <motion.div
          data-testid="gallery-grid"
          data-cursor="Drag"
          drag={reducedMotion || visibleItems.length <= 1 ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleTrackDragEnd}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 cursor-grab active:cursor-grabbing"
        >
          {orderedCarouselItems.map(({ item, origIndex }) => {
            const plateNumber = `Plate ${String(origIndex + 1).padStart(2, '0')}`;
            return (
              <motion.article
                key={`${activeCategory}-${item.id}`}
                layout={!reducedMotion}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="lab-glass-elevated flex flex-col justify-between group overflow-hidden hover:border-[var(--accent-primary)]/70 transition-colors duration-200"
              >
                <button
                  type="button"
                  data-cursor="View"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveItemIndex(origIndex);
                  }}
                  aria-label={`Open image lightbox for ${item.title}`}
                  className="w-full text-left flex-1 flex flex-col items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <div className="relative w-full overflow-hidden bg-[var(--bg-surface-strong)] aspect-[4/3] shrink-0">
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      wrapperClassName="w-full h-full"
                      fallbackTitle={item.title}
                    />
                    <span
                      aria-hidden="true"
                      className="no-print absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[var(--bg-pill)] border border-[var(--border-glass)] flex items-center justify-center text-[var(--ink-primary)] opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-150"
                    >
                      <Maximize2 className="w-4 h-4 text-[var(--accent-primary)]" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                        <span className="tabular-nums uppercase tracking-[0.14em]">
                          {plateNumber}
                        </span>
                        <span aria-hidden="true" className="text-[var(--ink-muted)]">
                          /
                        </span>
                        <span className="text-[var(--ink-primary)]">{item.activityType}</span>
                        <span aria-hidden="true" className="text-[var(--ink-muted)]">
                          /
                        </span>
                        <span className="text-[var(--ink-muted)]">{item.dateLabel}</span>
                      </div>

                      <h3 className="mt-2 font-display font-semibold text-lg sm:text-xl text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {item.caption}
                      </p>
                    </div>

                    <p className="mt-4 pt-3 border-t border-[var(--border-glass)] font-mono text-xs text-[var(--ink-muted)]">
                      {item.location}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Accessible Lightbox */}
      {activeItem && activeItemIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery lightbox: ${activeItem.title}`}
          data-lenis-prevent
          className="no-print fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overscroll-contain"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div
            ref={dialogPanelRef}
            className="relative w-full max-w-5xl lab-glass-elevated shadow-2xl overflow-hidden text-[var(--ink-primary)]"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-glass)]">
              <div className="font-mono text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
                Plate {String(activeItemIndex + 1).padStart(2, '0')} of{' '}
                {String(visibleItems.length).padStart(2, '0')} · {activeItem.activityType}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-glass)] text-[var(--ink-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div
              key={activeItem.id}
              className="bg-[var(--bg-surface-strong)] flex items-center justify-center max-h-[60vh] overflow-hidden"
            >
              <ResilientImage
                src={activeItem.src}
                alt={activeItem.alt}
                eager={true}
                className="w-full max-h-[60vh] object-contain"
                wrapperClassName="w-full h-80"
                fallbackTitle={activeItem.title}
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[var(--border-glass)]">
              <div className="max-w-2xl">
                <h3 className="font-display font-semibold text-xl text-[var(--ink-primary)]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{activeItem.caption}</p>
                <p className="mt-1 font-mono text-xs text-[var(--accent-primary)]">
                  {activeItem.location} · {activeItem.dateLabel}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={visibleItems.length <= 1}
                  aria-label="Previous gallery image"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium bg-[var(--bg-surface)] border border-[var(--border-glass)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={visibleItems.length <= 1}
                  aria-label="Next gallery image"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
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
