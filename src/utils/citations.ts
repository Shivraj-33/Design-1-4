import type { Publication } from '../data/publications';

function buildBibtexKey(pub: Publication): string {
  const slug = pub.title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('_');

  return `mehta${pub.year}_${slug || pub.id.replace(/[^a-z0-9]/gi, '_')}`;
}

function cleanAuthorLine(authors: string): string {
  return authors.replace(/\s*\(Fictional Authors\)/i, '').trim();
}

function cleanVenue(venue: string): string {
  return venue.replace(/\s*\(Sample[^)]*\)/i, '').trim();
}

export function formatApaCitation(pub: Publication): string {
  const authors = cleanAuthorLine(pub.authors);
  const venue = cleanVenue(pub.venue);
  return `${authors} (${pub.year}). ${pub.title}. ${venue}. [${pub.sampleRef}]`;
}

export function formatBibtexCitation(pub: Publication): string {
  const key = buildBibtexKey(pub);
  const authors = cleanAuthorLine(pub.authors);
  const venue = cleanVenue(pub.venue);

  const entryType =
    pub.type === 'Conference Proceedings'
      ? 'inproceedings'
      : pub.type === 'Book Chapter'
        ? 'incollection'
        : 'article';

  const venueField = pub.type === 'Journal Article' ? 'journal' : 'booktitle';

  return [
    `@${entryType}{${key},`,
    `  author = {${authors}},`,
    `  title = {${pub.title}},`,
    `  ${venueField} = {${venue}},`,
    `  year = {${pub.year}},`,
    `  note = {${pub.sampleRef}}`,
    `}`,
  ].join('\n');
}
