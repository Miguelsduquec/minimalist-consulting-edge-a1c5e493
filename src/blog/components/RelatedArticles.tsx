import BlogCard from '@/blog/components/BlogCard';
import type { BlogArticle } from '@/blog/types';
import { getBlogUiCopy } from '@/blog/utils/copy';

type RelatedArticlesProps = {
  articles: BlogArticle[];
  language?: BlogArticle['language'];
};

const RelatedArticles = ({ articles, language = 'pt-PT' }: RelatedArticlesProps) => {
  if (articles.length === 0) {
    return null;
  }

  const copy = getBlogUiCopy(language);

  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
          {copy.relatedEyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {copy.relatedTitle}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <BlogCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
};

export default RelatedArticles;
