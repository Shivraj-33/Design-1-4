/**
 * CENTRALIZED ACADEMIC ACTIVITIES & GALLERY DATA
 * Covers laboratory, conference, seminar, workshop, lecture, award ceremony,
 * institutional activity, and student mentorship themes using generated imagery.
 */

export type GalleryCategory =
  | 'All'
  | 'Laboratory & Seminars'
  | 'Conferences & Lectures'
  | 'Workshops & Mentorship'
  | 'Awards & Institutional';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  activityType: string;
  dateLabel: string;
  location: string;
  src: string;
  alt: string;
  caption: string;
  featuredSpan?: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Laboratory & Seminars',
  'Conferences & Lectures',
  'Workshops & Mentorship',
  'Awards & Institutional',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Keynote Address at the International Symposium on Functional Materials',
    category: 'Conferences & Lectures',
    activityType: 'International Academic Conference · Guest Lecture',
    dateLabel: 'November 2025 (Sample)',
    location: 'Main Auditorium, Meridian Campus',
    src: '/src/assets/images/gallery_conference_stage_1796317400419.jpg',
    alt: 'Keynote speaker delivering a presentation on functional materials in a walnut-paneled auditorium',
    caption:
      'Plenary guest lecture examining sustainable polymer architectures and cross-institutional research benchmarks.',
    featuredSpan: true,
  },
  {
    id: 'gal-02',
    title: 'Microstructural Diagnostics & Optical Characterization Laboratory',
    category: 'Laboratory & Seminars',
    activityType: 'Research Laboratory',
    dateLabel: 'October 2025 (Sample)',
    location: 'Materials Characterization Core Lab',
    src: '/src/assets/images/about_materials_lab_1796317399446.jpg',
    alt: 'Senior researcher inspecting crystalline specimens through an optical microscope in a sunlit laboratory',
    caption:
      'Routine optical microscopy and grain boundary evaluation supporting graduate materials characterization studies.',
  },
  {
    id: 'gal-03',
    title: 'Doctoral Bench Mentorship & Spectroscopy Workshop',
    category: 'Workshops & Mentorship',
    activityType: 'Research Workshop · Student Mentorship',
    dateLabel: 'August 2025 (Sample)',
    location: 'Chemical Synthesis & Spectroscopy Wing',
    src: '/src/assets/images/gallery_workshop_mentors_1796317401097.jpg',
    alt: 'Faculty mentor guiding doctoral scholars around spectroscopy equipment and laboratory glassware',
    caption:
      'Hands-on departmental research workshop guiding doctoral fellows through FTIR spectral interpretation.',
  },
  {
    id: 'gal-04',
    title: 'Technical Seminar on Eco-Friendly Nanocomposite Specimens',
    category: 'Laboratory & Seminars',
    activityType: 'Technical Seminar',
    dateLabel: 'May 2025 (Sample)',
    location: 'Nanomaterials Demonstration Bench',
    src: '/src/assets/images/research_nanocomposite_1796317400324.jpg',
    alt: 'Layered nanocomposite wafers and translucent polymer films on a matte dark laboratory bench',
    caption:
      'Sample specimen showcase prepared for an inter-departmental technical seminar on biodegradable nanocomposite films.',
  },
  {
    id: 'gal-05',
    title: 'Annual Convocation & Academic Research Recognition Ceremony',
    category: 'Awards & Institutional',
    activityType: 'Academic Award Ceremony · Institutional Activities',
    dateLabel: 'February 2025 (Sample)',
    location: 'Institute Convocation Courtyard',
    src: '/src/assets/images/gallery_award_campus_1796317401364.jpg',
    alt: 'Academic convocation ceremony in a sandstone campus courtyard framed by green trees',
    caption:
      'Annual institutional convocation honoring graduating doctoral scholars and departmental research awards.',
  },
  {
    id: 'gal-06',
    title: 'Faculty Research Monograph Archive & Editorial Review',
    category: 'Awards & Institutional',
    activityType: 'Institutional Activities · Guest Lecture Prep',
    dateLabel: 'January 2025 (Sample)',
    location: 'Central Institute Reference Library',
    src: '/src/assets/images/hero_professor_portrait_1796317397554.jpg',
    alt: 'Professor reviewing an academic monograph beside sunlit wooden bookshelves in the research library',
    caption:
      'Curating archival departmental monographs and preparing invited lecture notes in the institute reference library.',
  },
];
