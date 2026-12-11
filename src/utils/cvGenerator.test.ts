import test from 'node:test';
import assert from 'node:assert/strict';
import { profileData } from '../data/profile';
import { educationHistory, experienceHistory } from '../data/journey';
import { sponsoredGrantsData } from '../data/grantsAndTeaching';
import { publicationsData } from '../data/publications';
import { achievementsData } from '../data/achievements';
import { buildSampleCvPdfBytes } from './cvGenerator';

test('generates a structurally valid multi-page PDF-1.4 document matching CV preview sections', () => {
  const bytes = buildSampleCvPdfBytes({
    profile: profileData,
    education: educationHistory,
    experience: experienceHistory,
    grants: sponsoredGrantsData,
    publications: publicationsData,
    achievements: achievementsData,
  });

  const decoded = new TextDecoder().decode(bytes);
  assert.ok(decoded.startsWith('%PDF-1.4\n'));
  assert.match(decoded, /xref\n0 \d+\n/);
  assert.ok(decoded.trimEnd().endsWith('%%EOF'));
  assert.ok(decoded.includes('Dr. Arjun Mehta'));
  assert.ok(decoded.includes('Meridian Institute of Science and Technology'));
  assert.ok(decoded.includes('ACADEMIC PROFILE & CORE EXPERTISE'));
  assert.ok(decoded.includes('SPONSORED GRANTS & INTELLECTUAL PROPERTY'));
  assert.ok(decoded.includes('GR-2024'));
});

test('wraps long qualification, appointment, and award lines within safe PDF page width', () => {
  const bytes = buildSampleCvPdfBytes({
    profile: profileData,
    education: educationHistory,
    experience: experienceHistory,
    grants: sponsoredGrantsData,
    publications: publicationsData,
    achievements: achievementsData,
  });

  const decoded = new TextDecoder().decode(bytes);
  const tjMatches = Array.from(decoded.matchAll(/Tm \(([^)]*(?:\\.[^)]*)*)\) Tj/g));
  assert.ok(tjMatches.length > 35);
  for (const match of tjMatches) {
    assert.ok(
      match[1].length <= 96,
      `Expected wrapped PDF text line <= 96 chars, got ${match[1].length}: ${match[1]}`
    );
  }
});
