# Dr. Arjun Mehta — Academic Portfolio Master Template
## Complete Website Structure & Design Guide

This comprehensive technical and architectural documentation outlines the design system, structural layout, component architecture, data schema, and deployment specifications for the Academic Portfolio Master Template.

---

## 1. Architectural Overview & Tech Stack

- **Framework**: React 19 (Functional components, custom hooks, concurrent rendering).
- **Build Tool**: Vite 8 with Tailwind CSS v4 (`@import "tailwindcss";`).
- **Language**: TypeScript (strict mode, zero implicit `any`).
- **Persistence & State**: Client-side reactive state with localized validation and zero-dependency PDF generation.
- **Testing**: Node.js built-in test runner (`node:test` and `node:assert/strict` via `npx --yes tsx --test`).
- **Browser Automation & Verification**: Verified via headless Chromium (`playwright-cli`) across desktop (1440x900) and mobile (390x844) viewports.

---

## 2. Design System & Edition Palettes

The master template employs an editorial Swiss-academic typography and high-contrast color system with four swappable edition palettes managed via CSS custom properties (`:root[data-theme="..."]`):

### A. Default Palette: Prussian Blueprint & Terracotta (`prussian`)
- **Background Paper (`--bg-paper`)**: `#F4F4F0` (Limestone)
- **Background Tint (`--bg-tint`)**: `#E7E7E0`
- **Card Background (`--bg-card`)**: `#FFFFFF`
- **Exhibition Room Dark (`--bg-exhibition`)**: `#121E31`
- **Exhibition Card Dark (`--bg-exhibition-card`)**: `#1A2B45`
- **Footer Background (`--bg-footer`)**: `#1B365D`
- **Brand Primary (`--brand-primary`)**: `#1B365D` (Prussian Ink)
- **Accent (`--accent`)**: `#B85332` (Terracotta)
- **Primary Ink (`--ink-primary`)**: `#1E242B`
- **Secondary Ink (`--ink-secondary`)**: `#5E6773`

### B. Alternative Palettes (`THEME_OPTIONS` in `src/data/themes.ts`)
1. **Oxford Archival & Oxblood (`oxford`)**: Alabaster (`#F6F2EA`), Oxblood (`#5C1F27`), Antique Brass (`#B08D57`).
2. **Warm Ivory & Forest Green (`ivory`)**: Warm Ivory (`#F7F5F0`), Forest Green (`#263F35`), Champagne Gold (`#B69A65`).
3. **Bone Paper, Obsidian & Copper (`obsidian`)**: Bone Paper (`#F8F7F4`), Obsidian (`#121619`), Copper (`#C2885C`).

### Typography Hierarchy
- **Serif Headings**: `Playfair Display`, Georgia, serif (`h1`, `h2`, `h3`, `h4`, pull quotes, citations, and journal titles).
- **Sans-Serif Body & UI**: `Inter`, -apple-system, sans-serif (metadata, nav items, descriptions, and ledgers).
- **Tabular Numbers**: `.tabular-nums` applied to years, citation counts, metric counters, and reference codes for precise vertical alignment.

---

## 3. Section-by-Section Website Structure

The single-page portfolio is organized into an editorial "Monograph Index" with sticky navigation (`Navbar.tsx`) and 11 distinct structural blocks:

### 00 · Profile Cover (`Hero.tsx` & `AcademicHighlights.tsx`)
- **Top Masthead Rule**: Monograph volume label (`Vol. XXII · Faculty Monograph & Research Directorate`) and demo badge.
- **Hero Spread**: Dr. Arjun Mehta profile title, designation, departmental affiliation, university, location, and Executive Abstract.
- **Action Buttons**: "Explore Research Exhibition" jump link, "Download CV" (triggers PDF generator download), and "Print Dossier" (`window.print()`).
- **Plate 01 Portrait**: Right-side faculty portrait in university research library with vertical academic spine label and parallax elevation.
- **Key Metrics Bar**: Animated metric counters (`MetricCounter`) for Years of Experience (`22+`), Research Publications (`85+`), Books/Chapters (`12+`), and Ph.D. Scholars Guided (`18+`).

