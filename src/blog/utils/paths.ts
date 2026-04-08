import type { BlogArticle } from '@/blog/types';

export const buildBlogIndexPath = () => '/blog';

export const buildBlogCategoryPath = (categorySlug: string) =>
  `${buildBlogIndexPath()}?category=${categorySlug}`;

export const buildBlogArticlePath = (article: Pick<BlogArticle, 'categorySlug' | 'slug'>) =>
  `${buildBlogIndexPath()}/${article.categorySlug}/${article.slug}`;

export const buildLegacyBlogArticlePath = (article: Pick<BlogArticle, 'slug'>) =>
  `${buildBlogIndexPath()}/${article.slug}`;
