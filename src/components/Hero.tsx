import { ArrowDownRight, Eye } from 'lucide-react';
import { profileData } from '../data/profile';
import { ROLE_PRESETS, type RolePresetId } from '../data/themes';
import { AcademicProfileButtons } from './AcademicProfileButtons';
import { ParallaxFrame } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { MolecularCanvas } from './lab/MolecularCanvas';
import { SplitText } from './lab/MotionText';
import { TiltedCard } from './lab/SpotlightTiltCard';

interface HeroProps {
  rolePreset: RolePresetId;
  onPreviewCv: () => void;
  onNavigate?: (sectionId: string) => void;
}

export function Hero({ rolePreset, onPreviewCv, onNavigate }: HeroProps) {
  const activeRole = ROLE_PRESETS[rolePreset];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-1rem)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:py-24 lg:flex lg:flex-col lg:justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Interactive Molecular Field + Ambient Radial Glow */}
      <MolecularCanvas />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full blur-[120px] opacity-40"
        style={{ background: 'radial-gradient(circle, var(--glow-primary), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full blur-[130px] opacity-35"
        style={{ background: 'radial-gradient(circle, var(--glow-secondary), transparent 70%)' }}
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto">
        {/* Monograph Cover Top Masthead */}
        <div className="pb-4 mb-8 sm:mb-10 border-b border-[var(--border-glass)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
          <span className="inline-flex items-center gap-2 text-[var(--accent-primary)]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]"
            />
            {activeRole.issueTag}
          </span>
          <span className="tabular-nums text-[var(--ink-muted)]">{profileData.demoBadgeText}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-display font-semibold text-[clamp(2.45rem,5.2vw,4.5rem)] leading-[1.04] tracking-tight text-[var(--ink-primary)] max-w-2xl">
                <SplitText text={profileData.fullName} delayStepMs={24} initialDelayMs={100} />
              </h1>

              <div className="mt-5 space-y-1 text-base sm:text-lg text-[var(--ink-primary)]">
                <p className="font-semibold text-[var(--accent-primary)]">
                  {activeRole.designation}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  {profileData.department} · {profileData.institution}
                </p>
                <p className="font-mono text-xs sm:text-[13px] text-[var(--ink-muted)]">
                  {profileData.location}
                </p>
              </div>

              {/* Glass Executive Abstract */}
              <div className="mt-7 lab-glass p-5 sm:p-6 max-w-2xl">
                <span className="block font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[var(--accent-primary)] mb-2">
                  Executive Abstract · {activeRole.focusSummary}
                </span>
                <p className="font-display text-lg sm:text-xl leading-[1.52] text-[var(--ink-primary)]/95">
                  “{activeRole.heroIntroduction}”
                </p>
              </div>

              <div className="no-print mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#research"
                  data-cursor="Explore"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('research');
                    }
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shadow-[0_8px_24px_var(--glow-primary)]"
                >
                  <span>Explore Research Exhibition</span>
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  data-cursor="Open"
                  onClick={onPreviewCv}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full text-sm font-medium border border-[var(--border-glass)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer backdrop-blur-md"
                >
                  <Eye className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Preview CV</span>
                </button>
              </div>

              {/* Academic & Research Network Links */}
              <div className="no-print mt-5">
                <AcademicProfileButtons variant="hero" />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-glass)] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
              {profileData.heroMetadata.map((entry, idx) => (
                <span key={entry} className="inline-flex items-center gap-4">
                  <span>{entry}</span>
                  {idx < profileData.heroMetadata.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline text-[var(--accent-primary)]">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right Plate 01 Tilted Parallax Specimen */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full flex gap-3 sm:gap-4 items-stretch">
              <ParallaxFrame
                maxShiftPx={14}
                className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-full"
              >
                <TiltedCard cursorLabel="View" className="h-full">
                  <figure className="relative h-full w-full lab-glass-elevated overflow-hidden flex flex-col group shadow-[0_24px_60px_rgba(28,19,14,0.14)]">
                    <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-glass)] font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
                      <span className="text-[var(--accent-primary)]">Plate 01</span>
                      <span>Faculty Portrait</span>
                    </div>
                    <div className="relative flex-1 min-h-[320px] overflow-hidden bg-[var(--bg-surface-strong)]">
                      <ResilientImage
                        src={profileData.heroPortrait.src}
                        alt={profileData.heroPortrait.alt}
                        eager={true}
                        className="w-full h-full object-cover object-top lg:max-h-[500px] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        wrapperClassName="w-full h-full min-h-[320px]"
                        fallbackTitle={profileData.fullName}
                      />
                    </div>
                    <figcaption className="px-5 py-3 border-t border-[var(--border-glass)] text-xs text-[var(--ink-secondary)]">
                      {profileData.heroPortrait.caption}
                    </figcaption>
                  </figure>
                </TiltedCard>
              </ParallaxFrame>

              <div
                aria-hidden="true"
                className="hidden xl:flex items-center justify-center py-4 shrink-0"
              >
                <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--ink-muted)] whitespace-nowrap">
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
