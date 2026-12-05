/**
 * CENTRALIZED PUBLICATIONS DATA
 * -----------------------------------------------------------------------------
 * All publication entries, authors, journals, and sample references below are
 * strictly FICTIONAL illustrative demo content.
 * Do NOT replace sample references with real DOIs unless customizing for a real client.
 */

export type PublicationCategory =
  | 'Nanomaterials'
  | 'Sustainable Chemistry'
  | 'Materials Characterization'
  | 'Functional Coatings'
  | 'Applied Composites';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: PublicationCategory;
  type: 'Journal Article' | 'Conference Proceedings' | 'Book Chapter';
  description: string;
  sampleRef: string;
  featured?: boolean;
}

export const publicationsData: Publication[] = [
  {
    id: 'pub-2026-01',
    title:
      'Bio-Templated Graphene Oxide–Chitosan Aerogels for Selective Heavy-Ion Sequestration in Aqueous Media',
    authors: 'A. Mehta, R. Kulkarni, S. Deshmukh (Fictional Authors)',
    venue: 'Journal of Sustainable Materials Synthesis (Sample Journal)',
    year: 2026,
    category: 'Nanomaterials',
    type: 'Journal Article',
    description:
      'Demonstrates an ambient-pressure freeze-casting protocol producing hierarchical porous aerogels with high cyclic stability over twelve regeneration stages.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2026-01 (Demo Only — Non-functional)',
    featured: true,
  },
  {
    id: 'pub-2025-02',
    title:
      'Waterborne Silica–Cellulose Hybrid Coatings for Non-Fluorinated Corrosion Protection on Structural Aluminum',
    authors: 'A. Mehta, N. Iyer, P. Nair (Fictional Authors)',
    venue: 'Progress in Environmentally Benign Coatings (Sample Journal)',
    year: 2025,
    category: 'Functional Coatings',
    type: 'Journal Article',
    description:
      'Evaluates electrochemical impedance stability and contact-angle retention across accelerated salt-mist exposure without perfluorinated additives.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2025-09 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2025-03',
    title:
      'In-Situ FTIR and Thermal Gravimetric Profiling of Lignin-Derived Carbon Precursors During Low-Temperature Pyrolysis',
    authors: 'K. Joshi, A. Mehta, V. Rao (Fictional Authors)',
    venue: 'Applied Spectroscopy & Structural Diagnostics (Sample Journal)',
    year: 2025,
    category: 'Materials Characterization',
    type: 'Journal Article',
    description:
      'Maps functional group evolution between 220 °C and 550 °C to optimize micropore uniformity in renewable carbon electrodes.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2025-04 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2024-04',
    title:
      'Solvent-Free Mechanochemical Synthesis of Layered Double Hydroxide Catalysts for Esterification Reactions',
    authors: 'A. Mehta, D. Patil (Fictional Authors)',
    venue: 'Green Chemical Processes Quarterly (Sample Journal)',
    year: 2024,
    category: 'Sustainable Chemistry',
    type: 'Journal Article',
    description:
      'Compares ball-milling kinetics against conventional hydrothermal routes, achieving measurable reductions in process energy and aqueous effluent.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2024-12 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2024-05',
    title:
      'Interfacial Shear Strength of Basalt-Fiber Reinforced Bio-Epoxy Laminates Under Hygrothermal Conditioning',
    authors: 'M. Verma, A. Mehta, T. Sen (Fictional Authors)',
    venue: 'International Symposium on Composite Mechanics (Sample Proceedings)',
    year: 2024,
    category: 'Applied Composites',
    type: 'Conference Proceedings',
    description:
      'Quantifies fiber-matrix debonding thresholds using micro-indentation and scanning electron fractography across varying humidity regimes.',
    sampleRef: 'SAMPLE-REF: MIST-CONF-2024-07 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2023-06',
    title:
      'Quantitative Phase Fraction Analysis of Nanocrystalline Titania Thin Films Using Grazing-Incidence X-Ray Diffraction',
    authors: 'A. Mehta, S. Chatterjee (Fictional Authors)',
    venue: 'Modern Analytical Materials Monograph (Sample Chapter)',
    year: 2023,
    category: 'Materials Characterization',
    type: 'Book Chapter',
    description:
      'Provides a laboratory reference methodology for separating anatase and rutile crystallite strain effects in sub-100 nm coatings.',
    sampleRef: 'SAMPLE-REF: MIST-CHAP-2023-02 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2023-07',
    title:
      'Tunable Mesoporous Silica Nanoparticles Functionalized with Plant-Derived Polyphenols for UV-Shielding Films',
    authors: 'R. Kulkarni, A. Mehta, H. Bansal (Fictional Authors)',
    venue: 'Nanoscale Interfaces & Society (Sample Journal)',
    year: 2023,
    category: 'Nanomaterials',
    type: 'Journal Article',
    description:
      'Examines optical transmittance and photodegradation resistance of transparent packaging films doped with bio-functionalized silica carriers.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2023-18 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2022-08',
    title:
      'Circular Recovery Metrics for Catalyst Supports in Heterogeneous Sustainable Chemistry',
    authors: 'A. Mehta, L. Krishnan (Fictional Authors)',
    venue: 'Journal of Clean Industrial Catalysis (Sample Journal)',
    year: 2022,
    category: 'Sustainable Chemistry',
    type: 'Journal Article',
    description:
      'Introduces a multi-cycle turnover and leaching audit framework for evaluating reusable oxide-supported catalysts.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2022-11 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2021-09',
    title:
      'Thermal Conductivity Enhancement in Boron Nitride–Recycled Polyamide Composites via Controlled Platelet Alignment',
    authors: 'P. Nair, A. Mehta, G. Gokhale (Fictional Authors)',
    venue: 'Applied Polymer & Thermal Engineering (Sample Journal)',
    year: 2021,
    category: 'Applied Composites',
    type: 'Journal Article',
    description:
      'Investigates shear-induced filler orientation to achieve directional heat dissipation in lightweight electronic enclosures.',
    sampleRef: 'SAMPLE-REF: MIST-MAT-2021-06 (Demo Only — Non-functional)',
  },
  {
    id: 'pub-2020-10',
    title:
      'Self-Cleaning Mineral-Silicate Architectural Coatings: Abrasion Durability and Surface Energy Studies',
    authors: 'A. Mehta, S. Deshmukh (Fictional Authors)',
    venue: 'Proceedings of the Regional Materials Forum (Sample Proceedings)',
    year: 2020,
    category: 'Functional Coatings',
    type: 'Conference Proceedings',
    description:
      'Assesses wet-scrub endurance and photocatalytic self-cleaning behavior of mineral-silicate facades over 2,000 weathering hours.',
    sampleRef: 'SAMPLE-REF: MIST-CONF-2020-03 (Demo Only — Non-functional)',
  },
];
