import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Printer, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { ReadingProgressBar } from './MotionPrimitives';

export interface NavItem {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', code: '00', label: 'Profile Cover', shortLabel: 'Home' },
  { id: 'about', code: '01', label: 'Biography', shortLabel: 'About' },
  { id: 'journey', code: '02', label: 'Academic Journey', shortLabel: 'Journey' },
  { id: 'leadership', code: '03', label: 'Governance', shortLabel: 'Leadership' },
  { id: 'grants-teaching', code: '04', label: 'Grants & Courses', shortLabel: 'Grants' },
  { id: 'research', code: '05', label: 'Exhibition: Research', shortLabel: 'Research' },
  { id: 'publications', code: '06', label: 'Publications', shortLabel: 'Publications' },
  { id: 'phd-guidance', code: '07', label: 'Ph.D. Mentorship', shortLabel: 'Mentorship' },
  { id: 'achievements', code: '08', label: 'Recognition', shortLabel: 'Honors' },
  { id: 'gallery', code: '09', label: 'Exhibition: Plates', shortLabel: 'Gallery' },
  { id: 'contact', code: '10', label: 'Correspondence', shortLabel: 'Contact' },
];

const HEADER_LINKS = NAV_ITEMS.filter((item) => item.id !== 'home');

interface NavbarProps {
  activeSection: string;
  onDownloadCv: () => void;
  onPrintDossier: () => void;
}

export function Navbar({ activeSection, onDownloadCv, onPrintDossier }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (mobileOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="no-print sticky top-0 z-40 bg-[var(--bg-paper)]/95 backdrop-blur-md border-b border-[var(--hairline)] transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 xl:gap-4">
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[var(--ink-primary)] hover:text-[var(--brand-primary)] transition-colors whitespace-nowrap shrink-0"
        >
          {profileData.shortBrandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-5"
        >
          {HEADER_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[12px] xl:text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[var(--brand-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.shortLabel}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent)] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-hover)] transition-all duration-150 hover:-translate-y-px whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[var(--ink-primary)] border border-[var(--hairline-strong)] bg-[var(--bg-card)]/80 hover:bg-[var(--bg-card)] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[var(--hairline)] bg-[var(--bg-paper)] px-5 py-5 shadow-xl max-h-[82vh] overflow-y-auto animate-item-in"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[var(--hairline)]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[var(--brand-primary)]'
                      : 'text-[var(--ink-primary)] hover:text-[var(--brand-primary)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[11px] tabular-nums text-[var(--accent)]">
                      {item.code}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {isActive && (
                    <span className="text-[10px] tracking-[0.16em] uppercase text-[var(--accent)]">
                      Active
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-4 mt-3 border-t border-[var(--hairline)] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadCv();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium bg-[var(--brand-primary)] text-white cursor-pointer"
            >
              <Download className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Download CV</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrintDossier();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium border border-[var(--hairline-strong)] text-[var(--ink-primary)] cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>Print Dossier</span>
            </button>
          </div>
        </div>
      )}

      <ReadingProgressBar />
    </header>
  );
}