### 01 · Biography & Philosophy (`About.tsx`)
- **Section Header (`SectionHeader.tsx`)**: Index `01`, eyebrow `Academic Biography & Philosophy`, title `Scholarship, Pedagogy & Institutional Stewardship`.
- **Laboratory Figure**: Fig. 02 microscopy inspection image with resilient fallback handling.
- **Editorial Pull Quote**: Framed quotation highlighting molecular precision and environmental stewardship.
- **Core Areas of Expertise**: 6 numbered professional focus tags (Advanced Functional Materials, Sustainable Polymer Chemistry, Nanocomposite Interface Engineering, Microstructural Characterization, Applied Industrial Catalysis, Doctoral Research Governance).
- **Pedagogical Pillars**: 5 structured cards covering Professional Biography, Academic Philosophy, Teaching Approach, Research Methodology, and Institutional Contribution.

### 02 · Academic Journey (`AcademicJourney.tsx`)
- **Education Timeline**: Chronological vertical rail (`TimelineRailDraw`) detailing Ph.D. (2008), M.Tech (2003), and B.Tech (2001) degrees with institution, location, and thesis focus summaries.
- **Professional Experience Timeline**: Faculty progression from Senior Research Associate (2008–2011) to Professor and Research Director (2012–Present) with bulleted institutional milestones.

### 03 · Governance & Service (`Leadership.tsx`)
- **Symposium Keynote Spread**: Fig. 03 keynote address image.
- **Ruled Swiss Governance Ledger**: Accordion and expandable rows detailing 6 administrative roles (Research Director, Departmental Academic Coordinator, Research Committee Member, Conference Organizing Committee, Academic Mentorship, Interdisciplinary Collaboration) complete with impact metrics.

