import { PROGRAMMATIC_SEO_RULES } from '@/content/programmaticSeoRules';
import { blogCategories } from '@/blog/data/categories';
import {
  azureDynamicsIntegrationsArticle,
  fieldServiceMaintenanceArticle,
  invoiceApprovalsArticle,
  polpedSeoPackArticles,
  powerBiFinanceArticle,
  rpaBackofficeFinanceArticle,
  scheduledProgrammaticArticles,
  supportPowerPlatformArticle,
} from '@/blog/data/articles';
import type { BlogArticle, EditorialCalendarItem } from '@/blog/types';
import { computeRelatedArticles } from '@/blog/utils/related';
import {
  getArticleStatus,
  getArticleVisibilityDate,
  getTodayIsoDate,
  isArticleLive,
  sortArticlesByVisibilityDateDesc,
  validatePublishingCadence,
} from '@/blog/utils/publishing';
import { estimateReadingTime } from '@/blog/utils/readingTime';
import { normalizeSearchText } from '@/blog/utils/slug';
import { validateArticleCollection } from '@/blog/utils/validation';

const blogArticles: BlogArticle[] = [
  invoiceApprovalsArticle,
  fieldServiceMaintenanceArticle,
  supportPowerPlatformArticle,
  rpaBackofficeFinanceArticle,
  azureDynamicsIntegrationsArticle,
  powerBiFinanceArticle,
  ...scheduledProgrammaticArticles,
  ...polpedSeoPackArticles,
];

export const sourceBlogArticles = sortArticlesByVisibilityDateDesc(blogArticles);
export const allBlogArticles = sourceBlogArticles.filter((article) => isArticleLive(article));
export const scheduledBlogArticles = [...sourceBlogArticles]
  .filter((article) => getArticleStatus(article) === 'scheduled' && !isArticleLive(article))
  .sort(
    (left, right) =>
      new Date(getArticleVisibilityDate(left)).getTime() -
      new Date(getArticleVisibilityDate(right)).getTime(),
  );

export const featuredBlogArticles = allBlogArticles
  .filter((article) => article.featured)
  .slice(0, PROGRAMMATIC_SEO_RULES.featuredArticlesOnHomepage);

export const latestBlogArticles = allBlogArticles.filter(
  (article) => !featuredBlogArticles.some((featured) => featured.slug === article.slug),
);

export const blogSearchIndex = allBlogArticles.map((article) => ({
  slug: article.slug,
  haystack: normalizeSearchText(
    [
      article.title,
      article.excerpt,
      article.primaryKeyword,
      article.secondaryKeywords.join(' '),
      article.tags.join(' '),
      article.category,
    ].join(' '),
  ),
}));

export const getBlogArticleBySlug = (slug: string) =>
  allBlogArticles.find((article) => article.slug === slug);

export const getBlogArticleByPath = (category: string | undefined, slug: string | undefined) =>
  allBlogArticles.find((article) => {
    if (!slug) return false;
    if (article.slug !== slug) return false;
    if (!category) return true;
    return article.categorySlug === category;
  });

export const getArticlesByCategory = (categorySlug: string) =>
  allBlogArticles.filter((article) => article.categorySlug === categorySlug);

export const editorialCalendar: EditorialCalendarItem[] = scheduledBlogArticles.map((article) => ({
  slug: article.slug,
  title: article.title,
  language: article.language,
  isTechnical: article.isTechnical ?? false,
  status: getArticleStatus(article),
  category: article.category,
  categorySlug: article.categorySlug,
  scheduledFor: getArticleVisibilityDate(article),
}));

export const getRelatedArticles = (article: BlogArticle, limit = 3) => {
  const explicitRelated = article.relatedSlugs
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((entry): entry is BlogArticle => Boolean(entry));

  if (explicitRelated.length >= limit) {
    return explicitRelated.slice(0, limit);
  }

  const computed = computeRelatedArticles(article, allBlogArticles, limit);
  const merged = [...explicitRelated];

  computed.forEach((candidate) => {
    if (!merged.some((entry) => entry.slug === candidate.slug)) {
      merged.push(candidate);
    }
  });

  return merged.slice(0, limit);
};

export const getArticleReadingTime = (article: BlogArticle) =>
  estimateReadingTime(
    [
      article.excerpt,
      article.body
        .map((block) => {
          if ('paragraphs' in block) return block.paragraphs.join(' ');
          if ('items' in block) return block.items.join(' ');
          if (block.type === 'callout') return `${block.title} ${block.content}`;
          if (block.type === 'comparisonTable') return block.table.rows.flat().join(' ');
          if (block.type === 'ctaBlock') return `${block.title} ${block.description}`;
          return '';
        })
        .join(' '),
      article.faq.flatMap((item) => [item.question, item.answer]).join(' '),
    ].join(' '),
  );

export const blogValidationReport = validateArticleCollection(sourceBlogArticles);
export const publishingCadenceReport = validatePublishingCadence(sourceBlogArticles, {
  today: getTodayIsoDate(),
  scheduledCoverageDays: PROGRAMMATIC_SEO_RULES.scheduledCoverageDays,
  targetPublicationsPerDay: PROGRAMMATIC_SEO_RULES.targetPublicationsPerDay,
  minimumPublicationGapDays: PROGRAMMATIC_SEO_RULES.minimumPublicationGapDays,
  alternateLanguages: PROGRAMMATIC_SEO_RULES.alternateLanguages,
  technicalLanguage: PROGRAMMATIC_SEO_RULES.technicalArticlesLanguage,
});

if (typeof window !== 'undefined' && import.meta.env.DEV) {
  blogValidationReport.forEach(({ slug, report }) => {
    if (report.errors.length > 0 || report.warnings.length > 0) {
      console.warn('[blog-validation]', slug, report);
    }
  });

  if (publishingCadenceReport.warnings.length > 0) {
    console.warn('[publishing-cadence]', publishingCadenceReport);
  }

  if (publishingCadenceReport.errors.length > 0) {
    console.error('[publishing-cadence]', publishingCadenceReport);
  }
}

export { blogCategories };
