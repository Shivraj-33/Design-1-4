/**
 * CENTRALIZED ACHIEVEMENTS & RECOGNITION DATA
 * Strictly fictional illustrative honors and awarding institutions.
 */

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  institution: string;
  category: string;
  description: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: 'ach-01',
    year: '2025',
    title: 'Excellence in Academic Research Award',
    institution: 'Meridian Council for Scientific Advancement (Fictional)',
    category: 'Research Distinction',
    description:
      'Illustrative institutional recognition for sustained scholarly contributions to sustainable nanocomposite synthesis and characterization methodologies.',
  },
  {
    id: 'ach-02',
    year: '2023',
    title: 'Outstanding Research Leadership Recognition',
    institution: 'Western Consortium of Engineering Faculties (Fictional)',
    category: 'Academic Leadership',
    description:
      'Fictional citation honoring the establishment of shared analytical instrumentation laboratories and cross-departmental doctoral research clusters.',
  },
  {
    id: 'ach-03',
    year: '2021',
    title: 'Innovation in Materials Science Award',
    institution: 'Society for Green Materials & Process Design (Fictional)',
    category: 'Applied Innovation',
    description:
      'Sample recognition for advancing solvent-minimized functional coating formulations suitable for environmentally responsible industrial adoption.',
  },
  {
    id: 'ach-04',
    year: '2019',
    title: 'Distinguished Academic Mentorship Recognition',
    institution: 'Meridian Institute of Science and Technology (Fictional)',
    category: 'Mentorship & Teaching',
    description:
      'Illustrative faculty honor reflecting excellence in doctoral thesis guidance, graduate seminar pedagogy, and student research development.',
  },
  {
    id: 'ach-05',
    year: '2016',
    title: 'Best Research Contribution Award',
    institution: 'Annual Symposium on Functional Interfaces (Fictional)',
    category: 'Scholarly Paper',
    description:
      'Sample conference distinction for exemplary experimental rigor in multi-scale microstructural diagnostics of hybrid polymer networks.',
  },
];
