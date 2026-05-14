import { ArrowRight, CalendarDays, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

import CategoryPill from '@/blog/components/CategoryPill';
import ReadingTime from '@/blog/components/ReadingTime';
import type { BlogArticle } from '@/blog/types';
import { buildResponsiveCoverImageSet } from '@/blog/utils/coverImages';
import { getLanguageLocale } from '@/blog/utils/copy';
import { buildBlogArticlePath, buildBlogCategoryPath } from '@/blog/utils/paths';
import { formatDate } from '@/blog/utils/dates';
import { normalizeSearchText } from '@/blog/utils/slug';
import { getArticleReadingTime } from '@/blog/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type BlogCardProps = {
  article: BlogArticle;
  className?: string;
};

const BlogCard = ({ article, className }: BlogCardProps) => {
  const articlePath = buildBlogArticlePath(article);
  const readingTime = getArticleReadingTime(article);
  const locale = getLanguageLocale(article.language);
  const coverImage = buildResponsiveCoverImageSet(article.coverImage, {
    aspectRatio: 0.625,
    widths: [480, 720, 1080],
  });
  const normalizedCategory = normalizeSearchText(article.category);
  const visibleTags = article.tags
    .filter((tag, index, tags) => {
      const normalizedTag = normalizeSearchText(tag);

      if (normalizedTag === normalizedCategory) {
        return false;
      }

      return (
        tags.findIndex(
          (candidate) => normalizeSearchText(candidate) === normalizedTag,
        ) === index
      );
    })
    .slice(0, 2);

  return (
    <Card
      className={cn(
        'surface-panel group h-full overflow-hidden rounded-[1.75rem] border-border/80 transition-transform duration-200 hover:-translate-y-1',
        className,
      )}
    >
      <div className="flex h-full flex-col">
        <Link to={articlePath} className="block overflow-hidden bg-gradient-subtle">
          <img
            src={coverImage.src}
            srcSet={coverImage.srcSet}
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            alt={article.coverImageAlt}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <CardHeader className="space-y-4 pb-4">
          <div className="flex flex-wrap items-start gap-2">
            <CategoryPill
              label={article.category}
              href={buildBlogCategoryPath(article.categorySlug)}
              className="min-w-0"
            />
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="max-w-full rounded-full border border-border/80 bg-background/80 px-3 py-1.5 text-[11px] leading-5 text-muted-foreground sm:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="space-y-3">
            <Link to={articlePath} className="block">
              <CardTitle className="break-words text-lg leading-snug text-foreground transition-colors hover:text-primary sm:text-xl lg:text-2xl">
                {article.title}
              </CardTitle>
            </Link>
            <p className="text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              {article.excerpt}
            </p>
          </div>
        </CardHeader>

        <CardContent className="mt-auto flex flex-col gap-5 pt-0">
          <div className="flex flex-wrap items-start gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="flex min-w-0 items-center gap-2">
              <CalendarDays className="size-4 text-primary" />
              {formatDate(article.publishedAt, locale)}
            </span>
            {article.updatedAt && article.updatedAt !== article.publishedAt && (
              <span className="flex min-w-0 items-center gap-2">
                <RefreshCcw className="size-4 text-primary" />
                {formatDate(article.updatedAt, locale)}
              </span>
            )}
            <ReadingTime minutes={readingTime} language={article.language} />
          </div>

          <Button asChild variant="outline" className="w-full justify-between">
            <Link to={articlePath}>
              Read article
              <ArrowRight />
            </Link>
          </Button>
        </CardContent>
      </div>
    </Card>
  );
};

export default BlogCard;
