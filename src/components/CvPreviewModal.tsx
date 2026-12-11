import { useEffect, useRef, useState } from 'react';
import { Check, Download, FileText, X } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { sponsoredGrantsData } from '../data/grantsAndTeaching';
import { educationHistory, experienceHistory } from '../data/journey';
import { profileData } from '../data/profile';
import { publicationsData } from '../data/publications';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadCv: () => void;
}

export function CvPreviewModal({ isOpen, onClose, onDownloadCv }: CvPreviewModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setDownloaded(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadClick = () => {
    onDownloadCv();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-preview-title"
      data-lenis-prevent
      className="no-print fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-[#1C130E]/55 backdrop-blur-md overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col lab-glass-elevated shadow-2xl overflow-hidden text-[var(--ink-primary)]">
        {/* Modal Header Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/60 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--accent-primary)]/30 inline-flex items-center justify-center text-[var(--accent-primary)] shrink-0">
              <FileText className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Curriculum Vitae Preview
              </p>
              <h2
                id="cv-preview-title"
                className="font-display font-semibold text-base sm:text-lg text-[var(--ink-primary)] truncate"
              >
                {profileData.cvMeta.fileName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadClick}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-all duration-150 cursor-pointer shadow-sm"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>CV Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV (.pdf)</span>
                </>
              )}
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Formatted CV Document Sheet */}
        <div
          data-lenis-prevent
          tabIndex={0}
          aria-label="Curriculum vitae document preview"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-8 bg-[var(--bg-surface-strong)]/40 focus:outline-none"
        >
          <article className="max-w-3xl mx-auto bg-white text-[#1C130E] rounded-2xl border border-[#1C130E]/12 shadow-lg p-6 sm:p-10 space-y-7">
            {/* Document Masthead */}
            <header className="pb-5 border-b-2 border-[#B45309]/35 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
              <div className="flex-1 min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-semibold">
                  {profileData.demoBadgeText}
                </p>
                <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#1C130E]">
                  {profileData.fullName}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#5B493E]">
                  {profileData.designation} · {profileData.department}
                </p>
                <p className="text-xs sm:text-sm text-[#5B493E]">
                  {profileData.institution} · {profileData.location}
                </p>
              </div>

              <div className="font-mono text-[11px] text-[#5B493E] sm:text-right space-y-1 sm:max-w-[240px] shrink-0">
                <p className="text-[#B45309] font-medium">{profileData.email}</p>
                <p>{profileData.officeRoom}</p>
                <p className="text-[#786457]">
                  {profileData.heroMetadata.slice(0, 2).join(' · ')}
                </p>
              </div>
            </header>

            {/* Academic Summary */}
            <section className="space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                01 · Academic Profile &amp; Core Expertise
              </h4>
              <p className="text-sm leading-relaxed text-[#3A2B22]">
                {profileData.about.leadParagraph}
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5">
                {profileData.about.areasOfExpertise.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 rounded-full bg-[#FBF7F3] border border-[#1C130E]/10 text-[11px] font-medium text-[#5B493E]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                02 · Academic Qualifications (Sample)
              </h4>
              <div className="space-y-2.5">
                {educationHistory.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm border-l-2 border-[#B45309]/40 pl-3.5"
                  >
                    <div>
                      <p className="font-semibold text-[#1C130E]">{edu.degree}</p>
                      <p className="text-xs text-[#5B493E]">
                        {edu.institution} · {edu.location}
                      </p>
                      <p className="text-xs text-[#786457] mt-0.5">{edu.focus}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#B45309] shrink-0">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="space-y-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                03 · Professional Appointments (Sample)
              </h4>
              <div className="space-y-3.5">
                {experienceHistory.map((exp) => (
                  <div key={exp.id} className="border-l-2 border-[#BE123C]/35 pl-3.5 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#1C130E]">{exp.role}</p>
                      <span className="font-mono text-xs font-semibold text-[#BE123C]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B493E] font-medium">
                      {exp.department}, {exp.institution}
                    </p>
                    <ul className="list-disc list-inside text-xs text-[#5B493E] space-y-0.5 pt-1">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Grants & Patents */}
            <section className="space-y-2.5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                04 · Sponsored Grants &amp; Intellectual Property
              </h4>
              <div className="space-y-2">
                {sponsoredGrantsData.slice(0, 3).map((grant) => (
                  <div
                    key={grant.id}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs"
                  >
                    <p className="text-[#1C130E]">
                      <span className="font-mono font-semibold text-[#B45309] mr-2">
                        [{grant.code}]
                      </span>
                      <span className="font-medium">{grant.title}</span> —{' '}
                      <span className="text-[#5B493E]">{grant.sponsor}</span>
                    </p>
                    <span className="font-mono text-[#786457] shrink-0">{grant.period}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Selected Publications */}
            <section className="space-y-2.5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                05 · Selected Illustrative Publications
              </h4>
              <ol className="space-y-2 text-xs text-[#3A2B22]">
                {publicationsData.slice(0, 4).map((pub, idx) => (
                  <li key={pub.id} className="leading-relaxed">
                    <span className="font-mono text-[#B45309] mr-1.5">[{idx + 1}]</span>
                    <span className="font-semibold text-[#1C130E]">{pub.title}</span> ({pub.year}).{' '}
                    <span className="italic text-[#5B493E]">{pub.venue}</span>.
                  </li>
                ))}
              </ol>
            </section>

            {/* Achievements */}
            <section className="space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                06 · Academic Honors &amp; Recognition
              </h4>
              <div className="space-y-1.5 text-xs">
                {achievementsData.slice(0, 4).map((ach) => (
                  <div
                    key={ach.id}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <p className="text-[#1C130E]">
                      <span className="font-semibold">{ach.title}</span> ·{' '}
                      <span className="text-[#5B493E]">{ach.institution}</span>
                    </p>
                    <span className="font-mono text-[#B45309] shrink-0">{ach.year}</span>
                  </div>
                ))}
              </div>
            </section>

            <footer className="pt-4 border-t border-[#1C130E]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] font-mono text-[#786457]">
              <span>Note: Fictional template CV generated for academic portfolio preview.</span>
              <span>{profileData.email}</span>
            </footer>
          </article>
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 sm:px-7 py-3.5 border-t border-[var(--border-glass)] bg-[var(--bg-elevated)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[var(--ink-secondary)]">
            {profileData.cvMeta.versionLabel}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-medium border border-[var(--border-glass)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleDownloadClick}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
