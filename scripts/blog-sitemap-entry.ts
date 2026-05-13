import { allBlogArticles } from '@/blog/data';

export default allBlogArticles.map((article) => ({
  canonicalUrl: article.canonicalUrl,
  lastModified: article.updatedAt ?? article.publishDate ?? article.publishedAt,
}));
