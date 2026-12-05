import type { Publication, PublicationCategory } from '../data/publications';

export type PublicationSortOrder = 'newest' | 'oldest';

export interface PublicationFilterOptions {
  searchQuery: string;
  category: 'All' | PublicationCategory;
  year: 'All' | number;
  sortOrder: PublicationSortOrder;
}

export function getPublicationCategories(items: Publication[]): Array<'All' | PublicationCategory> {
  const unique = Array.from(new Set(items.map((item) => item.category)));
  return ['All', ...unique];
}

export function getPublicationYears(items: Publication[]): Array<'All' | number> {
  const unique = Array.from(new Set(items.map((item) => item.year))).sort((a, b) => b - a);
  return ['All', ...unique];
}

export function filterAndSortPublications(
  items: Publication[],
  options: PublicationFilterOptions
): Publication[] {
  const normalizedQuery = options.searchQuery.trim().toLowerCase();

  const filtered = items.filter((item) => {
    const matchesCategory = options.category === 'All' || item.category === options.category;
    const matchesYear = options.year === 'All' || item.year === options.year;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.authors.toLowerCase().includes(normalizedQuery) ||
      item.venue.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesYear && matchesQuery;
  });

  return [...filtered].sort((a, b) => {
    if (options.sortOrder === 'newest') {
      if (b.year !== a.year) return b.year - a.year;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
    if (a.year !== b.year) return a.year - b.year;
    return (a.featured ? 1 : 0) - (b.featured ? 1 : 0);
  });
}

export function paginatePublications(
  items: Publication[],
  visibleCount: number
): {
  visibleItems: Publication[];
  hasMore: boolean;
  remainingCount: number;
} {
  const safeCount = Math.max(0, visibleCount);
  const visibleItems = items.slice(0, safeCount);
  const remainingCount = Math.max(0, items.length - visibleItems.length);
  return {
    visibleItems,
    hasMore: remainingCount > 0,
    remainingCount,
  };
}
