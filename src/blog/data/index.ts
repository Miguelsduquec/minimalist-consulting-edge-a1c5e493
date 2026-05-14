import {
  PROGRAMMATIC_SEO_RULES,
  getTargetPublicationsPerDayForDate,
} from '@/content/programmaticSeoRules';
import { blogCategories } from '@/blog/data/categories';
import {
  hydrateSeoGeoCalendarArticle,
  SEO_GEO_CALENDAR_END,
  SEO_GEO_CALENDAR_START,
  azureDynamicsIntegrationsArticle,
  fieldServiceMaintenanceArticle,
  invoiceApprovalsArticle,
  polpedSeoPackArticles,
  powerBiFinanceArticle,
  rpaBackofficeFinanceArticle,
  scheduledProgrammaticArticles,
  seoGeoCalendarArticles,
  supportPowerPlatformArticle,
} from '@/blog/data/articles';
import type { BlogArticle, EditorialCalendarItem } from '@/blog/types';
import { extractDatePart, getArticleBodyBlocks, getArticleVisibilityDateTime } from '@/blog/utils/articleFields';
import { applyRemoteArticleCoverImage } from '@/blog/utils/coverImages';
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

const isOverriddenBySeoGeoCalendar = (article: BlogArticle) => {
  const publishDate = extractDatePart(article.publishDateTime ?? article.scheduledFor ?? article.publishedAt);
  return publishDate >= SEO_GEO_CALENDAR_START;
};

const blogArticles: BlogArticle[] = [
  invoiceApprovalsArticle,
  fieldServiceMaintenanceArticle,
  supportPowerPlatformArticle,
  rpaBackofficeFinanceArticle,
  azureDynamicsIntegrationsArticle,
  powerBiFinanceArticle,
  ...scheduledProgrammaticArticles.filter((article) => !isOverriddenBySeoGeoCalendar(article)),
  ...polpedSeoPackArticles,
  ...seoGeoCalendarArticles,
].map(applyRemoteArticleCoverImage);

export const sourceBlogArticles = sortArticlesByVisibilityDateDesc(blogArticles);
export const allBlogArticles = sortArticlesByVisibilityDateDesc(
  sourceBlogArticles
    .filter((article) => isArticleLive(article))
    .map((article) => hydrateSeoGeoCalendarArticle(article))
    .map(applyRemoteArticleCoverImage),
);
export const scheduledBlogArticles = [...sourceBlogArticles]
  .filter((article) => getArticleStatus(article) === 'scheduled' && !isArticleLive(article))
  .sort((left, right) => {
    const timeDiff =
      new Date(getArticleVisibilityDateTime(left)).getTime() -
      new Date(getArticleVisibilityDateTime(right)).getTime();

    if (timeDiff !== 0) {
      return timeDiff;
    }

    return (left.publishSequence ?? Number.MAX_SAFE_INTEGER) - (right.publishSequence ?? Number.MAX_SAFE_INTEGER);
  });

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
      article.persona,
      article.vertical,
      article.topicCluster,
      article.funnel,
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
  id: article.id,
  publishSequence: article.publishSequence,
  slug: article.slug,
  title: article.title,
  language: article.language,
  isTechnical: article.isTechnical ?? false,
  status: getArticleStatus(article),
  category: article.category,
  categorySlug: article.categorySlug,
  scheduledFor: getArticleVisibilityDate(article),
  publishTime: article.publishTime,
  funnel: article.funnel,
  persona: article.persona,
  vertical: article.vertical,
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
      getArticleBodyBlocks(article)
        .map((block) => {
          if ('paragraphs' in block) return block.paragraphs.join(' ');
          if ('items' in block) return block.items.join(' ');
          if (block.type === 'callout') return `${block.title} ${block.content}`;
          if (block.type === 'directAnswer') return `${block.heading} ${block.content}`;
          if (block.type === 'sourceList') {
            return `${block.title} ${block.links.map((link) => `${link.label} ${link.href}`).join(' ')}`;
          }
          if (block.type === 'comparisonTable') return block.table.rows.flat().join(' ');
          if (block.type === 'ctaBlock') return `${block.title} ${block.description}`;
          if (block.type === 'leadMagnet') {
            return `${block.title} ${block.description} ${block.assetName} ${block.submitLabel}`;
          }
          return '';
        })
        .join(' '),
      article.faq.flatMap((item) => [item.question, item.answer]).join(' '),
    ].join(' '),
  );

export const blogValidationReport = validateArticleCollection(allBlogArticles);
export const publishingCadenceReport = validatePublishingCadence(sourceBlogArticles, {
  today: getTodayIsoDate(),
  scheduledCoverageDays: PROGRAMMATIC_SEO_RULES.scheduledCoverageDays,
  targetPublicationsPerDay: PROGRAMMATIC_SEO_RULES.targetPublicationsPerDay,
  minimumPublicationGapDays: PROGRAMMATIC_SEO_RULES.minimumPublicationGapDays,
  getTargetPublicationsForDate: getTargetPublicationsPerDayForDate,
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
