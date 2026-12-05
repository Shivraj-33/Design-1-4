/**
 * CENTRALIZED ACADEMIC LEADERSHIP & PHD MENTORSHIP DATA
 * Illustrative fictional demo responsibilities and mentorship philosophy.
 */

export interface LeadershipRole {
  id: string;
  index: string;
  title: string;
  scope: string;
  description: string;
  impactMetric: string;
}

export interface MentorshipPillar {
  id: string;
  title: string;
  description: string;
}

export const leadershipData = {
  sectionTitle: 'Academic Governance & Institutional Leadership',
  sectionLead:
    'Strategic stewardship across departmental curriculum boards, multi-disciplinary research committees, and international scholarly forums.',
  featuredImage: {
    src: '/src/assets/images/gallery_conference_stage_1796317400419.jpg',
    alt: 'Keynote address during an academic symposium auditorium session',
    caption: 'Fig. 03 — Illustrative academic symposium keynote and research governance forum.',
  },
  roles: [
    {
      id: 'role-director',
      index: '01',
      title: 'Research Director',
      scope: 'Institutional Strategy · 2016–Present',
      description:
        'Oversees long-horizon research roadmaps, shared analytical infrastructure governance, and cross-faculty grant stewardship across the materials science division.',
      impactMetric: '6 Interdisciplinary Research Clusters',
    },
    {
      id: 'role-coordinator',
      index: '02',
      title: 'Departmental Academic Coordinator',
      scope: 'Curriculum & Accreditation · 2014–2021',
      description:
        'Directed postgraduate syllabus modernization, laboratory safety protocols, and outcome-based academic quality reviews for M.Tech and Ph.D. cohorts.',
      impactMetric: '14 Graduate Seminar Modules Redesigned',
    },
    {
      id: 'role-committee',
      index: '03',
      title: 'Research Committee Member',
      scope: 'Institutional Ethics & Peer Review',
      description:
        'Evaluates internal seed proposals, doctoral synopsis defenses, and scientific integrity standards for emerging experimental initiatives.',
      impactMetric: '40+ Doctoral Synopses Reviewed',
    },
    {
      id: 'role-conference',
      index: '04',
      title: 'Conference Organizing Committee Member',
      scope: 'International Materials Symposia',
      description:
        'Serves on technical program boards curating peer-reviewed sessions on sustainable chemistry, surface engineering, and green synthesis.',
      impactMetric: '9 Annual Symposia Co-Chaired',
    },
    {
      id: 'role-mentorship',
      index: '05',
      title: 'Academic Mentorship',
      scope: 'Early-Career Faculty & Fellows',
      description:
        'Advises assistant faculty and postdoctoral associates on grant formulation, laboratory management, and scholarly publication planning.',
      impactMetric: '12 Early-Career Researchers Advised',
    },
    {
      id: 'role-collab',
      index: '06',
      title: 'Interdisciplinary Research Collaboration',
      scope: 'Chemistry, Physics & Applied Engineering',
      description:
        'Builds collaborative bridges between university characterization facilities and industrial clean-technology demonstration partners.',
      impactMetric: '11 Multi-Institution Consortia',
    },
  ] as LeadershipRole[],
};

export const phdGuidanceData = {
  statValue: '18+',
  statLabel: 'Ph.D. Scholars Guided (Illustrative Sample)',
  heading: 'Doctoral Supervision & Research Mentorship',
  philosophy:
    'Supervision is structured as an apprenticeship in independent scientific judgment—guiding scholars from foundational literature synthesis and experimental design through rigorous data verification and peer-reviewed dissemination.',
  image: {
    src: '/src/assets/images/gallery_workshop_mentors_1796317401097.jpg',
    alt: 'Faculty mentor discussing spectroscopy data with graduate researchers in a laboratory',
    caption: 'Fig. 04 — Collaborative doctoral bench review and spectroscopy interpretation.',
  },
  pillars: [
    {
      id: 'phd-supervision',
      title: 'Ph.D. Research Supervision',
      description:
        'Bi-weekly thesis milestones, hypothesis refinement, and constructive manuscript review tailored to each scholar’s investigative trajectory.',
    },
    {
      id: 'pg-mentorship',
      title: 'Postgraduate Mentorship',
      description:
        'Structured M.Tech dissertation guidance connecting classroom thermodynamics and chemistry with live laboratory characterization.',
    },
    {
      id: 'methodology',
      title: 'Research Methodology Guidance',
      description:
        'Training in statistical experimental design, error propagation, spectroscopy calibration, and transparent archival of raw laboratory datasets.',
    },
    {
      id: 'interdisciplinary',
      title: 'Interdisciplinary Collaboration',
      description:
        'Encouraging doctoral researchers to co-investigate problems alongside chemical engineers, environmental scientists, and computational modelers.',
    },
    {
      id: 'development',
      title: 'Student Research Development',
      description:
        'Preparation for international conference presentations, technical writing clinics, and ethical scholarly leadership beyond graduation.',
    },
  ] as MentorshipPillar[],
};
