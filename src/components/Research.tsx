import { motion } from 'motion/react';
import { researchAreas, researchProjects, type ResearchProject } from '../data/research';
import { ViewportReveal, usePrefersReducedMotion } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard, TiltedCard } from './lab/SpotlightTiltCard';

function ResearchDiagramPlate({ variant }: { variant: 'characterization' | 'coatings' }) {
  const reducedMotion = usePrefersReducedMotion();

  if (variant === 'characterization') {
    return (
      <div className="aspect-[16/9] bg-[var(--bg-surface-strong)]/90 p-5 sm:p-6 flex flex-col justify-between border-b border-[var(--border-glass)]">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--accent-primary)]">
          <span>XRD &amp; FTIR Diagnostic Profile</span>
          <span className="tabular-nums">Plate II · Schematic</span>
        </div>
        <svg
          viewBox="0 0 400 120"
          className="w-full h-28"
          role="img"
          aria-label="Illustrative spectroscopy and diffraction intensity profile"
        >
          <line
            x1="20"
            y1="100"
            x2="380"
            y2="100"
            stroke="var(--accent-primary)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line
            x1="20"
            y1="20"
            x2="20"
            y2="100"
            stroke="var(--accent-primary)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <motion.path
            d="M20 96 L65 94 L82 62 L94 93 L140 94 L165 30 L178 92 L222 95 L252 48 L266 93 L315 94 L334 72 L352 95 L380 96"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M20 98 L95 97 L165 60 L250 74 L334 86 L380 98"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeDasharray="4 3"
            strokeWidth="1.6"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          <span>2θ Diffraction Range: 10°–70°</span>
          <span>Illustrative Analytical Plot</span>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[16/9] bg-[var(--bg-surface-strong)]/90 p-5 sm:p-6 flex flex-col justify-between border-b border-[var(--border-glass)]">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--accent-primary)]">
        <span>Hydrophobic Surface Interface</span>
        <span className="tabular-nums">Plate III · Schematic</span>
      </div>
      <svg
        viewBox="0 0 400 120"
        className="w-full h-28"
        role="img"
        aria-label="Illustrative hydrophobic coating droplet contact angle schematic"
      >
        <rect x="30" y="90" width="340" height="12" fill="var(--accent-primary)" fillOpacity="0.28" />
        <rect x="30" y="84" width="340" height="6" fill="var(--ink-primary)" fillOpacity="0.72" />
        <motion.path
          d="M155 84 C146 52, 168 28, 200 28 C232 28, 254 52, 245 84 Z"
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="2.2"
          initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.line
          x1="155"
          y1="84"
          x2="132"
          y2="45"
          stroke="var(--accent-amber)"
          strokeDasharray="3 3"
          strokeWidth="1.4"
          initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <text
          x="262"
          y="58"
          fill="var(--ink-primary)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          θ &gt; 118° (Target)
        </text>
      </svg>
      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
        <span>Fluorine-Free Aqueous Dispersion</span>
        <span>Illustrative Interface Model</span>
      </div>
    </div>
  );
}

