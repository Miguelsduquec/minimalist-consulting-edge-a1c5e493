export const PROGRAMMATIC_SEO_IMPLEMENTATION_NOTES = [
  'Source of truth for articles: src/blog/data/articles/*.ts.',
  'The /blog page is the editorial index with search, filters, featured content and latest articles.',
  'Canonical article routes live at /blog/:category/:slug and slug-only routes redirect to the canonical URL.',
  'Upcoming scheduled articles can be reviewed at /editorial-calendar.',
  'Frontend copy must read like genuine editorial content and must not mention SEO tactics explicitly.',
  'Programmatic article generation now covers the archive from 2026-01-01 and the forward schedule until 2028-12-31, with alternating pt-PT and English publication slots.',
  'Technical articles must always be authored in English and are validated as part of the editorial queue rules.',
  'Article covers use a lighter editorial style without embedded titles so the image supports the content instead of competing with the page text.',
  'Validation helpers check metadata quality, minimum content depth and required internal linking elements.',
  'Scheduled articles publish automatically on their scheduled date because the frontend only exposes content whose visibility date is due.',
] as const;

export const PROGRAMMATIC_SEO_RULES = {
  publicationsPerDay: 1,
  publicationsPerWeek: 7,
  targetPublicationsPerDay: 1,
  minimumPublicationGapDays: 2,
  scheduledCoverageDays: 7,
  scheduleStartDate: '2026-01-01',
  scheduledEndDate: '2028-12-31',
  featuredArticlesOnHomepage: 3,
  maxArticlesPerTopicPerDay: 1,
  minWordCountTarget: 900,
  minReadTimeMinutes: 4,
  maxReadTimeMinutes: 7,
  defaultArticleLanguage: 'pt-PT',
  secondaryLanguageEnabled: true,
  alternateLanguages: true,
  technicalArticlesLanguage: 'en',
  coverImageStyle: 'light-editorial',
  explicitSeoLanguageInUi: false,
  expandFullArticleOnOpen: false,
} as const;

export const PROGRAMMATIC_SEO_CHANGE_INSTRUCTIONS = [
  'Edit the values in PROGRAMMATIC_SEO_RULES to change editorial limits such as publicationsPerDay.',
  'If you change featuredArticlesOnHomepage, the landing page selection updates automatically because src/blog/data/index.ts uses this value.',
  'To add or update articles, edit the structured objects inside src/blog/data/articles and keep canonical URLs aligned with category + slug.',
  'To schedule an article for automatic publication, add it as a full article object with status "scheduled" and a scheduledFor date in src/blog/data/articles.',
  'Keep the scheduled queue aligned with the active language policy: alternate pt-PT and English, while technical articles stay in English.',
  'When adjusting cover images, preserve the lighter editorial treatment and avoid placing article titles inside the image itself.',
  'Use /editorial-calendar to review upcoming articles, their language and cadence health before publishing changes.',
] as const;
