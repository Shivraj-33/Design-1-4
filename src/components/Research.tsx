import { researchAreas, researchProjects, type ResearchProject } from '../data/research';
import { ViewportReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

function ResearchDiagramPlate({ variant }: { variant: 'characterization' | 'coatings' }) {
  if (variant === 'characterization') {
    return (
      <div className="aspect-[16/9] bg-black/35 p-6 flex flex-col justify-between border-b border-white/12">
        <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[var(--accent)]">
          <span>XRD &amp; FTIR Diagnostic Profile</span>
          <span className="tabular-nums">Plate II · Sample Schematic</span>
        </div>
        <svg
          viewBox="0 0 400 120"
          className="w-full h-28"
          role="img"
          aria-label="Illustrative spectroscopy and diffraction intensity profile"
        >
          <line x1="20" y1="100" x2="380" y2="100" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="20" y1="20" x2="20" y2="100" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1" />
          <path
            d="M20 96 L65 94 L82 62 L94 93 L140 94 L165 30 L178 92 L222 95 L252 48 L266 93 L315 94 L334 72 L352 95 L380 96"
            fill="none"
            stroke="#F6F2EA"
            className="print:stroke-[#111111]"
            strokeWidth="2"
          />
          <path
            d="M20 98 L95 97 L165 60 L250 74 L334 86 L380 98"
            fill="none"
            stroke="var(--accent)"
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex items-center justify-between text-[11px] text-white/70 tabular-nums">
          <span>2θ Diffraction Range: 10°–70°</span>
          <span>Illustrative Analytical Plot</span>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[16/9] bg-black/35 p-6 flex flex-col justify-between border-b border-white/12">
      <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[var(--accent)]">
        <span>Hydrophobic Surface Interface</span>
        <span className="tabular-nums">Plate III · Sample Schematic</span>
      </div>
      <svg
        viewBox="0 0 400 120"
        className="w-full h-28"
        role="img"
        aria-label="Illustrative hydrophobic coating droplet contact angle schematic"
      >
        <rect x="30" y="90" width="340" height="12" fill="var(--accent)" fillOpacity="0.35" />
        <rect
          x="30"
          y="84"
          width="340"
          height="6"
          fill="#F6F2EA"
          fillOpacity="0.85"
          className="print:fill-[#333333]"
        />
        <path
          d="M155 84 C146 52, 168 28, 200 28 C232 28, 254 52, 245 84 Z"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <line
          x1="155"
          y1="84"
          x2="132"
          y2="45"
          stroke="#F6F2EA"
          className="print:stroke-[#111111]"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
        <text
          x="262"
          y="58"
          fill="#F6F2EA"
          className="print:fill-[#111111]"
          fontSize="11"
          fontFamily="Inter, sans-serif"
        >
          θ &gt; 118° (Target)
        </text>
      </svg>
      <div className="flex items-center justify-between text-[11px] text-white/75 tabular-nums">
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
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-exhibition)] text-white border-t border-white/10 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="05"
          eyebrow="Exhibition Room · Research Programs"
          title="Materials Discovery & Applied Innovation"
          subtitle="Five interconnected domains of scientific inquiry supported by illustrative multi-year research investigations."
          theme="dark"
        />

        <div className="mb-16">
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent)] mb-6">
            Core Research Interest Areas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-y border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/12 bg-[var(--bg-exhibition-card)]/70">
            {researchAreas.map((area, index) => (
              <ViewportReveal
                key={area.id}
                delayMs={index * 60}
                distancePx={12}
                className="p-6 flex flex-col justify-between gap-4 hover:bg-[var(--bg-exhibition-card)] transition-colors duration-150"
              >
                <div>
                  <span className="text-xs font-medium text-[var(--accent)] tabular-nums tracking-[0.16em]">
                    {area.code}
                  </span>
                  <h4 className="mt-2 font-serif font-semibold text-lg text-white">
                    {area.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {area.summary}
                  </p>
                </div>
                <p className="pt-3 border-t border-white/10 text-[11.5px] font-medium text-[var(--accent)]">
                  {area.keyMethods}
                </p>
              </ViewportReveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent)] mb-6">
            Illustrative Research Plates &amp; Programs
          </h3>

          <ViewportReveal distancePx={14} className="mb-8">
            <article className="bg-[var(--bg-exhibition-card)] border border-white/15 grid grid-cols-1 lg:grid-cols-12 items-stretch group transition-colors duration-200 hover:border-[var(--accent)]/60">
              <div className="lg:col-span-7 bg-black/30">
                {featuredProject.image && (
                  <figure className="h-full flex flex-col">
                    <div className="flex-1 min-h-[260px] lg:min-h-[380px] overflow-hidden">
                      <ResilientImage
                        src={featuredProject.image.src}
                        alt={featuredProject.image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                        wrapperClassName="w-full h-full min-h-[260px]"
                        fallbackTitle={featuredProject.title}
                      />
                    </div>
                    <figcaption className="px-5 py-2.5 bg-black/35 border-t border-white/10 text-xs font-serif italic text-white/70">
                      Plate I · {featuredProject.image.caption}
                    </figcaption>
                  </figure>
                )}
              </div>

              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-white/70 mb-3">
                    <span className="font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      Featured Program
                    </span>
                    <span aria-hidden="true" className="text-[var(--accent)]">
                      ·
                    </span>
                    <span>{featuredProject.status}</span>
                  </div>

                  <h4 className="font-serif font-semibold text-2xl sm:text-[1.75rem] leading-snug text-white">
                    {featuredProject.title}
                  </h4>

                  <div className="mt-5 pt-5 border-t border-white/12 space-y-4">
                    <div>
                      <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-1">
                        Research Objective
                      </span>
                      <p className="text-sm text-white/90 leading-relaxed">
                        {featuredProject.objective}
                      </p>
                    </div>

                    <div>
                      <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-1">
                        Scope &amp; Methodology
                      </span>
                      <p className="text-sm text-white/75 leading-relaxed">
                        {featuredProject.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between text-xs text-white/70 tabular-nums">
                  <span className="font-medium text-white">{featuredProject.area}</span>
                  <span>{featuredProject.timeframe}</span>
                </div>
              </div>
            </article>
          </ViewportReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondaryProjects.map((project: ResearchProject, index) => (
              <ViewportReveal key={project.id} delayMs={index * 90} distancePx={14}>
                <article className="bg-[var(--bg-exhibition-card)] border border-white/15 flex flex-col justify-between h-full transition-colors duration-200 hover:border-[var(--accent)]/60">
                  <div>
                    <ResearchDiagramPlate
                      variant={project.diagramVariant ?? 'characterization'}
                    />
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2 text-xs text-white/70 mb-2.5">
                        <span className="font-medium text-[var(--accent)]">{project.area}</span>
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          ·
                        </span>
                        <span>{project.status}</span>
                      </div>

                      <h4 className="font-serif font-semibold text-xl sm:text-2xl text-white">
                        {project.title}
                      </h4>

                      <p className="mt-3 text-sm text-white/90 leading-relaxed">
                        <strong className="font-semibold text-white">Objective:</strong>{' '}
                        {project.objective}
                      </p>
                      <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-3.5 border-t border-white/12 bg-black/25 flex items-center justify-between text-xs text-white/70 tabular-nums">
                    <span>Illustrative Sample Investigation</span>
                    <span>{project.timeframe}</span>
                  </div>
                </article>
              </ViewportReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
