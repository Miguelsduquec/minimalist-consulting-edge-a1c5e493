import type { ProgrammaticSeoPublicationBand } from '@/blog/types';

export const PROGRAMMATIC_SEO_PUBLICATION_BANDS: ProgrammaticSeoPublicationBand[] = [
  { start: '2026-05-14', end: '2026-09-30', postsPerDay: 5 },
  { start: '2026-10-01', end: '2026-12-31', postsPerDay: 10 },
  { start: '2027-01-01', end: '2027-03-31', postsPerDay: 15 },
  { start: '2027-04-01', end: '2027-06-30', postsPerDay: 20 },
  { start: '2027-07-01', end: '2027-09-30', postsPerDay: 25 },
  { start: '2027-10-01', end: '2027-12-31', postsPerDay: 30 },
] as const;

export const getTargetPublicationsPerDayForDate = (isoDate: string) =>
  PROGRAMMATIC_SEO_PUBLICATION_BANDS.find((band) => isoDate >= band.start && isoDate <= band.end)?.postsPerDay ?? 0;

export const PROGRAMMATIC_SEO_IMPLEMENTATION_NOTES = [
  'Source of truth for articles: src/blog/data/articles/*.ts.',
  'The /blog page is the editorial index with search, filters, featured content and latest articles.',
  'Canonical article routes live at /blog/:category/:slug for legacy content and /blog/:year/:month/:slug for scheduled SEO/GEO content.',
  'Upcoming scheduled articles can be reviewed at /editorial-calendar.',
  'Frontend copy must read like genuine editorial content and must not mention SEO tactics explicitly.',
  'Programmatic article generation now uses the updated SEO/GEO workbook, publishing 5 posts per day from 2026-05-14 to 2026-09-30, 10 per day from 2026-10-01 to 2026-12-31, then increasing by 5 posts every quarter through 2027-12-31.',
  'Manual editorial packs can be scheduled as same-day overlays when they are curated separately from the daily generated queue.',
  'Technical articles must always be authored in English and are validated as part of the editorial queue rules.',
  'Article covers use a lighter editorial style without embedded titles so the image supports the content instead of competing with the page text.',
  'Validation helpers check metadata quality, minimum content depth and required internal linking elements.',
  'Scheduled articles publish automatically on their scheduled date because the frontend only exposes content whose visibility date is due.',
] as const;

export const PROGRAMMATIC_SEO_RULES = {
  publicationsPerDay: 5,
  publicationsPerWeek: 35,
  targetPublicationsPerDay: 5,
  minimumPublicationGapDays: 1,
  scheduledCoverageDays: 7,
  scheduleStartDate: '2026-01-01',
  scheduledEndDate: '2027-12-31',
  featuredArticlesOnHomepage: 3,
  maxArticlesPerTopicPerDay: 30,
  minWordCountTarget: 900,
  minReadTimeMinutes: 4,
  maxReadTimeMinutes: 8,
  defaultArticleLanguage: 'en',
  secondaryLanguageEnabled: true,
  alternateLanguages: false,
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
  'The Excel-driven SEO/GEO calendar currently runs in English, publishes everything for the day at 08:00, and ramps by +5 posts every quarter until 2027-12-31.',
  'When adjusting cover images, preserve the lighter editorial treatment and avoid placing article titles inside the image itself.',
  'Use /editorial-calendar to review upcoming articles, their language and cadence health before publishing changes.',
] as const;
