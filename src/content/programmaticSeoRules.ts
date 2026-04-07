export const PROGRAMMATIC_SEO_IMPLEMENTATION_NOTES = [
  'Source of truth for articles: src/content/blogPosts.ts.',
  'Landing page blog section only shows featured articles.',
  'The /blog page expands a full article inline when the slug in the URL hash matches an article.',
  'Frontend copy must read like genuine editorial content and must not mention SEO tactics explicitly.',
  'Publishing cadence is currently a manual editorial rule, not an automated scheduler.',
] as const;

export const PROGRAMMATIC_SEO_RULES = {
  publicationsPerDay: 2,
  publicationsPerWeek: 8,
  featuredArticlesOnHomepage: 3,
  maxArticlesPerTopicPerDay: 1,
  minReadTimeMinutes: 4,
  maxReadTimeMinutes: 7,
  explicitSeoLanguageInUi: false,
  expandFullArticleOnOpen: true,
} as const;

export const PROGRAMMATIC_SEO_CHANGE_INSTRUCTIONS = [
  'Edit the values in PROGRAMMATIC_SEO_RULES to change editorial limits such as publicationsPerDay.',
  'If you change featuredArticlesOnHomepage, the landing page selection updates automatically because blogPosts.ts uses this value.',
  'If you want publishing cadence to be enforced automatically in the future, add a scheduler or CMS workflow that reads this file.',
] as const;
