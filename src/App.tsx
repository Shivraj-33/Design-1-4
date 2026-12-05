import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { About } from './components/About';
import { AcademicHighlights } from './components/AcademicHighlights';
import { AcademicJourney } from './components/AcademicJourney';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { GrantsAndTeaching } from './components/GrantsAndTeaching';
import { Hero } from './components/Hero';
import { Leadership } from './components/Leadership';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { PhDGuidance } from './components/PhDGuidance';
import { Publications } from './components/Publications';
import { Research } from './components/Research';
import { achievementsData } from './data/achievements';
import { educationHistory, experienceHistory } from './data/journey';
import { profileData } from './data/profile';
import { publicationsData } from './data/publications';
import { DEFAULT_THEME_ID } from './data/themes';
import { buildSampleCvPdfBytes } from './utils/cvGenerator';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvNoticeVisible, setCvNoticeVisible] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState<{
    text: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = DEFAULT_THEME_ID;
  }, []);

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

      const anchorY = window.innerHeight * 0.32;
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
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleDownloadCv = useCallback(() => {
    const pdfBytes = buildSampleCvPdfBytes({
      profile: profileData,
      education: educationHistory,
      experience: experienceHistory,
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

  const handlePrintDossier = useCallback(() => {
    window.print();
  }, []);

  const handleDraftPhdInquiry = useCallback((subjectText: string) => {
    setPrefilledSubject((prev) => ({
      text: subjectText,
      nonce: (prev?.nonce ?? 0) + 1,
    }));

    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });

    window.setTimeout(() => {
      document.getElementById('contact-fullname')?.focus({ preventScroll: true });
    }, 450);
  }, []);

  useEffect(() => {
    if (!cvNoticeVisible) return;
    const timer = window.setTimeout(() => setCvNoticeVisible(false), 5000);
    return () => window.clearTimeout(timer);
  }, [cvNoticeVisible]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)] transition-colors duration-200">
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--brand-primary)] focus:text-white focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onDownloadCv={handleDownloadCv}
        onPrintDossier={handlePrintDossier}
      />

      <main id="main-content" className="flex-1">
        <Hero
          rolePreset="director"
          onDownloadCv={handleDownloadCv}
          onPrintDossier={handlePrintDossier}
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

      <Footer />

      {cvNoticeVisible && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 max-w-sm bg-[var(--brand-primary)] text-white border border-[var(--accent)]/50 shadow-xl px-4 py-3.5 flex items-start gap-3 animate-item-in"
        >
          <CheckCircle2
            className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-white">Sample Academic CV Downloaded</p>
            <p className="text-white/80 mt-0.5">
              Generated <span className="font-mono">{profileData.cvMeta.fileName}</span> with
              illustrative demo credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCvNoticeVisible(false)}
            aria-label="Dismiss CV download notice"
            className="text-white/75 hover:text-white p-1 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
