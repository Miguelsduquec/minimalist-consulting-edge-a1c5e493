import type { BlogArticle } from '@/blog/types';

export const computeRelatedArticles = (
  article: BlogArticle,
  articles: BlogArticle[],
  limit = 3,
) => {
  return articles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      const sharedTags = candidate.tags.filter((tag) => article.tags.includes(tag)).length;
      const sameCategory = candidate.categorySlug === article.categorySlug ? 2 : 0;

      return {
        article: candidate,
        score: sharedTags + sameCategory,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map((entry) => entry.article);
};
