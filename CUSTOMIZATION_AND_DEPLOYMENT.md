# Academic Portfolio Master Template — Customization & Deployment Guide

## 1. Centralized Client Customization
All client-specific content is isolated inside `src/data/` so visual layouts never need to be rewritten for new academic clients:

- `src/data/profile.ts`: Name, designation, department, institution, location, email, biography, philosophy quote, expertise list, highlight metrics, and CV filename.
- `src/data/journey.ts`: Academic degrees (`educationHistory`) and professional appointments (`experienceHistory`).
- `src/data/leadership.ts`: Faculty governance roles (`leadershipData`) and doctoral mentorship pillars (`phdGuidanceData`).
- `src/data/research.ts`: Research interest areas (`researchAreas`) and funded/featured projects (`researchProjects`).
- `src/data/publications.ts`: Peer-reviewed articles, monographs, conference proceedings, and reference codes.
- `src/data/achievements.ts`: Institutional awards, honors, and citations.
- `src/data/gallery.ts`: Laboratory, conference, seminar, workshop, and ceremony photographs.

**Important:** Replace `DEMO PROFILE · SAMPLE CONTENT` and all fictional references before publishing a live client site. Retain the `Incubation Centre` footer credit (`https://dypcoeiincubationcentre.com/index.html`) per template requirements.

## 2. Local Development & Verification
- Install dependencies: `npm install`
- Start development server: `npm run dev` (runs on port `3000`)
- Type-check: `npm run lint`
- Unit tests: `npx --yes tsx --test src/utils/*.test.ts`
- Production build: `npm run build` (outputs static bundle to `dist/`)

## 3. Static Deployment
The compiled `dist/` directory is a pure static single-page bundle compatible with Vercel, Netlify, GitHub Pages, Cloudflare Pages, or institutional Apache/Nginx servers. Connect a custom form endpoint (or university mail handler) inside `src/components/Contact.tsx` when transitioning from demonstration mode to production.
