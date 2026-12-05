import assert from 'node:assert/strict';
import test from 'node:test';
import type { Publication } from '../data/publications';
import { formatApaCitation, formatBibtexCitation } from './citations';

const journalSample: Publication = {
  id: 'pub-test-1',
  title: 'Bio-Templated Graphene Oxide Aerogels',
  authors: 'A. Mehta, R. Kulkarni (Fictional Authors)',
  venue: 'Journal of Sustainable Materials (Sample Journal)',
  year: 2026,
  category: 'Nanomaterials',
  type: 'Journal Article',
  description: 'Sample description.',
  sampleRef: 'SAMPLE-REF: TEST-2026-01',
};

const conferenceSample: Publication = {
  id: 'pub-test-2',
  title: 'Interfacial Shear Strength of Bio-Epoxy Laminates',
  authors: 'M. Verma, A. Mehta (Fictional Authors)',
  venue: 'Symposium on Composite Mechanics (Sample Proceedings)',
  year: 2024,
  category: 'Applied Composites',
  type: 'Conference Proceedings',
  description: 'Sample description.',
  sampleRef: 'SAMPLE-REF: TEST-2024-02',
};

const chapterSample: Publication = {
  id: 'pub-test-3',
  title: 'Green Polymer Matrices in Industrial Engineering',
  authors: 'A. Mehta (Fictional Authors)',
  venue: 'Handbook of Functional Composites (Sample Volume)',
  year: 2022,
  category: 'Sustainable Chemistry',
  type: 'Book Chapter',
  description: 'Sample description.',
  sampleRef: 'SAMPLE-REF: TEST-2022-03',
};

test('formats clean APA citation stripping fictional-author helper labels', () => {
  const apa = formatApaCitation(journalSample);
  assert.ok(apa.startsWith('A. Mehta, R. Kulkarni (2026). Bio-Templated Graphene Oxide Aerogels.'));
  assert.ok(apa.includes('Journal of Sustainable Materials.'));
  assert.ok(apa.includes('SAMPLE-REF: TEST-2026-01'));
  assert.equal(apa.includes('(Fictional Authors)'), false);
});

test('formats BibTeX entry types accurately for journal, conference, and book chapters', () => {
  const journalBib = formatBibtexCitation(journalSample);
  assert.ok(journalBib.startsWith('@article{mehta2026_biotemplated_graphene,'));
  assert.ok(journalBib.includes('journal = {Journal of Sustainable Materials},'));

  const confBib = formatBibtexCitation(conferenceSample);
  assert.ok(confBib.startsWith('@inproceedings{mehta2024_'));
  assert.ok(confBib.includes('booktitle = {Symposium on Composite Mechanics},'));

  const chapBib = formatBibtexCitation(chapterSample);
  assert.ok(chapBib.startsWith('@incollection{mehta2022_'));
  assert.ok(chapBib.includes('booktitle = {Handbook of Functional Composites},'));
});