export function Research() {
  const featuredProject = researchProjects.find((p) => p.featured) ?? researchProjects[0];
  const secondaryProjects = researchProjects.filter((p) => p.id !== featuredProject.id);

  return (
    <section
      id="research"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)]"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="05"
          eyebrow="Exhibition Room · Research Programs"
          title="Materials Discovery & Applied Innovation"
          subtitle="Five interconnected domains of scientific inquiry supported by illustrative multi-year research investigations."
        />

        <div className="mb-16">
          <h3 className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[var(--accent-primary)] mb-5">
            Core Research Interest Areas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {researchAreas.map((area, index) => (
              <ViewportReveal key={area.id} delayMs={index * 55} distancePx={12}>
                <SpotlightCard className="p-5 sm:p-6 h-full flex flex-col justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] tabular-nums tracking-[0.16em]">
                      {area.code}
                    </span>
                    <h4 className="mt-2 font-display font-semibold text-lg text-[var(--ink-primary)]">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {area.summary}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-[var(--border-glass)] font-mono text-[11px] text-[var(--accent-secondary)]">
                    {area.keyMethods}
                  </p>
                </SpotlightCard>
              </ViewportReveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[var(--accent-primary)] mb-6">
            Illustrative Research Plates &amp; Programs
          </h3>

          {/* Sticky Split Featured Aerogel Program */}
          <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              {featuredProject.image && (
                <TiltedCard cursorLabel="Inspect">
                  <figure className="lab-glass-elevated overflow-hidden group">
                    <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-glass)] font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
                      <span className="text-[var(--accent-primary)]">Plate I · Featured Specimen</span>
                      <span>{featuredProject.timeframe}</span>
                    </div>
                    <div className="min-h-[280px] sm:min-h-[380px] overflow-hidden bg-[var(--bg-surface-strong)]">
                      <ResilientImage
                        src={featuredProject.image.src}
                        alt={featuredProject.image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                        wrapperClassName="w-full h-full min-h-[280px]"
                        fallbackTitle={featuredProject.title}
                      />
                    </div>
                    <figcaption className="px-5 py-3 border-t border-[var(--border-glass)] text-xs text-[var(--ink-secondary)]">
                      Plate I · {featuredProject.image.caption}
                    </figcaption>
                  </figure>
                </TiltedCard>
              )}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <ViewportReveal distancePx={12}>
                <SpotlightCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--ink-secondary)] mb-3">
                    <span className="font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                      Featured Program
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{featuredProject.status}</span>
                  </div>

                  <h4 className="font-display font-semibold text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink-primary)]">
                    {featuredProject.title}
                  </h4>

                  <div className="mt-4 pt-4 border-t border-[var(--border-glass)] flex items-center justify-between font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    <span className="text-[var(--accent-secondary)]">{featuredProject.area}</span>
                    <span>{featuredProject.timeframe}</span>
                  </div>
                </SpotlightCard>
              </ViewportReveal>

              <ViewportReveal delayMs={60} distancePx={12}>
                <SpotlightCard className="p-6">
                  <span className="block font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--accent-primary)] mb-2">
                    Research Objective
                  </span>
                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]/90">
                    {featuredProject.objective}
                  </p>
                </SpotlightCard>
              </ViewportReveal>

              <ViewportReveal delayMs={110} distancePx={12}>
                <SpotlightCard className="p-6">
                  <span className="block font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--accent-secondary)] mb-2">
                    Scope &amp; Methodology
                  </span>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {featuredProject.description}
                  </p>
                </SpotlightCard>
              </ViewportReveal>
            </div>
          </div>

          {/* Self-Drawing Diagnostic SVG Plates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {secondaryProjects.map((project: ResearchProject, index) => (
              <ViewportReveal key={project.id} delayMs={index * 80} distancePx={14}>
                <SpotlightCard className="flex flex-col justify-between h-full">
                  <div>
                    <ResearchDiagramPlate
                      variant={project.diagramVariant ?? 'characterization'}
                    />
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)] mb-2.5">
                        <span className="font-medium text-[var(--accent-primary)]">
                          {project.area}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{project.status}</span>
                      </div>

                      <h4 className="font-display font-semibold text-xl sm:text-2xl text-[var(--ink-primary)]">
                        {project.title}
                      </h4>

                      <p className="mt-3 text-sm text-[var(--ink-primary)]/90 leading-relaxed">
                        <strong className="font-semibold text-[var(--ink-primary)]">
                          Objective:
                        </strong>{' '}
                        {project.objective}
                      </p>
                      <p className="mt-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-3.5 border-t border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/45 flex items-center justify-between font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    <span>Illustrative Sample Investigation</span>
                    <span>{project.timeframe}</span>
                  </div>
                </SpotlightCard>
              </ViewportReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
