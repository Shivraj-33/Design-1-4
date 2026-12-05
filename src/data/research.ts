/**
 * CENTRALIZED RESEARCH INTERESTS & PROJECTS DATA
 * Illustrative fictional research portfolio content.
 */

export interface ResearchArea {
  id: string;
  code: string;
  title: string;
  summary: string;
  keyMethods: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  area: string;
  status: string;
  timeframe: string;
  objective: string;
  description: string;
  featured: boolean;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  diagramVariant?: 'characterization' | 'coatings';
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'area-adv-materials',
    code: '01',
    title: 'Advanced Materials',
    summary:
      'Design of hybrid structural and functional solids tailored for thermal resilience, mechanical longevity, and low-energy processing.',
    keyMethods: 'Composite synthesis · Thermal cycling · Interface tailoring',
  },
  {
    id: 'area-nanotech',
    code: '02',
    title: 'Nanotechnology',
    summary:
      'Controlled assembly of two-dimensional nanostructures and mesoporous frameworks for selective adsorption and sensing.',
    keyMethods: 'Self-assembly · Surface functionalization · Particle sizing',
  },
  {
    id: 'area-green-chem',
    code: '03',
    title: 'Sustainable Chemistry',
    summary:
      'Solvent-minimized reaction pathways utilizing renewable bio-polymers and recyclable catalytic media to reduce industrial waste.',
    keyMethods: 'Aqueous synthesis · Bio-derived precursors · Life-cycle metrics',
  },
  {
    id: 'area-characterization',
    code: '04',
    title: 'Materials Characterization',
    summary:
      'Quantitative correlation between atomic crystal ordering, surface chemistry, and macroscopic engineering performance.',
    keyMethods: 'XRD · FTIR spectroscopy · Electron microscopy · TGA',
  },
  {
    id: 'area-applied',
    code: '05',
    title: 'Applied Research and Innovation',
    summary:
      'Translating laboratory-scale material discoveries into reproducible pilot formulations for water treatment and protective surfaces.',
    keyMethods: 'Pilot validation · Durability protocols · Industry co-development',
  },
];

export const researchProjects: ResearchProject[] = [
  {
    id: 'proj-nanocomposite',
    title: 'Sustainable Nanocomposite Materials for Environmental Applications',
    area: 'Nanotechnology & Sustainable Chemistry',
    status: 'Ongoing · Multi-Year Program',
    timeframe: '2023–2026 (Sample)',
    objective:
      'Engineer biodegradable bio-polymer matrices reinforced with functionalized carbon nanostructures for high-capacity aqueous contaminant remediation.',
    description:
      'This illustrative flagship investigation explores low-temperature aqueous synthesis routes that eliminate toxic cross-linking solvents while preserving adsorption selectivity across repeated regeneration cycles.',
    featured: true,
    image: {
      src: '/src/assets/images/research_nanocomposite_1796317400324.jpg',
      alt: 'Layered nanocomposite wafers and eco-friendly polymer film samples on a slate laboratory bench',
      caption: 'Fig. 05 — Illustrative nanocomposite wafers and bio-polymer film test specimens.',
    },
  },
  {
    id: 'proj-characterization',
    title: 'Advanced Material Characterization for Industrial Innovation',
    area: 'Materials Characterization',
    status: 'Active · Core Facility Initiative',
    timeframe: '2022–2025 (Sample)',
    objective:
      'Establish standardized multi-technique structural and thermal benchmarks for next-generation composite laminates.',
    description:
      'Integrates X-ray diffraction line-profile analysis with Fourier-transform infrared mapping to diagnose micro-void formation and interfacial aging under elevated humidity.',
    featured: false,
    diagramVariant: 'characterization',
  },
  {
    id: 'proj-coatings',
    title: 'Development of Eco-Friendly Functional Coatings',
    area: 'Advanced Materials & Applied Research',
    status: 'Completed · Pilot Validation',
    timeframe: '2020–2024 (Sample)',
    objective:
      'Formulate waterborne, fluorine-free hydrophobic surface coatings with enhanced corrosion resistance for architectural alloys.',
    description:
      'Demonstrates tunable surface roughness and UV-photostable mineral pigments in a non-toxic emulsion compatible with conventional spray deposition.',
    featured: false,
    diagramVariant: 'coatings',
  },
];