### 04 · Grants, Patents & Courses (`GrantsAndTeaching.tsx`)
- **Aria-Enabled Tablist**: Accessible WAI-ARIA tab navigation supporting `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard controls to switch between **Grants & Patents** and **Courses Taught**.
- **Funded Grants & Patents Ledger**: Reference code (e.g. `GR-2024`, `PT-2025`), kind (`Sponsored Grant`, `Patent Filing`), title, sponsoring agency, role, period, status, summary, and key outcome deliverable.
- **Courses Taught Ledger**: Course code (e.g. `MS-704`), level (`Ph.D. Seminar`, `M.Tech Core`, `B.Tech Elective`), title, term, credits, syllabus synopsis, and learning outcome.

### 05 · Exhibition: Research (`Research.tsx`)
- **Core Research Interest Areas (01–05)**: Advanced Materials, Nanotechnology, Sustainable Chemistry, Materials Characterization, and Applied Research & Innovation.
- **Featured Research Program**: Flagship investigation on sustainable nanocomposite aerogels with Fig. 05 specimen plate image, research objective, and methodology.
- **Diagnostic Diagram Plates**:
  - *Plate II*: XRD & FTIR Diagnostic Profile SVG schematic with 2θ diffraction range.
  - *Plate III*: Hydrophobic Surface Interface droplet contact angle ($\theta > 118^\circ$) SVG schematic.

### 06 · Publications (`Publications.tsx`)
- **Featured Publication Callout**: Prominent top card for the latest 2026 graphene oxide–chitosan monograph.
- **Search & Filter Control Bar**:
  - Real-time instant search input (matching title, author, or venue).
  - Year filter dropdown (`All` or descending years).
  - Sort order selector (`Newest First` / `Oldest First`).
  - Category pill buttons (`All`, `Nanomaterials`, `Sustainable Chemistry`, `Materials Characterization`, `Functional Coatings`, `Applied Composites`).
  - Clear Filters button and matching items counter.
- **Interactive Citation Drawer (`CitationDrawer`)**: One-click citation export supporting **APA 7th** and **BibTeX** formats, clipboard writing with fallback support, visual copy success/error feedback, and timer cleanups.
- **Pagination**: "Load More Publications" button for incremental batch loading.

### 07 · Ph.D. Mentorship & Supervision (`PhDGuidance.tsx`)
- **Supervision Statistics**: Animated stat counter (`18+` Ph.D. Scholars Guided).
- **Mentorship Philosophy**: Apprenticeship framework from literature synthesis to peer-reviewed dissemination.
- **Supervision Pillars**: 5 numbered cards detailing bi-weekly milestones, M.Tech dissertation guidance, and methodology training.
- **Prospective Ph.D. Scholars Guide**: 3 distinct research tracks (Bio-Templated Porous Adsorbents, Fluorine-Free Protective Coatings, Spectroscopic Aging & Interface Diagnostics) with "Draft Doctoral Inquiry" action buttons that prefill the Contact form subject and scroll smoothly into view.

### 08 · Recognition & Honors (`Achievements.tsx`)
- **Ruled Swiss Honors Ledger**: Institutional distinctions (2016–2025) including Research Research Distinction, Academic Leadership, Applied Innovation, Mentorship & Teaching, and Scholarly Paper awards with expandable citation notes.

### 09 · Exhibition: Plates (`Gallery.tsx`)
- **Category Filter Pills**: All, Laboratory & Seminars, Conferences & Lectures, Workshops & Mentorship, Awards & Institutional.
- **Archival Grid (Plates 01–06)**: High-resolution visual cards with hero span on Plate 01, hover zoom, and expand triggers.
- **Accessible Lightbox Modal (`role="dialog"`)**:
  - Full-screen backdrop blur.
  - Body scroll lock (`overflow: hidden`) while open.
  - Keyboard navigation (`Escape` to close, `ArrowLeft` / `ArrowRight` to cycle plates).
  - Tab focus trap keeping keyboard focus inside the active modal.
  - Previous and Next buttons with disabled states for single-item views.

### 10 · Correspondence & Contact (`Contact.tsx`)
- **Institutional Coordinates**: Office room suite, official email, office hours, and sample academic registry links (ORCID, Scholar, Faculty Directory).
- **Demonstration Inquiry Form**:
  - Client-side input validation for Full Name, Email format, Subject, and Message length.
  - Anti-spam honeypot field and submission dwell-time check.
  - Success banner ("Demonstration Inquiry Validated") and error feedback.
- **Prefilled Subject Support**: Receives drafted Ph.D. track subjects from the Mentorship section.

### Footer (`Footer.tsx`)
- **Institutional Summary**: Full academic identity, department, and university location.
- **Monograph Index Links**: Direct jump links (00–10) with tabular numbers and accent highlights.
- **Mandatory Attribution**: `"Designed by Incubation Centre"` linking to `https://dypcoeiincubationcentre.com/index.html`.

---

## 4. Centralized Data Architecture (`src/data/`)

To customize this template for a new academic client, edit only the centralized files in `src/data/`:
1. `src/data/profile.ts`: Personal details, biography, portrait metadata, core expertise, and CV metadata.
2. `src/data/journey.ts`: `educationHistory` and `experienceHistory`.
3. `src/data/leadership.ts`: `leadershipData` and `phdGuidanceData`.
4. `src/data/research.ts`: `researchAreas` and `researchProjects`.
5. `src/data/publications.ts`: `publicationsData` array.
6. `src/data/achievements.ts`: `achievementsData` array.
7. `src/data/gallery.ts`: `galleryCategories` and `galleryItems`.
8. `src/data/grantsAndTeaching.ts`: `sponsoredGrantsData`, `coursesTaughtData`, and `prospectiveScholarsData`.
9. `src/data/themes.ts`: Edition palettes and demo role presets.

---

## 5. Build, Test & Deployment Guide

### Local Development
```bash
# Install dependencies
npm install

# Start local dev server (port 3000)
npm run dev
```

### Verification & Testing
```bash
# Run fast-feedback unit tests (Node.js built-in test runner via tsx)
npx --yes tsx --test src/utils/*.test.ts

# Type-check code
npm run lint

# Production build
npm run build
```

### Static Deployment (Vercel / Netlify / GitHub Pages)
The `npm run build` command outputs a pure static single-page application into `dist/`, fully compatible with any static hosting provider. (Ensure `package.json` specifies `esbuild: "^0.28.0"` or higher to align with Vite 8 peer optional requirements during Vercel builds).
