import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { About } from './components/About';
import { AcademicHighlights } from './components/AcademicHighlights';
import { AcademicJourney } from './components/AcademicJourney';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { CvPreviewModal } from './components/CvPreviewModal';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { GrantsAndTeaching } from './components/GrantsAndTeaching';
import { Hero } from './components/Hero';
import { Leadership } from './components/Leadership';
import { MobileScrollTopButton } from './components/MobileScrollTopButton';
import { ReadingProgressBar, usePrefersReducedMotion } from './components/MotionPrimitives';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { PhDGuidance } from './components/PhDGuidance';
import { Publications } from './components/Publications';
import { Research } from './components/Research';
import { CustomCursor } from './components/lab/CustomCursor';
import { IntroLoader } from './components/lab/IntroLoader';
import { achievementsData } from './data/achievements';
import { sponsoredGrantsData } from './data/grantsAndTeaching';
import { educationHistory, experienceHistory } from './data/journey';
import { profileData } from './data/profile';
import { publicationsData } from './data/publications';
import { DEFAULT_COLOR_MODE, DEFAULT_THEME_ID } from './data/themes';
import { buildSampleCvPdfBytes } from './utils/cvGenerator';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);
  const [cvNoticeVisible, setCvNoticeVisible] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState<{
    text: string;
    nonce: number;
  } | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const updateScrollSpyRef = useRef<() => void>(() => {});

  // Lock fixed Ember Light palette onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = DEFAULT_THEME_ID;
    root.dataset.mode = DEFAULT_COLOR_MODE;
    root.classList.remove('dark');
  }, []);

  // Lenis Smooth Scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateScrollSpyRef.current();
    });

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Pause Lenis while CV preview modal is open so native modal wheel & cursor scroll work freely
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (cvPreviewOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [cvPreviewOpen]);

  // Scroll spy across sections 00–10
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 48) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      const anchorY = window.innerHeight * 0.34;
      let currentId = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
    };

    updateScrollSpyRef.current = updateActiveSection;

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      updateScrollSpyRef.current = () => {};
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -76 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const scrollToTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  const handleDownloadCv = useCallback(() => {
    const pdfBytes = buildSampleCvPdfBytes({
      profile: profileData,
      education: educationHistory,
      experience: experienceHistory,
      grants: sponsoredGrantsData,
      publications: publicationsData,
      achievements: achievementsData,
    });

    const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = profileData.cvMeta.fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setCvNoticeVisible(true);
  }, []);

  const handleDraftPhdInquiry = useCallback(
    (subjectText: string) => {
      setPrefilledSubject((prev) => ({
        text: subjectText,
        nonce: (prev?.nonce ?? 0) + 1,
      }));

      navigateToSection('contact');

      window.setTimeout(() => {
        document.getElementById('contact-fullname')?.focus({ preventScroll: true });
      }, 450);
    },
    [navigateToSection]
  );

  useEffect(() => {
    if (!cvNoticeVisible) return;
    const timer = window.setTimeout(() => setCvNoticeVisible(false), 5000);
    return () => window.clearTimeout(timer);
  }, [cvNoticeVisible]);

  const activeNavItem = useMemo(
    () => NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0],
    [activeSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-base)] text-[var(--ink-primary)] transition-colors duration-200 relative">
      <IntroLoader />
      <CustomCursor />
      <ReadingProgressBar />

      {/* Subtle procedural grain overlay */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-30 lab-grain"
      />

      {/* Morphing Section Number Corner HUD (non-overlapping margin) */}
      <div
        aria-hidden="true"
        className="no-print hidden xl:flex pointer-events-none fixed bottom-6 right-7 z-30 items-center gap-3 px-3.5 py-2 rounded-full bg-[var(--bg-pill)] border border-[var(--border-glass)] backdrop-blur-md"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={activeNavItem.code}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-sm font-semibold text-[var(--accent-primary)] tabular-nums"
          >
            {activeNavItem.code}
          </motion.span>
        </AnimatePresence>
        <span className="h-3 w-px bg-[var(--border-strong)]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
          {activeNavItem.shortLabel}
        </span>
      </div>

      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--accent-primary)] focus:text-[var(--accent-ink)] focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onPreviewCv={() => setCvPreviewOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <Hero
          rolePreset="director"
          onPreviewCv={() => setCvPreviewOpen(true)}
          onNavigate={navigateToSection}
        />
        <AcademicHighlights rolePreset="director" />
        <About />
        <AcademicJourney />
        <Leadership />
        <GrantsAndTeaching />
        <Research />
        <Publications />
        <PhDGuidance onDraftPhdInquiry={handleDraftPhdInquiry} />
        <Achievements />
        <Gallery />
        <Contact prefilledSubject={prefilledSubject} />
      </main>

      <Footer onNavigate={navigateToSection} />

      <MobileScrollTopButton onScrollTop={scrollToTop} hidden={cvPreviewOpen} />

      <CvPreviewModal
        isOpen={cvPreviewOpen}
        onClose={() => setCvPreviewOpen(false)}
        onDownloadCv={handleDownloadCv}
      />

      {cvNoticeVisible && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-5 z-[85] max-w-sm lab-glass-elevated border border-[var(--accent-primary)]/45 shadow-xl px-4 py-3.5 flex items-start gap-3"
        >
          <CheckCircle2
            className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-[var(--ink-primary)]">
              Sample Academic CV Downloaded
            </p>
            <p className="text-[var(--ink-secondary)] mt-0.5">
              Generated <span className="font-mono">{profileData.cvMeta.fileName}</span> with
              illustrative demo credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCvNoticeVisible(false)}
            aria-label="Dismiss CV download notice"
            className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] p-1 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
