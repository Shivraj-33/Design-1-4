import test from 'node:test';
import assert from 'node:assert/strict';
import { publicationsData } from '../data/publications';
import {
  filterAndSortPublications,
  getPublicationCategories,
  getPublicationYears,
  paginatePublications,
} from './publications';

test('extracts distinct categories and descending years', () => {
  const categories = getPublicationCategories(publicationsData);
  const years = getPublicationYears(publicationsData);

  assert.equal(categories[0], 'All');
  assert.ok(categories.includes('Nanomaterials'));
  assert.equal(years[0], 'All');
  assert.equal(years[1], 2026);
  assert.ok(Number(years[1]) > Number(years[years.length - 1]));
});

test('filters by case-insensitive search query on title', () => {
  const result = filterAndSortPublications(publicationsData, {
    searchQuery: 'graphene',
    category: 'All',
    year: 'All',
    sortOrder: 'newest',
  });

  assert.equal(result.length, 1);
  assert.match(result[0].title, /Graphene Oxide/i);
});

test('filters by category and year simultaneously and sorts oldest-first', () => {
  const result = filterAndSortPublications(publicationsData, {
    searchQuery: '',
    category: 'Functional Coatings',
    year: 'All',
    sortOrder: 'oldest',
  });

  assert.equal(result.length, 2);
  assert.equal(result[0].year, 2020);
  assert.equal(result[1].year, 2025);

  const singleYear = filterAndSortPublications(publicationsData, {
    searchQuery: '',
    category: 'Functional Coatings',
    year: 2025,
    sortOrder: 'newest',
  });
  assert.equal(singleYear.length, 1);
  assert.equal(singleYear[0].year, 2025);
});

test('paginates publication items cleanly', () => {
  const firstPage = paginatePublications(publicationsData, 5);
  assert.equal(firstPage.visibleItems.length, 5);
  assert.equal(firstPage.hasMore, true);
  assert.equal(firstPage.remainingCount, publicationsData.length - 5);

  const allLoaded = paginatePublications(publicationsData, publicationsData.length + 5);
  assert.equal(allLoaded.visibleItems.length, publicationsData.length);
  assert.equal(allLoaded.hasMore, false);
  assert.equal(allLoaded.remainingCount, 0);
});
