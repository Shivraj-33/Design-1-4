/**
 * CENTRALIZED SPONSORED GRANTS, PATENTS, COURSES & PROSPECTIVE SCHOLARS DATA
 * Strictly fictional sample content for commercial academic portfolio demonstration.
 */

export interface GrantOrPatentEntry {
  id: string;
  code: string;
  kind: 'Sponsored Grant' | 'Patent Filing' | 'Industry Consortium';
  title: string;
  sponsor: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  deliverable: string;
}

export interface CourseTaughtEntry {
  id: string;
  code: string;
  level: 'Ph.D. Seminar' | 'M.Tech Core' | 'B.Tech Elective';
  title: string;
  term: string;
  credits: string;
  synopsis: string;
  outcomes: string;
}

export interface ProspectiveTrack {
  id: string;
  code: string;
  title: string;
  idealBackground: string;
  methodsUsed: string;
  inquirySubject: string;
}

export const sponsoredGrantsData: GrantOrPatentEntry[] = [
  {
    id: 'grant-01',
    code: 'GR-2024',
    kind: 'Sponsored Grant',
    title: 'Aqueous Bio-Polymer Aerogels for Selective Trace Metal Remediation',
    sponsor: 'National Foundation for Sustainable Engineering (Fictional)',
    role: 'Principal Investigator',
    period: '2024 – 2027',
    status: 'Active · Year 2',
    summary:
      'Multi-year core grant funding doctoral fellowships, freeze-casting instrumentation, and continuous-flow column testing.',
    deliverable: '3 peer-reviewed monographs & pilot cartridge validation',
  },
  {
    id: 'patent-01',
    code: 'PT-2025',
    kind: 'Patent Filing',
    title: 'Fluorine-Free Silica–Cellulose Hydrophobic Coating Dispersion Process',
    sponsor: 'Meridian Technology Transfer Office (Sample Filing)',
    role: 'Lead Inventor',
    period: 'Filed 2025',
    status: 'Published · Sample Ref',
    summary:
      'Covers room-temperature aqueous cross-linking ratios enabling non-fluorinated barrier coatings on architectural aluminum.',
    deliverable: 'Licensed for regional clean-surface pilot trials',
  },
  {
    id: 'grant-02',
    code: 'GR-2022',
    kind: 'Industry Consortium',
    title: 'Multi-Scale FTIR & Thermal Aging Diagnostics of Bio-Epoxy Composites',
    sponsor: 'Western CleanTech Manufacturing Alliance (Fictional)',
    role: 'Co-Principal Investigator',
    period: '2022 – 2025',
    status: 'Completed',
    summary:
      'Established accelerated hygrothermal degradation protocols and non-destructive spectral quality benchmarks.',
    deliverable: 'Standardized QA diagnostic handbook for partner labs',
  },
  {
    id: 'grant-03',
    code: 'GR-2019',
    kind: 'Sponsored Grant',
    title: 'Shared Nanomaterials Electron & Thermal Characterization Core',
    sponsor: 'Council for Higher Technical Infrastructure (Fictional)',
    role: 'Program Coordinator',
    period: '2019 – 2023',
    status: 'Completed',
    summary:
      'Institutional instrumentation modernization establishing open-access XRD, FTIR, and TGA user training.',
    deliverable: 'Serves 6 interdisciplinary research clusters annually',
  },
];

export const coursesTaughtData: CourseTaughtEntry[] = [
  {
    id: 'course-01',
    code: 'MS-704',
    level: 'Ph.D. Seminar',
    title: 'Advanced Microstructural & Spectroscopic Characterization',
    term: 'Autumn Semester',
    credits: '4 Credits',
    synopsis:
      'Hands-on doctoral practicum covering X-ray diffraction line-profile analysis, FTIR peak deconvolution, and electron microscopy interpretation.',
    outcomes: 'Students design an original multi-technique material validation dossier.',
  },
  {
    id: 'course-02',
    code: 'MS-612',
    level: 'M.Tech Core',
    title: 'Sustainable Polymer Chemistry & Nanocomposite Design',
    term: 'Spring Semester',
    credits: '4 Credits',
    synopsis:
      'Explores bio-derived monomers, aqueous synthesis pathways, interfacial adhesion mechanics, and life-cycle durability analysis.',
    outcomes: 'Culminates in a peer-critiqued green synthesis proposal.',
  },
  {
    id: 'course-03',
    code: 'CH-408',
    level: 'B.Tech Elective',
    title: 'Functional Surfaces, Catalysis & Clean Process Engineering',
    term: 'Autumn Semester',
    credits: '3 Credits',
    synopsis:
      'Connects reaction kinetics and surface thermodynamics with corrosion protection, catalytic membranes, and industrial water remediation.',
    outcomes: 'Includes laboratory modules on contact-angle and thermal stability profiling.',
  },
  {
    id: 'course-04',
    code: 'MS-801',
    level: 'Ph.D. Seminar',
    title: 'Scientific Writing, Research Ethics & Grant Architecture',
    term: 'Spring Semester',
    credits: '2 Credits',
    synopsis:
      'Structured seminar guiding early-stage scholars through literature synthesis, reproducible data archival, and scholarly peer review.',
    outcomes: 'Every participant drafts a publication-ready manuscript or synopsis.',
  },
];

export const prospectiveScholarsData = {
  eyebrow: 'Prospective Ph.D. & Research Fellows (Sample Guide)',
  heading: 'Joining the Sustainable Materials Group',
  overview:
    'Applications are welcomed from motivated M.Tech / M.Sc. graduates interested in experimental synthesis, spectroscopic characterization, and clean-technology materials translation.',
  tracks: [
    {
      id: 'track-aerogels',
      code: 'Track 01',
      title: 'Bio-Templated Porous Adsorbents & Membranes',
      idealBackground: 'Materials Science, Chemical Engineering, or Polymer Chemistry',
      methodsUsed: 'Freeze-casting, BET porosity, FTIR, AAS/ICP aqueous selectivity',
      inquirySubject: 'Ph.D. Inquiry — Track 01: Bio-Templated Porous Adsorbents',
    },
    {
      id: 'track-coatings',
      code: 'Track 02',
      title: 'Fluorine-Free Protective Functional Coatings',
      idealBackground: 'Surface Chemistry, Coatings Technology, or Applied Physics',
      methodsUsed: 'Aqueous emulsion formulation, EIS corrosion testing, contact angle',
      inquirySubject: 'Ph.D. Inquiry — Track 02: Protective Functional Coatings',
    },
    {
      id: 'track-characterization',
      code: 'Track 03',
      title: 'Spectroscopic Aging & Composite Interface Diagnostics',
      idealBackground: 'Materials Characterization, Mechanical Composites, or Physical Chemistry',
      methodsUsed: 'XRD, TGA/DSC thermal profiling, SEM fractography',
      inquirySubject: 'Ph.D. Inquiry — Track 03: Composite Interface Diagnostics',
    },
  ] as ProspectiveTrack[],
  applicationChecklist: [
    'Brief 1-page research statement aligning with one active experimental track',
    'Curriculum Vitae highlighting laboratory instrumentation or project theses',
    'Unofficial academic transcripts and preferred fellowship / admission cycle',
  ],
};
