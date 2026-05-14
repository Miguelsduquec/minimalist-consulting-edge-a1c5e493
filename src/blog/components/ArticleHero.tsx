import ArticleMeta from '@/blog/components/ArticleMeta';
import Breadcrumbs, { type BreadcrumbItem } from '@/blog/components/Breadcrumbs';
import CategoryPill from '@/blog/components/CategoryPill';
import type { BlogArticle } from '@/blog/types';
import { buildResponsiveCoverImageSet } from '@/blog/utils/coverImages';
import { buildBlogCategoryPath } from '@/blog/utils/paths';

type ArticleHeroProps = {
  article: BlogArticle;
  breadcrumbs: BreadcrumbItem[];
  readingTime: number;
  introParagraph?: string;
};

const ArticleHero = ({
  article,
  breadcrumbs,
  readingTime,
  introParagraph,
}: ArticleHeroProps) => {
  const coverImage = buildResponsiveCoverImageSet(article.coverImage, {
    aspectRatio: 0.75,
    widths: [360, 540, 720],
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      <Breadcrumbs items={breadcrumbs} />

      <div className="surface-panel-strong overflow-hidden rounded-[2rem] px-4 py-6 sm:px-8 sm:py-9 lg:px-12">
        <div className="space-y-6 sm:space-y-8">
          <div className="grid gap-5 sm:gap-6 lg:gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
            <div className="space-y-6">
              <CategoryPill
                label={article.category}
                href={buildBlogCategoryPath(article.categorySlug)}
                className="w-fit max-w-full"
              />

              <div className="max-w-4xl space-y-4">
                <h1 className="break-words text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[3.25rem]">
                  {article.title}
                </h1>
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                  {article.excerpt}
                </p>
              </div>

              <ArticleMeta
                authorName={article.authorName}
                publishedAt={article.publishedAt}
                updatedAt={article.updatedAt}
                readingTime={readingTime}
                language={article.language}
              />
            </div>

            <figure className="mx-auto w-full max-w-[15rem] overflow-hidden rounded-[1.5rem] border border-border/70 bg-[#fcfaf5] shadow-[0_24px_80px_-48px_rgba(15,23,42,0.45)] sm:max-w-sm">
              <img
                src={coverImage.src}
                srcSet={coverImage.srcSet}
                sizes="(max-width: 639px) 60vw, (max-width: 1279px) 320px, 320px"
                alt={article.coverImageAlt}
                width={1200}
                height={900}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          </div>

          {introParagraph && (
            <div className="max-w-3xl">
              <p className="line-clamp-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {introParagraph}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleHero;
