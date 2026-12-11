import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { usePrefersReducedMotion } from './MotionPrimitives';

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

const DESKTOP_LINKS = NAV_ITEMS.filter((item) => item.id !== 'home');

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onPreviewCv: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onPreviewCv,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={headerRef}
      className="no-print fixed top-3 sm:top-4 inset-x-0 z-40 pointer-events-none px-3 sm:px-6"
    >
      <div className="pointer-events-auto max-w-[1320px] mx-auto rounded-full bg-[var(--bg-pill)] border border-[var(--border-glass)] backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.28)] px-3.5 sm:px-4 xl:px-5 h-13 sm:h-14 flex items-center justify-between gap-2 xl:gap-3">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center gap-2 xl:gap-2.5 font-display text-sm xl:text-base font-semibold tracking-tight text-[var(--ink-primary)] hover:text-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0 pl-0.5 xl:pl-1"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-primary)]"
          />
          <span>{profileData.shortBrandName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-[var(--bg-surface)]/70 border border-[var(--border-glass)] p-1 min-w-0"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-1.5 xl:px-2.5 py-1.5 rounded-full text-[11px] xl:text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.shortLabel}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onPreviewCv}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 rounded-full text-[11.5px] xl:text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Preview CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--ink-primary)] border border-[var(--border-glass)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="pointer-events-auto lg:hidden mt-2.5 max-w-[1220px] mx-auto lab-glass-elevated p-5 shadow-2xl max-h-[78vh] overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[var(--glow-primary)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] tabular-nums text-[var(--accent-primary)]">
                      {item.code}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="pt-4 mt-3 border-t border-[var(--border-glass)]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPreviewCv();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Preview CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
