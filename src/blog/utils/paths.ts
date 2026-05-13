import type { BlogArticle } from '@/blog/types';
import { buildArchiveSegments } from '@/blog/utils/articleFields';

export const buildBlogIndexPath = () => '/blog';

export const buildBlogCategoryPath = (categorySlug: string) =>
  `${buildBlogIndexPath()}?category=${categorySlug}`;

export const buildBlogArticlePath = (
  article: Pick<
    BlogArticle,
    'slug' | 'categorySlug' | 'publishedAt' | 'publishDate' | 'publishDateTime' | 'publishTime' | 'scheduledFor'
  >,
) => {
  if (!article.publishTime && !article.publishDateTime) {
    return `${buildBlogIndexPath()}/${article.categorySlug}/${article.slug}`;
  }

  const { year, month } = buildArchiveSegments(article as BlogArticle);
  return `${buildBlogIndexPath()}/${year}/${month}/${article.slug}`;
};

export const buildLegacyBlogArticlePath = (article: Pick<BlogArticle, 'slug'>) =>
  `${buildBlogIndexPath()}/${article.slug}`;

export const buildLegacyCategoryBlogArticlePath = (
  article: Pick<BlogArticle, 'categorySlug' | 'slug'>,
) => `${buildBlogIndexPath()}/${article.categorySlug}/${article.slug}`;
