import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/utils';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
};

const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => (
  <nav aria-label="Breadcrumb" className={className}>
    <ol
      className={cn(
        'flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:gap-2 sm:text-sm',
        className,
      )}
    >
      {items.map((item, index) => {
        const isCurrentPage = index === items.length - 1;

        return (
          <li key={`${item.label}-${index}`} className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
            {item.href && !isCurrentPage ? (
              <Link to={item.href} className="break-words transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isCurrentPage ? 'page' : undefined}
                className="break-words text-foreground/85"
              >
                {item.label}
              </span>
            )}

            {!isCurrentPage && <ChevronRight className="size-4 text-muted-foreground/70" />}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumbs;
