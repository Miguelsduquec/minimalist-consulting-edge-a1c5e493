import type { BlogArticle, TocItem } from '@/blog/types';
import { getBlogUiCopy } from '@/blog/utils/copy';
import { cn } from '@/lib/utils';

type ArticleTOCProps = {
  items: TocItem[];
  language?: BlogArticle['language'];
  className?: string;
};

const ArticleTOC = ({ items, language = 'pt-PT', className }: ArticleTOCProps) => {
  if (items.length === 0) {
    return null;
  }

  const copy = getBlogUiCopy(language);

  return (
    <nav
      aria-label="Table of contents"
      className={cn('surface-panel rounded-[1.75rem] p-4 sm:p-5', className)}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
        {copy.inThisArticle}
      </p>
      <ol className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                'block break-words text-sm leading-6 text-muted-foreground transition-colors hover:text-foreground',
                item.level === 3 && 'pl-4',
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default ArticleTOC;
