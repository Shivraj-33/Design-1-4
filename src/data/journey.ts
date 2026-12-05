/**
 * CENTRALIZED ACADEMIC JOURNEY DATA (EDUCATION & EXPERIENCE)
 * All institutions, titles, and dates below are fictional illustrative content.
 */

export interface EducationItem {
  id: string;
  year: string;
  degree: string;
  institution: string;
  location: string;
  focus: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  institution: string;
  department: string;
  summary: string;
  highlights: string[];
}

export const educationHistory: EducationItem[] = [
  {
    id: 'edu-phd',
    year: '2008',
    degree: 'Ph.D. in Materials Science',
    institution: 'National Institute of Advanced Materials Research (Fictional)',
    location: 'Bengaluru, India',
    focus:
      'Doctoral thesis on bio-derived nanocomposite interfaces, thermal stability, and multi-scale electron characterization.',
  },
  {
    id: 'edu-mtech',
    year: '2003',
    degree: 'M.Tech in Materials Engineering',
    institution: 'Western Academy of Engineering and Technology (Fictional)',
    location: 'Mumbai, India',
    focus:
      'Graduate specialization in polymer matrix composites, thin-film mechanics, and spectroscopic diagnostics.',
  },
  {
    id: 'edu-btech',
    year: '2001',
    degree: 'B.Tech in Chemical Engineering',
    institution: 'Deccan College of Chemical Sciences (Fictional)',
    location: 'Pune, India',
    focus:
      'Undergraduate foundation in reaction kinetics, sustainable process design, and transport phenomena.',
  },
];

export const experienceHistory: ExperienceItem[] = [
  {
    id: 'exp-director',
    period: '2012–Present',
    role: 'Professor and Research Director',
    institution: 'Meridian Institute of Science and Technology',
    department: 'Department of Materials Science',
    summary:
      'Directing institutional research strategy, central analytical instrumentation laboratories, and interdisciplinary doctoral programs.',
    highlights: [
      'Supervised 18+ doctoral theses and curated collaborative multi-department grant consortia.',
      'Established the Sustainable Nanomaterials & Characterization Core Facility.',
      'Authored 85+ sample publications and 12+ edited academic volumes.',
    ],
  },
  {
    id: 'exp-associate',
    period: '2008–2011',
    role: 'Senior Research Associate',
    institution: 'Vanguard Center for Applied Chemistry (Fictional)',
    department: 'Division of Functional Interfaces',
    summary:
      'Led post-doctoral experimental investigations on solvent-free catalytic coatings and environmentally benign composite synthesis.',
    highlights: [
      'Developed standardized protocols for non-destructive surface morphology analysis.',
      'Co-instructed advanced graduate seminars on materials characterization methods.',
    ],
  },
];
