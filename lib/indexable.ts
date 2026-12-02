// Indexing policy (from Dec 2, 2026). AdSense judged the site as "Low value content" because most pages
// were news write-ups of stories other outlets published first. Only original PolicyRix analysis
// (our own calculations, comparisons and stated limits) is offered to search engines now. Older news
// write-ups stay readable for visitors, but are noindexed and left out of the sitemap, so Google
// judges the site on the guides, tools and analysis that are genuinely ours.
const EXTRA_INDEXABLE = new Set<string>([]);

export function isIndexable(a: { id: string; date?: string; source_name?: string }): boolean {
  if (EXTRA_INDEXABLE.has(a.id)) return true;
  const s = (a.source_name ?? '').toLowerCase();
  return s.startsWith('policyrix team analysis') || s.includes('calculated by policyrix team');
}
