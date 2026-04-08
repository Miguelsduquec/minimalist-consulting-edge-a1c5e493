import { CalendarDays, RefreshCcw, User2 } from 'lucide-react';

import ReadingTime from '@/blog/components/ReadingTime';
import type { BlogArticle } from '@/blog/types';
import { getBlogUiCopy, getLanguageLocale } from '@/blog/utils/copy';
import { formatDate } from '@/blog/utils/dates';

type ArticleMetaProps = {
  authorName: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  language?: BlogArticle['language'];
  className?: string;
};

const ArticleMeta = ({
  authorName,
  publishedAt,
  updatedAt,
  readingTime,
  language = 'pt-PT',
  className,
}: ArticleMetaProps) => {
  const copy = getBlogUiCopy(language);
  const locale = getLanguageLocale(language);

  return (
    <div className={className}>
      <div className="flex flex-wrap items-start gap-x-5 gap-y-3 text-xs leading-6 text-muted-foreground sm:text-sm">
        <span className="flex min-w-0 items-center gap-2">
          <User2 className="size-4 text-primary" />
          {authorName}
        </span>
        <span className="flex min-w-0 items-center gap-2">
          <CalendarDays className="size-4 text-primary" />
          {copy.publishedOn} {formatDate(publishedAt, locale)}
        </span>
        {updatedAt && updatedAt !== publishedAt && (
          <span className="flex min-w-0 items-center gap-2">
            <RefreshCcw className="size-4 text-primary" />
            {copy.updatedOn} {formatDate(updatedAt, locale)}
          </span>
        )}
        <ReadingTime minutes={readingTime} language={language} />
      </div>
    </div>
  );
};

export default ArticleMeta;
