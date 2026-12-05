import { ArrowDownRight, Download, Printer } from 'lucide-react';
import { profileData } from '../data/profile';
import { ROLE_PRESETS, type RolePresetId } from '../data/themes';
import { ParallaxFrame } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  rolePreset: RolePresetId;
  onDownloadCv: () => void;
  onPrintDossier: () => void;
}

export function Hero({ rolePreset, onDownloadCv, onPrintDossier }: HeroProps) {
  const activeRole = ROLE_PRESETS[rolePreset];

  return (
    <section
      id="home"
      className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:py-16 lg:min-h-[calc(100vh-4rem)] lg:flex lg:flex-col lg:justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Journal Cover Top Masthead Rule */}
        <div className="pb-4 mb-10 border-b border-[var(--hairline-strong)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--ink-secondary)] hero-reveal">
          <span className="text-[var(--brand-primary)] font-semibold">
            {activeRole.issueTag}
          </span>
          <span className="tabular-nums">{profileData.demoBadgeText}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.2rem] leading-[1.06] tracking-tight text-[var(--ink-primary)] max-w-2xl hero-reveal">
                {profileData.fullName}
              </h1>

              <div className="mt-5 space-y-1 text-base sm:text-lg text-[var(--ink-primary)] hero-reveal-delayed">
                <p className="font-semibold text-[var(--brand-primary)]">
                  {activeRole.designation}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  {profileData.department} · {profileData.institution}
                </p>
                <p className="text-sm text-[var(--ink-secondary)]">{profileData.location}</p>
              </div>

              <div className="my-7 h-px w-20 bg-[var(--accent)] hero-reveal-delayed" aria-hidden="true" />

              {/* Executive Abstract Boxed with Subtle Top/Bottom Hairlines (No Left Accent Bar) */}
              <div className="hero-reveal-delayed">
                <span className="block text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[var(--ink-secondary)] mb-2">
                  Executive Abstract · {activeRole.focusSummary}
                </span>
                <p className="font-serif italic text-xl sm:text-2xl leading-[1.48] text-[var(--ink-primary)]/90 max-w-2xl">
                  “{activeRole.heroIntroduction}”
                </p>
              </div>

              <div className="no-print mt-8 flex flex-wrap items-center gap-3.5 hero-reveal-delayed">
                <a
                  href="#research"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-hover)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Explore Research Exhibition</span>
                  <ArrowDownRight
                    className="w-4 h-4 text-[var(--accent)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 text-sm font-medium border border-[var(--hairline-strong)] text-[var(--ink-primary)] bg-[var(--bg-card)]/75 hover:bg-[var(--bg-card)] hover:border-[var(--brand-primary)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                  <span>Download CV</span>
                </button>

                <button
                  type="button"
                  onClick={onPrintDossier}
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--brand-primary)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] font-medium text-[var(--ink-secondary)] tabular-nums hero-reveal-delayed">
              {profileData.heroMetadata.map((entry, idx) => (
                <span key={entry} className="inline-flex items-center gap-4">
                  <span>{entry}</span>
                  {idx < profileData.heroMetadata.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline text-[var(--accent)]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right Plate 01 Portrait Spread */}
          <div className="lg:col-span-5 flex items-stretch hero-reveal-delayed">
            <div className="relative w-full flex gap-3 sm:gap-4 items-stretch">
              <ParallaxFrame
                maxShiftPx={14}
                className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-full"
              >
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-2.5 -left-2.5 right-2.5 bottom-2.5 border border-[var(--accent)]/60 pointer-events-none"
                />
                <figure className="relative h-full w-full bg-[var(--bg-tint)] overflow-hidden border border-[var(--hairline-strong)] flex flex-col group">
                  <div className="flex items-center justify-between px-4 py-2 bg-[var(--bg-card)]/95 border-b border-[var(--hairline)] text-[10.5px] font-medium tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
                    <span className="text-[var(--brand-primary)] font-semibold">Plate 01</span>
                    <span>Faculty Portrait</span>
                  </div>
                  <div className="relative flex-1 min-h-[340px] overflow-hidden">
                    <ResilientImage
                      src={profileData.heroPortrait.src}
                      alt={profileData.heroPortrait.alt}
                      eager={true}
                      className="w-full h-full object-cover object-top lg:max-h-[540px] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      wrapperClassName="w-full h-full min-h-[340px]"
                      fallbackTitle={profileData.fullName}
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 bg-[var(--bg-paper)]/95 border-t border-[var(--hairline)] text-[11.5px] font-serif italic text-[var(--ink-secondary)]">
                    {profileData.heroPortrait.caption}
                  </figcaption>
                </figure>
              </ParallaxFrame>

              <div
                aria-hidden="true"
                className="hidden xl:flex items-center justify-center py-4 shrink-0"
              >
                <span className="vertical-academic-label text-[11px] tracking-[0.22em] uppercase text-[var(--ink-secondary)] whitespace-nowrap">
                  {profileData.heroPortrait.verticalLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
