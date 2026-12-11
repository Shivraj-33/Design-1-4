/**
 * CENTRALIZED CLIENT PROFILE CONFIGURATION
 * -----------------------------------------------------------------------------
 * Replace the illustrative fictional values below when customizing this master
 * template for an academic client.
 *
 * IMPORTANT: Do NOT remove or alter the `incubationCredit` external attribution
 * required across all customized deployments.
 */

export interface AcademicHighlight {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface DemoAcademicLink {
  id: string;
  label: string;
  handle: string;
  note: string;
}

export interface AcademicSocialProfile {
  id: 'linkedin' | 'google-scholar' | 'researchgate' | 'orcid';
  label: string;
  shortLabel: string;
  url: string;
  handle: string;
}

export interface ProfileData {
  demoBadgeText: string;
  fullName: string;
  shortBrandName: string;
  designation: string;
  department: string;
  institution: string;
  location: string;
  email: string;
  officeRoom: string;
  officeHours: string;
  heroIntroduction: string;
  heroPortrait: {
    src: string;
    alt: string;
    verticalLabel: string;
    caption: string;
  };
  aboutPortrait: {
    src: string;
    alt: string;
    caption: string;
  };
  heroMetadata: string[];
  highlights: AcademicHighlight[];
  about: {
    sectionTitle: string;
    leadParagraph: string;
    pullQuote: string;
    pillars: {
      heading: string;
      body: string;
    }[];
    areasOfExpertise: string[];
  };
  demoAcademicLinks: DemoAcademicLink[];
  academicProfiles: AcademicSocialProfile[];
  cvMeta: {
    fileName: string;
    versionLabel: string;
    summaryNote: string;
  };
  incubationCredit: {
    prefix: string;
    linkText: string;
    url: string;
  };
}

export const profileData: ProfileData = {
  demoBadgeText: 'DEMO PROFILE · SAMPLE CONTENT',
  fullName: 'Dr. Arjun Mehta',
  shortBrandName: 'Dr. Arjun Mehta',
  designation: 'Professor and Research Director',
  department: 'Department of Materials Science',
  institution: 'Meridian Institute of Science and Technology',
  location: 'Pune, Maharashtra, India',
  email: 'arjun.mehta@example.com',
  officeRoom: 'Block C, Materials Research Wing, Suite 304',
  officeHours: 'Tuesday & Thursday · 14:30–16:30 IST (Sample Schedule)',
  heroIntroduction:
    'Advancing scientific discovery through innovative materials research, academic leadership, and interdisciplinary collaboration.',
  heroPortrait: {
    src: '/src/assets/images/hero_professor_portrait_1796317397554.jpg',
    alt: 'Illustrative academic portrait of Dr. Arjun Mehta in a university research library',
    verticalLabel: 'Department of Materials Science · Sample Faculty Folio',
    caption: 'Fig. 01 — Illustrative academic portrait (fictional sample imagery).',
  },
  aboutPortrait: {
    src: '/src/assets/images/about_materials_lab_1796317399446.jpg',
    alt: 'Materials characterization laboratory microscopy inspection',
    caption: 'Fig. 02 — Optical and microstructural evaluation inside the sample characterization laboratory.',
  },
  heroMetadata: [
    '22+ Years of Experience',
    '85+ Research Publications',
    '18+ Ph.D. Scholars Guided',
  ],
  highlights: [
    {
      id: 'exp',
      value: '22+',
      label: 'Years of Academic Experience',
      context: 'Teaching, laboratory direction, and curriculum architecture',
    },
    {
      id: 'pubs',
      value: '85+',
      label: 'Research Publications',
      context: 'Sample peer-reviewed articles, monographs, and proceedings',
    },
    {
      id: 'books',
      value: '12+',
      label: 'Books and Chapters',
      context: 'Edited reference volumes and graduate engineering texts',
    },
    {
      id: 'phd',
      value: '18+',
      label: 'Ph.D. Scholars Guided',
      context: 'Doctoral supervision and postdoctoral research mentorship',
    },
  ],
  about: {
    sectionTitle: 'Scholarship, Pedagogy & Institutional Stewardship',
    leadParagraph:
      'Dr. Arjun Mehta is a fictional academic professional specializing in advanced materials research, sustainable chemistry, and interdisciplinary scientific innovation. His illustrative academic profile represents a commitment to research excellence, collaborative learning, and the development of future scientific leaders.',
    pullQuote:
      'Enduring materials research unites fundamental molecular precision with environmental stewardship and thoughtful mentorship.',
    pillars: [
      {
        heading: 'Professional Biography',
        body: 'Over two decades of illustrative academic service spanning chemical engineering foundations, nanostructured synthesis, and directorial oversight of multi-investigator materials laboratories at Meridian Institute of Science and Technology.',
      },
      {
        heading: 'Academic Philosophy',
        body: 'Rigorous inquiry flourishes where theoretical rigor meets open intellectual dialogue. Every experimental program is framed around reproducibility, ethical stewardship of resources, and measurable societal benefit.',
      },
      {
        heading: 'Teaching Approach',
        body: 'Graduate and undergraduate seminars emphasize primary literature critique, hands-on instrumental characterization, and structured scientific writing so emerging engineers learn to formulate independent hypotheses.',
      },
      {
        heading: 'Research Methodology',
        body: 'Integrates green chemical synthesis routes with multi-scale structural verification—combining electron microscopy, spectroscopy, and thermal durability profiling across academic-industry consortia.',
      },
      {
        heading: 'Institutional Contribution',
        body: 'Illustrative leadership in establishing shared instrumentation core facilities, interdisciplinary doctoral colloquia, and transparent peer-review governance across faculty committees.',
      },
    ],
    areasOfExpertise: [
      'Advanced Functional Materials',
      'Sustainable Polymer Chemistry',
      'Nanocomposite Interface Engineering',
      'Microstructural Characterization',
      'Applied Industrial Catalysis',
      'Doctoral Research Governance',
    ],
  },
  demoAcademicLinks: [
    {
      id: 'orcid',
      label: 'ORCID Registry (Sample)',
      handle: '0000-0000-0000-000X (Demo)',
      note: 'Placeholder academic identifier for template demonstration',
    },
    {
      id: 'scholar',
      label: 'Scholar Index (Sample)',
      handle: 'meridian-materials-demo',
      note: 'Placeholder citation profile for client replacement',
    },
    {
      id: 'directory',
      label: 'Faculty Directory (Sample)',
      handle: 'mist-pune.example/faculty/a-mehta',
      note: 'Illustrative institutional listing',
    },
  ],
  academicProfiles: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      shortLabel: 'LinkedIn',
      url: 'https://www.linkedin.com',
      handle: 'in/arjun-mehta-materials',
    },
    {
      id: 'google-scholar',
      label: 'Google Scholar',
      shortLabel: 'Google Scholar',
      url: 'https://scholar.google.com',
      handle: 'meridian-materials-demo',
    },
    {
      id: 'researchgate',
      label: 'ResearchGate',
      shortLabel: 'ResearchGate',
      url: 'https://www.researchgate.net',
      handle: 'Arjun-Mehta-Materials',
    },
    {
      id: 'orcid',
      label: 'ORCID Registry',
      shortLabel: 'ORCID',
      url: 'https://orcid.org',
      handle: '0000-0000-0000-000X',
    },
  ],
  cvMeta: {
    fileName: 'Dr_Arjun_Mehta_Sample_Academic_CV.pdf',
    versionLabel: 'Sample Academic Curriculum Vitae (Fictional Demo Data)',
    summaryNote: 'Generates a formatted PDF summary containing the illustrative academic profile.',
  },
  incubationCredit: {
    prefix: 'Designed by',
    linkText: 'Incubation Centre',
    url: 'https://dypcoeiincubationcentre.com/index.html',
  },
};
