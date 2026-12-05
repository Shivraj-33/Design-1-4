/**
 * CENTRALIZED THEME & DEMO ROLE PRESET CONFIGURATION
 * Supports real-time palette previews and role focus presets for Incubation Centre demos.
 */

export type PortfolioThemeId = 'oxford' | 'ivory' | 'prussian' | 'obsidian';

export const DEFAULT_THEME_ID: PortfolioThemeId = 'prussian';

export interface ThemeOption {
  id: PortfolioThemeId;
  name: string;
  shortLabel: string;
  subtitle: string;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'oxford',
    name: 'Oxford Archival & Oxblood',
    shortLabel: 'Oxblood',
    subtitle: 'Alabaster · Oxblood · Antique Brass',
    swatches: ['#F6F2EA', '#5C1F27', '#B08D57'],
  },
  {
    id: 'ivory',
    name: 'Warm Ivory & Forest Green',
    shortLabel: 'Ivory',
    subtitle: 'Warm Ivory · Forest · Champagne Gold',
    swatches: ['#F7F5F0', '#263F35', '#B69A65'],
  },
  {
    id: 'prussian',
    name: 'Prussian Blueprint & Terracotta',
    shortLabel: 'Prussian',
    subtitle: 'Limestone · Prussian Ink · Terracotta',
    swatches: ['#F4F4F0', '#1B365D', '#B85332'],
  },
  {
    id: 'obsidian',
    name: 'Bone Paper, Obsidian & Copper',
    shortLabel: 'Obsidian',
    subtitle: 'Bone Paper · Mineral Sage · Copper',
    swatches: ['#F8F7F4', '#121619', '#C2885C'],
  },
];

export type RolePresetId = 'director' | 'investigator';

export interface RolePresetConfig {
  id: RolePresetId;
  label: string;
  shortLabel: string;
  issueTag: string;
  designation: string;
  heroIntroduction: string;
  focusSummary: string;
  highlightOverrides: {
    expValue: string;
    expLabel: string;
    expContext: string;
  };
}

export const ROLE_PRESETS: Record<RolePresetId, RolePresetConfig> = {
  director: {
    id: 'director',
    label: 'Senior Research Director',
    shortLabel: 'Director',
    issueTag: 'Vol. XXII · Faculty Monograph & Research Directorate',
    designation: 'Professor and Research Director',
    heroIntroduction:
      'Advancing scientific discovery through innovative materials research, academic leadership, and interdisciplinary collaboration.',
    focusSummary: 'Institutional strategy, central core laboratories & doctoral governance',
    highlightOverrides: {
      expValue: '22+',
      expLabel: 'Years of Academic Experience',
      expContext: 'Teaching, laboratory direction, and curriculum architecture',
    },
  },
  investigator: {
    id: 'investigator',
    label: 'Principal Investigator',
    shortLabel: 'Lab PI',
    issueTag: 'Monograph Series · Functional Materials Laboratory PI',
    designation: 'Associate Professor & Principal Investigator',
    heroIntroduction:
      'Designing solvent-minimized nanomaterials, high-precision characterization protocols, and hands-on mentorship for emerging research fellows.',
    focusSummary: 'Sponsored bench science, patent translation & graduate thesis mentoring',
    highlightOverrides: {
      expValue: '14+',
      expLabel: 'Active Lab & Grant Years',
      expContext: 'Principal investigator led research programs and lab launches',
    },
  },
};
