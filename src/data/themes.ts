/**
 * CENTRALIZED THEME & DEMO ROLE PRESET CONFIGURATION
 * Living Laboratory Edition Palettes with Dark/Light modes.
 */

export type PortfolioThemeId = 'ember';
export type ColorMode = 'light';

export const DEFAULT_THEME_ID: PortfolioThemeId = 'ember';
export const DEFAULT_COLOR_MODE: ColorMode = 'light';

export interface ThemeOption {
  id: PortfolioThemeId;
  name: string;
  shortLabel: string;
  subtitle: string;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ember',
    name: 'Thermal Crucible',
    shortLabel: 'Ember',
    subtitle: 'Warm Alabaster · Burnished Amber · Copper Rose',
    swatches: ['#FBF7F3', '#B45309', '#BE123C'],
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
